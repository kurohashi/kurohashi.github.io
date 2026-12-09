# Designing an Enterprise-Grade User Consent Service for Privacy, KYC, and Data Sharing

Building a user consent service for a high-throughput platform—especially one handling KYC verification, third-party integrations, and multi-channel communications—requires far more than a simple boolean column on a `users` table.

Under modern privacy regimes—including GDPR, CCPA, and India's DPDP Rules 2025—capturing consent is only half the problem. When a customer toggles data sharing with a third party, withdraws consent, or responds to an updated privacy notice, your system must provide **versioned definitions**, **granular leaf-level authorization**, **immutable audit evidence**, and **reliable downstream revocation**.

This guide walks through the end-to-end architecture of an enterprise-grade User Consent Service built on MySQL 8.0+, Redis, and an event-driven outbox pipeline.

---

## 1. High-Level System Architecture

To scale cleanly without coupling compliance workflows to critical-path APIs, an enterprise consent platform separates into three distinct planes:

* **Control Plane (Admin & Policy):** Manages versioned `consent_master` definitions, data-type mappings, and multi-language notice text.
* **Data Plane (Capture & Enforcement):** Handles high-throughput consent submissions (write path) and sub-10ms authorization checks (read path) backed by a current-state projection and Redis cache.
* **Event Plane (Revocation & Audit):** Publishes immutable consent events to a message broker (Kafka / SNS-SQS) so internal microservices and third-party processors (e.g., Petpooja, SF) react to withdrawals without slowing down the user's write transaction.

```mermaid
flowchart TB
    subgraph Clients["Client Channels"]
        Web["Web / Onboarding UI"]
        App["Mobile App / Preference Center"]
        Admin["Compliance Admin Portal"]
    end

    subgraph Edge["API Gateway & Auth"]
        GW["API Gateway (Rate Limit, AuthN, Idempotency)"]
    end

    subgraph Service["Enterprise Consent Service"]
        PolicyAPI["Policy & Versioning API"]
        CaptureAPI["Consent Capture API (Tree Expansion + Tx)"]
        EvalAPI["Consent Evaluation API (Fail-Closed)"]
        OutboxRelay["Transactional Outbox Relay"]
    end

    subgraph Storage["Data & Cache Layer"]
        Redis[("Redis Cache\n(customer_id + code -> state)")]
        MySQL[("MySQL 8.0+ Primary\n(Master, History Ledger,\nCurrent-State Projection, Outbox)")]
        AuditStore[("WORM / Object Storage\n(Tamper-Proof Audit Archive)")]
    end

    subgraph EventBus["Event Plane (Kafka / SNS-SQS)"]
        Topic["Topic: consent.events.v1"]
    end

    subgraph Consumers["Downstream Consumers & Processors"]
        KYC["KYC Service"]
        SyncWorker["3rd-Party Sync Worker\n(Petpooja / SF Webhooks)"]
        Analytics["Analytics / Marketing\nSuppression"]
    end

    Admin --> GW --> PolicyAPI --> MySQL
    Web & App --> GW --> CaptureAPI
    CaptureAPI --> MySQL
    CaptureAPI -. "Invalidate / Bump Epoch" .-> Redis
    MySQL --> OutboxRelay --> Topic
    Topic --> AuditStore
    Topic --> KYC & SyncWorker & Analytics

    KYC & SyncWorker --> EvalAPI
    EvalAPI --> Redis
    EvalAPI -. "Cache Miss" .-> MySQL
```

---

## 2. Upgrading the Data Model for Enterprise Scale

A starter relational schema gets you past day one, but enterprise compliance and high-concurrency traffic quickly expose four common gaps:

