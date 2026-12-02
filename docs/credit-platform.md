# Engineering Blog: Designing a Distributed In-House B2B Credit Platform ("PayLater") with Virtual Actors

*How we built a concurrency-safe, ledger-first B2B credit engine capable of handling order financing, FIFO bill settlement, automated risk controls, and ERP reconciliation—without distributed lock nightmares.*

---

## 1. The Business-Tech Problem: Why In-House Credit Breaks at Scale

In B2B commerce, credit ("Buy Now, Pay Later" for merchants and enterprise buyers) is a primary growth driver. However, building an in-house credit platform is fundamentally different from integrating a standard payment gateway. You are no longer just forwarding card tokens—you are operating a **micro-bank**.

As order volume scales, naive CRUD-based credit implementations run into four classic failure modes:

1. **Race Conditions on Credit Limits:** Two concurrent checkout requests for the same buyer read the same `available_balance`, both pass the limit check, and both debit the account—breaching the credit cap.
2. **Ambiguous Payment Allocation:** When a buyer makes a partial lump-sum repayment (or uploads a bulk NEFT/RTGS settlement sheet), deciding which overdue invoices and individual orders get settled first—and handling excess funds—quickly turns into spaghetti logic.
3. **Mutating History vs. Auditability:** Updating a single `balance` column in place makes financial reconciliation and payment reversals nearly impossible. Finance teams need an immutable audit trail.
4. **Operational Rigidity:** Business teams need levers to extend grace dates, grant temporary festive credit boosts that auto-expire, suspend delinquent accounts safely, and reverse erroneous entries within a controlled window.

To solve these cleanly, we designed our **PayLater Credit Platform** in `Payment.Silo` around three core engineering principles:
* **Single-Writer Concurrency via Virtual Actors (Microsoft Orleans)**
* **An Append-Only, Running-Balance Ledger**
* **Deterministic FIFO Settlement with Idempotent External Sync**

---

## 2. High-Level Architecture

Instead of relying on heavy distributed database locks across stateless API pods, every credit account, billing statement, and merchant organization maps to a **Virtual Actor (Grain)** keyed by its domain ID.

```mermaid
flowchart LR
    Client["Admin Portal / Checkout / Buyer App"] --> API["Minimal API Gateway (Payment.Silo)"]
    
    subgraph Orleans["Orleans Actor Cluster (Single-Threaded per Key)"]
        OrgGrain["OrganisationGrain<br/>(Key: org_id)"]
        CreditGrain["PayLaterGrain<br/>(Key: account_id)"]
        BillGrain["BillingStatementGrain<br/>(Key: statement_id)"]
        BulkGrain["BulkSettlementGrain<br/>(Key: batch_code)"]
        SyncGrain["ErpIntegrationGrain"]
    end

    API --> OrgGrain
    API --> CreditGrain
    API --> BillGrain
    API --> BulkGrain

    CreditGrain --> DB[("MySQL Ledger &<br/>Transactional Store")]
    BillGrain --> DB
    OrgGrain --> Scheduler["External Job Scheduler<br/>(Cycle & Expiry Timers)"]
    CreditGrain --> SyncGrain
    SyncGrain --> ERP["External ERP /<br/>Accounting System"]
```

### Why Virtual Actors?
Because Orleans guarantees **single-threaded execution per grain key** (`account_id`), all state-mutating operations for a given credit account—placing an order, settling dues, applying a temporary boost, or reversing a payment—are naturally serialized without manual mutexes or row-level deadlocks across services.

---

## 3. Sample Data Model (Append-Only Ledger First)

Rather than storing a mutable "current balance" field that drifts under load, the source of truth is an **append-only ledger** (`credit_ledger_entries`) paired with statement and order-allocation tables.

