---
layout: default
title: Home
nav_order: 1
---

<style>
  .blog-landing {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    line-height: 1.65;
  }

  /* Hero Section */
  .hero-banner {
    background: linear-gradient(135deg, #0b1120 0%, #172554 50%, #064e3b 100%);
    color: #f8fafc;
    border-radius: 16px;
    padding: 3rem 2.5rem 2.5rem;
    margin-bottom: 2.25rem;
    position: relative;
    overflow: hidden;
    box-shadow: 0 22px 45px -15px rgba(11, 17, 32, 0.45);
  }

  .hero-banner::after {
    content: "";
    position: absolute;
    top: -35%;
    right: -10%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(16, 185, 129, 0.06) 55%, transparent 75%);
    pointer-events: none;
  }

  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.12);
    border: 1px solid rgba(56, 189, 248, 0.3);
    padding: 0.35rem 0.85rem;
    border-radius: 999px;
    margin-bottom: 1.2rem;
  }

  .hero-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #10b981;
    box-shadow: 0 0 8px #10b981;
  }

  .hero-banner h1 {
    font-size: 2.3rem;
    font-weight: 800;
    line-height: 1.18;
    margin: 0 0 1rem 0;
    color: #ffffff;
    border: none;
    max-width: 760px;
  }

  .hero-subtitle {
    font-size: 1.06rem;
    color: #cbd5e1;
    max-width: 700px;
    margin: 0 0 1.75rem 0;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.85rem;
    margin-bottom: 2rem;
  }

  .btn-primary-hero {
    display: inline-block;
    background: #38bdf8;
    color: #0f172a !important;
    font-weight: 700;
    font-size: 0.92rem;
    padding: 0.72rem 1.45rem;
    border-radius: 8px;
    text-decoration: none !important;
    transition: transform 0.15s ease, background 0.15s ease;
  }

  .btn-primary-hero:hover {
    background: #7dd3fc;
    transform: translateY(-1px);
  }

  .btn-secondary-hero {
    display: inline-block;
    background: rgba(255, 255, 255, 0.08);
    color: #f8fafc !important;
    font-weight: 600;
    font-size: 0.92rem;
    padding: 0.72rem 1.45rem;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.24);
    text-decoration: none !important;
    transition: background 0.15s ease;
  }

  .btn-secondary-hero:hover {
    background: rgba(255, 255, 255, 0.16);
  }

  .hero-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 1rem;
    padding-top: 1.35rem;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
  }

  .hero-stat-item {
    display: flex;
    flex-direction: column;
  }

  .hero-stat-label {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #94a3b8;
    font-weight: 600;
  }

  .hero-stat-value {
    font-size: 0.95rem;
    font-weight: 700;
    color: #f8fafc;
    margin-top: 0.15rem;
  }

  /* Section Header */
  .section-header {
    margin-bottom: 1.25rem;
  }

  .section-header h2 {
    font-size: 1.48rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0 0 0.3rem 0;
    border: none;
  }

  .section-header p {
    color: #64748b;
    font-size: 0.95rem;
    margin: 0;
  }

  /* Reality Check Grid (Textbook vs Live) */
  .reality-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 1rem;
    margin-bottom: 2.75rem;
  }

  .reality-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .reality-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #0369a1;
  }

  .reality-card h3 {
    font-size: 1rem;
    font-weight: 700;
    margin: 0;
    color: #0f172a;
  }

  .reality-vs {
    font-size: 0.85rem;
    color: #475569;
    margin: 0;
  }

  .reality-vs strong {
    color: #0f172a;
  }

  /* Article Cards */
  .stories-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
    gap: 1.35rem;
    margin-bottom: 2.75rem;
  }

  @media (max-width: 520px) {
    .stories-grid {
      grid-template-columns: 1fr;
    }
  }

  .story-card {
    display: block;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-left: 5px solid #0284c7;
    border-radius: 12px;
    padding: 1.6rem;
    text-decoration: none !important;
    color: inherit !important;
    transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  }

  .story-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px -10px rgba(15, 23, 42, 0.13);
    border-color: #0284c7;
  }

  .story-card.incident {
    border-left-color: #e11d48;
  }

  .story-card.incident:hover {
    border-color: #e11d48;
  }

  .story-card.security {
    border-left-color: #059669;
  }

  .story-card.security:hover {
    border-color: #059669;
  }

  .story-card.fintech {
    border-left-color: #7c3aed;
  }

  .story-card.fintech:hover {
    border-color: #7c3aed;
  }

  .story-card.privacy {
    border-left-color: #d97706;
  }

  .story-card.privacy:hover {
    border-color: #d97706;
  }

  .story-card.commerce {
    border-left-color: #0d9488;
  }

  .story-card.commerce:hover {
    border-color: #0d9488;
  }

  .story-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.7rem;
  }

  .story-badge {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 0.22rem 0.62rem;
    border-radius: 6px;
  }

  .badge-scale {
    background: #e0f2fe;
    color: #0369a1;
  }

  .badge-incident {
    background: #ffe4e6;
    color: #be123c;
  }

  .badge-security {
    background: #d1fae5;
    color: #047857;
  }

  .badge-fintech {
    background: #ede9fe;
    color: #6d28d9;
  }

  .badge-privacy {
    background: #fef3c7;
    color: #b45309;
  }

  .badge-commerce {
    background: #ccfbf1;
    color: #0f766e;
  }

  .story-tag {
    font-size: 0.75rem;
    color: #475569;
    background: #f1f5f9;
    padding: 0.18rem 0.55rem;
    border-radius: 6px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }

  .story-card h3 {
    font-size: 1.24rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0 0 0.55rem 0;
  }

  .story-summary {
    font-size: 0.94rem;
    color: #475569;
    margin: 0 0 1rem 0;
  }

  .story-breakdown {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 0.75rem;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 0.85rem 1rem;
    margin-bottom: 1rem;
  }

  .breakdown-item {
    font-size: 0.82rem;
    color: #334155;
  }

  .breakdown-item strong {
    display: block;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b;
    margin-bottom: 0.15rem;
  }

  .story-cta {
    font-size: 0.88rem;
    font-weight: 700;
    color: #0284c7;
  }

  .story-card.incident .story-cta {
    color: #be123c;
  }

  .story-card.security .story-cta {
    color: #047857;
  }

  .story-card.fintech .story-cta {
    color: #6d28d9;
  }

  .story-card.privacy .story-cta {
    color: #b45309;
  }

  .story-card.commerce .story-cta {
    color: #0f766e;
  }

  /* Playbook Steps */
  .playbook-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    gap: 1rem;
    margin-bottom: 2.75rem;
  }

  .playbook-step {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 1.2rem;
  }

  .step-num {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 800;
    color: #0284c7;
    background: #e0f2fe;
    padding: 0.15rem 0.55rem;
    border-radius: 999px;
    margin-bottom: 0.6rem;
  }

  .playbook-step h3 {
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 0.35rem 0;
  }

  .playbook-step p {
    font-size: 0.84rem;
    color: #475569;
    margin: 0;
  }

  /* Lessons & Philosophy Box */
  .lessons-box {
    background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
    border: 1px solid #cbd5e1;
    border-radius: 14px;
    padding: 1.75rem;
    margin-bottom: 2rem;
  }

  .lessons-box h2 {
    font-size: 1.28rem;
    font-weight: 800;
    margin: 0 0 0.85rem 0;
    color: #0f172a;
    border: none;
  }

  .lessons-list {
    margin: 0;
    padding-left: 1.2rem;
  }

  .lessons-list li {
    font-size: 0.92rem;
    color: #334155;
    margin-bottom: 0.6rem;
  }

  .lessons-list li:last-child {
    margin-bottom: 0;
  }

  .author-strip {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    background: #0f172a;
    color: #e2e8f0;
    border-radius: 12px;
    padding: 1.25rem 1.5rem;
  }

  .author-strip strong {
    color: #ffffff;
    font-size: 0.98rem;
  }

  .author-strip p {
    margin: 0.2rem 0 0 0;
    font-size: 0.85rem;
    color: #94a3b8;
  }

  .author-link {
    display: inline-block;
    background: rgba(56, 189, 248, 0.16);
    color: #38bdf8 !important;
    border: 1px solid rgba(56, 189, 248, 0.35);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 700;
    text-decoration: none !important;
  }

  .author-link:hover {
    background: rgba(56, 189, 248, 0.28);
  }
