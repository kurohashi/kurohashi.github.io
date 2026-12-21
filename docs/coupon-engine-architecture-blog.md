---
title: "Designing a High-Throughput, Multi-Dimensional Coupon Engine in NestJS, MySQL, and Redis"
subtitle: "A deep dive into schema design, CQRS read/write separation, proportional discount allocation, stacking rules, and Parquet-backed dynamic segmentation."
tags: architecture, backend, nestjs, mysql, redis, system-design, ecommerce
cover: ""
---

# Designing a High-Throughput, Multi-Dimensional Coupon Engine in NestJS, MySQL, and Redis

Promotions look deceptively simple from a product spec: *"Give business buyers 10% off on dairy orders above ₹2,000, up to ₹500, once a day."*

In a multi-region B2B commerce platform, however, a coupon engine quickly turns into a **multi-dimensional constraint-satisfaction and distributed caching problem**. A single checkout request has to answer:

1. **Scope & visibility:** Is this promotion enabled, non-archived, non-private, within its validity window, bound to this `(region_hub_id, account_tier_id)` pair, and valid for this `fulfillment_channel` (Standard, Express, or Both)?
2. **Audience eligibility:** Is it for `ALL` accounts, `NEW` accounts within a hub-configured onboarding window, a static `SPECIFIC` list uploaded via CSV, or a `DYNAMIC` segment synced from a cloud CRM?
3. **Cart-level rules & exclusions:** Does the cart meet `MIN_CART_AMOUNT`, `PRODUCT` (value- or count-based), `CATEGORY`, `SUBCATEGORY`, `COLLECTION`, or `UNIQUE_SKU` thresholds *after* subtracting excluded products, categories, or subcategories?
4. **Precision accounting:** How do we apply flat vs. percentage discounts, enforce caps, prefer tax-exclusive subtotals, and allocate every last cent/paisa across line items without rounding drift?
5. **Stacking:** How do we safely apply multiple promotions sequentially while allowing unlimited item/category/collection promos and at most one cart- or line-item-level promo?
6. **Discovery latency:** How do we badge thousands of SKUs across catalog, CMS, and search services without turning every browse request into a database scan?

This post walks through the architecture of our promotions engine (**`promotions-engine`**)—built on NestJS, TypeORM, MySQL, and Redis—covering its relational schema, CQRS topology, core algorithms, end-to-end execution flows, and the pragmatic trade-offs we made in production.

> **Note:** All table names, column names, Redis key prefixes, and internal service names in this post are sanitized, illustrative examples modeled directly after a real production architecture.

---

## Table of Contents

