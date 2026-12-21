# Engineering Field Notes & Workspace (`tech`)

> **Production postmortems, distributed-systems architecture deep dives, and a full-stack R&D sandbox** by **Shubham Srivastava**.

This repository serves two purposes:
1. **[Production Engineering Field Notes (`docs/`)](./docs/index.md)** — A technical blog (powered by Jekyll & `just-the-docs`) documenting real incidents, scaling bottlenecks, and security redesigns from live production environments.
2. **Full-Stack R&D Sandbox** — A hands-on experimentation workspace spanning Node.js, GraphQL, TypeScript, Python, Redis, Kafka, MongoDB, Service Workers, and browser automation.

---

## Production Engineering Field Notes (`docs/`)

Live at **[kurohashi.github.io/tech](https://kurohashi.github.io/tech)** — every article starts with a real constraint or failure observed in live traffic, traces the root cause, and walks through the production-hardened solution.

| Chronicle | Focus | Key Topics |
| :--- | :--- | :--- |
| **[The Day Our Inventory Sync Ran Out of Prepared Statements](./docs/sql-prep-stmt.md)** | Live Incident | MySQL `max_prepared_stmt_count`, Sequelize ORM limits, Stored Procedures vs. plain SQL batching, IMS → OMS sync |
| **[Scaling Delivery Capacity: Architecture, Data Model, and Redis Design](./docs/scaling-delivery-capacity.md)** | Architecture & Scale | Atomic Redis Lua reservations, sorted date indexes, durable event streams, idempotent async persistence |
| **[Architecting Zero-Trust RBAC & ABAC for B2B Food Logistics](./docs/rbac-abac.md)** | Security & Multi-Tenancy | CWE-285 header-spoofing autopsy, Policy Enforcement Point (PEP), multi-facility cold chains, FEFO write-offs |
| **[Designing a Distributed In-House B2B Credit Platform ("PayLater") with Virtual Actors](./docs/credit-platform.md)** | Distributed Systems | Microsoft Orleans Virtual Actors, append-only running-balance ledger, FIFO bill settlement, ERP sync |
| **[Designing an Enterprise-Grade User Consent Service for Privacy, KYC, and Data Sharing](./docs/enterprise_user_consent_service_architecture.md)** | Privacy & Compliance | MySQL 8.0+, Redis sub-10ms evaluation, transactional outbox, GDPR / CCPA / DPDP Rules 2025 |
| **[Designing a High-Throughput, Multi-Dimensional Coupon Engine in NestJS, MySQL, and Redis](./docs/coupon-engine-architecture-blog.md)** | Commerce & Caching | NestJS CQRS read/write split, proportional line-item allocation, stacking rules, Parquet segmentation, dual-key Redis cache |

---

## Repository Structure

```text
.
├── docs/                        # Jekyll + just-the-docs tech blog & architecture notes
│   ├── _config.yml              # Site metadata, theme, and navigation config
│   ├── index.md                 # Tech blog landing page
│   ├── sql-prep-stmt.md         # MySQL prepared statement exhaustion postmortem
│   ├── scaling-delivery-capacity.md  # Redis capacity reservation architecture
│   ├── rbac-abac.md             # Zero-trust RBAC/ABAC PEP engine design
│   ├── credit-platform.md       # Orleans Virtual Actors B2B credit ledger
│   ├── enterprise_user_consent_service_architecture.md  # Privacy, KYC & outbox consent service
│   └── coupon-engine-architecture-blog.md               # NestJS CQRS coupon & promotion engine
│
├── examples/                    # Multi-language prototypes & proof-of-concepts
│   ├── node/                    # Express, JWT, Argon2, Jira ADF, RudderStack, Excel, crawlers
│   ├── graphql/                 # Apollo Server & Client (JS & TS)
│   ├── js/                      # GA4, Segment, fetch interceptors, tracking utilities
│   ├── ts/                      # TypeScript experiments
│   ├── python/                  # Web crawlers, infinite-scroll scrapers, Django samples
│   ├── html/ & css/             # SheetJS demos, HTML table & layout experiments
│   ├── angular/                 # Angular learning & component samples
│   └── react-native/            # React Native sample project
│
├── apis/                        # Standalone API integrations (e.g., GST lookup)
├── node mail server/            # IMAP listeners & mail webhook experiments
├── upscode_sample/              # Agent & client UI samples
├── serviceWorker.js             # Service worker & offline caching prototype
├── checkSaas.py                 # SaaS domain utility script
└── package.json                 # Node.js dependencies (Redis, KafkaJS, MongoDB, Puppeteer, etc.)
```

---

## Tech Stack & Exploration Areas

- **Backend & Messaging:** Node.js, Express, GraphQL (`@apollo/server`, `graphql-http`), Redis (`ioredis`, `redis`), Kafka (`kafkajs`), WebSockets (`ws`), MongoDB (`mongoose`, `mongodb`)
- **Security & Auth:** JSON Web Tokens (`jsonwebtoken`), `argon2`, `helmet`, `hpp`, RBAC/ABAC policy enforcement
- **Automation & Data:** `puppeteer`, `cheerio`, `node-xlsx`, `jsdom`, Python web crawlers
- **Docs & Publishing:** GitHub Pages, Jekyll, `just-the-docs`, Kramdown, Mermaid diagrams

---

## Previewing the Blog Locally

To preview the `docs/` site locally with Jekyll:

```bash
cd docs
bundle exec jekyll serve
```

Then open `http://localhost:4000/tech/` in your browser.

---

## Connect

- **Author:** Shubham Srivastava
- **LinkedIn:** [linkedin.com/in/shubhsri](https://linkedin.com/in/shubhsri)
- **Blog Home:** [docs/index.md](./docs/index.md)
