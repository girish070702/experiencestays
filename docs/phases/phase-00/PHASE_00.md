# EXPERIENCE STAYS — PHASE 00 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 00: Project Scaffolding, Monorepo Workspace & Developer Tooling  
**File Identifier:** PHASE_00.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-00/PHASE_00.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER  
**Author / Architect:** Senior Software Architect, Monorepo Infrastructure Specialist, DevSecOps Architect, & QA Lead  
**Created Date:** 2026-11-23  
**Last Updated:** 2026-11-23  

---

## TABLE OF CONTENTS
1. [Phase Metadata](#1-phase-metadata)
2. [Executive Summary](#2-executive-summary)
3. [Product Context & Multi-Vertical Vision](#3-product-context--multi-vertical-vision)
4. [Phase Objectives](#4-phase-objectives)
5. [Current Repository Audit](#5-current-repository-audit)
6. [Architecture & Workspace Design](#6-architecture--workspace-design)
7. [Target Monorepo File & Folder Structure](#7-target-monorepo-file--folder-structure)
8. [Scope Definition (In-Scope Boundary)](#8-scope-definition-in-scope-boundary)
9. [Out-of-Scope Items](#9-out-of-scope-items)
10. [Workstreams Detailed Breakdown](#10-workstreams-detailed-breakdown)
    * [Workstream A: Root Workspace & Package Management (`pnpm`)](#workstream-a-root-workspace--package-management-pnpm)
    * [Workstream B: Backend Application Scaffolding (`apps/api`)](#workstream-b-backend-application-scaffolding-appsapi)
    * [Workstream C: Frontend Application Scaffolding (`apps/web`)](#workstream-c-frontend-application-scaffolding-appsweb)
    * [Workstream D: Database Package Scaffolding (`packages/database`)](#workstream-d-database-package-scaffolding-packagesdatabase)
    * [Workstream E: Shared Contracts Package (`packages/types`)](#workstream-e-shared-contracts-package-packagestypes)
    * [Workstream F: Local Docker Development Harness](#workstream-f-local-docker-development-harness)
    * [Workstream G: Code Quality, Linters & Git Hooks](#workstream-g-code-quality-linters--git-hooks)
    * [Workstream H: Root Scripts & Developer Automation](#workstream-h-root-scripts--developer-automation)
    * [Workstream I: Test Runner Configuration](#workstream-i-test-runner-configuration)
    * [Workstream J: Environment Configuration & Secrets Management](#workstream-j-environment-configuration--secrets-management)
11. [Functional Requirements](#11-functional-requirements)
12. [Non-Functional Requirements](#12-non-functional-requirements)
13. [Roles & Security Scaffolding Readiness](#13-roles--security-scaffolding-readiness)
14. [Database Scaffolding Requirements](#14-database-scaffolding-requirements)
15. [API Scaffolding Requirements](#15-api-scaffolding-requirements)
16. [Frontend Scaffolding Requirements](#16-frontend-scaffolding-requirements)
17. [Backend Scaffolding Requirements](#17-backend-scaffolding-requirements)
18. [Security & Environment Scaffolding](#18-security--environment-scaffolding)
19. [Third-Party Integration Stubs & Boundaries](#19-third-party-integration-stubs--boundaries)
20. [Testing Infrastructure Scaffolding](#20-testing-infrastructure-scaffolding)
21. [Logging & Observability Scaffolding](#21-logging--observability-scaffolding)
22. [Implementation Sequence & Task Breakdown](#22-implementation-sequence--task-breakdown)
23. [Dependencies, Prerequisites & Blockers](#23-dependencies-prerequisites--blockers)
24. [Complete Expected File Manifest](#24-complete-expected-file-manifest)
25. [Verifiable Acceptance Criteria](#25-verifiable-acceptance-criteria)
26. [Verification Plan & Quality Gates](#26-verification-plan--quality-gates)
27. [Risk Assessment & Mitigation Strategies](#27-risk-assessment--mitigation-strategies)
28. [Confirmed Requirements](#28-confirmed-requirements)
29. [Derived Requirements](#29-derived-requirements)
30. [Recommendations](#30-recommendations)
31. [Open Decisions & Pending Questions](#31-open-decisions--pending-questions)
32. [Future Horizon & Multi-Vertical Extensibility](#32-future-horizon--multi-vertical-extensibility)
33. [Phase Sign-Off & Completion Checklist](#33-phase-sign-off--completion-checklist)

---

## 1. PHASE METADATA
* **Phase Number:** `Phase 00` (`phase-00`)
* **Phase Title:** Project Scaffolding, Monorepo Workspace & Developer Tooling
* **Lead System Architect:** Senior Full-Stack & DevSecOps Solutions Architect
* **Target Environment:** Local Developer Workstation & Hostinger Linux KVM VPS (Ubuntu 24.04 LTS)
* **Estimated Implementation Tasks:** 8 Structured Tasks (`TASK-00-01` through `TASK-00-08`)
* **Preceding Phase:** None (Genesis Milestone)
* **Successor Phase:** `Phase 01 — Project Foundation & Secure Core Setup` (Prisma Models, RBAC Guards, JWT & Envelopes)

---

## 2. EXECUTIVE SUMMARY

Before writing application business logic, generating complex database migrations, or authoring user interfaces, any high-scale, enterprise-grade software platform requires an unshakeable, reproducible, and standardized **development environment, directory scaffolding, and toolchain infrastructure**.

**Phase 00** establishes this foundational scaffolding for **Experience Stays**.

The current state of the repository contains exhaustive, high-fidelity architectural specifications (`PRD.md`, `TECH_STACK.md`, `Database_Schema.md`, `API_Specification.md`, `CODING_STANDARD.md`, `SECURITY_GUIDELINES.md`, `Testing_Guidelines.md`, `UI_Guid.md`, `workflow-scripts/`). However, the actual application source code, package configurations, runtime shells, and compiler setups have **not yet been instantiated**.

Phase 00 solves this by scaffolding the entire project workspace according to the approved technology stack:
1. **pnpm Workspace Configuration:** Strict monorepo setup linking `apps/web`, `apps/api`, `packages/database`, and `packages/types` via the `"workspace:*"` protocol.
2. **Backend Application Shell (`apps/api`):** NestJS 10.3 on Node.js 20 LTS with strict TypeScript compiler options, Nest CLI configuration, and basic health probe controller.
3. **Frontend Application Shell (`apps/web`):** Next.js 14.2 App Router on React 18.3 with Tailwind CSS, design tokens from `UI_Guid.md`, PostCSS, and root layout shell.
4. **Database Package Shell (`packages/database`):** Standalone package configuring Prisma ORM, PostgreSQL connection strings, and PrismaClient exports.
5. **Shared Contracts Package (`packages/types`):** Pure TypeScript contract package for cross-application type sharing with zero circular dependencies.
6. **Local Docker Dev Harness:** `docker-compose.yml` orchestrating PostgreSQL 16 (port 5432) and Redis 7 (port 6379) with persistent volumes.
7. **Developer Tooling & Quality Pipeline:** Root TypeScript compiler baseline (`tsconfig.base.json`), ESLint flat config, Prettier, Husky pre-commit hooks, and `lint-staged`.
8. **Automated Root Scripts:** Centralized developer commands for build, dev, lint, format, typecheck, and test across all monorepo packages.

**Phase 00 strictly excludes application features, complex schemas, auth logic, or production database migrations.** Its sole purpose is to provide the pristine physical folder structure, configuration files, and build pipelines required for Phase 01 to commence smoothly.

---

## 3. PRODUCT CONTEXT & MULTI-VERTICAL VISION

Experience Stays is a high-volume accommodation marketplace built for the Indian market while engineered to meet global architectural standards. The platform is designed to scale across three distinct marketplace verticals:
* **Vertical 1 (Phase 1 Baseline):** Short-Stay Marketplace & Property Management System (1–30 night duration caps `[BR-01]`, 10% commission `[BR-02]`, checkout-date payouts `[BR-03]`, and instant booking locks).
* **Vertical 2 (Future Phase 2):** OTA / Channel Manager (External two-way reservation and rate synchronization).
* **Vertical 3 (Future Phase 3):** Long-Term Rental Marketplace (Mandatory 11-month minimum tenancy agreements).

To support this multi-vertical vision without creating spaghetti code or duplicating data contracts:
* The frontend (`apps/web`) and backend (`apps/api`) must share identical data types, DTO contracts, and enums from a centralized package (`packages/types`).
* The database package (`packages/database`) must act as a single source of truth for PostgreSQL relational schemas and migrations.
* The tooling must enforce strict boundary separation: frontend never imports backend code, backend never imports UI code, and packages remain modular and testable.

---

## 4. PHASE OBJECTIVES

Phase 00 delivers 8 measurable scaffolding objectives:
1. **Monorepo Scaffolding:** Create the root workspace configuration (`pnpm-workspace.yaml`, `package.json`) linking all apps and packages.
2. **TypeScript Compilation Baseline:** Establish strict, unified TypeScript compiler options (`tsconfig.base.json`) preventing `any`, null pointer exceptions, and unchecked index accesses.
3. **Backend Skeleton Bootstrapping:** Initialize `apps/api` with NestJS 10.3, enabling fast dev mode (`pnpm dev:api`) and clean build (`pnpm build:api`).
4. **Frontend Skeleton Bootstrapping:** Initialize `apps/web` with Next.js 14.2 App Router, Tailwind CSS design tokens, enabling fast dev mode (`pnpm dev:web`) and clean build (`pnpm build:web`).
5. **Database Package Scaffolding:** Initialize `packages/database` with Prisma 5.x/6.x, `schema.prisma` datasource configuration, and PrismaClient singleton export.
6. **Shared Types Scaffolding:** Initialize `packages/types` with foundational shared contracts (`api-response.types.ts`, `enums.ts`).
7. **Docker Compose Dev Infrastructure:** Provide a deterministic local dev harness for PostgreSQL 16 and Redis 7 with healthchecks.
8. **Code Quality & Git Hooks:** Enforce Prettier, ESLint, and Husky pre-commit hooks executing `lint-staged` on staged git files.

---

## 5. CURRENT REPOSITORY AUDIT

An audit of `d:\experiencestays` confirms:
* **Documentation & Governance:** 100% complete and authoritative (`PRD.md`, `TECH_STACK.md`, `Database_Schema.md`, `API_Specification.md`, `CODING_STANDARD.md`, `SECURITY_GUIDELINES.md`, `Testing_Guidelines.md`, `UI_Guid.md`, `docs/phases/`, `docs/changelogs/`, `workflow-scripts/`).
* **Source Code Status:** Zero application files exist. No `package.json`, no `tsconfig.json`, no `apps/`, no `packages/`, no `docker-compose.yml`.
* **Conclusion:** The project is in the perfect state for Phase 00 monorepo scaffolding.

---

## 6. ARCHITECTURE & WORKSPACE DESIGN

Per `skills/CODING_STANDARD.md` Section 7 and `docs/TECH_STACK.md` Section 19:
* **Package Manager:** `pnpm` (v9.x). Selected for strict, non-flat dependency resolution preventing "phantom dependencies" and maximizing disk efficiency via global content-addressable storage.
* **Workspace Isolation:** Code is partitioned into `apps/` (runnable applications) and `packages/` (reusable internal libraries).
* **Dependency Direction:** Unidirectional dependency flow:
  ```text
  apps/web  ───► packages/types
  apps/web  ───► packages/ui (optional)
  apps/api  ───► packages/types
  apps/api  ───► packages/database
  packages/database ───► packages/types
  ```
  *Rule:* Packages must NEVER depend on `apps/`. Applications must NEVER cross-import each other.

---

## 7. TARGET MONOREPO FILE & FOLDER STRUCTURE

Phase 00 will establish the following comprehensive file and folder layout:

```text
experiencestays/
│
├── .husky/                               # Git pre-commit hooks
│   └── pre-commit                        # Executes lint-staged on commit
│
├── apps/
│   ├── web/                              # Next.js 14.2+ App Router (Frontend)
│   │   ├── public/                       # Static public assets (favicon, brand assets)
│   │   ├── src/
│   │   │   ├── app/                      # App router directory
│   │   │   │   ├── favicon.ico
│   │   │   │   ├── globals.css           # Tailwind directives & CSS design tokens
│   │   │   │   ├── layout.tsx            # Global HTML root layout shell
│   │   │   │   ├── page.tsx              # Minimal placeholder home view
│   │   │   │   ├── error.tsx             # Global error boundary shell
│   │   │   │   ├── loading.tsx           # Global loading skeleton shell
│   │   │   │   └── not-found.tsx         # Global 404 page shell
│   │   │   ├── components/               # Reusable UI components folder
│   │   │   │   └── ui/                   # Primitive design system components
│   │   │   ├── hooks/                    # Reusable React hooks folder
│   │   │   ├── lib/                      # Client utilities & env schema
│   │   │   │   └── env.ts                # Client/Server Zod env validator
│   │   │   └── providers/                # React context providers folder
│   │   │       └── query-provider.tsx    # TanStack Query client wrapper
│   │   ├── next.config.mjs               # Next.js build & security headers config
│   │   ├── package.json                  # Next.js package descriptor
│   │   ├── postcss.config.mjs            # PostCSS configuration
│   │   ├── tailwind.config.ts            # Tailwind CSS tokens from UI_Guid.md
│   │   └── tsconfig.json                 # Next.js TypeScript compiler config
│   │
│   └── api/                              # NestJS 10.3+ REST API (Backend)
│       ├── src/
│       │   ├── common/                   # Shared backend utilities, filters & guards
│       │   │   ├── decorators/           # Custom decorators placeholder
│       │   │   ├── filters/              # Global exception filters placeholder
│       │   │   ├── guards/               # Auth & RBAC guards placeholder
│       │   │   ├── interceptors/         # Transform & logging interceptors placeholder
│       │   │   └── pipes/                # Validation pipes placeholder
│       │   ├── config/                   # Backend configuration & Zod schema
│       │   │   └── env.config.ts         # Backend Zod environment schema
│       │   ├── modules/                  # Domain feature modules
│       │   │   └── health/               # Health probe module
│       │   │       ├── health.controller.ts
│       │   │       └── health.module.ts
│       │   ├── app.module.ts             # Root NestJS application module
│       │   └── main.ts                   # NestJS bootstrap entry point
│       ├── test/                         # Backend integration & e2e test folder
│       │   ├── jest-e2e.json             # E2E test runner configuration
│       │   └── smoke.e2e-spec.ts         # Basic API bootstrap smoke test
│       ├── nest-cli.json                 # NestJS CLI configuration
│       ├── package.json                  # NestJS package descriptor
│       ├── tsconfig.build.json           # NestJS build compiler config
│       └── tsconfig.json                 # NestJS TypeScript compiler config
│
├── packages/
│   ├── database/                         # Prisma ORM & Database Access
│   │   ├── prisma/
│   │   │   ├── schema.prisma             # Datasource, generator & foundational schema
│   │   │   └── seed.ts                   # Database seed placeholder
│   │   ├── src/
│   │   │   ├── client.ts                 # PrismaClient singleton instance export
│   │   │   └── index.ts                  # Package barrel export
│   │   ├── package.json                  # Database package descriptor
│   │   └── tsconfig.json                 # Database TypeScript compiler config
│   │
│   └── types/                            # Pure Platform-Agnostic TypeScript Contracts
│       ├── src/
│       │   ├── api-response.types.ts     # Standard success/error envelopes, pagination
│       │   ├── enums.ts                  # RoleEnum, UserStatus, BookingStatus
│       │   └── index.ts                  # Package barrel export
│       ├── package.json                  # Types package descriptor
│       └── tsconfig.json                 # Types TypeScript compiler config
│
├── workflow-scripts/                     # Established Feature Workflow Regression System
│   ├── README.md
│   ├── WORKFLOW_TEMPLATE.md
│   ├── WORKFLOW_REGISTRY.md
│   └── (category folders)
│
├── docs/                                 # Established Project Documentation
├── skills/                               # Established Engineering Guidelines
├── .editorconfig                         # Universal editor formatting standards
├── .env.example                          # Sanitized environment variable template
├── .gitignore                            # Comprehensive gitignore for Node/Next/Nest/DB
├── .lintstagedrc.json                    # Lint-staged configuration for pre-commit
├── .prettierignore                       # Prettier ignore patterns
├── .prettierrc                           # Prettier formatting rulebook
├── docker-compose.yml                    # Local PostgreSQL 16 & Redis 7 containers
├── eslint.config.mjs                     # ESLint flat configuration (v9/v8 flat standard)
├── package.json                          # Monorepo root package descriptor & scripts
├── pnpm-workspace.yaml                   # Monorepo workspace member definitions
└── tsconfig.base.json                    # Centralized strict TypeScript compiler baseline
```

---

## 8. SCOPE DEFINITION (IN-SCOPE BOUNDARY)

The following items are strictly **IN-SCOPE** for Phase 00:

1. **Monorepo Setup:**
   * Creation of root `package.json`, `pnpm-workspace.yaml`, and `tsconfig.base.json`.
   * Configuration of workspace dependencies (`"workspace:*"`).
2. **Code Quality & DevSecOps Tools:**
   * Prettier configuration (`.prettierrc`, `.prettierignore`).
   * ESLint flat config (`eslint.config.mjs`) integrating `@typescript-eslint`.
   * Husky git hooks (`.husky/pre-commit`) and `.lintstagedrc.json`.
   * `.editorconfig` enforcing UTF-8, 2-space indentation, and LF line endings.
   * `.gitignore` shielding `.env`, `node_modules`, `.next`, `dist`, and build caches.
3. **Local Dev Container Harness:**
   * `docker-compose.yml` defining:
     - `postgres`: PostgreSQL 16 on port `5432` with user `postgres`, password `postgres`, database `experiencestays_dev`.
     - `redis`: Redis 7 on port `6379`.
4. **Environment Configuration:**
   * Complete, sanitized `.env.example` covering all required database, server, client, and vendor variables with comprehensive documentation.
5. **Backend Skeleton (`apps/api`):**
   * NestJS 10.3 directory structure, `nest-cli.json`, `tsconfig.json`, `tsconfig.build.json`.
   * Minimal `main.ts` with global prefix `/api/v1` and CORS enabled.
   * Minimal `AppModule` importing a minimal `HealthModule`.
   * `HealthController` exposing `GET /api/v1/health` returning `{ status: "ok" }`.
6. **Frontend Skeleton (`apps/web`):**
   * Next.js 14.2 App Router directory structure (`src/app/`, `src/components/`, `src/lib/`, `src/styles/`).
   * Tailwind CSS configuration (`tailwind.config.ts`) importing design tokens from `skills/UI_Guid.md` (colors, typography, spacing).
   * Root layout (`layout.tsx`) and minimal landing placeholder (`page.tsx`).
7. **Database Package Skeleton (`packages/database`):**
   * `schema.prisma` with PostgreSQL datasource, `pgcrypto` and `btree_gist` extension declarations.
   * `src/client.ts` exporting an instantiated PrismaClient singleton.
8. **Shared Types Skeleton (`packages/types`):**
   * Core envelope interfaces (`ApiResponse<T>`, `ApiErrorResponse`).
   * Fundamental enums (`RoleType`, `UserStatus`).
9. **Unified Monorepo Scripts:**
   * `pnpm dev`, `pnpm dev:web`, `pnpm dev:api`.
   * `pnpm build`, `pnpm build:web`, `pnpm build:api`.
   * `pnpm lint`, `pnpm format`, `pnpm typecheck`.
   * `pnpm docker:up`, `pnpm docker:down`.

---

## 9. OUT-OF-SCOPE ITEMS

The following items are explicitly **EXCLUDED** from Phase 00:

| Item | Reason for Exclusion | Target Phase |
|---|---|---|
| **Production Prisma Migrations** | Schema models must be fully authored and validated first | Phase 01 |
| **Authentication Logic & Guards** | JWT signing, refresh tokens, Argon2id, and RBAC guards | Phase 01 |
| **Global DTO Pipes & Filters** | Class-Validator pipes and exception filter implementations | Phase 01 |
| **User Registration & Login UI** | User-facing onboarding and auth flows | Phase 02 |
| **Host Listing Wizard** | Property creation and management | Phase 03 |
| **Co-Host Scoped UI** | Co-host invitation and operational delegation | Phase 03 |
| **Property Discovery & Search** | Google Maps exploration, filters, and stay cards | Phase 05 |
| **Booking & Checkout Engine** | 15-minute lock, pricing calculation, Razorpay gateway | Phases 07 & 08 |
| **External Live API Keys** | Production MSG91, Razorpay, or Google Maps credentials | Deployment Phase |

---

## 10. WORKSTREAMS DETAILED BREAKDOWN

### Workstream A: Root Workspace & Package Management (`pnpm`)
* **Workspace Engine:** `pnpm` (v9.x).
* **Workspace Manifest (`pnpm-workspace.yaml`):**
  ```yaml
  packages:
    - 'apps/*'
    - 'packages/*'
  ```
* **Compiler Alignment (`tsconfig.base.json`):**
  - Target: `ES2022`, Module: `NodeNext`, ModuleResolution: `NodeNext`.
  - Strict Rules: `"strict": true`, `"noImplicitAny": true`, `"strictNullChecks": true`, `"noUncheckedIndexedAccess": true`.

### Workstream B: Backend Application Scaffolding (`apps/api`)
* **Framework:** NestJS 10.3 LTS on Node.js 20 LTS.
* **Architecture:** Modular, dependency-injected structure.
* **Dependencies:** `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`, `@nestjs/config`, `rxjs`, `reflect-metadata`.
* **DevDependencies:** `@nestjs/cli`, `@nestjs/testing`, `typescript`, `ts-node`, `@types/node`, `@types/express`.
* **Entry Point (`main.ts`):** Listens on port `4000`, sets global prefix `api/v1`, enables CORS for `localhost:3000`.

### Workstream C: Frontend Application Scaffolding (`apps/web`)
* **Framework:** Next.js 14.2 LTS (App Router) on React 18.3.
* **Styling:** Tailwind CSS with PostCSS and autoprefixer.
* **Design Tokens:** Mapped in `tailwind.config.ts`:
  - Brand Primary: `#FF385C` (`brand-500`)
  - Neutral Scale: `#1A1A1A` (`neutral-900`), `#717171` (`neutral-500`), `#F7F7F7` (`neutral-100`)
* **Dependencies:** `next`, `react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`, `zod`.
* **DevDependencies:** `tailwindcss`, `postcss`, `autoprefixer`, `@types/react`, `@types/node`, `typescript`.

### Workstream D: Database Package Scaffolding (`packages/database`)
* **ORM:** Prisma ORM (v5.x / v6.x).
* **Schema Blueprint (`prisma/schema.prisma`):**
  ```prisma
  datasource db {
    provider   = "postgresql"
    url        = env("DATABASE_URL")
    extensions = [pgcrypto, btree_gist]
  }

  generator client {
    provider        = "prisma-client-js"
    previewFeatures = ["postgresqlExtensions"]
  }
  ```
* **Client Export (`src/client.ts`):** Exports singleton `PrismaClient` with global caching to prevent hot-reload connection exhaustion.

### Workstream E: Shared Contracts Package (`packages/types`)
* **Role:** Centralized repository of shared interfaces and enums.
* **Guiding Rule:** Zero runtime dependencies; pure TypeScript type declarations.
* **Initial Files:**
  - `api-response.types.ts`: `ApiResponse<T>`, `ApiErrorResponse`, `PaginationMeta`.
  - `enums.ts`: `RoleType`, `UserStatus`, `BookingStatus`.
  - `index.ts`: Barrel export.

### Workstream F: Local Docker Development Harness
* **Orchestration:** `docker-compose.yml` in repository root.
* **Services:**
  - `postgres`: Image `postgres:16-alpine`, port `5432:5432`, environment variables for user/password/db, healthcheck verifying `pg_isready`.
  - `redis`: Image `redis:7-alpine`, port `6379:6379`, healthcheck verifying `redis-cli ping`.
* **Volume Persistence:** Named volumes `pgdata` and `redisdata`.

### Workstream G: Code Quality, Linters & Git Hooks
* **Formatter:** Prettier 3.2+ with single quotes, 2 spaces, trailing commas, 100 character print width.
* **Linter:** ESLint flat config (`eslint.config.mjs`) integrating TypeScript-ESLint recommended rules.
* **Git Hook Enforcement:** Husky 9.0 executing `lint-staged` on `git commit`:
  - `*.{ts,tsx}`: `eslint --fix`, `prettier --write`
  - `*.{json,md,yml,yaml}`: `prettier --write`

### Workstream H: Root Scripts & Developer Automation
Root `package.json` coordinates all monorepo tasks:
```json
{
  "scripts": {
    "dev": "pnpm --parallel --filter web --filter api dev",
    "dev:web": "pnpm --filter web dev",
    "dev:api": "pnpm --filter api dev",
    "build": "pnpm --filter @experiencestays/types build && pnpm --filter @experiencestays/database build && pnpm --filter api build && pnpm --filter web build",
    "build:web": "pnpm --filter web build",
    "build:api": "pnpm --filter api build",
    "lint": "pnpm --recursive lint",
    "format": "prettier --write \"**/*.{ts,tsx,json,md,yml,yaml}\"",
    "format:check": "prettier --check \"**/*.{ts,tsx,json,md,yml,yaml}\"",
    "typecheck": "pnpm --recursive typecheck",
    "docker:up": "docker compose up -d",
    "docker:down": "docker compose down",
    "clean": "pnpm --recursive exec rimraf dist .next node_modules"
  }
}
```

### Workstream I: Test Runner Configuration
* **Backend:** Jest / Vitest test config configured in `apps/api`.
* **Frontend:** Vitest + React Testing Library configured in `apps/web`.
* **Regression System Integration:** Confirms that `workflow-scripts/` is acknowledged and ready for future executable `.spec.ts` files.

### Workstream J: Environment Configuration & Secrets Management
* **Sanitized Template:** `.env.example` defining:
  - `NODE_ENV=development`
  - `PORT=4000`
  - `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/experiencestays_dev?schema=public`
  - `REDIS_URL=redis://localhost:6379`
  - `JWT_ACCESS_SECRET=your-secure-access-secret-min-32-chars`
  - `JWT_REFRESH_SECRET=your-secure-refresh-secret-min-32-chars`
  - `NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1`
  - `NEXT_PUBLIC_MAPS_KEY=mock-maps-key-for-local-dev`
* **Zero Secret Commitment:** Gitignore explicitly rejects `.env`, `.env.local`, `.env.production`.

---

## 11. FUNCTIONAL REQUIREMENTS

* **FR-00.1 (Workspace Resolution):** Running `pnpm install` at root must resolve all workspace dependencies without error.
* **FR-00.2 (Backend Startup):** Running `pnpm dev:api` must boot the NestJS application listening on port `4000`.
* **FR-00.3 (Frontend Startup):** Running `pnpm dev:web` must boot the Next.js application listening on port `3000`.
* **FR-00.4 (Health Probe Response):** Sending `GET http://localhost:4000/api/v1/health` must return HTTP 200 with JSON payload `{ "status": "ok", "timestamp": "..." }`.
* **FR-00.5 (Typecheck Integrity):** Running `pnpm typecheck` must run TypeScript compilation across all apps and packages, returning exit code 0.
* **FR-00.6 (Code Formatting):** Running `pnpm format:check` must verify that all files conform to Prettier specifications.
* **FR-00.7 (Docker Services):** Running `pnpm docker:up` must start healthy PostgreSQL and Redis containers accessible on their standard ports.

---

## 12. NON-FUNCTIONAL REQUIREMENTS

* **NFR-00.1 (Strict Typing):** TypeScript must be configured under strict mode across all packages (`"strict": true`, `"noImplicitAny": true`, `"strictNullChecks": true`).
* **NFR-00.2 (Clean Modularity):** No circular package dependencies permitted in `pnpm-workspace.yaml`.
* **NFR-00.3 (Build Speed):** Initial cold install via `pnpm install` must leverage hard linking for speed; package builds must succeed in under 60 seconds on developer workstations.
* **NFR-00.4 (Zero Secret Exposure):** No secrets or real credentials may exist in `.env.example`, docker-compose, or source files.
* **NFR-00.5 (Cross-Platform Compatibility):** All scripts and paths must execute identically on Windows (PowerShell) and Linux (Bash / Hostinger VPS).

---

## 13. ROLES & SECURITY SCAFFOLDING READINESS

While RBAC enforcement logic belongs to Phase 01, Phase 00 provides the type scaffolding:
* In `packages/types/src/enums.ts`:
  ```typescript
  export enum RoleType {
    GUEST = 'GUEST',
    HOST = 'HOST',
    CO_HOST = 'CO_HOST',
    SUPER_ADMIN = 'SUPER_ADMIN',
  }
  ```
* This guarantees that when Phase 01 authors guards and database models, the foundational role constants are already universally available.

---

## 14. DATABASE SCAFFOLDING REQUIREMENTS

* Package `packages/database` created with `package.json` naming `@experiencestays/database`.
* Script `"build": "prisma generate"` configured so client generation occurs on build.
* `prisma/schema.prisma` configured with PostgreSQL datasource and client generator.
* Standalone `src/client.ts` exporting:
  ```typescript
  import { PrismaClient } from '@prisma/client';
  const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };
  export const prisma = globalForPrisma.prisma || new PrismaClient();
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
  export default prisma;
  ```

---

## 15. API SCAFFOLDING REQUIREMENTS

* In `apps/api/src/main.ts`:
  - Bootstrap with `NestFactory.create(AppModule)`.
  - Set global prefix to `api/v1`.
  - Configure CORS for local development origins.
  - Enable port binding to `process.env.PORT || 4000`.
* In `apps/api/src/modules/health/health.controller.ts`:
  - Route: `@Get('health')` returning `{ status: 'ok', timestamp: new Date().toISOString() }`.

---

## 16. FRONTEND SCAFFOLDING REQUIREMENTS

* In `apps/web/src/app/layout.tsx`:
  - Root layout rendering `<html>` and `<body>` with Inter/Plus Jakarta Sans font classes.
  - Viewport meta tag configuring mobile responsiveness (`width=device-width, initial-scale=1`).
* In `apps/web/src/app/page.tsx`:
  - Clean landing shell rendering Experience Stays brand header, status badge ("Phase 00 Initialized"), and responsive container.
* In `apps/web/tailwind.config.ts`:
  - Color definitions for `brand-500` (`#FF385C`), `neutral-900` (`#1A1A1A`), etc.

---

## 17. BACKEND SCAFFOLDING REQUIREMENTS

* `apps/api/nest-cli.json` configured with source root `src` and compiler options.
* `apps/api/tsconfig.build.json` excluding `**/*spec.ts` and `test/`.
* `apps/api/package.json` naming `@experiencestays/api`.

---

## 18. SECURITY & ENVIRONMENT SCAFFOLDING

* `.gitignore` configured to ignore:
  - `node_modules/`, `.pnpm-store/`
  - `.env`, `.env.*.local`
  - `dist/`, `.next/`, `build/`
  - `coverage/`, `.nyc_output/`
  - `.DS_Store`, `Thumbs.db`
* `.env.example` created in root with clear inline documentation for each variable.

---

## 19. THIRD-PARTY INTEGRATION STUBS & BOUNDARIES

Phase 00 prepares configuration keys in `.env.example` without implementing live SDK calls:
* `MSG91_AUTH_KEY`, `MSG91_SENDER_ID`, `MSG91_DLT_TE_ID`
* `NEXT_PUBLIC_MAPS_KEY`
* `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
* `CLOUDFLARE_R2_ACCOUNT_ID`, `CLOUDFLARE_R2_ACCESS_KEY`, `CLOUDFLARE_R2_SECRET_KEY`

---

## 20. TESTING INFRASTRUCTURE SCAFFOLDING

* Smoke test file created at `apps/api/test/smoke.e2e-spec.ts` using Supertest to verify that `GET /api/v1/health` returns HTTP 200.
* Package scripts configured: `"test:smoke": "jest --config test/jest-e2e.json"`.

---

## 21. LOGGING & OBSERVABILITY SCAFFOLDING

* NestJS default logger configured in `apps/api/src/main.ts` displaying bootstrap logs:
  `[NestApplication] Nest application successfully started on port 4000`.

---

## 22. IMPLEMENTATION SEQUENCE & TASK BREAKDOWN

```mermaid
flowchart TD
    T01["TASK-00-01: Root Workspace & Tooling Setup"] --> T02["TASK-00-02: Docker Compose & Environment Template"]
    T02 --> T03["TASK-00-03: Shared Types Package Scaffolding"]
    T03 --> T04["TASK-00-04: Database Package Scaffolding"]
    T04 --> T05["TASK-00-05: NestJS API Backend Scaffolding"]
    T05 --> T06["TASK-00-06: Next.js Web Frontend Scaffolding"]
    T06 --> T07["TASK-00-07: Root Scripts & Cross-Workspace Linking"]
    T07 --> T08["TASK-00-08: Smoke Verification & Quality Gate Sign-Off"]
```

### Detailed Task Specifications

#### TASK-00-01: Root Workspace & Tooling Setup
* **Objective:** Create root monorepo files: `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `.editorconfig`, `.gitignore`, `.prettierrc`, `.prettierignore`, `eslint.config.mjs`, and Husky config.
* **Acceptance:** Root files present; syntax is valid.

#### TASK-00-02: Docker Compose & Environment Template
* **Objective:** Create `docker-compose.yml` (Postgres 16, Redis 7) and `.env.example`.
* **Acceptance:** `docker-compose.yml` config valid; `.env.example` contains all keys with zero real secrets.

#### TASK-00-03: Shared Types Package Scaffolding (`packages/types`)
* **Objective:** Scaffold `packages/types/package.json`, `tsconfig.json`, `src/api-response.types.ts`, `src/enums.ts`, `src/index.ts`.
* **Acceptance:** Package compiles clean via `tsc`.

#### TASK-00-04: Database Package Scaffolding (`packages/database`)
* **Objective:** Scaffold `packages/database/package.json`, `tsconfig.json`, `prisma/schema.prisma`, `src/client.ts`, `src/index.ts`.
* **Acceptance:** `prisma generate` succeeds; client is exported.

#### TASK-00-05: NestJS API Backend Scaffolding (`apps/api`)
* **Objective:** Scaffold NestJS application shell: `package.json`, `tsconfig.json`, `nest-cli.json`, `src/main.ts`, `src/app.module.ts`, `src/modules/health/*`.
* **Acceptance:** App boots on port 4000; `GET /api/v1/health` returns 200.

#### TASK-00-06: Next.js Web Frontend Scaffolding (`apps/web`)
* **Objective:** Scaffold Next.js 14.2 App Router shell: `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`, `src/app/*`.
* **Acceptance:** Next.js builds clean; renders responsive shell.

#### TASK-00-07: Root Scripts & Cross-Workspace Linking
* **Objective:** Wire all workspace dependencies using `workspace:*` and test root commands (`pnpm build`, `pnpm dev`, `pnpm typecheck`, `pnpm lint`).
* **Acceptance:** All monorepo scripts execute without broken symlinks.

#### TASK-00-08: Smoke Verification & Quality Gate Sign-Off
* **Objective:** Execute quality gates across all packages; verify smoke tests pass.
* **Acceptance:** 100% checks green; Phase 00 complete.

---

## 23. DEPENDENCIES, PREREQUISITES & BLOCKERS

* **Prerequisites:**
  - Node.js 20.x LTS installed on host.
  - `pnpm` (v9.x) installed globally (`npm install -g pnpm`).
  - Docker Desktop running (optional for scaffolding, required for live DB testing).
* **Blockers:** None identified.

---

## 24. COMPLETE EXPECTED FILE MANIFEST

The following 32 files will be created during Phase 00 implementation:

```text
1.  d:\experiencestays\pnpm-workspace.yaml
2.  d:\experiencestays\package.json
3.  d:\experiencestays\tsconfig.base.json
4.  d:\experiencestays\.gitignore
5.  d:\experiencestays\.editorconfig
6.  d:\experiencestays\.prettierrc
7.  d:\experiencestays\.prettierignore
8.  d:\experiencestays\eslint.config.mjs
9.  d:\experiencestays\.lintstagedrc.json
10. d:\experiencestays\.env.example
11. d:\experiencestays\docker-compose.yml
12. d:\experiencestays\.husky\pre-commit
13. d:\experiencestays\packages\types\package.json
14. d:\experiencestays\packages\types\tsconfig.json
15. d:\experiencestays\packages\types\src\api-response.types.ts
16. d:\experiencestays\packages\types\src\enums.ts
17. d:\experiencestays\packages\types\src\index.ts
18. d:\experiencestays\packages\database\package.json
19. d:\experiencestays\packages\database\tsconfig.json
20. d:\experiencestays\packages\database\prisma\schema.prisma
21. d:\experiencestays\packages\database\src\client.ts
22. d:\experiencestays\packages\database\src\index.ts
23. d:\experiencestays\apps\api\package.json
24. d:\experiencestays\apps\api\tsconfig.json
25. d:\experiencestays\apps\api\tsconfig.build.json
26. d:\experiencestays\apps\api\nest-cli.json
27. d:\experiencestays\apps\api\src\main.ts
28. d:\experiencestays\apps\api\src\app.module.ts
29. d:\experiencestays\apps\api\src\modules\health\health.controller.ts
30. d:\experiencestays\apps\api\src\modules\health\health.module.ts
31. d:\experiencestays\apps\web\package.json
32. d:\experiencestays\apps\web\tsconfig.json
33. d:\experiencestays\apps\web\next.config.mjs
34. d:\experiencestays\apps\web\tailwind.config.ts
35. d:\experiencestays\apps\web\postcss.config.mjs
36. d:\experiencestays\apps\web\src\styles\globals.css
37. d:\experiencestays\apps\web\src\app\layout.tsx
38. d:\experiencestays\apps\web\src\app\page.tsx
```

---

## 25. VERIFIABLE ACCEPTANCE CRITERIA

1. **pnpm Resolution:** `pnpm install` completes with exit code 0; lockfile generated.
2. **Typecheck:** `pnpm typecheck` returns 0 compilation errors across all 4 workspaces.
3. **Lint:** `pnpm lint` returns 0 ESLint errors.
4. **Format:** `pnpm format:check` confirms all files conform to Prettier rules.
5. **Backend Build & Dev:** `pnpm --filter api build` generates `dist/`; `pnpm dev:api` boots server on port 4000.
6. **Frontend Build & Dev:** `pnpm --filter web build` generates `.next/`; `pnpm dev:web` boots Next.js on port 3000.
7. **Health API Probe:** `curl http://localhost:4000/api/v1/health` returns HTTP 200 with `{ "status": "ok" }`.
8. **Prisma Generation:** `pnpm --filter @experiencestays/database build` generates PrismaClient without error.
9. **Zero App Business Logic:** No user registration, booking, or listing code implemented.

---

## 26. VERIFICATION PLAN & QUALITY GATES

| Quality Gate | Command | Expected Outcome |
|---|---|---|
| Gate 1: Monorepo Install | `pnpm install` | Success; 0 peer dependency conflicts |
| Gate 2: Static Type Analysis | `pnpm typecheck` | Exit code 0; 0 TypeScript errors |
| Gate 3: Code Linting | `pnpm lint` | Exit code 0; 0 ESLint warnings/errors |
| Gate 4: Code Formatting | `pnpm format:check` | All files matched Prettier standard |
| Gate 5: Backend Bootstrap | `curl -i http://localhost:4000/api/v1/health` | HTTP 200 OK |
| Gate 6: Frontend Build | `pnpm build:web` | Production Next.js build succeeds |

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES

| Risk ID | Risk Description | Severity | Mitigation Strategy |
|---|---|---|---|
| **R-00-1** | Windows vs Linux line ending conflicts (CRLF vs LF) | Medium | Configure `.editorconfig` with `end_of_line = lf` and Git `core.autocrlf = input`. |
| **R-00-2** | Port collisions on local machine (4000, 3000, 5432) | Low | Support configurable ports via `.env` (`PORT`, `FRONTEND_PORT`, `DB_PORT`). |
| **R-00-3** | Phantom dependency bugs | High | Use pnpm workspaces; strict isolation guarantees unlisted packages cannot be imported. |

---

## 28. CONFIRMED REQUIREMENTS
* `[CONFIRMED REQUIREMENT]` pnpm workspace monorepo (`CODING_STANDARD.md` Section 7).
* `[CONFIRMED REQUIREMENT]` Next.js 14.2 App Router for frontend (`TECH_STACK.md` Section 4).
* `[CONFIRMED REQUIREMENT]` NestJS 10.3 LTS for backend (`TECH_STACK.md` Section 5).
* `[CONFIRMED REQUIREMENT]` PostgreSQL 16 with Prisma ORM (`TECH_STACK.md` Section 6).
* `[CONFIRMED REQUIREMENT]` Redis 7 for caching and rate limiting (`TECH_STACK.md` Section 16).
* `[CONFIRMED REQUIREMENT]` Tailwind CSS design tokens from `skills/UI_Guid.md`.

---

## 29. DERIVED REQUIREMENTS
* `[DERIVED REQUIREMENT]` Monorepo packages structure (`packages/database`, `packages/types`).
* `[DERIVED REQUIREMENT]` Root developer automation scripts in `package.json`.
* `[DERIVED REQUIREMENT]` Docker Compose orchestration for local database and cache.

---

## 30. RECOMMENDATIONS
* `[RECOMMENDATION]` Use Node.js 20 LTS as the verified runtime engine for development and production.
* `[RECOMMENDATION]` Install `@node-rs/argon2` in Phase 01 for native high-performance password hashing.

---

## 31. OPEN DECISIONS & PENDING QUESTIONS
* None for Phase 00. All tooling, frameworks, versions, and configurations are confirmed by existing project specifications.

---

## 32. FUTURE HORIZON & MULTI-VERTICAL EXTENSIBILITY
* **Vertical 2 (OTA) & Vertical 3 (Long-Term Rentals):** By establishing `@experiencestays/types` and `@experiencestays/database` as decoupled packages from day one, future microservices or background sync workers can import the exact same data contracts without refactoring the monolithic frontend or API.

---

## 33. PHASE SIGN-OFF & COMPLETION CHECKLIST

* [x] Exhaustive 33-section Phase 00 blueprint authored adhering to `PHASE_TEMPLATE.md`.
* [x] Target monorepo directory tree and 38-file manifest specified in full.
* [x] Tech stack alignment verified against `TECH_STACK.md` and `CODING_STANDARD.md`.
* [x] Quality gates and verifiable acceptance criteria defined.
* [x] Central Phase Index updated in `docs/phases/PHASES_GUIDE.md`.
* [x] **ZERO APPLICATION SOURCE CODE CREATED OR MODIFIED (DOCUMENTATION-ONLY MANDATE PRESERVED).**