1. **Slow "current state" lookups:** Querying an append-only `customer_consents` ledger with `ORDER BY decided_at DESC LIMIT 1` degrades as history grows and can break on equal timestamps. Splitting storage into an **append-only ledger** (`customer_consents`) and a **materialized current-state projection** (`customer_consent_current`) updated in the same ACID transaction gives `O(1)` lookups on cache misses while preserving full audit history.
2. **Missing policy lifecycle metadata:** Consent definitions need `status` (`DRAFT`, `ACTIVE`, `DEPRECATED`), `effective_from`, `effective_to`, and a cryptographic `notice_sha256` hash so administrators can stage v2 of a disclosure without exposing half-configured copy to live traffic.
3. **Weak integrity on parent-child trees:** Self-referencing `parent_id` foreign keys do not prevent `A -> B -> A` cycles or cross-type mismatches (such as nesting a `marketing` leaf under a `kyc_processing` group).
4. **No idempotency or request correlation:** Mobile retries and flaky networks can submit the same consent form twice. Storing an `idempotency_key` and `source` channel (`ONBOARDING_WEB`, `SETTINGS_APP`, `API`) prevents duplicate audit noise.

### Entity-Relationship Diagram

```mermaid
erDiagram
    consent_types ||--o{ consent_master : classifies
    consent_master ||--o{ consent_master : "parent_id (tree)"
    consent_master ||--o{ consent_master_data_types : covers
    consent_data_types ||--o{ consent_master_data_types : catalogued_in
    consent_master ||--o{ customer_consents : "versioned evidence"
    consent_master ||--o{ customer_consent_current : "active version"

    consent_types {
        bigint id PK
        varchar code UK
        varchar name
        boolean is_active
    }

    consent_master {
        bigint id PK
        varchar code
        int version
        enum status "DRAFT | ACTIVE | DEPRECATED"
        bigint consent_type_id FK
        bigint parent_id FK
        varchar third_party_name
        char notice_sha256
        boolean is_required
        timestamp effective_from
        timestamp effective_to
    }

    consent_data_types {
        bigint id PK
        varchar code UK
        varchar name
    }

    consent_master_data_types {
        bigint consent_master_id PK,FK
        bigint consent_data_type_id PK,FK
    }

    customer_consents {
        bigint id PK
        varchar customer_id
        bigint consent_master_id FK
        enum decision_status "GRANTED | DENIED | WITHDRAWN"
        varchar idempotency_key
        varchar source
        char notice_sha256
        timestamp decided_at
    }

    customer_consent_current {
        varchar customer_id PK
        varchar consent_code PK
        bigint consent_master_id FK
        enum decision_status "GRANTED | DENIED | WITHDRAWN"
        bigint last_event_id FK
        timestamp updated_at
    }
```

### Hardened MySQL 8.0+ DDL Additions

```sql
ALTER TABLE consent_master
    ADD COLUMN status ENUM('DRAFT', 'ACTIVE', 'DEPRECATED') NOT NULL DEFAULT 'DRAFT' AFTER version,
    ADD COLUMN notice_sha256 CHAR(64) NULL AFTER description,
    ADD COLUMN effective_from TIMESTAMP NULL AFTER display_order,
    ADD COLUMN effective_to TIMESTAMP NULL AFTER effective_from,
    ADD KEY idx_consent_master_lookup (consent_type_id, status, is_active, display_order);

ALTER TABLE customer_consents
    ADD COLUMN decision_status ENUM('GRANTED', 'DENIED', 'WITHDRAWN') NOT NULL DEFAULT 'DENIED' AFTER is_consented,
    ADD COLUMN idempotency_key VARCHAR(128) NULL AFTER source,
    ADD COLUMN actor_type ENUM('CUSTOMER', 'ADMIN', 'SYSTEM') NOT NULL DEFAULT 'CUSTOMER' AFTER idempotency_key,
    ADD COLUMN notice_sha256 CHAR(64) NULL AFTER actor_type,
    ADD UNIQUE KEY uq_customer_consents_idempotency (customer_id, idempotency_key),
    ADD KEY idx_customer_consents_lookup (customer_id, consent_master_id, decided_at DESC, id DESC);

CREATE TABLE customer_consent_current (
    customer_id         VARCHAR(191) NOT NULL,
    consent_code        VARCHAR(100) NOT NULL,
    consent_master_id   BIGINT UNSIGNED NOT NULL,
    decision_status     ENUM('GRANTED', 'DENIED', 'WITHDRAWN') NOT NULL,
    last_event_id       BIGINT UNSIGNED NOT NULL,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (customer_id, consent_code),
    CONSTRAINT fk_ccc_master FOREIGN KEY (consent_master_id) REFERENCES consent_master(id),
    CONSTRAINT fk_ccc_event FOREIGN KEY (last_event_id) REFERENCES customer_consents(id)
) ENGINE=InnoDB;
```

