# EXPERIENCE STAYS — PHASE DOCUMENTATION SYSTEM GUIDE (`PHASES_GUIDE.md`)

**Document Name:** Feature Phase Documentation System & Lifecycle Handbook  
**File Identifier:** PHASES_GUIDE.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Location:** `d:\experiencestays\docs\phases\PHASES_GUIDE.md`  
**Target Roles:** Product Managers, Technical Leads, Software Engineers, AI Coding Agents (Antigravity, Cursor, Windsurf)  
**Authority Level:** MANDATORY OPERATIONAL CONSTITUTION FOR PRODUCT PLANNING & PHASE SPECIFICATION  
**Master Principle:** *I control when a phase is created. I control when a phase is implemented. Creating a phase document and implementing that phase are two completely separate activities. Never confuse them.*

---

## 1. PURPOSE & ARCHITECTURE OF THE PHASE SYSTEM

The Phase Documentation System serves as the structured product planning, architectural brainstorming, and implementation preparation layer for **Experience Stays**.

### 1.1 The Bridge from Natural Language to Engineering Precision
In agile product development, requirements frequently originate as conversational briefs, bulleted feature ideas, user feedback, or partial problem statements:
* A list of desired guest or host capabilities.
* A complete business workflow (e.g. instant booking checkout or dispute resolution).
* A specialized UI/UX interaction flow (e.g. mobile search filters with map viewports).
* A backend architectural need (e.g. distributed idempotency or payout scheduling).

The Phase Documentation System transforms these natural-language inputs into an implementation-ready, highly structured, unambiguous specification file called a **Phase Document** (`PHASE_XX.md`).

### 1.2 What a Phase Document Must Deliver
Every phase document authored within this system must exhaustively answer:
* **WHAT** needs to be built (features, sub-features, UI screens, API endpoints, schema models).
* **WHY** it is needed (business context, user problem, commercial rationale).
* **HOW** it must behave (step-by-step user workflows, state machine transitions, edge cases).
* **WHO** interacts with it (Guest, Host, Co-Host, Super Admin permissions and view boundaries).
* **WHAT RULES** govern it (invariants from `PRD.md`, `SECURITY_GUIDELINES.md`, `Database_Schema.md`).
* **HOW COMPLETION IS PROVEN** (verifiable acceptance criteria, unit/API/E2E tests from `Testing_Guidelines.md`).

---

## 2. STRICT SEPARATION: CREATION VS. IMPLEMENTATION

**CREATING A PHASE DOCUMENT DOES NOT AUTHORIZE IMPLEMENTATION.**

This is a non-negotiable operational boundary. Writing specification documentation and writing application code are completely independent activities.

```mermaid
flowchart LR
    A["User Request: Draft Phase Document"] --> B["Deep Analysis & Brainstorming"]
    B --> C["Author docs/phases/phase-XX/PHASE_XX.md"]
    C --> D["Verify Compliance & Stop"]
    D -.-> E["SEPARATION BARRIER: No Code Written"]
    E --> F["Explicit User Prompt: 'Implement Phase XX'"]
    F --> G["Execution Workflow & Automated Tests"]
```

### When Authoring a Phase Document:
* You MUST analyze requirements, brainstorm workflows, specify contracts, and document the phase.
* You MUST verify the phase document against project rules and update the Central Phase Index.
* **YOU MUST STOP IMMEDIATELY UPON COMPLETING THE DOCUMENT.**
* You MUST NEVER write frontend components, create backend controllers, generate Prisma migrations, install npm packages, or modify application source code.

---

## 3. STRICT CREATION PERMISSION

Phase files (`PHASE_XX.md`) and their containing directories (`phase-XX/`) MUST be created **ONLY when the user explicitly instructs you to create, draft, prepare, or document a phase**.

### 3.1 Explicit Authorization Triggers:
* *"Create a phase for the guest wishlist feature."*
* *"Make Phase 01 for the complete booking workflow."*
* *"Convert these requirements into a phase document."*
* *"Prepare the next phase for host onboarding."*
* *"Draft Phase 02 covering co-host permissions."*

### 3.2 Prohibited Unprompted Creation:
If the user is discussing ideas, asking for architectural advice, brainstorming workflows, or asking general questions:
* **DO NOT** create phase directories or markdown files.
* Discuss, analyze, and clarify requirements conversationally until the user gives explicit instruction to record them as a phase document.

---

## 4. MANDATORY DOCUMENTATION REVIEW BEFORE CREATING ANY PHASE

