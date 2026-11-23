# 🏡 Experience Stays

> **Multi-Vertical Hospitality Marketplace & Property Management System**  
> A high-performance, enterprise-grade accommodation platform built for India with global marketplace engineering standards.

---

## 🌟 Overview

**Experience Stays** is a modern accommodation and stay-management ecosystem. Inspired by global platforms like Airbnb, it introduces localized trust vectors, domestic tax compliance (Section 194-O TDS & GST), and property-scoped co-hosting for India’s rapidly growing travel economy.

The platform architecture natively supports **three interconnected marketplace verticals**:

```
+--------------------------------------------------------------------------------------------------+
|                                    EXPERIENCE STAYS ECOSYSTEM                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   [VERTICAL 1: SHORT-STAYS & PMS]       [VERTICAL 2: OTA CHANNEL MGR]     [VERTICAL 3: LONG-TERM] |
|   - 1 to 30 night duration caps         - Two-way rate & inventory sync    - 11-month lease rules |
|   - 10% platform commission             - External Airbnb/Agoda webhooks   - Digital tenant KYC   |
|   - Checkout-date host payouts          - Unified multi-calendar view      - Monthly rent billing |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 🚀 Key Highlights & Architectural Guardrails

* **Indian Rupee (INR) Integer Ledger:** All monetary values are modeled in integer Indian **Paise** (`BIGINT` in PostgreSQL) to eliminate floating-point arithmetic errors.
* **Checkout-Date Payout Initiation:** Host payouts are automatically initiated on the guest checkout date, eliminating cancellation disputes and guaranteeing stay fulfillment.
* **Property-Scoped Co-Hosting:** Hosts can delegate operational duties (`CAN_MANAGE_CALENDAR`, `CAN_MANAGE_PHOTOS`, `CAN_MESSAGE_GUESTS`). Co-hosts are **strictly prohibited** from viewing host bank accounts, PAN/GSTIN, or payout ledgers.
* **Double-Blind Reviews:** 14-day simultaneous review reveal model prevents retaliatory feedback.
* **Automated Workflow Regression Testing:** Reusable end-to-end regression scripts preserve approved feature behaviors across AI-assisted development cycles.

---

## 👥 Platform Personas & Roles

| Persona | Primary Capabilities | Permission Boundaries |
|---|---|---|
| 🧳 **Guest** | Explore properties, map discovery, instant checkout, wishlist, trip messaging, verified reviews. | Strictly isolated from Host, Co-Host, and Admin dashboards. |
| 🏡 **Host** | Listing creation, multi-unit calendar, dynamic pricing overrides, co-host delegation, payout ledger. | Full ownership of owned properties and financial banking setups. |
| 🤝 **Co-Host** | Check-in coordination, calendar blackout management, guest messaging on delegated properties. | **Zero financial access.** Cannot view Host PAN, bank account, or payout records. |
| 🛡️ **Super Admin** | Physical listing verification, dispute arbitration, commission configuration, audit log inspection. | Maker-checker dual authorization for financial balance adjustments. |

---

## 🛠️ Technology Stack

| Layer | Technology | Role & Purpose |
|---|---|---|
| **Frontend** | **Next.js 14.2 (App Router)** | High-performance React 18 with Server-Side Rendering (SSR) & SEO optimization. |
| **Backend** | **NestJS 10.3** | Modular enterprise TypeScript REST API with dependency injection & OpenAPI. |
| **Database** | **PostgreSQL 16** | Relational database with `pgcrypto` (UUIDs) & `btree_gist` (exclusion locks). |
| **ORM** | **Prisma 6.x** | Type-safe declarative schema modeling and versioned SQL migrations. |
| **Cache & Queue** | **Redis 7 & BullMQ** | In-memory distributed locking, rate limiting, and asynchronous job queues. |
| **Styling** | **Tailwind CSS** | Accessible design tokens adhering to WCAG 2.2 AA contrast standards. |
| **Monorepo** | **pnpm Workspaces** | Strict, non-flat dependency trees preventing phantom imports. |
| **Testing** | **Vitest, Supertest, Playwright** | Full testing pyramid (Unit, API Integration, and Headless Browser E2E). |

---

## 📁 Repository & Monorepo Structure

```text
experiencestays/
├── apps/
│   ├── web/                     # Next.js 14.2 App Router Frontend Application
│   │   ├── src/app/             # Pages, layouts, error boundaries, loading skeletons
│   │   ├── src/components/      # Reusable accessible UI components (Tailwind + Radix)
│   │   └── tailwind.config.ts   # Design tokens from UI_Guid.md
│   │
│   └── api/                     # NestJS 10.3 REST API Backend Application
│       ├── src/common/          # Global pipes, interceptors, filters, guards
│       ├── src/modules/         # Domain modules (auth, rbac, users, health)
│       └── src/main.ts          # Application bootstrap with Helmet & CORS
│
├── packages/
│   ├── database/                # Centralized Prisma schema, migrations & PrismaClient
│   └── types/                   # Shared platform-agnostic TypeScript contracts
│
├── workflow-scripts/            # Feature Workflow Automation & Regression Testing System
│   ├── README.md                # Regression system protocol & Hinglish defect reporting
│   ├── WORKFLOW_TEMPLATE.md     # Mandatory 27-section workflow specification template
│   └── WORKFLOW_REGISTRY.md     # Central feature index & verification status ledger
│
├── docs/                        # Complete project specifications & architecture manuals
│   ├── phases/                  # Structured Feature Phase Documentation System
│   ├── changelogs/              # Automatic daily prompt & activity history logs
│   ├── TECH_STACK.md            # Authoritative technology decisions
│   ├── Database_Schema.md       # Complete 3NF relational PostgreSQL schema
│   └── API_Specification.md     # Standardized REST endpoint specifications & envelopes
│
└── skills/                      # Master engineering rulebooks
    ├── CODING_STANDARD.md       # TypeScript standards & file modularity limits (<500 lines)
    ├── SECURITY_GUIDELINES.md   # OWASP Top 10, Argon2id, CSPRNG OTP, IDOR defenses
    ├── Testing_Guidelines.md    # Multi-tier testing pyramid & quality gates
    └── UI_Guid.md               # Design tokens, 44px mobile touch targets, color scales