---

## 3. Core Architectural Rules

### 1. Expand Groups to Leaf Nodes, Authorize on the Leaf
Suppose a third-party sharing tree groups `all-3rd-party` into `food-services` (`Petpooja`) and `support-services` (`SF`):

* **On write:** When a customer selects `all-3rd-party`, the service expands the node to its **active leaf descendants** (`Petpooja`, `SF`) and records explicit decisions for each leaf inside a single database transaction. If the customer later disables `SF` while keeping `Petpooja`, only `SF` gets a new `WITHDRAWN` event—leaving `Petpooja`'s active grant intact.
* **On read (enforcement):** Before calling a third-party API or processing KYC data, the authorization check queries the **specific leaf consent** for that customer, never just the parent group. Group selection is a UI convenience; leaf state is the permission boundary.

### 2. Version Definitions Instead of Mutating History
If a third party's data scope or purpose changes—for example, `SF` starts requesting `support_history` in addition to `email_address`—do **not** edit the existing `consent_master` row in place. Editing live rows corrupts historical proof. Instead, move every definition through a strict state machine:

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Admin creates v2\n(new copy / data_types)
    DRAFT --> DRAFT: Review & edit mappings
    DRAFT --> ACTIVE: Publish v2\n(freeze text + compute SHA-256)
    ACTIVE --> DEPRECATED: v3 promoted or\nintegration retired
    DEPRECATED --> [*]: Retained in DB for\nregulatory audit window
```

### 3. Make Consent Checks Strictly Fail-Closed
In distributed backend systems, consent evaluation sits on critical paths like checkout, fulfillment, data sync, and outbound webhooks:

* **Fail closed on ambiguity:** Missing, expired, stale-version, or withdrawn consent means **deny**—never fall back to a permissive default.
* **Separate UI state from server enforcement:** Required consents (`is_required = TRUE`) must be validated on the server, not merely locked in the frontend.
* **Data minimization:** Keep KYC documents, government IDs, and actual personal attributes inside your protected KYC and customer vaults. This service stores consent configuration, covered `consent_data_types`, timestamps, and verifiable decision evidence.

---

## 4. Core Runtime Flows

### Flow A: Consent Capture & Parent-to-Leaf Expansion (Write Path)

When a user submits a consent form, the service verifies idempotency, expands any selected group nodes into active leaves, validates required consents, and commits the ledger rows, current-state projection, and outbox event in a **single ACID transaction**.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as Onboarding / Settings UI
    participant API as Consent Capture API
    participant DB as MySQL 8.0+
    participant Cache as Redis
    participant Outbox as Outbox Relay -> Kafka

    User->>UI: Selects "all-3rd-party" + Required KYC
    UI->>API: POST /v1/consents (idempotency_key, selections)
    API->>DB: Check idempotency_key (return cached 200 if duplicate)
    API->>DB: Load active consent_master tree
    API->>API: Expand "all-3rd-party" -> leaves [petpooja, sf]
    API->>API: Validate all is_required leaves are GRANTED

    rect rgb(235, 245, 255)
        Note over API,DB: Single ACID Transaction
        API->>DB: INSERT into customer_consents (kyc, petpooja, sf)
        API->>DB: UPSERT into customer_consent_current (3 rows)
        API->>DB: INSERT into consent_outbox (event payload)
        DB-->>API: COMMIT
    end

    API->>Cache: DEL / Update customer consent keys
    API-->>UI: 200 OK (Consent Receipt + Event IDs)
    Outbox->>DB: Poll unpublished outbox rows
    Outbox->>Outbox: Publish to consent.events.v1
```