| Sample Table | Purpose | Key Sample Columns |
| :--- | :--- | :--- |
| **`credit_accounts`** | Master credit line configuration per organization | `account_id`, `org_id`, `credit_cap`, `billing_cycle_id`, `grace_days`, `is_active`, `activated_at` |
| **`credit_ledger_entries`** | Immutable, append-only financial ledger | `entry_id`, `entry_uuid`, `account_id`, `entry_type` (`CREDIT`/`DEBIT`), `reason_code`, `amount`, `running_balance`, `statement_id`, `reference_code`, `created_at` |
| **`billing_statements`** | Periodic aggregated credit bills | `statement_id`, `statement_number`, `account_id`, `total_due`, `paid_amount`, `statement_status` (`OPEN`/`PARTIAL`/`PAID`/`OVERDUE`), `due_date`, `grace_until` |
| **`credit_order_allocations`** | Order-level debt tracking & FIFO settlement | `allocation_id`, `order_id`, `statement_id`, `billed_amount`, `settled_amount` |
| **`temporary_credit_boosts`** | Time-bound limit increments | `boost_id`, `account_id`, `boost_amount`, `expires_at`, `is_active` |
| **`repayment_batches`** & **`repayment_order_splits`** | Repayment metadata & ERP sync tracking | `repayment_id`, `txn_ref`, `recon_id`, `allocated_amount`, `external_erp_id` |
| **`platform_configs`** | Dynamic feature flags & operational guardrails | `config_key`, `config_value` (e.g., `PAYMENT_REVERSAL_HOURS`, `ALLOW_EXCESS_TO_WALLET`) |

### Entity-Relationship Overview

```mermaid
erDiagram
    billing_cycles ||--o{ credit_accounts : "governs"
    credit_accounts ||--o{ credit_cycle_transitions : "schedules"
    credit_accounts ||--o{ temporary_credit_boosts : "grants"
    credit_accounts ||--o{ billing_statements : "generates"
    credit_accounts ||--o{ credit_ledger_entries : "records"
    billing_statements ||--o{ credit_ledger_entries : "links"
    billing_statements ||--o{ credit_order_allocations : "groups"
    credit_ledger_entries ||--o{ repayment_batches : "traces"
    repayment_batches ||--o{ repayment_order_splits : "splits into"
```

### Complete Sample SQL Schema (MySQL DDL)

Below is the complete anonymized schema powering the credit engine, billing cycles, temporary limit boosts, FIFO order allocations, and bulk settlement workflows:

```sql
-- 1. Billing Cycles (e.g., Weekly, Bi-Weekly, Monthly)
CREATE TABLE billing_cycles (
    cycle_id           INT AUTO_INCREMENT PRIMARY KEY,
    cycle_name         VARCHAR(50)  NOT NULL UNIQUE,
    cron_expression    VARCHAR(100) NOT NULL,
    default_grace_days INT          NOT NULL DEFAULT 0,
    created_at         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Master Credit Accounts (1:1 per Merchant Organization)
CREATE TABLE credit_accounts (
    account_id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    org_id           BIGINT         NOT NULL UNIQUE,
    billing_cycle_id INT            NOT NULL,
    credit_cap       DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    grace_days       INT            NOT NULL DEFAULT 0,
    is_active        BOOLEAN        NOT NULL DEFAULT TRUE,
    is_deleted       BOOLEAN        NOT NULL DEFAULT FALSE,
    activated_at     DATETIME       NULL,
    created_by       VARCHAR(100)   NOT NULL DEFAULT 'system',
    updated_by       VARCHAR(100)   NULL,
    created_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_credit_cycle (billing_cycle_id),
    CONSTRAINT fk_credit_account_cycle FOREIGN KEY (billing_cycle_id) REFERENCES billing_cycles(cycle_id)
);

-- 3. Scheduled Billing Cycle Transitions
CREATE TABLE credit_cycle_transitions (
    transition_id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    account_id             BIGINT       NOT NULL,
    previous_cycle_id      INT          NOT NULL,
    previous_grace_days    INT          NOT NULL,
    new_cycle_id           INT          NOT NULL,
    new_grace_days         INT          NOT NULL,
    effective_date         DATE         NOT NULL,
    transition_status      VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    requested_by           VARCHAR(100) NOT NULL DEFAULT 'System',
    applied_at             DATETIME     NULL,
    created_at             DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_transition_account   FOREIGN KEY (account_id) REFERENCES credit_accounts(account_id),
    CONSTRAINT fk_transition_prev_cyc  FOREIGN KEY (previous_cycle_id) REFERENCES billing_cycles(cycle_id),
    CONSTRAINT fk_transition_new_cyc   FOREIGN KEY (new_cycle_id) REFERENCES billing_cycles(cycle_id)
);

-- 4. Time-Bound Temporary Credit Boosts
CREATE TABLE temporary_credit_boosts (
    boost_id      INT AUTO_INCREMENT PRIMARY KEY,
    org_id        BIGINT         NOT NULL,
    boost_amount  DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    expires_at    DATETIME       NULL,
    is_active     BOOLEAN        NOT NULL DEFAULT TRUE,
    is_deleted    BOOLEAN        NOT NULL DEFAULT FALSE,
    created_by    VARCHAR(100)   NOT NULL DEFAULT 'System',
    updated_by    VARCHAR(100)   NULL,
    created_at    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_boost_org (org_id)
);

-- 5. Periodic Billing Statements
CREATE TABLE billing_statements (
    statement_id     BIGINT AUTO_INCREMENT PRIMARY KEY,
    statement_number VARCHAR(100) NOT NULL UNIQUE,
    account_id       BIGINT       NOT NULL,
    statement_status VARCHAR(50)  NOT NULL, -- OPEN, PARTIAL, PAID, OVERDUE
    cycle_start_date DATE         NOT NULL,
    cycle_end_date   DATE         NOT NULL,
    due_date         DATE         NOT NULL,
    grace_until      DATE         NOT NULL,
    is_active        BOOLEAN      NOT NULL DEFAULT TRUE,
    is_deleted       BOOLEAN      NOT NULL DEFAULT FALSE,
    created_by       VARCHAR(100) NULL,
    updated_by       VARCHAR(100) NULL,
    created_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_statement_account (account_id),
    CONSTRAINT fk_statement_account FOREIGN KEY (account_id) REFERENCES credit_accounts(account_id)
);

-- 6. Immutable Append-Only Credit Ledger
CREATE TABLE credit_ledger_entries (
    entry_id        BIGINT AUTO_INCREMENT PRIMARY KEY,
    entry_uuid      VARCHAR(36)    NOT NULL,
    account_id      BIGINT         NOT NULL,
    statement_id    BIGINT         NULL,
    amount          DECIMAL(12, 2) NOT NULL,
    running_balance DECIMAL(12, 2) NOT NULL,
    entry_type      VARCHAR(10)    NOT NULL DEFAULT 'DEBIT',  -- CREDIT | DEBIT
    reason_code     VARCHAR(30)    NOT NULL DEFAULT 'ORDER',  -- ORDER | PAYMENT | TEMP_LIMIT | PAYMENT_REVERSAL | MANUAL_ADJUSTMENT
    remarks         TEXT           NULL,
    reference_code  VARCHAR(500)   NULL,
    metadata_json   JSON           NULL,
    external_txn_id VARCHAR(100)   NULL,
    payment_date    DATE           NULL,
    created_by      VARCHAR(100)   NOT NULL,
    created_at      DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_ledger_account (account_id),
    INDEX idx_ledger_uuid (entry_uuid),
    CONSTRAINT fk_ledger_account   FOREIGN KEY (account_id) REFERENCES credit_accounts(account_id),
    CONSTRAINT fk_ledger_statement FOREIGN KEY (statement_id) REFERENCES billing_statements(statement_id)
);

-- 7. Order-Level Debt Allocations (FIFO Target Table)
CREATE TABLE credit_order_allocations (
    allocation_id  BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id       BIGINT         NOT NULL UNIQUE,
    statement_id   BIGINT         NULL,
    billed_amount  DECIMAL(15, 2) NOT NULL,
    settled_amount DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    created_at     DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_alloc_statement FOREIGN KEY (statement_id) REFERENCES billing_statements(statement_id)
);

-- 8. Repayment Batches (Gateway, Admin, or Bulk Upload)
CREATE TABLE repayment_batches (
    repayment_id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    statement_id       BIGINT       NULL,
    ledger_entry_id    BIGINT       NULL,
    payment_method_id  INT          NOT NULL,
    payment_method_lbl VARCHAR(100) NOT NULL,
    txn_ref            VARCHAR(100) NOT NULL,
    recon_id           VARCHAR(100) NULL,
    bulk_batch_code    VARCHAR(50)  NULL,
    source_channel     VARCHAR(50)  NULL, -- CUSTOMER | ADMIN | BULK_UPLOAD
    repayment_status   VARCHAR(50)  NOT NULL,
    remark             TEXT         NULL,
    created_by         VARCHAR(100) NOT NULL,
    created_at         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_repayment_statement (statement_id),
    INDEX idx_repayment_ledger (ledger_entry_id),
    CONSTRAINT fk_repay_statement FOREIGN KEY (statement_id) REFERENCES billing_statements(statement_id),
    CONSTRAINT fk_repay_ledger    FOREIGN KEY (ledger_entry_id) REFERENCES credit_ledger_entries(entry_id)
);

-- 9. Order-Level Repayment Splits & ERP Sync Tracking
CREATE TABLE repayment_order_splits (
    split_id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    repayment_id     BIGINT         NOT NULL,
    order_id         BIGINT         NOT NULL,
    allocated_amount DECIMAL(12, 2) NOT NULL,
    external_erp_id  VARCHAR(100)   NULL,
    created_by       VARCHAR(100)   NOT NULL,
    created_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_split_repayment (repayment_id),
    INDEX idx_split_order (order_id),
    CONSTRAINT fk_split_repayment FOREIGN KEY (repayment_id) REFERENCES repayment_batches(repayment_id)
);

-- 10. Bulk Settlement Upload Batches
CREATE TABLE bulk_settlement_batches (
    batch_id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    batch_code       VARCHAR(50)    NOT NULL,
    total_amount     DECIMAL(15, 2) NOT NULL,
    settlement_scope VARCHAR(50)    NOT NULL DEFAULT 'NON_CREDIT', -- CREDIT | NON_CREDIT
    batch_status     VARCHAR(50)    NOT NULL,
    created_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Schema Design Rationale: Why Each Table Exists

Each table in this schema separates a distinct financial or operational concern so that high-frequency checkout debits, periodic billing jobs, and complex multi-order settlements never step on each other:

1. **Configuration & Elastic Limits (`billing_cycles`, `credit_accounts`, `credit_cycle_transitions`, `temporary_credit_boosts`)**
   * **`billing_cycles`** defines reusable statement schedules (`cron_expression`) and default grace windows (`default_grace_days`), decoupling billing rules from individual accounts.
   * **`credit_accounts`** enforces a strict **1:1 mapping** (`org_id UNIQUE`) between a merchant organization and its master credit line (`credit_cap`), while allowing account-level `grace_days` overrides.
   * **`credit_cycle_transitions`** prevents mid-cycle billing corruption. When an admin switches a merchant from Weekly to Monthly billing, the change is staged with an `effective_date` and `transition_status = 'PENDING'` so the current cycle finishes cleanly before the new cycle takes over.
   * **`temporary_credit_boosts`** isolates short-lived festive or seasonal limit increases (`expires_at`) from the permanent `credit_cap`. When the boost expires, the scheduler reclaims unused headroom without altering the account's base underwriting limit.

2. **The Immutable Financial Spine (`credit_ledger_entries`)**
   * Every financial event—order debit (`ORDER`), repayment (`PAYMENT`), temporary boost (`TEMP_LIMIT`), manual credit/debit (`MANUAL_ADJUSTMENT`), or admin reversal (`PAYMENT_REVERSAL`)—appends a new row with a `running_balance`.
   * Storing `entry_uuid`, `reference_code`, and `metadata_json` makes the ledger self-describing: an auditor can reconstruct the exact available credit at any millisecond in history without replaying the entire database.

3. **Statements vs. Order-Level FIFO Debt (`billing_statements`, `credit_order_allocations`)**
   * **`billing_statements`** groups credit usage into discrete billing windows (`cycle_start_date` $\to$ `cycle_end_date`) with explicit `due_date`, `grace_until`, and lifecycle states (`OPEN`, `PARTIAL`, `PAID`, `OVERDUE`).
   * **`credit_order_allocations`** tracks debt at the **individual order level** (`billed_amount` vs. `settled_amount`). Notice that `statement_id` is nullable: when an order is placed mid-cycle, it immediately creates an unbilled allocation (`statement_id IS NULL`), which is later attached to a statement when the billing job runs. This lets buyers settle **even unbilled orders** early and enables deterministic FIFO allocation across both billed and unbilled debt.

4. **Repayments, Splits & ERP Reconciliation (`repayment_batches`, `repayment_order_splits`, `bulk_settlement_batches`)**
   * A single lump-sum payment from a buyer (one row in **`repayment_batches`** with `txn_ref` and `recon_id`) often settles **multiple** orders partially or fully.
   * **`repayment_order_splits`** records the exact `allocated_amount` per `order_id` and stores `external_erp_id` once synced to the external accounting system. Splitting payments this way allows partial ERP sync retries and clean payment reversals (a reversal simply walks the splits for a `repayment_id` and rolls back `settled_amount` on each order).
   * **`bulk_settlement_batches`** tracks asynchronous spreadsheet/bank-statement uploads (`batch_code`, `total_amount`, `batch_status`), tying mass-reconciliation workflows back to `repayment_batches.bulk_batch_code`.

---

## 4. Core Workflows & API Examples

### Workflow A: Order Placement & Credit Debit

When a buyer selects "Pay Later" at checkout, the platform validates the latest `running_balance` from `credit_ledger_entries`, ensures atomic multi-order debit inside a DB transaction, and creates both the ledger entry and order allocation records.

```mermaid
sequenceDiagram
    autonumber
    participant Checkout as Order Checkout
    participant API as POST /paylater/order-placed
    participant Grain as PayLaterGrain (account_id)
    participant DB as MySQL (Transaction)

    Checkout->>API: { creditId: 217, orders: [{ orderId: 936935, amount: 11078.20 }] }
    API->>Grain: OrderPlaced(request)
    Grain->>DB: Begin Transaction
    Grain->>DB: Fetch credit_accounts & latest running_balance
    alt totalAmount > running_balance
        Grain-->>API: 400 Bad Request ("Insufficient credit balance")
    else Sufficient Balance
        loop Each Order
            Grain->>DB: running_balance -= amount
            Grain->>DB: Insert DEBIT (reason: ORDER) into credit_ledger_entries
            Grain->>DB: Insert row into credit_order_allocations
            Grain->>DB: Link ledger entry_id to order record
        end
        Grain->>DB: Commit Transaction
        Grain-->>API: 200 OK [{ orderId, ledgerEntryId, entryUuid }]
    end