Before authoring any phase document, the agent must execute the mandatory documentation review workflow defined in [AGENTS.md](file:///d:/experiencestays/AGENTS.md) and [PROJECT_RULES.md](file:///d:/experiencestays/PROJECT_RULES.md). Never rely on conversational memory or assumptions.

### Required Reading Checklist:
1. `AGENTS.md` (root entry point).
2. `PROJECT_RULES.md` (master constitution).
3. `PRD.md` (functional requirements, 27 workflows, business rules `[BR-01]` to `[BR-35]`).
4. `docs/TECH_STACK.md` (approved tech stack, libraries, infrastructure).
5. `skills/CODING_STANDARD.md` (monorepo organization, TypeScript conventions).
6. `skills/SECURITY_GUIDELINES.md` (Argon2id, OTP rules, IDOR defenses, PII protection).
7. `docs/phases/PHASES_GUIDE.md` (this file).
8. `docs/phases/PHASE_TEMPLATE.md` (standard 30-section template).
9. Existing phase documents in `docs/phases/` (to prevent scope overlap and verify numbering).
10. All applicable domain specifications:
    * `skills/UI_Guid.md` (if the phase includes UI components, modals, or pages).
    * `docs/Database_Schema.md` (if the phase involves entities, tables, or queries).
    * `docs/API_Specification.md` (if the phase defines REST endpoints, DTOs, or webhooks).
    * `skills/Testing_Guidelines.md` (to define phase testing criteria and verification standards).

---

## 5. DEEP REQUIREMENT ANALYSIS & BRAINSTORMING PROTOCOL

Do not simply translate the user's bullet points into markdown headings. You must conduct a structured, deep architectural analysis across 9 dimensions before writing:

### A. Business & Problem Understanding
* What is the core business objective and user friction being resolved?
* What is the expected measurable commercial or user experience outcome?
* Separate explicit user instructions from inferred technical details.

### B. User Persona & Role Analysis
Map the feature against the 4 core roles:
* **Guest:** Public discovery, booking, personal reservation management, verified reviews.
* **Host:** Owned property configuration, availability calendar, pricing overrides, earnings.
* **Co-Host:** Delegated, property-scoped operational capabilities (`CAN_MANAGE_PHOTOS`, `CAN_MANAGE_CALENDAR`, `CAN_MESSAGE_GUESTS`). **Invariant:** Co-Hosts NEVER have access to host bank credentials, PAN/GSTIN, or payout ledgers.
* **Super Admin:** Platform-wide oversight, physical listing verification, account moderation.

### C. Complete Workflow Breakdown
Break every user journey into 10 explicit sequential stages:
1. Entry point (URL, navigation trigger, or state hook).
2. User action (input submission, button click, date selection).
3. System response (optimistic UI update, loading skeleton).
4. Validation (client-side form validation, backend DTO validation).
5. Business logic execution (availability lock, price calculation).
6. State transition (e.g. `PENDING_PAYMENT` to `CONFIRMED`).
7. Positive outcome (success toast, confirmation view, email dispatch).
8. Failure outcome (graceful error message, retry trigger).
9. Edge cases (race condition, network timeout, expired token).
10. Next available action (return to search, navigate to Trips).

### D. Functional Requirements
* Enumerate core features, sub-features, and supporting utilities.
* Specify exact form fields, types, character limits, and visual controls.
* Define search, filter, and sorting behaviors where applicable.

### E. Business Rules & Invariants
* Explicitly cite established business rules from `PRD.md` (e.g. `[BR-01]` 30-night short-stay cap, `[BR-03]` checkout-date host payouts, `[BR-04]` dispute escrow freezes, `[BR-26]` contact info redaction).
* Never invent arbitrary business rules.

### F. Edge Cases & Failure Scenarios
* Detail system behavior under empty states, duplicate submissions, network dropouts, expired sessions, and concurrent requests.

### G. Security & Data Protection
* Detail authentication requirements (Bearer JWT), object-level authorization (IDOR protection), PII encryption (AES-256-GCM), and rate limits.

### H. Technical Dependencies
* Map frontend components, backend NestJS services, Prisma models, Redis keys, and third-party vendors (Razorpay, MSG91, Google Maps, Cloudflare R2).

### I. Scope Boundaries
* Explicitly categorize what is **In-Scope**, what is **Out-of-Scope**, and what is deferred to **Future Horizon** (Vertical 2 OTA or Vertical 3 Long-Term Rentals).

---

## 6. PHASE NUMBERING & DIRECTORY CONVENTIONS

### 6.1 Sequential Numbering Convention
Phases are strictly sequential, zero-padded two-digit integers:
* `Phase 01` (`phase-01`)
* `Phase 02` (`phase-02`)
* `Phase 03` (`phase-03`)
* `Phase N` (`phase-N`)

### 6.2 Directory & File Layout
Each phase resides in its own isolated folder containing exactly one primary specification file:

```text
docs/
└── phases/
    ├── PHASES_GUIDE.md        # Central system handbook & index
    ├── PHASE_TEMPLATE.md      # Master 30-section document template
    ├── phase-01/
    │   └── PHASE_01.md        # Primary Phase 01 specification
    ├── phase-02/
    │   └── PHASE_02.md        # Primary Phase 02 specification
    └── phase-03/
        └── PHASE_03.md        # Primary Phase 03 specification
```

### 6.3 Pre-Creation Numbering Audit:
Before creating a new phase:
1. Scan `docs/phases/` for existing `phase-XX` directories.
2. Identify the highest existing integer `N`.
3. Verify zero gaps in the sequence.
4. Assign the next sequential integer (`N + 1`).
5. **NEVER overwrite an existing phase document.**
6. **NEVER reuse or decrement a phase number.**
7. If the user explicitly asks for a phase number that already exists, alert the user to the conflict and request clarification before proceeding.

---

## 7. MANDATORY PHASE DOCUMENT STRUCTURE

Every phase document must follow the standard 30-section structure defined in [PHASE_TEMPLATE.md](file:///d:/experiencestays/docs/phases/PHASE_TEMPLATE.md).

```text
1. Phase Overview
2. Phase Objectives
3. Business Context & Problem Statement
4. Expected Outcomes
5. Requirement Summary & Decision Transparency
6. User Roles & Permission Matrix
7. Feature Breakdown
8. Detailed Functional Requirements
9. Complete User Workflows (Step-by-Step)
10. UI/UX & Design System Requirements
11. Business Logic & Invariant Rules
12. Data & Relational Schema Requirements
13. API & Backend Contract Requirements
14. Third-Party Integrations & External Services
15. Notifications, Communications & Alerts
16. Security, Privacy & Compliance Requirements
17. Edge Cases, Failure Modes & Resilience
18. Validation Rules (Client & Server)
19. Component State Matrix (Initial, Loading, Empty, Error)
20. Scope Definition (In-Scope Boundary)
21. Out-of-Scope Items
22. Dependencies, Prerequisites & Blockers
23. Architectural Implementation Sequence
24. Verifiable Acceptance Criteria
25. Quality Assurance & Testing Requirements
26. Performance & Accessibility Standards
27. Risk Assessment & Mitigation Strategies
28. Open Questions & Pending Decisions
29. Future Horizon & Extensibility Considerations
30. Phase Sign-Off & Completion Checklist
```

---

## 8. REQUIREMENT CLASSIFICATION & DECISION TRANSPARENCY

To eliminate ambiguity between confirmed business mandates and engineering suggestions, every significant requirement in a phase document must be classified using these tags:

* **`[CONFIRMED REQUIREMENT]`**: Explicitly mandated by the user or established in approved project documentation (`PRD.md`, `Database_Schema.md`, etc.). Must be built as specified.
* **`[DERIVED REQUIREMENT]`**: Necessary technical or logical detail deduced to make a confirmed workflow function safely.
* **`[RECOMMENDATION]`**: Architectural or UX enhancement suggested by the architect that requires user approval before implementation.
* **`[OPEN DECISION]`**: A requirement with multiple valid approaches that cannot be resolved safely without user input. Must be highlighted in Section 28 (Open Questions).
* **`[OUT OF SCOPE]`**: Explicitly excluded from this phase to prevent scope bloat.

**CRITICAL INVARIANT:** Never disguise an unconfirmed engineering recommendation as a confirmed business requirement.

---

## 9. PHASE QUALITY STANDARDS & ANTI-VAGUENESS RULES

Phase documents must be implementation-ready engineering blueprints, not high-level marketing summaries.

### 9.1 Prohibited Vague Statements vs. Required Concrete Invariants:
* ❌ *Vague:* "Make the booking form secure and validate inputs."  
  ✅ *Concrete:* "Enforce strict Class-Validator DTO pipes; validate `checkInDate` >= `CURRENT_DATE`; validate `checkOutDate` > `checkInDate`; enforce short-stay duration between 1 and 30 nights [BR-01]; reject un-whitelisted properties with HTTP 400."
* ❌ *Vague:* "Handle payment errors gracefully."  
  ✅ *Concrete:* "If Razorpay webhook signature verification fails, log security event in `security_events_log`, return HTTP 401, and do NOT transition booking status. If payment authorization fails, maintain booking status as `PENDING_PAYMENT` until 15-minute expiration deadline."
* ❌ *Vague:* "Make the page responsive."  
  ✅ *Concrete:* "Verify 0 horizontal scrollbars at 375px (mobile portrait), 768px (tablet portrait), and 1280px (desktop). Maintain 44px minimum touch targets on mobile filter triggers."

---

## 10. IMPLEMENTATION AUTHORIZATION & EXECUTION WORKFLOW

Implementation begins **ONLY** when the user issues an explicit implementation directive (e.g. *"Implement Phase 01"*, *"Build Phase 02 now"*).

When authorized, execute the implementation following this sequential 14-step protocol:
1. Read `AGENTS.md` and `PROJECT_RULES.md`.
2. Read the 4 global mandatory documents (`PRD.md`, `TECH_STACK.md`, `CODING_STANDARD.md`, `SECURITY_GUIDELINES.md`).
3. Read the target phase document in full (`docs/phases/phase-XX/PHASE_XX.md`).
4. Read all task-specific documents referenced in the phase.
5. Inspect existing code, components, controllers, and schemas in the workspace.
6. Verify that all phase prerequisites and dependencies have been satisfied.
7. Map the minimal complete change set.
8. Implement the database changes / migrations (if applicable).
9. Implement the backend NestJS DTOs, services, and controllers (if applicable).
10. Implement the frontend Next.js components, pages, and hooks (if applicable).
11. Execute automated type checks (`tsc --noEmit`) and linter checks.
12. Execute automated unit, API, and component tests as specified in the phase.
13. Verify visual rendering and responsive behavior in a real browser session.
14. Deliver a transparent completion report adhering to `PROJECT_RULES.md` Section 25.

---

## 11. PHASE UPDATES & VERSION CONTROL

If the user requests changes to an existing phase document:
1. Read the complete existing phase document.
2. Update only the affected sections while preserving unrelated approved requirements.
3. Record significant requirement additions or modifications in a `Revision History` table inside the phase document.
4. If splitting, merging, or reordering phases is requested, audit all cross-phase dependencies before moving files. Never break existing documentation links.

---

## 12. CENTRAL PHASE INDEX

This master index tracks all formal phase documents created within the Experience Stays ecosystem. It must be updated immediately upon the creation or completion of any phase document.

| Phase # | Phase Title | Summary Description | Documentation Status | Implementation Status | Dependencies | Document Path |
|---|---|---|---|---|---|---|
| **Phase 00** | **Project Scaffolding, Monorepo Workspace & Developer Tooling** | pnpm monorepo setup (`apps/web`, `apps/api`, `packages/database`, `packages/types`), Docker Compose (PostgreSQL 16 & Redis 7), Prettier, ESLint flat config, Husky git hooks, and root automation scripts. | **Complete** | **COMPLETED** | None | `docs/phases/phase-00/PHASE_00.md` |
| **Phase 01** | **Core Database Schema, Security Foundation & Authentication Engine** | Initial models (User, Role, UserRole, UserSession, HostApplication), local PostgreSQL migration, Argon2id hashing, dual-token JWT sessions (15m/7d rotation), RolesGuard, and AuthModule. | **Complete** | **COMPLETED** | Phase 00 | `docs/phases/phase-01/PHASE_01.md` |
| **Phase 02.1** | **Public Website Shell, Multi-Step Host Onboarding Wizard & Super Admin Query Portal** | Public portfolio shell (Home, About, Contact maintenance notice), Airbnb-style multi-step host wizard (reference images 1-15, bottom progress bar, address, categories, amenities, price), Super Admin credentials (`admin@experiencestays.com`), and "Requested Host Query" read-only review table. | **Complete** | **COMPLETED** | Phase 01 | `docs/phases/phase-02/PHASE_02_1.md` |
| **Phase 02.2** | **Host Wizard Media, Copywriting, Dynamic Pricing, Discounts & Safety Disclosures** | Full Airbnb-grade listing setup (reference images 1-15: 5-photo upload grid with Cover Photo badge, title with 50-char counter, highlight pills, 500-char description, Step 3 3D intro, manual review vs Instant Book, ₹ nightly pricing + weekend surcharge + similar listings map modal, 4-tier discount matrix, safety disclosures). | **Complete** | **COMPLETED** | Phase 02.1 | `docs/phases/phase-02/PHASE_02_2.md` |
| **Phase 02.3** | **Final Regulatory Details, Residential Verification, Listing Submission Engine & Celebratory Confirmation Modal** | Host residential address form (private data), business entity toggle, action button renamed to "Submit Listing", center-screen celebratory "Thank You!" pop modal with email review notice, unified end-to-end payload ingestion into PostgreSQL `host_applications`, and Super Admin query view readiness. | **Complete** | **COMPLETED** | Phase 02.2 | `docs/phases/phase-02/PHASE_02_3.md` |
| **Phase 02.4** | **Explore Hub, Dedicated /login Route, User Governance (Block, Soft-Delete), Blocked Notice & Super Admin Appeals Management** | Explore page, dedicated `/login?redirect_url=...` with custom background, Super Admin account moderation (block with reason, unblock, soft-delete), blocked account enforcement screen ("Your account has been removed" - Ref Image 1), user statement appeal journey ("Write your statement" - Ref Image 2), and Super Admin "Appeals" review tab. | **Complete** | **APPROVED FOR IMPLEMENTATION** | Phase 02.3 | `docs/phases/phase-02/PHASE_02_4.md` |
| **Phase 02.5** | **In-Page Guest Auth Modal, Frictionless Guest Onboarding & Conditional Host Verification Gate** | In-page auth modal on `/explore` with dismiss cross (`X`) button, frictionless guest registration ending at Community Commitment ("Everyone belongs here"), unblocked guest browsing, and conditional "Become a Host" gate: unverified users must complete 2-step OTP verification before proceeding, while verified users navigate directly to `/become-a-host` (Step 1 address setup). | **Complete** | **COMPLETED** | Phase 02.4 | `docs/phases/phase-02/PHASE_02_5.md` |
| **Phase 03** | **Guest Profile System, Privacy & Visibility Controls, Interactive Profile Prompts, Travel Stamps & Lifestyle Interests Engine** | Comprehensive human-centered profile engine matching Airbnb references 1-12: first-time 3-step privacy onboarding sequence (visibility tiers, preview Full vs Limited view with padlock), Master Profile Studio (`/users/profile`), 13 interactive prompt modals with character limits, "About me" bio, "Where I've been" travel stamps with interactive toggle, and 20-category lifestyle interests selector. | **Complete** | **APPROVED FOR IMPLEMENTATION** | Phase 02.5 | `docs/phases/phase-03/PHASE_03.md` |
| **Phase 03.1** | **Public Help Centre Portal, Knowledge Base CMS & Admin Query Desk** | Public Help Centre portal matching Image 2 layout (/help opened in new tab from user menu): personalized hero, search bar, 5 category tabs (Guest, Home host, Experience host, Service host, Travel admin), visual guide cards, public inbound query submission box, Super Admin CMS, and dedicated Admin "Queries" tracking desk with status controls (Read, Resolved) and zero outbound reply bloat. | **Complete** | **COMPLETED** | Phase 02.5 | `docs/phases/phase-03/PHASE_03_1.md` |
| **Phase 03.2** | **Become a Host Reference Video-Matched Property Showcase Animation Engine** | Seamless 5-state animated property showcase on `/become-a-host` inside the exact frame beside 'Set up your Experience Stays listing': Initial Card View ➔ Smooth Image Expansion ➔ Grand Showcase ➔ Return to Card ➔ Next Property Blur/Zoom Transition in an infinite automated loop across curated Indian luxury stays. | **Complete** | **COMPLETED** | Phase 02.5 | `docs/phases/phase-03/PHASE_03_2.md` |

*(When a new phase is explicitly requested and created, append a row to this index documenting its status.)*

---

## 13. PRE-RELEASE PHASE VERIFICATION CHECKLIST

Before finalizing any new phase document, the author must complete this 12-point sign-off:
- [ ] Phase directory named strictly `phase-XX` with matching `PHASE_XX.md`.
- [ ] Number assigned sequentially with zero gaps from previous phases.
- [ ] Template adherence verified against all applicable sections of `PHASE_TEMPLATE.md`.
- [ ] All 4 user roles evaluated (Guest, Host, Co-Host with granular limits, Super Admin).
- [ ] Complete step-by-step user workflows documented (happy path and failure modes).
- [ ] Business rules explicitly cross-referenced against `PRD.md`.
- [ ] Data models and types aligned with `Database_Schema.md` (integer Paise, exclusion locks).
- [ ] API endpoints and DTO envelopes aligned with `API_Specification.md`.
- [ ] Measurable acceptance criteria defined.
- [ ] Open questions and unconfirmed decisions explicitly listed.
- [ ] Central Phase Index updated in `PHASES_GUIDE.md`.
- [ ] **ZERO APPLICATION CODE WRITTEN OR MODIFIED.**