```

---

## ⚡ Quickstart & Local Development

### 1. Prerequisites
* **Node.js:** `v20.x LTS` or higher
* **pnpm:** `v9.x` (`npm install -g pnpm`)
* **Docker Desktop:** For running local PostgreSQL and Redis containers

### 2. Installation
Clone the repository and install workspace dependencies:
```bash
git clone https://github.com/girish7070/experience-stays.git
cd experience-stays
pnpm install
```

### 3. Environment Configuration
Copy the sanitized environment template:
```bash
cp .env.example .env
```

### 4. Start Local Infrastructure (Docker)
Start PostgreSQL 16 and Redis 7:
```bash
pnpm docker:up
```

### 5. Generate Database Client & Build Types
```bash
pnpm --filter @experiencestays/types build
pnpm --filter @experiencestays/database build
```

### 6. Start Development Servers
Run frontend and backend simultaneously in parallel:
```bash
pnpm dev
```
* **Frontend Application:** [http://localhost:3000](http://localhost:3000)
* **Backend REST API:** [http://localhost:4000/api/v1](http://localhost:4000/api/v1)
* **API Health Probe:** [http://localhost:4000/api/v1/health](http://localhost:4000/api/v1/health)

---

## 🧪 Quality Gates & Verification

```bash
# Run strict TypeScript compilation check across all packages
pnpm typecheck

# Build both frontend and backend production bundles
pnpm build

# Run code formatting check
pnpm format:check
```

---

## 🔒 Security & Compliance Standards

* **Password Security:** Argon2id with memory cost >= 65536 KiB, time cost >= 3 iterations, 4 parallelism threads.
* **OTP Authentication:** CSPRNG 6-digit tokens, 120-second TTL, maximum 3 verification attempts.
* **Token Dual-Lifecycle:** 15-minute stateless JWT access token + 7-day stateful rotating refresh token family.
* **Data Privacy:** Full architectural alignment with the **Digital Personal Data Protection (DPDP) Act, 2023** and CERT-In cybersecurity log retention directives.
* **PCI-DSS Scope Limitation:** Razorpay hosted checkout ensures zero raw cardholder data enters or touches application servers.

---

## 📄 License & Attribution

Copyright © 2026 Experience Stays. All rights reserved.  
Built with pride for the Indian hospitality and stay ecosystem.