```

**Sample API Call:**
```http
POST /api/paylater/order-placed
Content-Type: application/json

{
  "creditId": 217,
  "orders": [
    { "orderId": 936935, "amount": 11078.20 }
  ]
}
```

---

### Workflow B: Deterministic FIFO Settlement & Preview

When a merchant pays ₹15,000 toward an account with multiple unpaid orders, they first want to see **how** the money will be allocated before committing.

We expose a read-only **Settlement Preview** endpoint alongside the execution endpoint. Both follow strict **FIFO (First-In, First-Out)** ordering by `order_created_at ASC, order_id ASC`, excluding cancelled orders.

```mermaid
flowchart TD
    Start["Incoming Payment: ₹15,000"] --> Fetch["Fetch Unpaid Allocations<br/>(Ordered FIFO: Oldest First)"]
    Fetch --> Loop{"Remaining > 0 &<br/>More Orders?"}
    Loop -- Yes --> Alloc["Allocate min(Remaining, OrderDue)<br/>Update settled_amount"]
    Alloc --> Loop
    Loop -- No --> CheckExcess{"Remaining > 0?"}
    CheckExcess -- Yes --> Config{"Config:<br/>ALLOW_EXCESS_TO_WALLET?"}
    Config -- True --> Wallet["Credit Excess to<br/>Merchant Prepaid Wallet"]
    Config -- False --> Done["Record Ledger CREDIT &<br/>Trigger Async ERP Sync"]
    CheckExcess -- No --> Done
    Wallet --> Done