- [1. Architectural Overview](#1-architectural-overview)
- [2. Relational Data Model & Complete Schema Definition](#2-relational-data-model--complete-schema-definition)
- [3. CQRS Topology & Read/Write Separation](#3-cqrs-topology--readwrite-separation)
- [4. End-to-End Request Flows](#4-end-to-end-request-flows)
- [5. The Core Evaluation, Exclusion & Proximity Scoring Engine](#5-the-core-evaluation-exclusion--proximity-scoring-engine)
- [6. Discount Calculation & Proportional Line-Item Allocation](#6-discount-calculation--proportional-line-item-allocation)
- [7. Coupon Stacking Architecture](#7-coupon-stacking-architecture)
- [8. Dynamic Segmentation: Cloud CRM → Azure Parquet → MySQL](#8-dynamic-segmentation-cloud-crm--azure-parquet--mysql)
- [9. Low-Latency Discovery: Dual-Key Redis Prewarming & In-Memory Caching](#9-low-latency-discovery-dual-key-redis-prewarming--in-memory-caching)
- [10. API Surface Summary](#10-api-surface-summary)
- [11. Production Observations, Edge Cases & Hardening Roadmap](#11-production-observations-edge-cases--hardening-roadmap)
- [12. Key Design Takeaways](#12-key-design-takeaways)

---

## 1. Architectural Overview

At a high level, `promotions-engine` sits as a dedicated microservice behind the API gateway and serves four distinct callers:

- **Admin Portal:** CRUD lifecycle for campaigns, region-hub/account-tier bindings, CSV uploads for whitelisted accounts, segment bindings, and operational policies.
- **Customer App & Enterprise Portal:** Real-time discovery (`applicable-coupons`), code verification (`verify-coupon`), and eligible product browsing (`/:campaignId/products`).
- **Order Service (Internal):** Deterministic discount calculation (`apply-coupon-to-cart`), multi-promo stacking (`apply-stacked-coupons`), and redemption ledger writes/rollbacks (`redemptions`).
- **Catalog, CMS & Search Services:** Precomputed Redis promotion-flag snapshots so browse and search queries never execute promotion joins on the hot path.

```mermaid
flowchart TB
    subgraph Callers["Clients & Upstream Services"]
        ADMIN["Admin Portal"]
        APP["Customer / Enterprise App"]
        ORDER["Order Service"]
        SEARCH["Search & CMS Services"]
    end

    subgraph Service["promotions-engine (NestJS + CQRS)"]
        CTRL["Controllers\n(Campaign, Segment, Policy)"]
        BUS["CQRS CommandBus / QueryBus"]
        EVAL["PromoEvaluationService\n& ExclusionEvaluationService"]
        APPLY["PromoApplicationService"]
        STACK["PromoStackingService"]
        FLAG["PromoFlagCacheService"]
        MATCH["SkuPromoMatcherService\n(60s In-Memory Cache)"]
        SYNC["ParquetSegmentSyncService\n(hyparquet Ingestion)"]
    end

    subgraph Data["Storage & External Dependencies"]
        WR["MySQL Primary\n(Write Connection)"]
        RD["MySQL Read Replica\n(readConnection)"]
        REDIS["Redis Cache\n(General + Search Keys)"]
        ID["Identity & Cart Service"]
        INFRA["platform-infra-service\n(SAS Token Broker)"]
        ADLS["Cloud Data Lake\n(data-lake-bronze / audience-exports/*.parquet)"]
    end

    ADMIN --> CTRL
    APP --> CTRL
    ORDER --> CTRL
    SEARCH --> REDIS

    CTRL --> BUS
    CTRL --> SYNC
    BUS --> WR
    BUS --> RD
    BUS --> EVAL
    BUS --> APPLY
    BUS --> STACK
    BUS --> FLAG

    EVAL --> ID
    FLAG --> REDIS
    FLAG --> WR
    MATCH --> WR
    SYNC --> INFRA
    SYNC --> ADLS
    SYNC --> WR
```

### Core Technology Choices

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| Framework | NestJS 11 + `@nestjs/cqrs` | Explicit separation of mutating commands and read queries; clean dependency injection boundaries. |
| Primary Datastore | MySQL (`mysql2`) + TypeORM 0.3 | Strong transactional guarantees for multi-table campaign writes, JSON column support for ID arrays, and stored-procedure support (`GetEligiblePromotions`). |
| Read Scaling | Dual TypeORM connections (`default` + `readConnection`) | Routes heavy read handlers (campaign listing, detail, collection lookups, stored-procedure evaluation) to the read replica. |
| Caching | Redis 5 (`@redis/client`) + local `Map` cache | Precomputed promotion snapshots for Search/CMS; 60-second in-memory cache for paginated catalog matching. |
| Segment Ingestion | `@azure/storage-blob` + `hyparquet` + `hyparquet-compressors` | Zero-JVM, pure-Node columnar Parquet parsing directly from object storage using short-lived Read SAS tokens. |

---

## 2. Relational Data Model & Complete Schema Definition

Our schema separates **what the promotion is** (`promo_campaigns`), **what it targets and requires** (`promo_discount_targets`, `promo_qualification_rules`, `promo_exclusion_rules`), **where it applies** (`promo_region_tier_scopes`, `region_tier_promo_policies`), **who can use it** (`promo_account_whitelists`, `audience_segments`, `promo_segment_bindings`, `account_segment_memberships`), and **redemption history** (`promo_redemption_ledger`).

### Entity-Relationship Diagram

```mermaid
erDiagram
    promo_template_types ||--o{ promo_campaigns : "classifies"
    promo_campaigns ||--o| promo_discount_targets : "defines discount target"
    promo_campaigns ||--o{ promo_qualification_rules : "enforces thresholds"
    promo_campaigns ||--o{ promo_exclusion_rules : "excludes items"
    promo_campaigns ||--o{ promo_region_tier_scopes : "scoped to"
    promo_campaigns ||--o{ promo_account_whitelists : "whitelists (SPECIFIC)"
    promo_campaigns ||--o{ promo_segment_bindings : "targets (DYNAMIC)"
    promo_campaigns ||--o{ promo_redemption_ledger : "redeemed in"
    audience_segments ||--o{ promo_segment_bindings : "mapped by external_segment_key"
    audience_segments ||--o{ account_segment_memberships : "contains accounts"
    merchant_accounts ||--o{ promo_account_whitelists : "eligible account"
    merchant_accounts ||--o{ account_segment_memberships : "segment member"
    merchant_accounts ||--o{ promo_redemption_ledger : "redeemed by"
    regional_sku_catalog ||--o{ sku_pricing_tiers : "has base tier"

    promo_campaigns {
        bigint campaign_id PK
        varchar display_title
        varchar promo_code UK
        datetime valid_from
        datetime valid_until
        boolean is_enabled
        boolean is_archived
        int max_global_redemptions
        int max_account_redemptions
        int max_account_daily_redemptions
        int template_type_id FK
        int fulfillment_channel
        enum audience_scope "ALL|NEW|SPECIFIC|DYNAMIC"
        enum reward_type "FLAT|PERCENT"
        decimal reward_value
        enum sku_eval_mode "VALUE_BASED|COUNT_BASED"
        int min_sku_units
        decimal discount_cap_amount
        boolean is_private_code
    }

    promo_template_types {
        int template_type_id PK
        varchar template_name
        varchar template_notes
        varchar target_scope_enum
        varchar rule_scope_enum
        boolean is_exclusive_promo_type
        enum supported_reward_types "FLAT|PERCENT|ALL"
        json supported_exclusion_scopes
        boolean uses_unit_threshold
    }

    promo_discount_targets {
        bigint target_id PK
        bigint campaign_id FK
        enum target_scope "PRODUCT|CATEGORY|SUBCATEGORY|COLLECTION|CART|CATEGORY_EXCLUSIVE"
        json target_entity_ids
    }

    promo_qualification_rules {
        bigint rule_id PK
        bigint campaign_id FK
        enum criterion_type "MIN_CART_AMOUNT|MIN_QUANTITY|PRODUCT|CATEGORY|SUBCATEGORY|COLLECTION|UNIQUE_SKU"
        json criterion_entity_ids
        decimal threshold_value
    }

    promo_exclusion_rules {
        bigint exclusion_id PK
        bigint campaign_id FK
        enum exclude_scope "PRODUCT|CATEGORY|SUBCATEGORY"
        json excluded_entity_ids
    }

    promo_region_tier_scopes {
        bigint scope_id PK
        bigint campaign_id FK
        bigint region_hub_id
        bigint account_tier_id
    }

    region_tier_promo_policies {
        bigint policy_id PK
        bigint region_hub_id
        bigint account_tier_id
        boolean allow_multi_open_promos_daily
        boolean allow_multi_newbie_promos_daily
        int onboarding_window_days
        time hub_daily_cutoff_time
    }

    promo_account_whitelists {
        bigint whitelist_id PK
        bigint campaign_id FK
        bigint account_id FK
    }

    audience_segments {
        bigint segment_pk_id PK
        varchar segment_label
        varchar external_segment_key UK "CRM Segment ID"
        varchar segment_notes
        datetime created_at
        datetime updated_at
    }

    promo_segment_bindings {
        bigint binding_id PK
        bigint campaign_id FK
        varchar external_segment_key "CRM Segment ID"
        datetime bound_at
    }

    account_segment_memberships {
        bigint membership_id PK
        bigint account_id
        varchar external_segment_key "CRM Segment ID"
        datetime enrolled_at
    }

    promo_redemption_ledger {
        bigint ledger_id PK
        bigint order_id
        bigint campaign_id FK
        bigint account_id FK
    }
```

### Complete Table-by-Table Schema Definitions

#### 2.1 `promo_campaigns` — Core Campaign Master

The aggregate root for every promotion. Soft-deletes use `is_archived = true` + `is_enabled = false` so historical orders remain auditable.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `campaign_id` | `bigint` (PK, Auto) | No | — | Surrogate primary key. |
| `display_title` | `varchar(255)` | No | — | Customer-facing campaign title (e.g., `"Dairy Fest 10%"`). |
| `ops_reference_name` | `varchar(255)` | Yes | `NULL` | Internal marketing/ops reference name. |
| `promo_code` | `varchar(50)` (UNIQUE) | No | — | Unique redemption code (enforced in DB and checked against `is_archived = false` on create/update). |
| `terms_summary` | `varchar(255)` | Yes | `NULL` | Full terms/description shown in UI. |
| `badge_subtitle` | `varchar(255)` | Yes | `NULL` | Compact card subtitle. |
| `valid_from` | `datetime` | No | — | Start of campaign validity window. |
| `valid_until` | `datetime` | No | — | End of campaign validity window. |
| `is_enabled` | `boolean` | No | `true` | Admin kill-switch for toggling availability without archiving. |
| `is_archived` | `boolean` | No | `false` | Soft-delete flag. |
| `max_global_redemptions` | `int` | Yes | `NULL` | Total redemptions allowed across all accounts (`NULL` = unlimited). |
| `max_account_redemptions` | `int` | Yes | `NULL` | Lifetime redemption cap per account (`NULL` = unlimited). |
| `max_account_daily_redemptions` | `int` | Yes | `NULL` | Daily redemption cap per account (`NULL` = unlimited). |
| `template_type_id` | `int` (FK) | No | — | References `promo_template_types.template_type_id`. |
| `fulfillment_channel` | `int` | No | `1` | Delivery channel enum: `1` = Standard, `2` = Express, `3` = Both. |
| `audience_scope` | `enum('ALL','NEW','SPECIFIC','DYNAMIC')` | No | `'ALL'` | Audience targeting mode. |
| `reward_type` | `enum('FLAT','PERCENT')` | No | — | Fixed currency off vs. percentage off eligible subtotal. |
| `reward_value` | `decimal(10,2)` | No | — | Flat currency amount or percentage rate. |
| `sku_eval_mode` | `enum('VALUE_BASED','COUNT_BASED')` | No | `'VALUE_BASED'` | Switches `PRODUCT` rule evaluation between currency spend and total unit quantity. |
| `min_sku_units` | `int` | Yes | `NULL` | Required unit quantity when `sku_eval_mode = 'COUNT_BASED'`. |
| `discount_cap_amount` | `decimal(10,2)` | Yes | `NULL` | Hard upper bound on calculated discount (`NULL` = uncapped). |
| `is_private_code` | `boolean` | No | `false` | Private codes are omitted from discovery listings but still work via `verify-coupon` (direct code entry). |
| `created_at` / `updated_at` | `datetime` | Auto | — | Audit timestamps (`@CreateDateColumn` / `@UpdateDateColumn`). |
| `created_by_user_id` / `updated_by_user_id` | `bigint` | `1` / `NULL` | `1` / `NULL` | Admin actor IDs populated from the auth context. |

**Usage-Limit Invariant (enforced on create & update):**

$$\text{max\_account\_daily\_redemptions} \le \text{max\_account\_redemptions} \le \text{max\_global\_redemptions}$$

When multiple limits are non-null, our create and update command handlers reject invalid combinations with `400 Bad Request` before opening a database transaction.

---

#### 2.2 `promo_template_types` — Metadata Catalog

Drives admin UI validation and classifies what combinations of discount targets, qualification rules, reward types, and exclusions are legal for a campaign template.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `template_type_id` | `int` (PK, Auto) | No | — | Template type ID. |
| `template_name` | `varchar` | No | — | Display name (also surfaced as `promoType` in stacking responses). |
| `template_notes` | `varchar` | No | — | Human-readable explanation. |
| `target_scope_enum` | `varchar` | No | — | Enum label for discount scope (e.g., `PRODUCT`, `CART`). |
| `rule_scope_enum` | `varchar` | No | — | Enum label for qualification rule scope. |
| `is_exclusive_promo_type` | `boolean` | No | `false` | Flags exclusive coupon-only promotion types. |
| `supported_reward_types` | `enum('FLAT','PERCENT','ALL')` | No | `'ALL'` | Restricts permitted discount calculation mode. |
| `supported_exclusion_scopes` | `json` | Yes | `NULL` | Array of allowed exclusion scopes for this template. |
| `uses_unit_threshold` | `boolean` | No | `false` | Signals count-based threshold semantics. |

---

#### 2.3 `promo_discount_targets` — Discount Target Scope (1:1)

Defines **which items in the cart actually receive the discount** once qualification passes.

| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `target_id` | `bigint` (PK, Auto) | No | Primary key. |
| `campaign_id` | `bigint` (FK) | No | References `promo_campaigns.campaign_id`. |
| `target_scope` | `enum('PRODUCT','CATEGORY','SUBCATEGORY','COLLECTION','CART','CATEGORY_EXCLUSIVE')` | No | Target granularity. |
| `target_entity_ids` | `json` | No | `string[]` of target SKU, category, subcategory, or collection IDs. Empty for `CART`. |

> **Why JSON `target_entity_ids`?** Storing target IDs as JSON avoids 4–5 polymorphic join tables and lets the service hydrate a campaign's complete rule graph in a single eager query. The trade-off is that reverse lookups ("which campaigns reference SKU X?") require application-level matching or precomputed Redis snapshots—which is exactly why `PromoFlagCacheService` exists.

---

#### 2.4 `promo_qualification_rules` — Threshold Conditions (1:N)

Defines **what the customer's cart must contain** to unlock the campaign. All rules must pass (logical `AND`).

| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `rule_id` | `bigint` (PK, Auto) | No | Primary key. |
| `campaign_id` | `bigint` (FK) | No | References `promo_campaigns.campaign_id`. |
| `criterion_type` | `enum('MIN_CART_AMOUNT','MIN_QUANTITY','PRODUCT','CATEGORY','SUBCATEGORY','COLLECTION','UNIQUE_SKU')` | No | Type of qualifying threshold. |
| `criterion_entity_ids` | `json` | No | `string[]` of qualifying IDs (unused for `MIN_CART_AMOUNT` and `UNIQUE_SKU`). |
| `threshold_value` | `decimal` | No | Minimum currency value, unit quantity, or unique SKU count required. *(Note: Entity currently specifies `precision: 2` without `scale`; see Section 11.)* |

---

#### 2.5 `promo_exclusion_rules` — Negative Constraints (1:N)

Defines SKUs, categories, or subcategories that are **excluded from both eligibility totals and discount calculation**.

| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `exclusion_id` | `bigint` (PK, Auto) | No | Primary key. |
| `campaign_id` | `bigint` (FK) | No | References `promo_campaigns.campaign_id`. |
| `exclude_scope` | `enum('PRODUCT','CATEGORY','SUBCATEGORY')` | No | Exclusion granularity. |
| `excluded_entity_ids` | `json` | No | `string[]` of excluded entity IDs. |

---

#### 2.6 Region-Hub & Account-Tier Scoping Tables

**`promo_region_tier_scopes`** (N:M availability matrix):

| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `scope_id` | `bigint` (PK, Auto) | No | Primary key. |
| `campaign_id` | `bigint` (FK) | No | References `promo_campaigns.campaign_id`. |
| `region_hub_id` | `bigint` | No | Fulfillment hub / region identifier. |
| `account_tier_id` | `bigint` | No | Business/account tier identifier. |

**`region_tier_promo_policies`** (operational policy per region hub + account tier):

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `policy_id` | `bigint` (PK, Auto) | No | — | Primary key. |
| `region_hub_id` | `bigint` | No | — | Fulfillment hub identifier. |
| `account_tier_id` | `bigint` | No | — | Account tier identifier. |
| `allow_multi_open_promos_daily` | `boolean` | No | `false` | Allows redeeming multiple `ALL`-audience campaigns in one day. |
| `allow_multi_newbie_promos_daily` | `boolean` | No | `false` | Allows redeeming multiple `NEW`-audience campaigns in one day. |
| `onboarding_window_days` | `int` | No | `45` | Days from account onboarding during which an account qualifies as `NEW`. |
| `hub_daily_cutoff_time` | `time` | No | `'18:00:00'` | Operational daily cutoff time for the hub. |
| `created_at` / `updated_at` | `datetime` | Auto | — | Audit timestamps. |

---

#### 2.7 Audience Targeting & Dynamic Segment Tables

**`promo_account_whitelists`** (Static whitelist when `audience_scope = 'SPECIFIC'`):

| Column | Type | Description |
| :--- | :--- | :--- |
| `whitelist_id` | `bigint` (PK, Auto) | Primary key. |
| `campaign_id` | `bigint` (FK) | References `promo_campaigns.campaign_id`. |
| `account_id` | `bigint` | Whitelisted `merchant_accounts.account_id` (bulk-uploaded via CSV, max 1,000 rows, deduplicated by `Account Code`). |

**`audience_segments`** (External CRM segment catalog):

| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `segment_pk_id` | `bigint` (PK, Auto) | No | Internal surrogate ID. |
| `segment_label` | `varchar(255)` | No | Human-readable segment name (auto-updated from Parquet if renamed). |
| `external_segment_key` | `varchar(100)` (UNIQUE) | No | External CRM segment key used across bindings and membership rows. |
| `segment_notes` | `varchar(255)` | Yes | Optional segment description. |
| `created_at` / `updated_at` | `datetime` | Auto | Audit timestamps. |

**`promo_segment_bindings`** (Links `DYNAMIC` campaigns to external segments):

| Column | Type | Description |
| :--- | :--- | :--- |
| `binding_id` | `bigint` (PK, Auto) | Primary key. |
| `campaign_id` | `bigint` | References `promo_campaigns.campaign_id`. |
| `external_segment_key` | `varchar(100)` | External CRM segment key. |
| `bound_at` | `datetime` | Binding creation timestamp. |

**`account_segment_memberships`** (Materialized segment membership table):

| Column | Type | Description |
| :--- | :--- | :--- |
| `membership_id` | `bigint` (PK, Auto) | Primary key. |
| `account_id` | `bigint` | Eligible account ID. |
| `external_segment_key` | `varchar(100)` | External CRM segment key. |
| `enrolled_at` | `datetime` | Timestamp when the account was first ingested into this segment. |

---

#### 2.8 Redemption Ledger

**`promo_redemption_ledger`** (Tracks every campaign redemption linked to an order):

| Column | Type | Description |
| :--- | :--- | :--- |
| `ledger_id` | `bigint` (PK, Auto) | Primary key. |
| `order_id` | `bigint` | Order identifier (used to delete records on order cancellation/rollback). |
| `campaign_id` | `bigint` | Redeemed campaign ID. |
| `account_id` | `bigint` | Account that redeemed the campaign. |

---

#### 2.9 Key External / Catalog Tables Referenced by the Engine

- `merchant_accounts`: Account master (`account_code` unique index, `account_tier_id`, `region_hub_id`, `phone`, `account_name`).
- `regional_sku_catalog` + `sku_pricing_tiers`: Determines whether a SKU is active in a `(region_hub_id, account_tier_id)` pair, its `fulfillment_channel`, and whether it has an active base pricing tier (`is_base_tier = 1`).
- `curated_collection_items` & `catalog_collection_skus`: Both tables are queried via `UNION` so collection-based campaigns work seamlessly across both CMS curated collections and standard catalog collections.

---

## 3. CQRS Topology & Read/Write Separation

Every promotion operation flows through NestJS's `CommandBus` or `QueryBus`. Read-heavy handlers explicitly inject the `readConnection` replica to offload traffic, while transactional mutations run on the primary writer and trigger **non-blocking, fire-and-forget Redis cache invalidation and prewarming**.

```mermaid
flowchart LR
    subgraph WritePath["Command Path (Primary DB)"]
        C1["CreateCampaignCommand"]
        C2["UpdateCampaignCommand\n(default | toggleEnabled)"]
        C3["ArchiveCampaignCommand\n(soft delete)"]
        C4["ReplaceRegionTierScopesCommand"]
        C5["AssignWhitelistedAccountsCommand"]
        C6["Record / Rollback RedemptionCommand"]
    end

    subgraph ReadPath["Query Path (Read Replica)"]
        Q1["GetVisibleCampaignsQuery\n-> CALL GetEligiblePromotions(...)"]
        Q2["GetCampaignDetailQuery"]
        Q3["ListCampaignsQuery"]
        Q4["GetCampaignsByCriterionQuery"]
        Q5["GetSkuCollectionMappingsQuery"]
        Q6["GetEligibleSkusForCampaignQuery"]
        Q7["GetQualifiedAccountsQuery"]
    end

    WR[("MySQL Primary")]
    RR[("MySQL Replica\nreadConnection")]
    REDIS[("Redis Cache")]

    C1 & C2 & C3 & C4 & C5 & C6 --> WR
    C1 & C2 & C3 & C4 -. "async invalidate &\nprewarm" .-> REDIS

    Q1 & Q2 & Q3 & Q4 & Q5 --> RR
    Q6 & Q7 --> WR
```

### Why Fire-and-Forget Cache Refresh?

In our campaign create, update, archive, and scope-replacement handlers, cache invalidation is invoked *outside* the database transaction:

```ts
this.promoFlagCacheService
  .invalidateAndRefreshForCampaignId(savedCampaign.campaign_id)
  .catch((err) =>
    this.logger.error(
      `Async cache invalidation failed for campaign ${savedCampaign.campaign_id}: ${err?.message || err}`,
    ),
  );
```

This guarantees two important properties:
1. **Transaction hygiene:** Redis network latency or outages never hold open MySQL row locks or roll back committed admin writes.
2. **Bounded write latency:** Admin API calls return immediately once MySQL commits, while background prewarming rebuilds both general and search snapshots across fulfillment channels `[1, 2, 3]`.

---

## 4. End-to-End Request Flows

### 4.1 Customer Campaign Discovery (`GET /promos/applicable-coupons`)

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Ctrl as CampaignController
    participant Svc as CampaignService
    participant Cart as Identity/Cart Service
    participant DB as MySQL Replica
    participant Eval as PromoEvaluationService
    participant Excl as ExclusionEvaluationService

    Customer->>Ctrl: GET /applicable-coupons?regionHubId&fulfillmentChannel
    Note over Ctrl: CustomerAuthGuard extracts\naccount_id & account_tier_id headers
    Ctrl->>Svc: getApplicableCampaigns(...)
    Svc->>Cart: GET /api/user/cart-snapshot
    Cart-->>Svc: ICartItem[]
    Svc->>DB: GetSkuCollectionMappingsQuery\n(UNION curated_collection_items, catalog_collection_skus)
    DB-->>Svc: skuId -> collection_ids[]
    Note over Svc: Enrich cart items with collection_ids\n(non-blocking fallback on failure)

    opt referenceId & criterionType provided
        Svc->>DB: GetCampaignsByCriterionQuery
        DB-->>Svc: campaignIdsToEvaluate[]
    end

    Svc->>DB: CALL GetEligiblePromotions(accountId, regionHubId,\naccountTierId, fulfillmentChannel, campaignIdsJson)
    DB-->>Svc: Visible candidate campaigns[]

    Svc->>Eval: evaluateCampaignsByEligibility(visibleCampaigns, cartItems)
    loop For each campaign
        Eval->>Excl: getExcludedSkuIds(exclusions, cartItems)
        Excl-->>Eval: Set<excludedSkuId>
        Eval->>Eval: Evaluate all qualification rules (AND)
        Eval->>Eval: Compute proximityScore & applicabilityScore (0-100)
    end
    Eval->>Eval: Sort: applicable first, then score DESC
    Eval-->>Svc: Ranked campaigns[]
    Svc->>Svc: Filter is_private_code = true (skipped for verify-coupon)
    Svc-->>Ctrl: CampaignResponseDto[]
    Ctrl-->>Customer: 200 OK Standard Response
```

### 4.2 Private Code Verification (`GET /promos/verify-coupon`)

`verify-coupon` reuses the exact same `getApplicableCampaigns` pipeline with one critical difference: it sets **`hidePrivateCodes = false`**. If the caller supplies a `promoCode` instead of a `campaignId`, the service resolves it first via `GetCampaignDetailQuery(promoCode, true)` and runs the full visibility, stored-procedure, and cart-rule check. This ensures targeted/private codes can be redeemed by entering the code without leaking them in public listings.

### 4.3 Order Checkout & Redemption Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Checkout as Order Service
    participant Promo as promotions-engine
    participant DB as MySQL Primary / Replica

    Checkout->>Promo: POST /apply-coupon-to-cart (or /apply-stacked-coupons)
    Promo->>DB: Fetch campaign(s) + targets + rules + exclusions
    Promo->>DB: Enrich cart items with collection_ids
    Promo->>Promo: Subtract exclusions -> Filter target items -> Calculate discount -> Allocate per line item
    Promo-->>Checkout: totalDiscount, eligibleSubtotal, discountedItems[]

    Note over Checkout: Order Payment & Creation Succeeds
    Checkout->>Promo: POST /redemptions/create {order_id, campaign_id, account_id}
    Promo->>DB: INSERT INTO promo_redemption_ledger

    alt Order Cancelled / Payment Failed
        Checkout->>Promo: DELETE /redemptions/:orderId
        Promo->>DB: DELETE FROM promo_redemption_ledger WHERE order_id = ?
    end
```

---

## 5. The Core Evaluation, Exclusion & Proximity Scoring Engine

### 5.1 Exclusion-First Semantics

In `ExclusionEvaluationService`, exclusions are always resolved **first** into a `Set<string>` of `sku_id`s before any qualification rule or discount calculation runs. An item is excluded if it matches any exclusion rule of scope:

- `PRODUCT`: `item.sku_id` is in `excluded_entity_ids`
- `CATEGORY`: `item.details.category_id` is in `excluded_entity_ids`
- `SUBCATEGORY`: `item.details.sub_category_id` is in `excluded_entity_ids`

Because the resulting `Set<string>` is passed into every rule evaluator *and* used to filter `discountableItems` in `PromoApplicationService`, excluded SKUs can **never** inflate a minimum-spend threshold or receive a discount.

### 5.2 Supported Qualification Rule Evaluators

| Criterion Type | Metric Evaluated | Mode / Special Handling | Failure Feedback Returned |
| :--- | :--- | :--- | :--- |
| `PRODUCT` | Matching SKU spend or quantity | `VALUE_BASED` sums `qty × unit_price`; `COUNT_BASED` sums `qty`. | `amountRequired` or `countRequired` |
| `MIN_CART_AMOUNT` | Non-excluded cart total | Sums `qty × unit_price` across all non-excluded items. | `amountRequired` |
| `CATEGORY` | Spend in `category_id ∈ criterion_entity_ids` | Excludes blacklisted items first. | `amountRequired` |
| `SUBCATEGORY` | Spend in `sub_category_id ∈ criterion_entity_ids` | Excludes blacklisted items first. | `amountRequired` |
| `COLLECTION` | Spend in intersecting `collection_ids` | Checks both singular `collection_id` and array `collection_ids` (enriched from DB). | `amountRequired` |
| `UNIQUE_SKU` | Count of distinct non-excluded `sku_id`s | Uses `Set` cardinality; compared to `threshold_value`. | `countRequired` & `currentCount` |

A campaign is marked `isApplicable = true` **if and only if** zero qualification rules fail.

### 5.3 Proximity Scoring & Upsell Ranking (`0–100`)

Rather than returning inapplicable campaigns in an arbitrary order, `PromoEvaluationService` computes a normalized **proximity score** so the frontend can surface *"Add ₹150 more to unlock SAVE200"* right below applicable campaigns:

For each failed rule $r$ with threshold $V_r > 0$ and remaining gap $G_r$ (`amountRequired` or `countRequired`):

$$\text{proximityScore} = \sum_{r \in \text{failed}} \frac{G_r}{V_r}$$

*(Rules without a numeric gap contribute $+1$.)*

The score is then mapped onto an integer $[0, 100]$ scale:

$$\text{applicabilityScore} = \begin{cases} 100 & \text{if } \text{isApplicable} = \text{true} \\ \text{clamp}\bigl(\text{round}(100 - 100 \times \text{proximityScore}),\ 0,\ 99\bigr) & \text{otherwise} \end{cases}$$

Results are sorted with **all applicable campaigns first**, followed by **inapplicable campaigns sorted descending by `applicabilityScore`** (closest-to-unlocking first).

---

## 6. Discount Calculation & Proportional Line-Item Allocation

`PromoApplicationService.applyCampaign()` executes a deterministic five-step pipeline:

```mermaid
flowchart LR
    A["1. Exclude Items\n(PRODUCT/CATEGORY/\nSUBCATEGORY)"] --> B["2. Filter by Target\n(PRODUCT/CATEGORY/\nSUBCATEGORY/COLLECTION/CART)"]
    B --> C{"3. COUNT_BASED\nPRODUCT gate?"}
    C -- "qty < min_sku_units" --> Z["Return 0 discount"]
    C -- "pass / VALUE_BASED" --> D["4. Compute Total Discount\n(Tax-Ex Preferred + Capped)"]
    D --> E["5. Proportional Allocation\n(Last Item Absorbs Rounding)"]
```

### 6.1 Tax-Exclusive Preference Hierarchy

To avoid discounting tax components when tax-exclusive pricing is available, `getLineAmounts()` selects each item's line total in strict precedence order:

1. `line_total_ex_tax` (if `> 0`)
2. `line_total_incl_tax` (if `> 0`)
3. `quantity × (unit_price_ex_tax ?? unit_price ?? 0)`

### 6.2 Capped Discount Formula

Let $S$ be the sum of `preferredLineTotal` across eligible, non-excluded items, $v$ be `reward_value`, and $M = \text{discount\_cap\_amount} \ ??\ +\infty$:

$$D = \begin{cases} \min(v,\ M,\ S) & \text{if } \text{reward\_type} = \text{FLAT} \\ \min\!\left(\dfrac{S \cdot v}{100},\ M,\ S\right) & \text{if } \text{reward\_type} = \text{PERCENT} \end{cases}$$

This guarantees the discount never exceeds either the campaign cap or the eligible subtotal.

### 6.3 Exact Penny-Accurate Allocation

Order accounting and tax invoicing require discounts to be recorded **per line item**, not just as a cart-level lump sum. Each eligible line item $i$ with subtotal $L_i$ receives a proportional share:

- For items $i = 0, \dots, n - 2$:
  $$d_i = \text{round}_2\!\left(\frac{L_i}{S} \cdot D\right)$$
- For the final item $i = n - 1$:
  $$d_{n-1} = \text{round}_2\!\left(D - \sum_{j=0}^{n-2} d_j\right)$$

**Why this matters:** Using the remainder on the final line item guarantees the invariant $\sum_{i=0}^{n-1} d_i = D$ with zero rounding drift—a classic requirement for ERP invoicing reconciliation.

---

## 7. Coupon Stacking Architecture

`PromoStackingService.applyStackedPromos()` evaluates a user-selected list of `campaignIds` sequentially against a cloned cart snapshot (`currentCartItems`).

### Stacking Policy Matrix

| Campaign Category | Identification Rule | Max Per Order |
| :--- | :--- | :--- |
| **Non-Cart (Scoped)** | `target_scope ∈ {PRODUCT, CATEGORY, SUBCATEGORY, COLLECTION}` and no `UNIQUE_SKU` rule | Unlimited |
| **Cart-Level** | `!target_scope` or `target_scope === 'CART'` | **At most 1** (shared slot) |
| **Line-Item (`UNIQUE_SKU`)** | Has a qualification rule with `criterion_type === 'UNIQUE_SKU'` | **At most 1** (shared slot) |

```mermaid
flowchart TD
    START["Deep-clone cartItems;\nhasCartOrLineItemApplied = false"] --> LOOP["Next unique campaignId\n(preserves request order)"]
    LOOP --> CHECK{"isCartPromo OR\nhasUniqueSkuRule?"}
    CHECK -- "Yes AND slot taken" --> REJ1["Add to rejectedCampaigns:\n'Max 1 cart/line-item promo'"]
    CHECK -- "No / slot free" --> APPLY["Run PromoApplicationService.applyCampaign\non currentCartItems"]
    APPLY --> GT{"totalDiscount > 0?"}
    GT -- "No" --> REJ2["Add to rejectedCampaigns:\n'Threshold not satisfied'"]
    GT -- "Yes" --> REC["Record in appliedCampaigns;\ncombinedTotalDiscount += totalDiscount"]
    REC --> SLOT{"isCartOrLineItem?"}
    SLOT -- "Yes" --> FLAG["hasCartOrLineItemApplied = true"]
    SLOT -- "No" --> DEDUCT
    FLAG --> DEDUCT["Deduct per-item discount:\nnew unit_price = max(lineAfter / qty, 0)"]
    REJ1 & REJ2 & DEDUCT --> MORE{"More campaigns?"}
    MORE -- "Yes" --> LOOP
    MORE -- "No" --> DONE["Return combinedTotalDiscount,\nsubtotalBefore/After, applied & rejected"]
```

Because each accepted campaign reduces `unit_price` on the cloned cart before the next campaign runs, stacked percentage discounts **compound multiplicatively** rather than additively (preventing a 50% + 60% stack from producing a negative price).

---

## 8. Dynamic Segmentation: Cloud CRM → Azure Parquet → MySQL

For targeted lifecycle campaigns (e.g., churn-risk accounts, high-AOV buyers), marketing builds segments in a cloud CRM / CDP, which exports snapshots as `.parquet` files to object storage (`data-lake-bronze/audience-exports/`).

Instead of introducing a Spark/Python ETL cluster just to ingest audience lists, `ParquetSegmentSyncService` parses Parquet **directly inside Node.js** using `hyparquet` and `hyparquet-compressors`.

```mermaid
sequenceDiagram
    autonumber
    actor Job as Scheduler / Admin Trigger
    participant Svc as ParquetSegmentSyncService
    participant Infra as platform-infra-service
    participant ADLS as Cloud Data Lake (data-lake-bronze)
    participant DB as MySQL Primary

    Job->>Svc: POST /segments/sync-from-parquet
    Svc->>Infra: GET /filestorage/sas/read/{container}\n(AuthKey header)
    Infra-->>Svc: Short-lived Read SAS URL + expiresOn
    Note over Svc: Cache ContainerClient until\nexpiresOn - 60s

    Svc->>ADLS: listBlobsFlat(prefix: 'audience-exports/')
    ADLS-->>Svc: *.parquet blobs sorted newest-first

    loop For each latest Parquet per segment
        Svc->>Svc: Check in-memory lastProcessedFiles bookmark
        alt Already processed (no limit override)
            Svc-->>Svc: status = SKIPPED_UNCHANGED
        else New snapshot
            Svc->>ADLS: downloadToBuffer(blobName)
            Svc->>Svc: hyparquet: auto-detect account_id,\nexternal_segment_key & segment_label columns
            Svc->>DB: Upsert audience_segments catalog row
            loop Chunks of 2,000 account_ids
                Svc->>DB: INSERT IGNORE INTO\naccount_segment_memberships\n(account_id, external_segment_key, enrolled_at)
            end
            Svc->>Svc: Update lastProcessedFiles bookmark
        end
    end
    Svc-->>Job: ALL_SYNCED summary report
```

### Notable Engineering Details

1. **Zero static storage credentials:** The service never holds a storage account key. It fetches a short-lived Read SAS token from `platform-infra-service` and refreshes it 60 seconds before expiry.
2. **Columnar auto-discovery:** The parser inspects Parquet metadata to locate the account column (matching common ID patterns or falling back to column 0) and only reads the required columns (`account_id`, `external_segment_key`, `segment_label`).
3. **Auto-seeding & idempotent bulk inserts:** Unknown segments are automatically inserted into `audience_segments`, and account rows are written in chunks of **2,000** using `INSERT IGNORE` so duplicate memberships are skipped efficiently at the database level.
4. **Direct API fallback:** For smaller ad-hoc updates, `POST /segments/sync` accepts a direct JSON list of `accountIds`.

---

## 9. Low-Latency Discovery: Dual-Key Redis Prewarming & In-Memory Caching

Evaluating promotion eligibility against thousands of SKUs on every catalog or search page load is far too slow. `promotions-engine` solves this with **two distinct Redis key families** plus a lightweight in-memory cache:

### 9.1 Redis Key Design

| Consumer | Redis Key Pattern | Payload | Scope |
| :--- | :--- | :--- | :--- |
| **Catalogue & CMS Services** | `promotions:flags:v1:hub-{hubId}:tier-{tierId}:{accountId}:{channel}:{userMode}:direct-{isDirect}` | `DirectPromoCategoryIds`, `DirectPromoSubCategoryIds`, `DirectPromoCollectionIds`, `DirectPromoSkuCounts`, `DirectPromoSkuIds` | `PRODUCT`, `CATEGORY`, `SUBCATEGORY`, `COLLECTION` (skips cart-wide promos). |
| **Search Service** | `promotions:flags:v1:hub-{hubId}:tier-{tierId}:{channel}` | `{ DirectPromoSkuIds: number[] }` | Strictly `PRODUCT`-type campaigns; ignores direct-delivery flags. |

**Cache fallback & graceful degradation:**
- If an account-specific key misses (`account_id != 0`), the cache loader checks the shared `account_id = 0` key before hitting MySQL.
- `RedisCacheService` tracks `redisAvailable` and uses `SCAN` (`scanIterator`, `COUNT: 100`) with batched `DEL` (chunks of 200) in `deletePattern()` so invalidation never blocks Redis's single thread with `KEYS`.
- Any campaign mutation also invalidates `*cms:collections:*` and `*cms:page:storefront_app:*` keys so CMS banners stay in sync.
- When `REDIS_STATUS !== 'ON'` or Redis disconnects, reads transparently return `null` and fall back to MySQL computation.

### 9.2 In-Memory Cache for Catalog Pagination

`SkuPromoMatcherService` maintains a local `Map<string, { campaigns, expiresAt }>` keyed by `${region_hub_id}_${account_tier_id}` with a **60-second TTL**. This prevents repeated multi-table joins while paginating through product listings (`GET /:campaignId/products` and product enrichment flows).

---

## 10. API Surface Summary

### Campaign Controller (`/promos`)

| Method | Path | Guard | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/create` | `AuthGuard` | Create campaign + targets + rules + exclusions in a transaction; async cache refresh. |
| `PUT` | `/update` | `AuthGuard` | Update campaign (locks `audience_scope` after creation); async cache refresh. |
| `PUT` | `/toggle-status` | `AuthGuard` | Toggle `is_enabled` flag. |
| `GET` | `/list` | `AuthGuard` | Paginated admin listing with filters. |
| `GET` | `/detail/:campaignId` | `AuthGuard` | Full campaign details (read replica). |
| `DELETE` | `/archive/:campaignId` | `AuthGuard` | Soft delete (`is_enabled=false, is_archived=true`); async cache refresh. |
| `GET` / `POST` | `/scopes/:campaignId` / `/scopes/replace` | `AuthGuard` | Read or replace `(region_hub_id, account_tier_id)` bindings. |
| `GET` | `/template-types` | `AuthGuard` | Fetch template metadata catalog. |
| `GET` / `POST` | `/whitelists/:campaignId` / `/whitelists/assign` | `AuthGuard` | Manage static `SPECIFIC` account whitelists. |
| `POST` / `GET` | `/whitelists/upload-csv` / `download-csv/:campaignId` | `AuthGuard` | Bulk CSV import (max 1,000 rows, deduped) and export. |
| `GET` | `/applicable-coupons` | `CustomerAuthGuard` | Discover visible, ranked campaigns for current cart. |
| `GET` | `/enterprise/applicable-coupons` | — | Enterprise discovery endpoint (same evaluation engine). |
| `GET` | `/verify-coupon` | — | Validate campaign by `campaignId` or `promoCode` (includes private codes). |
| `POST` | `/apply-coupon-to-cart` | Internal | Calculate discount breakdown for Order Service. |
| `POST` | `/apply-stacked-coupons` | Internal | Evaluate and apply stacked campaigns sequentially. |
| `POST` / `DELETE` | `/redemptions/create` / `redemptions/:orderId` | Internal | Record redemption or roll back on cancellation. |
| `GET` | `/qualified-accounts/:campaignId` | `AuthGuard` | Paginated qualified accounts with usage counts. |
| `GET` | `/:campaignId/products` | Public / Headers | Eligible catalog SKUs with facets and enrichment. |

### Segment Controller (`/segments`)

| Method | Path | Guard | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/bind-campaign` | `AuthGuard` | Bind campaign to external segment keys and set `audience_scope = 'DYNAMIC'`. |
| `GET` | `/bindings/:campaignId` | `AuthGuard` | List bound segments for a campaign. |
| `POST` | `/sync` | `AuthGuard` | Direct JSON payload sync for segment accounts. |
| `POST` | `/sync-from-parquet` | — | Ingest latest Parquet snapshot(s) from object storage. |
| `GET` | `/` | `AuthGuard` | List all segments. |

### Policy Controller (`/promo-policies`)

| Method | Path | Guard | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/` | `AuthGuard` | Upsert multi-daily flags, `onboarding_window_days`, and `hub_daily_cutoff_time`. |
| `GET` | `/` | `AuthGuard` | List policies filtered by `region_hub_id` / `account_tier_id`. |

---

## 11. Production Observations, Edge Cases & Hardening Roadmap

Writing an honest engineering post means calling out the subtle gaps that emerge in real production systems under delivery pressure:

1. **In-memory Parquet sync bookmarks don't survive restarts or horizontal scaling:** Storing `lastProcessedFiles` and segment caches in process memory (`Map`) means that with multiple replicas, every pod may re-download and run `INSERT IGNORE` for the same Parquet file. *Fix:* Persist processed blob metadata (name, ETag/lastModified, processedAt) in a MySQL sync-state table.
2. **Timestamp assumption on `promo_redemption_ledger`:** Daily usage reporting queries a `created_at` timestamp on redemption records, so the ORM entity must explicitly declare `@CreateDateColumn({ name: 'created_at' })` and stay aligned with database migrations to avoid runtime errors.
3. **Decimal precision on `promo_qualification_rules.threshold_value`:** Standardize monetary threshold columns to `decimal(10,2)` (matching `reward_value` and `discount_cap_amount`) rather than an undersized precision annotation that risks overflow if schema generation is ever run from entities.
4. **N+1 usage-count queries on qualified-account pagination:** Running separate lifetime and daily `COUNT(*)` queries per account in a loop adds unnecessary round-trips. *Fix:* Collapse into a single grouped aggregate query using `IN (:...pagedAccountIds)`.
5. **Stacking `unit_price` mutation vs. tax-exclusive totals:** If the stacking loop updates `unit_price` after applying a campaign while line-item discount calculation still prefers precomputed `line_total_ex_tax` / `line_total_incl_tax` fields, a second stacked campaign could evaluate against the *original* un-discounted line total. *Fix:* Decrement or clear precomputed line totals inside the stacking loop's deduction step.
6. **Parameterized `IN` clauses in raw SQL:** Even when numeric IDs are sanitized before string interpolation, using parameterized placeholders (`?`) keeps query plans and static analyzers clean.
7. **Stored procedure visibility (`GetEligiblePromotions`):** Critical visibility logic—date windows, `NEW` account window checks, daily/lifetime/global usage caps, and segment joins—lives inside a database stored procedure. Keeping it version-controlled alongside migrations makes code review, local dev bootstrapping, and testing significantly easier.
8. **Auth guard consistency:** Explicitly document which routes are gateway-internal vs. externally exposed, and apply service-level guards to internal/enterprise/sync endpoints for defense-in-depth.

---

## 12. Key Design Takeaways

- **Separate *where a campaign can appear* from *what it discounts*:** Keeping region-hub/account-tier scoping, qualification thresholds, discount targets, and exclusions in distinct tables yields clean, composable semantics without explosive schema bloat.
- **Evaluate exclusions first, allocate pennies last:** Computing an `excludedSkuIds` `Set` up front and absorbing rounding remainders on the final line item eliminates the two most common bugs in commerce promotions engines.
- **Precompute for read-heavy surfaces:** Dedicated Redis key shapes for Search (`DirectPromoSkuIds`) and CMS/Catalogue (category/subcategory/collection counts) keep browse traffic fast while keeping transactional campaign writes non-blocking.
- **You don't always need a data pipeline to read Parquet:** With `hyparquet` and short-lived Read SAS tokens, a Node.js microservice can safely ingest cloud data-lake segments with zero extra infrastructure and full idempotency via chunked `INSERT IGNORE`.
- **Rank failures, don't just filter them out:** A 10-line proximity score turns rejected campaigns into high-converting cart-upsell prompts.

---

*Schema names, column names, Redis keys, and service identifiers in this article are illustrative examples adapted from a production NestJS + MySQL + Redis promotions architecture.*