</style>

<div class="blog-landing">

  <section class="hero-banner">
    <div class="hero-eyebrow">
      <span class="hero-dot"></span>
      Live Production Engineering Field Notes
    </div>
    <h1>When Clean Diagrams Meet Live Production Traffic</h1>
    <p class="hero-subtitle">
      Most engineering blogs stop at the whiteboard. This collection documents what happens <em>after</em> deployment&mdash;when real customer traffic, concurrent checkouts, database connection limits, and multi-tenant edge cases force systems to evolve under pressure.
    </p>
    <div class="hero-actions">
      <a href="#case-studies" class="btn-primary-hero">Explore Production Chronicles &darr;</a>
      <a href="#playbook" class="btn-secondary-hero">How We Debug &amp; Architect</a>
    </div>
    <div class="hero-stats">
      <div class="hero-stat-item">
        <span class="hero-stat-label">Focus</span>
        <span class="hero-stat-value">Live Incidents &amp; Scale</span>
      </div>
      <div class="hero-stat-item">
        <span class="hero-stat-label">Core Stack</span>
        <span class="hero-stat-value">NestJS &middot; .NET Orleans &middot; MySQL &middot; Redis</span>
      </div>
      <div class="hero-stat-item">
        <span class="hero-stat-label">Domains</span>
        <span class="hero-stat-value">OMS / IMS &middot; Logistics &middot; Credit &middot; Privacy &middot; Promos</span>
      </div>
      <div class="hero-stat-item">
        <span class="hero-stat-label">Format</span>
        <span class="hero-stat-value">Autopsies, SQL &amp; Architecture</span>
      </div>
    </div>
  </section>

  <section>
    <div class="section-header">
      <h2>Textbook Assumptions vs. Live Reality</h2>
      <p>Every post in this blog was born from a gap between how a system was supposed to behave and how it actually behaved in production.</p>
    </div>

    <div class="reality-grid">
      <div class="reality-card">
        <span class="reality-label">Database &amp; ORMs</span>
        <h3>"The ORM handles query safety."</h3>
        <p class="reality-vs">
          <strong>In live:</strong> High-frequency sync bursts silently leaked server-side prepared statements until MySQL hit <code>max_prepared_stmt_count</code> and began failing unpredictably.
        </p>
      </div>
      <div class="reality-card">
        <span class="reality-label">Concurrency &amp; Reads</span>
        <h3>"A quick SQL check is fast enough."</h3>
        <p class="reality-vs">
          <strong>In live:</strong> Repeated delivery-date scans and simultaneous checkouts created DB contention and risked overselling warehouse weight and order limits.
        </p>
      </div>
      <div class="reality-card">
        <span class="reality-label">Access Control</span>
        <h3>"Menu permissions secure the app."</h3>
        <p class="reality-vs">
          <strong>In live:</strong> Trusting a client-supplied <code>menuid</code> header without route binding opened a CWE-285 bypass across multi-facility cold-chain operations.
        </p>
      </div>
    </div>
  </section>

  <section id="case-studies">
    <div class="section-header">
      <h2>Featured Production Chronicles</h2>
      <p>Detailed postmortems, architectural pivots, and production-hardened designs from real systems.</p>
    </div>

    <div class="stories-grid">
      <a class="story-card incident" href="{{ '/sql-prep-stmt' | relative_url }}">
        <div class="story-meta">
          <span class="story-badge badge-incident">Live Incident</span>
          <span class="story-tag">MySQL</span>
          <span class="story-tag">Sequelize</span>
          <span class="story-tag">IMS &rarr; OMS</span>
          <span class="story-tag">Plain SQL</span>
        </div>
        <h3>The Day Our Inventory Sync Ran Out of Prepared Statements</h3>
        <p class="story-summary">
          Some bugs throw a clean stack trace; others make the database look "flaky." Follow our three-stage evolution keeping Inventory (IMS) and Order Management (OMS) in sync&mdash;from Sequelize ORM to Stored Procedures to hand-built SQL&mdash;after hitting MySQL's <code>max_prepared_stmt_count</code> ceiling.
        </p>
        <div class="story-breakdown">
          <div class="breakdown-item">
            <strong>Live Symptom</strong>
            Intermittent sync failures during 10-minute sweeps and event bursts
          </div>
          <div class="breakdown-item">
            <strong>Root Cause</strong>
            Prepared statement accumulation across pooled connections
          </div>
          <div class="breakdown-item">
            <strong>Resolution</strong>
            Controlled SQL batching &amp; zero prepared-statement overhead
          </div>
        </div>
        <span class="story-cta">Read the full incident autopsy &rarr;</span>
      </a>

      <a class="story-card" href="{{ '/scaling-delivery-capacity' | relative_url }}">
        <div class="story-meta">
          <span class="story-badge badge-scale">Architecture &amp; Scale</span>
          <span class="story-tag">Redis</span>
          <span class="story-tag">Lua Scripts</span>
          <span class="story-tag">Eventual Persistence</span>
        </div>
        <h3>Scaling Delivery Capacity: Architecture, Data Model, and Redis Design</h3>
        <p class="story-summary">
          A fulfillment center can only accept a finite number of orders and total weight per service date. As traffic grew, repeated delivery-date lookups on the customer path overloaded the database. Here is how we moved hot reads to Redis, made reservations atomic with Lua, and kept the relational DB as the durable source of truth.
        </p>
        <div class="story-breakdown">
          <div class="breakdown-item">
            <strong>Live Bottleneck</strong>
            Multi-date availability scans &amp; concurrent checkout races
          </div>
          <div class="breakdown-item">
            <strong>Key Mechanism</strong>
            Atomic Redis Lua check-and-increment + durable event stream
          </div>
          <div class="breakdown-item">
            <strong>Resilience</strong>
            Idempotent worker persistence &amp; full cache rebuild path
          </div>
        </div>
        <span class="story-cta">Explore the Redis &amp; data architecture &rarr;</span>
      </a>

      <a class="story-card security" href="{{ '/rbac-abac' | relative_url }}">
        <div class="story-meta">
          <span class="story-badge badge-security">Security &amp; Multi-Tenancy</span>
          <span class="story-tag">RBAC / ABAC</span>
          <span class="story-tag">CWE-285</span>
          <span class="story-tag">PEP Engine</span>
        </div>
        <h3>Architecting Zero-Trust RBAC &amp; ABAC for B2B Food Logistics</h3>
        <p class="story-summary">
          In B2B food &amp; beverage supply chains, authorization protects physical cold-chain handoffs, perishable write-offs, and multi-tenant seller payouts. We audited a legacy menu-driven model, exposed critical header-spoofing and client-side check flaws, and built a high-throughput attribute-aware Policy Enforcement Point (PEP).
        </p>
        <div class="story-breakdown">
          <div class="breakdown-item">
            <strong>Vulnerability Found</strong>
            Client-supplied <code>menuid</code> spoofing (CWE-285) &amp; unguarded mutations
          </div>
          <div class="breakdown-item">
            <strong>Domain Scope</strong>
            Multi-facility RDCs, FEFO write-offs, &amp; seller isolation
          </div>
          <div class="breakdown-item">
            <strong>Architecture</strong>
            Route-bound RBAC + attribute-evaluated ABAC policies
          </div>
        </div>
        <span class="story-cta">Dive into the zero-trust design &rarr;</span>
      </a>

      <a class="story-card fintech" href="{{ '/credit-platform' | relative_url }}">
        <div class="story-meta">
          <span class="story-badge badge-fintech">Distributed Systems</span>
          <span class="story-tag">Microsoft Orleans</span>
          <span class="story-tag">Virtual Actors</span>
          <span class="story-tag">Append-Only Ledger</span>
          <span class="story-tag">FIFO Settlement</span>
        </div>
        <h3>Designing a Distributed In-House B2B Credit Platform ("PayLater") with Virtual Actors</h3>
        <p class="story-summary">
          Operating an in-house B2B credit platform means acting like a micro-bank&mdash;where concurrent checkouts can breach credit caps and mutable balances break financial reconciliation. Here is how we built a concurrency-safe, ledger-first credit engine using Microsoft Orleans Virtual Actors, FIFO bill settlement, and automated ERP sync.
        </p>
        <div class="story-breakdown">
          <div class="breakdown-item">
            <strong>Live Challenge</strong>
            Concurrent checkout limit races &amp; ambiguous partial repayments
          </div>
          <div class="breakdown-item">
            <strong>Key Mechanism</strong>
            Single-writer Orleans grains + append-only running-balance ledger
          </div>
          <div class="breakdown-item">
            <strong>Operations</strong>
            Deterministic FIFO settlement, temporary boosts &amp; ERP sync
          </div>
        </div>
        <span class="story-cta">Explore the credit platform architecture &rarr;</span>
      </a>

      <a class="story-card privacy" href="{{ '/enterprise_user_consent_service_architecture' | relative_url }}">
        <div class="story-meta">
          <span class="story-badge badge-privacy">Privacy &amp; Compliance</span>
          <span class="story-tag">MySQL 8.0+</span>
          <span class="story-tag">Redis</span>
          <span class="story-tag">Transactional Outbox</span>
          <span class="story-tag">GDPR / DPDP</span>
        </div>
        <h3>Designing an Enterprise-Grade User Consent Service for Privacy, KYC, and Data Sharing</h3>
        <p class="story-summary">
          Capturing consent is only half the problem under GDPR, CCPA, and India's DPDP Rules 2025. When customers toggle third-party data sharing or withdraw consent, naive boolean flags break auditability and downstream revocation. Here is how we designed a three-plane consent platform with versioned trees, an append-only ledger, sub-10ms Redis evaluation, and a transactional outbox.
        </p>
        <div class="story-breakdown">
          <div class="breakdown-item">
            <strong>Live Challenge</strong>
            Slow ledger lookups, policy tree integrity &amp; mobile retry duplicates
          </div>
          <div class="breakdown-item">
            <strong>Key Mechanism</strong>
            Append-only ledger + materialized current-state projection &amp; Redis
          </div>
          <div class="breakdown-item">
            <strong>Event Plane</strong>
            Transactional outbox to Kafka / SNS-SQS for KYC &amp; webhook revocation
          </div>
        </div>
        <span class="story-cta">Read the consent architecture &rarr;</span>
      </a>

      <a class="story-card commerce" href="{{ '/coupon-engine-architecture-blog' | relative_url }}">
        <div class="story-meta">
          <span class="story-badge badge-commerce">Commerce &amp; Caching</span>
          <span class="story-tag">NestJS</span>
          <span class="story-tag">CQRS</span>
          <span class="story-tag">MySQL</span>
          <span class="story-tag">Redis</span>
          <span class="story-tag">Parquet</span>
        </div>
        <h3>Designing a High-Throughput, Multi-Dimensional Coupon Engine in NestJS, MySQL, and Redis</h3>
        <p class="story-summary">
          In multi-region B2B commerce, a coupon engine quickly becomes a multi-dimensional constraint-satisfaction and distributed caching problem. Here is how we built <code>promotions-engine</code> with CQRS read/write separation, proportional line-item discount allocation, sequential stacking rules, Parquet-backed dynamic segmentation, and dual-key Redis prewarming.
        </p>
        <div class="story-breakdown">
          <div class="breakdown-item">
            <strong>Live Challenge</strong>
            Multi-dimensional eligibility, rounding drift &amp; browse-path latency
          </div>
          <div class="breakdown-item">
            <strong>Key Mechanism</strong>
            CQRS read/write split, proportional allocation &amp; dual-key Redis cache
          </div>
          <div class="breakdown-item">
            <strong>Segmentation</strong>
            Cloud CRM &rarr; Azure Parquet (<code>hyparquet</code>) &rarr; MySQL sync
          </div>
        </div>
        <span class="story-cta">Read the coupon engine deep dive &rarr;</span>
      </a>
    </div>
  </section>

  <section id="playbook">
    <div class="section-header">
      <h2>How Every Field Note Is Written</h2>
      <p>No hand-waving&mdash;each article follows the real lifecycle of diagnosing and fixing a live production issue.</p>
    </div>

    <div class="playbook-grid">
      <div class="playbook-step">
        <span class="step-num">01 / SYMPTOM</span>
        <h3>What Broke in Live</h3>
        <p>The exact error, latency spike, or security audit finding that triggered the investigation.</p>
      </div>
      <div class="playbook-step">
        <span class="step-num">02 / AUTOPSY</span>
        <h3>Why It Happened</h3>
        <p>Tracing query behavior, concurrency races, and hidden infrastructure limits under load.</p>
      </div>
      <div class="playbook-step">
        <span class="step-num">03 / TRADE-OFFS</span>
        <h3>Evaluating Options</h3>
        <p>Comparing pragmatic alternatives&mdash;including why conventional "best practices" sometimes fail.</p>
      </div>
      <div class="playbook-step">
        <span class="step-num">04 / HARDENING</span>
        <h3>Production Rollout</h3>
        <p>Idempotency, reconciliation, observability, and recovery paths that survive real traffic.</p>
      </div>
    </div>
  </section>

  <section class="lessons-box">
    <h2>Hard-Won Principles Across These Incidents</h2>
    <ul class="lessons-list">
      <li><strong>Availability estimates are not reservations:</strong> Reading capacity in Redis is fast, but checkout must still validate and claim capacity atomically.</li>
      <li><strong>Abstractions leak at scale:</strong> ORMs and prepared statements simplify day-one development, yet can exhaust database-wide limits under sustained sync traffic.</li>
      <li><strong>Never authorize against client hints:</strong> Permissions must be bound to the server-resolved route, HTTP method, and resource attributes&mdash;never UI menu IDs.</li>
      <li><strong>Design for recovery from day one:</strong> Caches expire, workers lag, and events duplicate; idempotent persistence and deterministic rebuilds keep data trustworthy.</li>
    </ul>
  </section>

  <div class="author-strip">
    <div>
      <strong>Written by Shubham Srivastava</strong>
      <p>Engineering notes from building and scaling live backend, logistics, and distributed systems.</p>
    </div>
    <a class="author-link" href="https://linkedin.com/in/shubhsri" target="_blank" rel="noopener noreferrer">Chat on LinkedIn</a>
  </div>

</div>