```

**1. Preview Settlement:**
```http
GET /api/paylater/217/settlement-preview?amount=15000
```
**2. Execute Settlement (Customer or Admin):**
```http
POST /api/paylater/settle-dues
Content-Type: application/json

{
  "creditId": 217,
  "amount": 15000.00,
  "walletAmount": 0,
  "paymentMethod": "RAZORPAY",
  "transactionId": "pay_Q8x91Lm2",
  "paymentReconId": "RECON-2026-881"
}
```
Behind the scenes, once the DB transaction commits, `PayLaterGrain` asynchronously fires `ErpIntegrationGrain` to push each `repayment_order_split` to the external accounting/ERP webhook and records the returned `external_erp_id` via `POST /api/paylater/sync-zoho-payment-id` (or equivalent ERP callback).

---

### Workflow C: Temporary Credit Boosts & Scheduled Expiry

During peak seasons, B2B buyers often need a short-term limit bump without permanently altering their risk profile.

```mermaid
sequenceDiagram
    participant Admin as Risk / Finance Admin
    participant API as POST /paylater/templimit/create
    participant Grain as PayLaterGrain
    participant Sched as External Scheduler

    Admin->>API: { customerOrgId: 60563, boostAmount: 50000, expiryDate: "2026-12-15T23:59:59Z" }
    API->>Grain: CreateTempLimit(request, adminEmail)
    Grain->>Grain: Insert temporary_credit_boosts & credit_ledger_entries (+50,000)
    Grain->>Sched: POST /schedule-temp-limit-expiry { boostId, expiryDate }
    Note over Sched: Fires automatically at expiryDate to<br/>reclaim unused boost & deactivate record
