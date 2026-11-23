# EXPERIENCE STAYS — MASTER PROJECT RULES & OPERATIONAL DIRECTIVES

**Document Name:** Master Engineering Rules, Governance Standards & AI Agent Operational Directives  
**File Identifier:** PROJECT_RULES.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Roles:** AI Coding Agents (Antigravity, Cursor, Windsurf), Software Architects, Technical Leads, Full-Stack Developers, QA Engineers, DevSecOps Engineers  
**Document Status:** MANDATORY OPERATIONAL CONSTITUTION — STRICTLY ENFORCEABLE ACROSS ALL TASKS  
**Author Baseline:** Senior Software Architect, Technical Lead, Engineering Standards Specialist & AI Agent Workflow Architect  

---

## TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [Master Documentation Reading Rule — Mandatory](#2-master-documentation-reading-rule--mandatory)
   * [2.1 Global Mandatory Documentation — Read on EVERY Prompt](#21-global-mandatory-documentation--read-on-every-prompt)
   * [2.2 Task-Specific Mandatory Documentation](#22-task-specific-mandatory-documentation)
3. [Task Classification & Documentation Reading Matrix](#3-task-classification--documentation-reading-matrix)
4. [Documentation Conflict & Missing File Rules](#4-documentation-conflict--missing-file-rules)
5. [Mandatory Task Analysis Before Implementation](#5-mandatory-task-analysis-before-implementation)
6. [Strict Scope Control — Implement Only What Was Requested](#6-strict-scope-control--implement-only-what-was-requested)
7. [No Fake Implementation — Strictly Prohibited](#7-no-fake-implementation--strictly-prohibited)
8. [No Temporary Fixes or Workaround-Based Completion](#8-no-temporary-fixes-or-workaround-based-completion)
9. [Root Cause Analysis — Fix the Actual Problem](#9-root-cause-analysis--fix-the-actual-problem)
10. [Zero-Regression Development Rule](#10-zero-regression-development-rule)
11. [File Modification & Code Change Rules](#11-file-modification--code-change-rules)
12. [UI Implementation Rules](#12-ui-implementation-rules)
13. [Database Implementation Rules](#13-database-implementation-rules)
14. [API Implementation Rules](#14-api-implementation-rules)
15. [Security Rules](#15-security-rules)
16. [Testing Rules](#16-testing-rules)
17. [No Bypass Rule](#17-no-bypass-rule)
18. [Change Impact Analysis](#18-change-impact-analysis)
19. [Git & Change Safety](#19-git--change-safety)
20. [Environment & Configuration Rules](#20-environment--configuration-rules)
21. [Dependency Management Rules](#21-dependency-management-rules)
22. [Error Handling & Logging Rules](#22-error-handling--logging-rules)
23. [Documentation Synchronization Rules](#23-documentation-synchronization-rules)
24. [Mandatory Workflow for Every New User Prompt](#24-mandatory-workflow-for-every-new-user-prompt)
25. [Final Completion Report Rules](#25-final-completion-report-rules)
26. [Absolute Prohibitions](#26-absolute-prohibitions)
27. [Most Important Final Principle](#27-most-important-final-principle)

---

## 1. PROJECT OVERVIEW

Experience Stays is a high-availability, multi-role accommodation, hospitality, and rental marketplace engineered to provide seamless property discovery, reservations, host property management, and delegated co-hosting.

### 1.1 Commercial Vision & Active Scope Boundary
The strategic platform roadmap spans three major business verticals:
1. **Vertical 1 — Short-Stay Marketplace & Property Management System (PMS):** An Airbnb-style peer-to-peer and boutique hospitality platform where guests discover and book homes, villas, apartments, and rooms; hosts list and manage availability, operations, and earnings; and co-hosts receive granular delegated capabilities. **THIS IS THE ONLY ACTIVE IMPLEMENTATION VERTICAL IN THE CURRENT DEVELOPMENT PHASE.**
2. **Vertical 2 — OTA / Channel Manager (Future Horizon):** Two-way synchronization of inventory, availability, rates, and reservations with external Online Travel Agencies (Airbnb, Booking.com, Agoda, MakeMyTrip).
3. **Vertical 3 — Long-Term Rental Marketplace (Future Horizon):** Residential property rentals with a mandatory statutory minimum lease duration of 11 months.

**STRICT SCOPE INVARIANT:** Developers and AI coding agents must focus strictly on **Vertical 1**. Speculative tables, unrequested future modules, or premature abstractions for Verticals 2 and 3 MUST NOT be introduced into active code or database migrations.

### 1.2 Target Personas & Core Roles
The platform enforces strict role-based operational boundaries across four primary personas:
* **Guest:** Discovers stays, manages personal wishlists, creates bookings, processes payments, communicates with hosts, and authors verified reviews.
* **Host:** Onboards properties, configures calendar availability, defines pricing rules, inspects reservations, tracks payouts, and delegates operations to co-hosts.
* **Co-Host:** Operates with property-specific delegated grants (e.g. updating photos, managing calendars, chatting with guests). Holds zero access to host bank accounts, tax identifiers (PAN/GSTIN), or payout ledgers.
* **Super Admin:** Platform governance, physical listing verification, tier badge assignment (`NORMAL`, `SILVER`, `GOLD`), user moderation, and dual-authorized financial oversight.

### 1.3 Confirmed Technology Stack
* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS.
* **Backend:** NestJS, Node.js (v20+ LTS), TypeScript, REST API architecture.
* **Database & ORM:** PostgreSQL 16.x, Prisma ORM 5.x, PgBouncer (transaction pooling mode).
* **Cache & Distributed Locks:** Redis 7.x (ioredis / Redlock).
* **Payment Gateway:** Razorpay (Route for split payouts, RazorpayX for host disbursements).
* **Identity & Messaging:** MSG91 (SMS OTP), WhatsApp Cloud API, Nodemailer.
* **Maps & Geo Services:** Google Maps API (Places, Geocoding, Distance Matrix).
* **Object Storage & CDN:** Cloudflare R2 / AWS S3 (private storage with pre-signed URLs).
* **Hosting & Infrastructure:** Hostinger Linux KVM VPS (Ubuntu 24.04 LTS, Docker Compose, Nginx).

### 1.4 Established Documentation Directory Layout
All authoritative technical documentation resides in the project root and structured subdirectories:
* Root Directory: `d:\experiencestays\PRD.md`, `d:\experiencestays\PROJECT_RULES.md`
* Technical Specs: `d:\experiencestays\docs\TECH_STACK.md`, `d:\experiencestays\docs\Database_Schema.md`, `d:\experiencestays\docs\API_Specification.md`
* Operational Skills: `d:\experiencestays\skills\CODING_STANDARD.md`, `d:\experiencestays\skills\SECURITY_GUIDELINES.md`, `d:\experiencestays\skills\UI_Guid.md`, `d:\experiencestays\skills\Testing_Guidelines.md`

---

## 2. MASTER DOCUMENTATION READING RULE — MANDATORY

This is the foundational directive of the entire Experience Stays engineering workflow.

**BEFORE STARTING ANY TASK, THE DEVELOPER OR AI CODING AGENT MUST READ AND ANALYZE THE MANDATORY PROJECT DOCUMENTATION.**

Implementation, code modifications, bug fixing, schema changes, API design, refactoring, or testing MUST NEVER commence based on guesswork, remembered summaries, or cached assumptions from previous turns.

There are two mandatory tiers of documentation review:
1. **Global Mandatory Documentation:** Must be read in full on **EVERY PROMPT**.
2. **Task-Specific Mandatory Documentation:** Must be read in full whenever a task touches that specific functional domain.

Both tiers are strictly compulsory.

---

### 2.1 Global Mandatory Documentation — Read on EVERY Prompt

The following four foundational documents must be located, opened, and analyzed in their entirety upon receiving any new user request:

| Document Identifier | Exact File Path | Core Scope & Responsibilities |
|---|---|---|
| **PRD.md** | `d:\experiencestays\PRD.md` | Master product requirements, user journeys, 27 detailed workflows, and 35+ business rules (`[BR-01]` through `[BR-35]`). |
| **TECH_STACK.md** | `d:\experiencestays\docs\TECH_STACK.md` | Approved architectural decisions, library versions, state management, and infrastructure boundaries. |
| **CODING_STANDARD.md** | `d:\experiencestays\skills\CODING_STANDARD.md` | Monorepo structure, TypeScript standards, naming conventions, file size limits, and coding guidelines. |
| **SECURITY_GUIDELINES.md** | `d:\experiencestays\skills\SECURITY_GUIDELINES.md` | Mandatory security controls, Argon2id auth, IDOR defenses, co-host redaction, PII protection, and OWASP standards. |

#### Mandatory Reading Execution Protocol
For every new turn and user prompt:
1. Locate all four global files using absolute workspace paths.
2. Read their contents in full.
3. Extract and map the exact business rules, architectural constraints, and security directives governing the requested feature or fix.
4. Keep these rules active in memory throughout code authoring.
5. Verify that proposed changes do not conflict with or violate any rule in these four documents.

**CRITICAL INVARIANT:** Do not assume that reading these files in a prior turn or previous conversation is sufficient. Re-read the files to capture any newly landed updates or refinements.

---

### 2.2 Task-Specific Mandatory Documentation

In addition to the four global files, specific specialized documents must be read in full before commencing domain-specific work.

#### A. `UI_Guid.md` — Mandatory for ALL UI & Frontend Work
* **Exact Path:** `d:\experiencestays\skills\UI_Guid.md`
* **Mandatory Trigger:** Any task touching visual or interactive elements (Next.js pages, layouts, Tailwind classes, components, buttons, forms, modals, tabs, carousels, responsive breakpoints, animations, or colors).
* **The "One-Button Rule":** Even if the user requests a modification to a single button, single input, or CSS margin, **THE ENTIRE `UI_Guid.md` MUST BE READ AND ANALYZED FIRST**.
* **Required Action:** Inspect the design token scale, verify color contrast (WCAG 2.2 AA), inspect existing reusable components in `components/ui`, enforce 44px minimum mobile touch targets, and ensure responsive behavior across 375px, 768px, and 1280px viewports.

#### B. `Database_Schema.md` — Mandatory for ALL Database Work
* **Exact Path:** `d:\experiencestays\docs\Database_Schema.md`
* **Mandatory Trigger:** Any task touching PostgreSQL, Prisma schema, migrations, tables, columns, indexes, foreign keys, constraints, triggers, seeds, or database queries.
* **Zero Exception Rule:** Regardless of whether the task adds an entire table or alters a single column nullability, **THE ENTIRE `Database_Schema.md` MUST BE READ FIRST**.
* **Required Action:** Verify table relationships (3NF), check for existing columns, verify integer Paise (`BIGINT`) storage for currency, enforce kernel-level exclusion constraints (`excl_booking_no_overlap`), and ensure referential integrity (`ON DELETE RESTRICT` for historical financial data).

#### C. `API_Specification.md` — Mandatory for ALL API & Controller Work
* **Exact Path:** `d:\experiencestays\docs\API_Specification.md`
* **Mandatory Trigger:** Any task involving NestJS controllers, routes, DTOs, request payloads, response serialization, HTTP status codes, webhooks, rate limiting, or API client service functions.
* **Zero Exception Rule:** Modifying a single query parameter or adding a new endpoint requires reading **THE ENTIRE `API_Specification.md` FIRST**.
* **Required Action:** Enforce RESTful naming conventions, ensure strict Class-Validator DTO pipes (`whitelist: true`, `forbidNonWhitelisted: true`), format responses in the standard `{ success, statusCode, message, data, meta }` envelope, enforce `Idempotency-Key` headers on mutations, and verify object-level ownership guards.

#### D. `Testing_Guidelines.md` — Mandatory for ALL Testing & QA Work
* **Exact Path:** `d:\experiencestays\skills\Testing_Guidelines.md`
* **Mandatory Trigger:** Any task authoring unit tests, integration tests, component tests, E2E browser tests (Playwright), k6 performance scripts, accessibility audits, or debugging failed CI test runs.
* **Required Action:** Read the test pyramid standards, select relevant test tiers based on risk, write happy-path and boundary negative test cases, enforce isolated ephemeral test databases, and never fabricate passing results.

---

## 3. TASK CLASSIFICATION & DOCUMENTATION READING MATRIX

Before executing any file write, code edit, or command, the agent must classify the task and open the exact combination of mandatory documents:

| Task Domain | Global Mandatory Files (Every Task) | Additional Task-Specific Mandatory Files |
|---|---|---|
| **General Architecture / Config** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | None (Unless touching specific domain below) |
| **Frontend / UI Components** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `skills/UI_Guid.md` |
| **Database / Prisma Schema** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `docs/Database_Schema.md` |
| **Backend API / Controllers** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `docs/API_Specification.md` |
| **Testing / Quality Assurance**| `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `skills/Testing_Guidelines.md` |
| **Full-Stack Feature Flow** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `UI_Guid.md`, `API_Specification.md`, `Database_Schema.md`, `Testing_Guidelines.md` |
| **Booking & Financial Logic** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `Database_Schema.md`, `API_Specification.md`, `Testing_Guidelines.md` |
| **Security & Auth Overhaul** | `PRD`, `TECH_STACK`, `CODING_STANDARD`, `SECURITY_GUIDELINES` | `API_Specification.md`, `Database_Schema.md`, `Testing_Guidelines.md` |

---

## 4. DOCUMENTATION CONFLICT & MISSING FILE RULES

1. **Missing File Protocol:** If a mandatory documentation file cannot be accessed or found:
   * DO NOT pretend the file was read.
   * DO NOT claim compliance with rules that were not inspected.
   * Search the standard workspace locations (`/`, `/docs`, `/skills`).
   * If permanently missing, immediately report the missing file to the user and request clarification before making irreversible architectural decisions. Never invent file contents.
2. **Conflict Resolution Hierarchy:** If two project documents appear to provide conflicting guidance:
   * `PRD.md` is the ultimate authority for business rules, workflows, fee percentages, and user permissions.
   * `SECURITY_GUIDELINES.md` is the ultimate authority for cryptographic algorithms, token lifecycles, and access control boundaries.
   * `Database_Schema.md` is the ultimate authority for relational schema, column types, and constraints.
   * `API_Specification.md` is the ultimate authority for HTTP routes, DTOs, and response envelopes.
   * `UI_Guid.md` is the ultimate authority for frontend design tokens, component styling, and layout breakpoints.
   * If an unresolvable contradiction arises, halt, report the exact discrepancy to the user, and request an explicit ruling before modifying code.

---

## 5. MANDATORY TASK ANALYSIS BEFORE IMPLEMENTATION

Before editing a single line of code or creating a file, the agent must perform a rigorous pre-implementation analysis:
1. **Exact Requirement Identification:** What specific problem or feature did the user request?
2. **Affected Surface Mapping:** Which existing files, components, controllers, or database tables are directly involved?
3. **Dependency Graph Inspection:** What upstream or downstream modules consume these files?
4. **Minimal Safe Implementation Plan:** What is the smallest, most complete, and cleanest set of changes that solves the user's problem without collateral disruption?
5. **Regression Risk Assessment:** What existing workflows could break if these files are modified?
6. **Verification Strategy:** Exactly which automated tests, typechecks, or browser inspections will prove that the solution works?
`;

---

## 6. STRICT SCOPE CONTROL — IMPLEMENT ONLY WHAT WAS REQUESTED

This rule is absolute and strictly enforced: **DO EXACTLY WHAT THE USER REQUESTED. DO NOT INDEPENDENTLY EXPAND THE SCOPE OF THE TASK.**

### 6.1 The Minimal Complete Change Principle
* **Solve Only the Explicit Problem:** Address the exact bug, feature, or refactoring requested. Do not modify adjacent files or "improve" code that is outside the task boundary.
* **Prohibition of Unsolicited Expansion:**
  * NEVER introduce unrequested navigation tabs, sidebar links, or placeholder pages.
  * NEVER add unrequested third-party packages, utility libraries, or CSS frameworks.
  * NEVER generate duplicate services, duplicate helper functions, or speculative abstractions.
  * NEVER unilaterally refactor working legacy code while fixing an unrelated bug.
* **Thoroughness Without Bloat:** "Minimal change" does NOT mean delivering an incomplete fix. If a proper solution requires updating a controller, its DTO, and its database repository query, modify all necessary files—but touch ONLY those files directly required to solve the problem.

### 6.2 Protection of Existing Working Functionality
* All existing, unrelated functionality must remain 100% operational.
* NEVER disable, bypass, comment out, or degrade existing features to make a new change pass.
* If a requested change directly collides with an existing feature, document the dependency to the user and explain the required modification before applying destructive changes.

---

## 7. NO FAKE IMPLEMENTATION — STRICTLY PROHIBITED

Experience Stays is a production-grade commercial platform. Submitting fake, hollow, or simulated code is a gross engineering violation.

### 7.1 Absolute Bans on Simulated Functionality
* **Zero Fake UI / Dummy Buttons:** Every button, tab, link, and interactive control must be wired to real state management, live API calls, or genuine route navigation. Creating buttons with `onClick={() => alert('Coming Soon')}` or empty handlers `onClick={() => {}}` is strictly forbidden.
* **Zero Mock Data Presented as Live:** Hardcoding mock JSON arrays inside UI components or API controllers and presenting them as live database records is strictly prohibited. If an endpoint is called, it must query the actual database service.
* **Zero Fake Success Responses:** Simulating payment success, booking creation, or authentication tokens without invoking the real backend service or payment verification engine is strictly prohibited.
* **Zero Fake Test Results:** Fabricating test execution logs, hardcoding test assertions to trivial `expect(true).toBe(true)`, or claiming a test suite passed when it was never executed is strictly prohibited.
* **Honest Incompletion Reporting:** If a feature cannot be completed due to missing external credentials or unbuilt dependencies, state clearly and honestly: *"This component is partially implemented; the payment webhook handler is pending sandbox credential provisioning."* Never state *"Payment fully integrated and tested"* when it is not.

---

## 8. NO TEMPORARY FIXES OR WORKAROUND-BASED COMPLETION

Temporary hacks, monkey-patches, and superficial symptom-masking are strictly prohibited as completed deliverables.

### 8.1 Prohibited Workarounds
* Hiding broken visual elements using `display: none` or `opacity: 0` instead of correcting the underlying layout calculation or data fetch error.
* Inserting arbitrary `setTimeout()` or `sleep()` delays to paper over unhandled async race conditions.
* Hardcoding user IDs, property UUIDs, or bearer tokens to bypass authentication or authorization checks.
* Suppressing TypeScript compiler errors using `// @ts-ignore`, `// @ts-nocheck`, or casting to `any`.
* Weakening class-validator rules or database constraints to allow invalid or corrupt data payloads to pass.
* Disabling unit or integration test assertions just to force a failing CI/CD pipeline to turn green.
* Default Rule: Deliver the genuine, architecturally sound root-cause solution on the first iteration.

---

## 9. ROOT CAUSE ANALYSIS — FIX THE ACTUAL PROBLEM

When addressing defects, performance bottlenecks, or test failures, developers and AI agents must diagnose and resolve the true underlying root cause rather than patching symptoms.

### 9.1 Root Cause Diagnostic Workflow
1. **Reproduce & Observe:** Recreate the reported defect locally or in an isolated test environment.
2. **Inspect Error Telemetry:** Examine backend application logs, NestJS exception envelopes, database error codes, and browser DevTools console/network traces.
3. **Trace Execution Flow:** Step through the call stack from the incoming HTTP controller request down through service methods, Prisma queries, and database triggers.
4. **Identify the Core Flaw:** Determine whether the defect originates in a flawed DTO validator, an incorrect business logic calculation, a missing database constraint, or a state synchronization mismatch.
5. **Implement the Direct Solution:** Apply the targeted architectural fix at the exact layer where the failure originated.
6. **Regression Verification:** Execute the original failure scenario to prove it is resolved, and run adjacent test suites to ensure zero regressions.

---

## 10. ZERO-REGRESSION DEVELOPMENT RULE

Every modification to the Experience Stays codebase must preserve the stability, performance, and functionality of all existing modules.

### 10.1 Regression Prevention Protocols
* **Pre-Change Dependency Audit:** Before modifying any shared component (e.g. `Button.tsx`, `PropertyCard.tsx`, `PrismaService.ts`), identify every consumer of that artifact across the monorepo.
* **Contract Invariance:** Never alter the public interface, exported types, or return signatures of shared services without auditing all calling sites.
* **Mandatory Regression Test Suites:** Run existing unit, API, and smoke component tests prior to declaring any task complete.
* **Automated Regression Safeguards:** Every bug fix must include a dedicated automated test case that explicitly reproduces the defect and asserts its permanent resolution.

---

## 11. FILE MODIFICATION & CODE CHANGE RULES

### 11.1 File Editing Standards
* **Modify Existing Files Over Creating New Ones:** Before creating a new file, search the codebase. If an existing service, controller, utility file, or UI component already owns that domain responsibility, extend the existing file cleanly.
* **Strict Justification for New Files:** A new file may be created ONLY when required by established architectural separation of concerns (e.g. a new discrete domain module, an isolated DTO, or an independent visual component).
* **Preserve Unrelated Content:** When editing a file, touch ONLY the specific lines, methods, or imports required for the task. Never reformat, reorder, or overwrite unrelated functions.
* **Prohibition of Broad Find-and-Replace:** Never execute global, un-scoped search-and-replace commands across the workspace without manual verification of every affected diff.
`;

---

## 12. UI IMPLEMENTATION RULES

All frontend engineering on the Next.js web application must adhere strictly to [UI_Guid.md](file:///d:/experiencestays/skills/UI_Guid.md).

### 12.1 Mandatory Frontend Directives
1. **The "One-Button Rule" Enforced:** Read `skills/UI_Guid.md` in its entirety before modifying any visual element, even if touching a single button, input field, or margin.
2. **Strict Design Token Adherence:** Use ONLY approved Tailwind utility tokens defined in `UI_Guid.md`. Arbitrary inline styles (e.g. `style={{ color: '#ff2341' }}`) or un-tokensized CSS values are strictly prohibited.
3. **Responsive Breakpoint Standards:** Every visual interface must render cleanly across mobile (375px–430px), tablet (768px–820px), and desktop (1280px–1440px) with **zero horizontal scrollbars**.
4. **Touch Target Dimensions:** All interactive touch elements on mobile viewports must maintain a minimum bounding box of **44x44 CSS pixels**.
5. **State Completeness:** Every dynamic UI component must implement explicit visual designs for Initial/Populated, Loading (accessible skeletons), Empty (helpful fallback text), and Error (retry trigger) states.
6. **No Arbitrary Redesigns:** Never redesign or alter existing layouts, color palettes, or component styling unless explicitly requested by the user.

---

## 13. DATABASE IMPLEMENTATION RULES

All database engineering, schema modeling, and query authoring must adhere strictly to [Database_Schema.md](file:///d:/experiencestays/docs/Database_Schema.md).

### 13.1 Mandatory Database Directives
1. **Pre-Read Mandatory:** Read `docs/Database_Schema.md` in its entirety before modifying any Prisma model, SQL migration, or database query.
2. **Zero Duplicate Tables or Columns:** Inspect existing entities before creating a model. Never introduce duplicate tables or redundant columns.
3. **Strict Integer Currency Rule:** All monetary fields must be stored in integer minor units (Indian Paise: ₹1.00 = 100 paise) typed as `BIGINT`. Floating-point types (`FLOAT`, `REAL`, `DOUBLE PRECISION`) are **STRICTLY PROHIBITED**.
4. **Mandatory Kernel Exclusion Constraints:** Overlapping confirmed reservations on the same property are eliminated via PostgreSQL `btree_gist` exclusion constraints (`excl_booking_no_overlap`).
5. **Referential Integrity & Cascades:** Never apply `ON DELETE CASCADE` to primary business or financial entities (`bookings`, `payments`, `payouts`, `properties`). Use `ON DELETE RESTRICT`.
6. **Soft Deletion & DPDP Compliance:** Implement soft-deletion (`deleted_at TIMESTAMPTZ`) for users and listings. When a user exercises their data erasure right under the DPDP Act 2023, personal identifiers are anonymized, while financial transaction ledgers are preserved permanently for statutory accounting audits (7-year rule).

---

## 14. API IMPLEMENTATION RULES

All backend service authoring, controller routing, and DTO modeling must adhere strictly to [API_Specification.md](file:///d:/experiencestays/docs/API_Specification.md).

### 14.1 Mandatory API Directives
1. **Pre-Read Mandatory:** Read `docs/API_Specification.md` in its entirety before writing or modifying any NestJS controller, route, or DTO.
2. **Zero Duplicate Endpoints:** Never create duplicate endpoints that overlap in functional responsibility.
3. **Predictable REST Resource Naming:** Use plural kebab-case nouns (`/api/v1/properties`, `/api/v1/bookings`). Never embed action verbs in URLs.
4. **Strict DTO Validation:** Every endpoint accepting body or query data must declare a Class-Validator DTO. The global pipe enforces `whitelist: true` and `forbidNonWhitelisted: true`.
5. **Deterministic Envelope:** Format all responses in the standard `{ success: true, statusCode, message, data, meta }` or `{ success: false, statusCode, message, error }` envelope.
6. **Authoritative Server-Side Logic:** Never trust frontend-supplied price totals, fee calculations, or discount percentages. All calculations are executed server-side.
7. **Object-Level Authorization (IDOR Defense):** Every parameterized route (`/properties/:id`, `/bookings/:id`) must verify that the session user owns the resource or possesses verified Co-Host / Admin rights.

---

## 15. SECURITY RULES

Security is non-negotiable and takes precedence over feature delivery velocity. All implementations must adhere strictly to [SECURITY_GUIDELINES.md](file:///d:/experiencestays/skills/SECURITY_GUIDELINES.md).

### 15.1 Mandatory Security Directives
1. **Zero-Trust Backend Authorization:** Never trust frontend role checks or client assertions. Enforce authentication and granular RBAC guards on every protected route.
2. **Argon2id Password Storage:** Passwords must be hashed using Argon2id (`m=65536, t=3, p=1`). MD5, SHA-1, plain SHA-256, and weak bcrypt rounds are strictly banned.
3. **Cryptographic OTPs:** SMS OTPs must be 6 numeric digits generated via CSPRNG (`crypto.randomInt`), with a strict 120-second TTL, 3-attempt lockout, and 60-second dispatch cooldown.
4. **Co-Host Data Redaction Boundary:** Co-Hosts can NEVER be granted permissions to view host bank account numbers, tax identifiers (PAN/GSTIN), or payout ledgers.
5. **Zero Secret Leakage:** Never commit secrets, API keys, or JWT private keys to source control. Never log passwords, OTPs, or bearer tokens in application telemetry.
6. **Input Sanitization:** Sanitize all rich text and markdown inputs via DOMPurify to eliminate Stored Cross-Site Scripting (XSS).

---

## 16. TESTING RULES

Quality gates must be verified before declaring completion. All testing must adhere strictly to [Testing_Guidelines.md](file:///d:/experiencestays/skills/Testing_Guidelines.md).

### 16.1 Mandatory Testing Directives
1. **Pre-Read Mandatory:** Read `skills/Testing_Guidelines.md` in its entirety before writing tests or diagnosing test failures.
2. **Risk-Aligned Test Coverage:** Author unit tests for domain math, API tests for endpoints and DTO validations, and component tests for visual states.
3. **Pervasive Boundary & Negative Scenarios:** Test chronological date inversions, capacity overflows, expired tokens, duplicate submissions, and network timeouts.
4. **Zero Production Data Usage:** Tests must execute against isolated, ephemeral test databases (Testcontainers / Docker).
5. **Real Execution Required:** Execute test runner commands (`npm test`, `npx playwright test`) and verify exit codes before reporting that tests have passed.
6. **No Test Weakening:** Never delete tests, comment out assertions, or alter expected values to force a broken build to turn green.

---

## 17. NO BYPASS RULE

Under no circumstances may a developer or AI coding agent bypass, weaken, disable, or mock away established security controls, business invariants, or engineering protections.

### 17.1 Absolutely Un-Bypassable Controls
* **Authentication Bypass:** Disabling JWT guards or hardcoding mock user headers is strictly forbidden.
* **Authorization & Co-Host Bypass:** Allowing a Co-Host or unauthenticated user to access host banking records is strictly forbidden.
* **Validation Bypass:** Setting `whitelist: false` or removing Class-Validator decorators to allow malformed inputs is strictly forbidden.
* **Database Constraint Bypass:** Removing foreign key constraints, check constraints, or exclusion locks to force inconsistent data insertion is strictly forbidden.
* **Payment Verification Bypass:** Marking a reservation `CONFIRMED` without verifying the server-to-server Razorpay webhook signature is strictly forbidden.
* **Testing Bypass:** Merging code with `--no-verify`, skipping tests via `test.skip`, or fabricating test reports is strictly forbidden.
`;

---

## 18. CHANGE IMPACT ANALYSIS

Before applying any code mutation, developers and AI agents must map and evaluate the full ripple effect across the monorepo architecture.

### 18.1 Dependency Impact Mapping
* **UI Component Mutations:** Changing a shared component in `components/ui` (e.g. `Modal.tsx`, `DatePicker.tsx`) impacts every parent page and form consuming that component. Verify all consuming views.
* **Database Schema Mutations:** Modifying a column in `prisma/schema.prisma` impacts database indexes, Prisma Client generated types, backend repositories, DTO mappers, and API response serialization.
* **API Route Mutations:** Changing a request field in a NestJS DTO impacts frontend API client service functions, form submission payloads, automated Supertest suites, and Swagger API contracts.
* **Minimal Disruption Rule:** Confine changes to the narrowest possible set of files required to satisfy the user's request. Never use a localized bug fix as an excuse to perform unrequested refactoring on surrounding modules.

---

## 19. GIT & CHANGE SAFETY

Version control safety is paramount to prevent data loss and preserve team collaboration.

### 19.1 Git Hygiene & Operational Standards
* **Inspect Git Status First:** Before initiating file edits, inspect `git status` and `git diff` to identify any pre-existing uncommitted modifications made by the user.
* **Never Overwrite User Work:** Never revert, overwrite, or discard uncommitted changes authored by the user without explicit authorization.
* **Atomic & Targeted Diffs:** Keep git diffs strictly focused on the requested task. Do not mix cosmetic lint reformatting across hundreds of unrelated lines into a single functional bug fix commit.
* **No Unsolicited Commits or Pushes:** Do not execute `git commit` or `git push` unless the user explicitly commands you to do so.

---

## 20. ENVIRONMENT & CONFIGURATION RULES

1. **Environment Separation:** Maintain strict runtime and configuration isolation between `development`, `testing`, `staging`, and `production`.
2. **Zero Hardcoded Secrets:** Credentials, database connection strings, JWT signing keys, Razorpay webhook secrets, and MSG91 auth tokens MUST NEVER be committed to repository files. They must be loaded exclusively via environment variables (`.env`).
3. **Template Synchronization:** Whenever a new environment variable is introduced to application configuration, update `.env.example` in the same turn with a sanitized placeholder and descriptive comment.
4. **No Production Keys in Testing:** Production API keys or database connection strings MUST NEVER be utilized in local development or automated CI/CD runners.

---

## 21. DEPENDENCY MANAGEMENT RULES

1. **Pre-Installation Audit:** Before installing any third-party npm package, verify whether the required capability is already provided by the existing runtime (e.g. native Node.js `crypto`, built-in Fetch API) or an installed dependency.
2. **Tech Stack Compatibility:** Every proposed dependency must be fully compatible with Next.js (App Router), React 18+, NestJS 10+, TypeScript 5+, and Node.js 20+ LTS.
3. **Security & Vulnerability Auditing:** Packages with unresolved high or critical vulnerabilities (`npm audit`) are strictly prohibited.
4. **No Duplicate Libraries:** Do not install alternative libraries that duplicate existing functionality (e.g., installing Axios when Ky or Fetch is standardized; installing Day.js when Date-fns is established).

---

## 22. ERROR HANDLING & LOGGING RULES

1. **No Silent Error Swallowing:** Empty `catch (e) {}` blocks or unhandled promise rejections that swallow errors are strictly forbidden. Every error must be caught, handled, or propagated through standard exception filters.
2. **Sanitized User Error Envelopes:** Client-facing responses must return clean, actionable error messages formatted in the standard error envelope. Internal database error codes, SQL queries, and stack traces MUST NEVER be exposed to clients.
3. **Zero Secret Logging:** Application loggers (Winston / Pino) MUST NEVER log passwords, OTPs, JWT access tokens, credit card tokens, full PAN numbers, or Aadhaar numbers. Sensitive parameters must be replaced with `[REDACTED]`.
4. **Structured JSON Telemetry:** Backend application logs must be emitted as structured JSON containing timestamp, severity level, request correlation ID (`x-request-id`), context module, and message.

---

## 23. DOCUMENTATION SYNCHRONIZATION RULES

When code evolves, the project documentation must evolve simultaneously. Divergence between documentation and implementation is considered technical debt and a defect.

### 23.1 Synchronization Requirements
* **API Contract Mutations:** If an endpoint URL, DTO property, or response envelope changes, update `docs/API_Specification.md` in the exact same turn.
* **Database Schema Mutations:** If a table, column, index, or constraint changes, update `docs/Database_Schema.md` in the exact same turn.
* **UI Design Token Changes:** If design tokens, breakpoints, or component standards change, update `skills/UI_Guid.md` in the exact same turn.
* **Security & Auth Changes:** If authentication rules, rate limits, or access controls change, update `skills/SECURITY_GUIDELINES.md` in the exact same turn.
* **Testing Protocol Changes:** If testing frameworks or quality gate thresholds change, update `skills/Testing_Guidelines.md` in the exact same turn.
* **Architecture / Stack Updates:** If a library or framework version changes, update `docs/TECH_STACK.md` in the exact same turn.
`;

---

## 24. MANDATORY WORKFLOW FOR EVERY NEW USER PROMPT

Every developer and AI coding agent working on Experience Stays must execute tasks through the following strict 5-phase sequential lifecycle:

```mermaid
flowchart TD
    P1[Phase 1: Mandatory Documentation Review] --> P2[Phase 2: Task & Dependency Analysis]
    P2 --> P3[Phase 3: Targeted Implementation]
    P3 --> P4[Phase 4: Rigorous Quality Verification]
    P4 --> P5[Phase 5: Transparent Completion Report]
```

### Phase 1: Documentation Review
1. Read `PRD.md` in full.
2. Read `docs/TECH_STACK.md` in full.
3. Read `skills/CODING_STANDARD.md` in full.
4. Read `skills/SECURITY_GUIDELINES.md` in full.
5. Classify the task and read all applicable task-specific files (`skills/UI_Guid.md`, `docs/Database_Schema.md`, `docs/API_Specification.md`, `skills/Testing_Guidelines.md`).
6. Extract and hold all relevant business rules and constraints in working memory.

### Phase 2: Task & Dependency Analysis
1. Understand the exact problem or feature requested by the user.
2. Inspect existing code, components, controllers, and database models.
3. Identify all directly affected files and their downstream dependencies.
4. Formulate the smallest complete, non-breaking architectural solution.
5. Identify regression risks and define the verification strategy.

### Phase 3: Targeted Implementation
1. Adhere strictly to the approved design systems, DTO schemas, and database constraints.
2. Touch ONLY those files genuinely necessary to satisfy the request.
3. Preserve all existing, unrelated functionality.
4. Deliver the real root-cause implementation; never introduce temporary workarounds or dummy buttons.
5. Avoid unrequested refactoring, extra pages, or speculative features.

### Phase 4: Rigorous Quality Verification
1. Inspect the resulting code diffs to confirm zero unintended changes.
2. Execute TypeScript type checking (`tsc --noEmit`) to verify zero type errors.
3. Run relevant automated unit, component, API, or database tests.
4. Verify responsive rendering in real browser sessions where applicable.
5. Inspect application telemetry and browser console to confirm zero unhandled exceptions.

### Phase 5: Transparent Completion Report
1. Present an honest, evidence-based final report using the required structure.
2. Detail all files modified and explain the architectural justification for each.
3. Report actual verification results, clearly disclosing any skipped tests or environmental limits.

---

## 25. FINAL COMPLETION REPORT RULES

Completion reports must be rigorous, honest, and backed by verifiable evidence. Vague claims such as "Everything is working" or "All tests passed" without supporting details are strictly prohibited.

### 25.1 Standard Completion Report Template

```markdown
## Task Summary
* **Requested Task:** Concise description of the user's prompt.
* **Actual Result:** Summary of the concrete solution delivered.
* **Completion Status:** COMPLETE | PARTIALLY COMPLETE (with justification)

## Documentation Reviewed
* `PRD.md`: Read & verified business rules [e.g. BR-01, BR-03].
* `docs/TECH_STACK.md`: Verified library versions & architectural patterns.
* `skills/CODING_STANDARD.md`: Verified TypeScript standards & file organization.
* `skills/SECURITY_GUIDELINES.md`: Verified auth & data protection rules.
* Task-Specific Documents: [E.g., `skills/UI_Guid.md`, `docs/API_Specification.md`].

## Files Changed
| File Path | Nature of Change | Justification |
|---|---|---|
| `d:\experiencestays\...` | Modified / Created | Explain why this modification was strictly necessary |

## Verification Evidence
| Verification Check | Exact Tool / Command Executed | Observable Outcome |
|---|---|---|
| Type Checking | `npx tsc --noEmit` | Exit code 0; 0 type errors |
| Unit / API Tests | `npm test -- <test-path>` | 8 passed, 0 failed |
| UI Inspection | Visual verification at 375px & 1280px | 0 horizontal scroll; 44px touch targets |
| Console Telemetry | Browser DevTools / NestJS Log | Zero unhandled exceptions or error envelopes |

## Remaining Issues & Disclosures
* Disclose any unexecuted tests, environment limitations (e.g. missing external API keys), or pending client decisions.
```

---

## 26. ABSOLUTE PROHIBITIONS

The following 26 actions are strictly prohibited across all engineering activities on Experience Stays:

1. **PROHIBITION 1:** Submitting fake implementations, hollow logic, or mock data presented as live.
2. **PROHIBITION 2:** Submitting fake completion reports or claiming "Done" when work remains incomplete.
3. **PROHIBITION 3:** Fabricating test execution output or creating trivial `expect(true).toBe(true)` assertions.
4. **PROHIBITION 4:** Implementing temporary fixes, monkey-patches, or workarounds instead of root-cause solutions.
5. **PROHIBITION 5:** Creating dummy buttons or controls with empty or alert-only handlers.
6. **PROHIBITION 6:** Introducing unrequested navigation tabs, sidebar links, or placeholder pages.
7. **PROHIBITION 7:** Introducing unrequested third-party packages or utility libraries.
8. **PROHIBITION 8:** Performing unrequested refactoring of unrelated working code.
9. **PROHIBITION 9:** Breaking, disabling, or commenting out existing working features.
10. **PROHIBITION 10:** Bypassing authentication, role guards, or Co-Host permission checks.
11. **PROHIBITION 11:** Permitting Co-Hosts to view host bank accounts, PAN numbers, or payout ledgers.
12. **PROHIBITION 12:** Bypassing Class-Validator DTO pipes or setting `whitelist: false`.
13. **PROHIBITION 13:** Bypassing PostgreSQL foreign keys, check constraints, or exclusion locks.
14. **PROHIBITION 14:** Storing monetary values as floating-point numbers instead of integer Paise (`BIGINT`).
15. **PROHIBITION 15:** Storing passwords in plaintext or using weak hashing algorithms (MD5, SHA-1).
16. **PROHIBITION 16:** Trusting client-calculated booking totals, platform fees, or discount amounts.
17. **PROHIBITION 17:** Confirming a booking without verifying server-to-server payment webhook signatures.
18. **PROHIBITION 18:** Using live production database connection strings or secrets in tests or development.
19. **PROHIBITION 19:** Deleting or weakening existing tests to force a failing CI/CD pipeline to pass.
20. **PROHIBITION 20:** Skipping mandatory documentation reading before starting a task.
21. **PROHIBITION 21:** Claiming an integration or API works without executing verification tests.
22. **PROHIBITION 22:** Overwriting or reverting uncommitted user changes in Git.
23. **PROHIBITION 23:** Executing destructive migrations that result in permanent data loss without explicit approval.
24. **PROHIBITION 24:** Implementing speculative tables or code for Verticals 2 (OTA) or 3 (Long-Term Rentals).
25. **PROHIBITION 25:** Committing secrets, private keys, or API tokens to version control.
26. **PROHIBITION 26:** Modifying application code or configuration when the user requested documentation only.

---

## 27. MOST IMPORTANT FINAL PRINCIPLE

```
========================================================================================
                          EXPERIENCE STAYS CORE PRINCIPLE
   FOLLOW APPROVED RULES, PRESERVE EXISTING FUNCTIONALITY, AND IMPLEMENT ONLY WHAT IS REQUESTED.
========================================================================================
```

Every engineer and AI coding agent working on Experience Stays must commit this principle to memory:
* Read the mandatory documentation before every task.
* Analyze the real existing project before modifying a single line.
* Treat security, data integrity, and business invariants as unyielding constraints.
* Fix root causes, not symptoms.
* Make only necessary and justified changes.
* Preserve all unrelated existing functionality.
* Never bypass rules, never fake implementations, and never claim success without proof.

**The ultimate goal is not merely to make the requested code change work; it is to make it work correctly, securely, and seamlessly while safeguarding the architectural integrity, stability, and commercial excellence of the entire Experience Stays ecosystem.**
`;