---

### Flow B: Low-Latency Runtime Enforcement (Read Path)

Before any backend service shares data with a third party (such as syncing an order to Petpooja), it queries the Consent Evaluation API using the **specific leaf code**. Redis serves hot lookups in single-digit milliseconds, falling back to `customer_consent_current` on a miss.

```mermaid
sequenceDiagram
    autonumber
    participant Caller as Order / Sync Service
    participant Eval as Consent Evaluation API
    participant Cache as Redis
    participant DB as MySQL (Current Projection)
    participant ThirdParty as Petpooja API

    Caller->>Eval: GET /v1/evaluate?customer=C-10482&code=petpooja
    Eval->>Cache: GET consent:C-10482:petpooja

    alt Cache Hit
        Cache-->>Eval: {status: GRANTED, version: 2}
    else Cache Miss
        Eval->>DB: SELECT from customer_consent_current
        DB-->>Eval: Row (or NULL)
        Eval->>Cache: SET with short TTL (e.g., 60s)
    end

    alt status == GRANTED and version meets active policy
        Eval-->>Caller: ALLOW (200)
        Caller->>ThirdParty: Send authorized data fields only
    else DENIED / WITHDRAWN / MISSING / STALE VERSION
        Eval-->>Caller: DENY (403)
        Caller->>Caller: Abort share & log suppression
    end
```

---

### Flow C: Consent Withdrawal & Downstream Revocation

Withdrawing consent must be as effortless as granting it, and processing must stop without undue delay across both internal microservices and external Data Processors. Using the **Transactional Outbox** pattern guarantees that a committed withdrawal is never lost even if Kafka or a third-party webhook is temporarily unreachable.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant API as Consent Service
    participant DB as MySQL + Outbox
    participant Cache as Redis
    participant Kafka as consent.events.v1
    participant Worker as Revocation Worker
    participant SF as SF (Third-Party Processor)

    User->>API: Withdraw consent for "sf"
    API->>DB: TX: Insert WITHDRAWN ledger row + Update current + Insert outbox
    API->>Cache: Immediately evict consent:C-10482:sf
    API-->>User: 200 OK (Withdrawal Confirmed)

    DB->>Kafka: Outbox Relay publishes ConsentWithdrawn(C-10482, sf)
    Kafka->>Worker: Consume event
    Worker->>SF: POST /revocations (suppress/delete C-10482)

    alt Processor acknowledges (2xx)
        SF-->>Worker: 200 OK
        Worker->>DB: Mark processor_ack = COMPLETED
    else Transient failure (5xx / Timeout)
        Worker->>Worker: Exponential backoff + DLQ alert
        Worker->>DB: Mark processor_ack = RETRYING / FAILED
    end
```

---

## 5. Production Hardening & Rollout Checklist

Before promoting your User Consent Service to production, verify these operational guardrails:

* **Cryptographic Proof of Notice (`notice_sha256`):** Store the SHA-256 hash of the rendered disclosure text, language code, and covered data types on both `consent_master` and `customer_consents` so tampering is immediately detectable during audits.
* **Database-Level Tree Integrity:** Pair application validation with a `BEFORE INSERT` / `BEFORE UPDATE` trigger in MySQL 8.0+ (using a `WITH RECURSIVE` CTE) to block self-parents, cycles, and cross-type nesting at the database boundary.
* **Processor Closure Tracking:** Never fire-and-forget revocation webhooks. Track each downstream processor's acknowledgment state (`PENDING`, `IN_PROCESS`, `COMPLETED`, `FAILED`) in a `consent_revocation_acks` table to prove end-to-end compliance closure.
* **Security & Admin Auditing:** Encrypt consent tables at rest (AES-256), enforce TLS 1.2+ in transit, and require MFA and immutable RBAC audit logs for all Compliance Admin Portal actions.
* **Legal Alignment:** Have legal counsel validate disclosure wording, lawful basis, retention windows, and withdrawal SLAs against all applicable privacy and KYC regulations.