```

---

## 5. Complete Operational & Risk Management Toolkit

A credit platform is only as strong as the operational controls available to Risk, Finance, and Support teams. Here is the full suite of management capabilities exposed by `Payment.Silo`:

| Domain | Capability | API Endpoint | Business Problem Solved |
| :--- | :--- | :--- | :--- |
| **Account Lifecycle** | Onboard credit line | `POST /paylater/create` | Provision credit cap, billing cycle, and initial ledger baseline. |
| | Update account & cycle | `PUT /paylater/{id}/update` | Adjust permanent limits or schedule a new billing cycle transition. |
| | Account summary & dues | `GET /paylater/{id}` & `GET /paylater/{creditId}/total-outstanding` | Real-time balance, utilized credit, and available limit lookup. |
| | Filterable audit ledger | `GET /paylater/{id}/ledger` | Paginated ledger filtered by `transactionType`, `reason`, `referenceNo`, `createdBy`, and date range. |
| **Temporary Limits** | Grant / update / revoke boost | `POST /paylater/templimit/create`<br/>`PUT /paylater/{creditId}/templmit/update`<br/>`PUT /paylater/{creditId}/templimit/{tempLimitId}/deactivate` | Seasonal credit elasticity with automated expiry scheduling and instant manual revocation. |
| **Billing & Grace** | Manage billing frequencies | `GET /paylater/billing-frequencies`<br/>`PUT /paylater/billing-frequencies/{frequencyId}/update-graceDays` | Standardize weekly/bi-weekly/monthly cycles and default grace periods. |
| | Inspect statements & orders | `GET /paylater/{id}/bills`<br/>`GET /paylater/bills/{billId}`<br/>`GET /paylater/bills/{billId}/orders` | View active/overdue statements, paid bill history (`get-bill-history`), and unbilled orders (`billId=0`). |
| | Extend grace date | `PUT /paylater/bills/{billId}/grace-date` | Grant targeted payment extensions to key accounts without changing global rules. |
| **Collections & Settlement** | Customer / Admin settlement | `POST /paylater/settle-dues`<br/>`POST /paylater/settle-dues-admin` | Support gateway, cash/NEFT, and hybrid wallet-assisted repayments. |
| | Bulk upload reconciliation | `GET /credit/bulk-payments`<br/>`POST /credit/bulk-payments/{uploadNumber}/confirm`<br/>`POST /credit/bulk-payments/{uploadNumber}/orders/cancel` | Finance teams upload bank statements to settle hundreds of orders in a single batch workflow. |
| | Payment links | `POST /payment-links/generate`<br/>`POST /payment-links/{linkCode}/cancel` | Generate multi-order or credit-dues collection links for WhatsApp/SMS follow-ups. |
| **Corrections & Risk** | Guarded payment reversal | `POST /paylater/reverse-payment` | Reverse erroneous admin settlements (enforces configurable `PAYMENT_REVERSAL` time window, e.g., 48 hrs, and prevents double-reversal). |
| | Manual ledger adjustment | `POST /paylater/manual-adjustment` | Apply audited `CREDIT` or `DEBIT` adjustments with mandatory remarks and effective dates. |
| | Account suspension guard | `PUT /paylater/suspend-customer` | Suspend delinquent orgs; **blocks unsuspension** if `OVERDUE` statements still exist. |
| **ERP Sync** | Sync & inspect transactions | `POST /paylater/sync-bill-payments`<br/>`POST /paylater/sync-zoho-payment-id`<br/>`GET /paylater/transactions/{transactionId}/details` | Replay failed ERP syncs by batch, transaction ID, or order ID, and inspect order-level splits. |

---

## 6. Key Engineering Takeaways

1. **Actor-per-Account Eliminates Lock Contention:** Partitioning credit state by `account_id` in Orleans keeps throughput high across thousands of merchants while guaranteeing strict serializability per merchant.
2. **Never Mutate Financial History:** Every limit change, order debit, repayment, manual adjustment, and reversal appends a row to `credit_ledger_entries` with a deterministic `running_balance`.
3. **Guardrails Belong in Domain Logic, Not Just the UI:** Enforcing rules like *"cannot unsuspend an organization with overdue statements"* and *"admin payment reversals expire after N hours"* inside the grain ensures consistency across APIs, bulk jobs, and admin tools.