# EXPERIENCE STAYS — PHASE SPECIFICATION TEMPLATE (`PHASE_TEMPLATE.md`)

**Document Name:** Standard Feature Phase Specification Template  
**File Identifier:** PHASE_TEMPLATE.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Location:** `d:\experiencestays\docs\phases/PHASE_TEMPLATE.md`  
**Purpose:** Mandatory blueprint for all future `PHASE_XX.md` specification files.  
**Usage Instructions:** Copy this entire template when creating a new phase document (e.g. `docs/phases/phase-01/PHASE_01.md`). Populate every applicable section with concrete, unambiguous requirements. Do not delete sections; if a section is not applicable to a specific phase, mark it `Not Applicable [N/A]` with a short justification.

---

```markdown
# EXPERIENCE STAYS — PHASE [XX]: [PHASE TITLE]

**Document Name:** Phase Specification Document — Phase [XX]  
**File Identifier:** PHASE_[XX].md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** docs/phases/phase-[xx]/PHASE_[XX].md  
**Phase Status:** DRAFT | APPROVED FOR IMPLEMENTATION | IN PROGRESS | COMPLETED  
**Implementation Authorization:** NOT AUTHORIZED (Documentation Only) | AUTHORIZED BY USER  
**Author / Architect:** Senior Solutions Architect & Engineering Lead  
**Created Date:** YYYY-MM-DD  
**Last Updated:** YYYY-MM-DD  

---

## TABLE OF CONTENTS
1. [Phase Overview](#1-phase-overview)
2. [Phase Objectives](#2-phase-objectives)
3. [Business Context & Problem Statement](#3-business-context--problem-statement)
4. [Expected Outcomes](#4-expected-outcomes)
5. [Requirement Summary & Decision Transparency](#5-requirement-summary--decision-transparency)
6. [User Roles & Permission Matrix](#6-user-roles--permission-matrix)
7. [Feature Breakdown](#7-feature-breakdown)
8. [Detailed Functional Requirements](#8-detailed-functional-requirements)
9. [Complete User Workflows](#9-complete-user-workflows)
10. [UI/UX & Design System Requirements](#10-uiux--design-system-requirements)
11. [Business Logic & Invariant Rules](#11-business-logic--invariant-rules)
12. [Data & Relational Schema Requirements](#12-data--relational-schema-requirements)
13. [API & Backend Contract Requirements](#13-api--backend-contract-requirements)
14. [Third-Party Integrations & External Services](#14-third-party-integrations--external-services)
15. [Notifications, Communications & Alerts](#15-notifications-communications--alerts)
16. [Security, Privacy & Compliance Requirements](#16-security-privacy--compliance-requirements)
17. [Edge Cases, Failure Modes & Resilience](#17-edge-cases-failure-modes--resilience)
18. [Validation Rules](#18-validation-rules)
19. [Component State Matrix](#19-component-state-matrix)
20. [Scope Definition](#20-scope-definition)
21. [Out-of-Scope Items](#21-out-of-scope-items)
22. [Dependencies, Prerequisites & Blockers](#22-dependencies-prerequisites--blockers)
23. [Architectural Implementation Sequence](#23-architectural-implementation-sequence)
24. [Verifiable Acceptance Criteria](#24-verifiable-acceptance-criteria)
25. [Quality Assurance & Testing Requirements](#25-quality-assurance--testing-requirements)
26. [Performance & Accessibility Standards](#26-performance--accessibility-standards)
27. [Risk Assessment & Mitigation Strategies](#27-risk-assessment--mitigation-strategies)
28. [Open Questions & Pending Decisions](#28-open-questions--pending-decisions)
29. [Future Horizon & Extensibility Considerations](#29-future-horizon--extensibility-considerations)
30. [Phase Sign-Off & Completion Checklist](#30-phase-sign-off--completion-checklist)

---

## 1. PHASE OVERVIEW
* **Executive Summary:** [High-level 2-3 paragraph overview of the capabilities provided in this phase].
* **Core Value Proposition:** [Primary value delivered to guests, hosts, or administrators].
* **Target Milestone:** [E.g., MVP Core Booking Engine, Host Onboarding Release].

---

## 2. PHASE OBJECTIVES
Enumerate the concrete, measurable engineering objectives:
1. [Objective 1: E.g., Implement server-side quote calculation engine with 100% integer arithmetic].
2. [Objective 2: E.g., Eliminate overlapping reservation race conditions via btree_gist exclusion constraints].
3. [Objective 3: E.g., Build mobile-first date picker and booking drawer adhering to WCAG 2.2 AA].

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT
* **Current State:** [Describe how the system operates currently or the gap that exists].
* **User Problem:** [Detail the specific user friction, host operational bottleneck, or business risk].
* **Commercial Rationale:** [Why this phase is essential for Experience Stays commercial success].

---

## 4. EXPECTED OUTCOMES
* **User Experience Outcome:** [What the user will experience upon release].
* **Engineering & Architectural Outcome:** [Clean modular services, reusable components, zero regressions].
* **Business Metrics Impact:** [Impact on conversion rate, booking velocity, or host satisfaction].

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY
Classify all requirements in this phase using the standard tags:

| Requirement Description | Classification Tag | Source / Decision Authority |
|---|---|---|
| [E.g., 30-night short-stay duration cap] | `[CONFIRMED REQUIREMENT]` | PRD.md [BR-01] |
| [E.g., Integer Paise currency storage in BIGINT] | `[CONFIRMED REQUIREMENT]` | Database_Schema.md / TECH_STACK.md |
| [E.g., Client-side optimistic date selection feedback] | `[DERIVED REQUIREMENT]` | UI_Guid.md |
| [E.g., Automated WhatsApp alert upon instant confirmation] | `[RECOMMENDATION]` | Needs Product Owner Confirmation |
| [E.g., Split payment between multiple guests] | `[OUT OF SCOPE]` | Deferred to Future Phase |

---

## 6. USER ROLES & PERMISSION MATRIX

Define view boundaries and permitted actions across all 4 platform roles:

| Action / Capability | Guest | Host (Owner) | Co-Host (Delegated) | Super Admin |
|---|---|---|---|---|
| [Action 1: E.g., View Property Details] | Permitted | Permitted | Permitted | Permitted |
| [Action 2: E.g., Edit Calendar Availability] | Denied | Permitted | Permitted (if `CAN_MANAGE_CALENDAR`) | Permitted |
| [Action 3: E.g., View Host Bank Account Details] | Denied | Permitted | **STRICTLY DENIED** | Permitted (Audited) |
| [Action 4: E.g., Approve Host Payouts] | Denied | Denied | **STRICTLY DENIED** | Permitted (Maker-Checker) |

---

## 7. FEATURE BREAKDOWN
* **Core Primary Features:**
  * Feature 1: [Description]
  * Feature 2: [Description]
* **Secondary / Supporting Features:**
  * Sub-feature 1: [Description]
  * Sub-feature 2: [Description]

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS
* **8.1 [Component / Functional Unit A]:**
  * Functional description.
  * User inputs and triggers.
  * System responses and data mutations.
* **8.2 [Component / Functional Unit B]:**
  * Functional description.
  * User inputs and triggers.

---

## 9. COMPLETE USER WORKFLOWS (STEP-BY-STEP)

### Workflow 1: [Primary Happy-Path Journey Name]
```mermaid
flowchart TD
    Step1[1. User Action] --> Step2[2. System Validation]
    Step2 --> Step3[3. Backend Business Logic]
    Step3 --> Step4[4. Database State Mutation]
    Step4 --> Step5[5. Positive Outcome & Confirmation]
```

1. **Entry Point:** [URL, screen state, or modal trigger].
2. **User Action:** [User clicks, selects, or submits].
3. **System Response:** [Optimistic UI update, skeleton state].
4. **Validation:** [Client DTO and server-side checks].
5. **Business Logic:** [Calculation, permission verification].
6. **State Transition:** [E.g. Status changed from DRAFT to PUBLISHED].
7. **Success Outcome:** [Visual confirmation, toast, redirect].
8. **Failure Outcome:** [Actionable error message, inline alert].
9. **Edge Cases:** [Race condition, timeout, concurrent update].
10. **Next Action:** [Next user step in the workflow].

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS
Adhere strictly to [UI_Guid.md](file:///d:/experiencestays/skills/UI_Guid.md):
* **Component Inventory:** [List reusable components: `Button`, `Modal`, `PropertyCard`, `DatePicker`].
* **Design Tokens:** [Specify Tailwind colors, typography scale, spacing tokens].
* **Responsive Layouts:**
  * Mobile (375px–430px): [Single column, bottom drawer, 44px touch targets].
  * Tablet (768px–820px): [2-column grid, responsive header].
  * Desktop (1280px–1440px): [Full desktop layout, sticky sidebar].
* **Interaction States:** [Define hover, active, focus visible rings, disabled states].

---

## 11. BUSINESS LOGIC & INVARIANT RULES
Cite specific project invariants from `PRD.md`:
* **Rule 1:** [E.g. [BR-01] Short-stay bookings cannot exceed 30 nights].
* **Rule 2:** [E.g. [BR-02] Server-side authoritative pricing; client totals discarded].
* **Rule 3:** [E.g. [BR-03] Host payouts scheduled for guest checkout date].
* **Rule 4:** [E.g. [BR-04] Dispute freezes host payout status to `ON_HOLD`].

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS
Adhere strictly to [Database_Schema.md](file:///d:/experiencestays/docs/Database_Schema.md):
* **Affected Tables:** [E.g., `properties`, `bookings`, `booking_price_snapshots`].
* **New Fields / Models:** [Specify column names, types, constraints].
* **Constraint Specifications:** [Foreign keys, unique keys, `EXCLUDE USING gist`].
* **Currency Rule:** Stored strictly as integer Paise (`BIGINT`). Zero floats.

---

## 13. API & BACKEND CONTRACT REQUIREMENTS
Adhere strictly to [API_Specification.md](file:///d:/experiencestays/docs/API_Specification.md):
* **Endpoints:**
  * `METHOD /api/v1/[resource]`
* **Request DTO Schema:** [JSON schema, Class-Validator rules].
* **Response Envelope:** `{ success: true, statusCode, message, data, meta }`.
* **Idempotency:** [Specify `Idempotency-Key` requirement on mutations].

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES
* **Vendor 1 (e.g. Razorpay):** [Order creation, webhook signature verification].
* **Vendor 2 (e.g. MSG91):** [OTP SMS dispatch, delivery callback].
* **Vendor 3 (e.g. Google Maps):** [Places autocomplete, coordinate geocoding].

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS
* **In-App Notifications:** [Event type, notification text, action URL].
* **Transactional SMS:** [Trigger, SMS template, recipient].
* **Transactional Email:** [Nodemailer trigger, template name].

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS
Adhere strictly to [SECURITY_GUIDELINES.md](file:///d:/experiencestays/skills/SECURITY_GUIDELINES.md):
* **Authentication:** [Bearer JWT access token, HttpOnly refresh cookie].
* **Authorization & IDOR:** [Verify `req.user.id` against entity ownership].
* **PII & Data Protection:** [AES-256-GCM encryption for banking credentials, DPDP compliance].
* **Rate Limiting:** [Throttler requests/minute schedule].

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE
Detail concrete handling for adverse scenarios:
* **Scenario A (Network Timeout):** [Client retry with idempotency key].
* **Scenario B (Concurrent Race Condition):** [Database exclusion lock returns HTTP 409].
* **Scenario C (Invalid Input / Tampering):** [ValidationPipe returns HTTP 400 with details].

---

## 18. VALIDATION RULES
* **Client-Side Form Validation:** [Yup / Zod / React Hook Form rules].
* **Server-Side DTO Validation:** [Class-Validator decorators on incoming payload].

---

## 19. COMPONENT STATE MATRIX

| Component Name | Initial / Populated State | Loading / Skeleton State | Empty State | Error State |
|---|---|---|---|---|
| [Component 1] | [Renders cards] | [Renders 4 skeleton boxes] | [Renders "No stays found"] | [Inline error with retry btn] |
| [Component 2] | [Active button] | [Spinner inside button] | [Disabled state] | [Error tooltip] |

---

## 20. SCOPE DEFINITION (IN-SCOPE BOUNDARY)
* [Explicit item 1 included in this phase].
* [Explicit item 2 included in this phase].
* [Explicit item 3 included in this phase].

---

## 21. OUT-OF-SCOPE ITEMS
* [Explicit item 1 NOT included in this phase].
* [Explicit item 2 NOT included in this phase].

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS
* **Upstream Prerequisites:** [E.g., Phase 01 User Auth must be completed first].
* **External Blockers:** [E.g., Pending Razorpay sandbox test credentials].

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE
Define the ordered, step-by-step implementation roadmap:
1. **Step 1 (Database):** [Author Prisma schema update and generate migration].
2. **Step 2 (Backend Services):** [Author business logic service and calculations].
3. **Step 3 (Backend API):** [Author DTOs, guards, and controller routes].
4. **Step 4 (Frontend State):** [Author API client service and query hooks].
5. **Step 5 (Frontend UI):** [Author UI components, responsive layout, states].
6. **Step 6 (Verification):** [Author and execute automated tests].

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA
Formulate clear, testable acceptance criteria (Gherkin style or bulleted conditions):
* **Scenario 1:** Given [precondition], When [action], Then [expected outcome].
* **Scenario 2:** Given [precondition], When [action], Then [expected outcome].

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS
Adhere strictly to [Testing_Guidelines.md](file:///d:/experiencestays/skills/Testing_Guidelines.md):
* **Unit Tests:** [List mathematical, validator, and service unit tests].
* **API Tests:** [List Supertest endpoint contract tests].
* **Component Tests:** [List React Testing Library state tests].
* **E2E Playwright Tests:** [List full browser journey workflows].

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS
* **Performance Targets:** [API p95 < 200ms, LCP < 2.5s].
* **Accessibility Targets:** [WCAG 2.2 Level AA compliance, 0 axe-core violations, 44px touch targets].

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES
| Risk Factor | Severity | Probability | Concrete Mitigation Strategy |
|---|---|---|---|
| [Risk 1: E.g., Double booking race condition] | High | Medium | Enforce PostgreSQL btree_gist exclusion lock |
| [Risk 2: E.g., Host bank detail leakage to Co-Host] | Critical | Low | Hardcode redaction in serialization interceptor |

---

## 28. OPEN QUESTIONS & PENDING DECISIONS
* [Question 1: Unresolved product decision awaiting user confirmation].
* [Question 2: Optional enhancement awaiting design approval].

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS
* **Vertical 2 (OTA Channel Manager):** [How this model hooks into remote channel sync].
* **Vertical 3 (Long-Term Rentals):** [How this model extends to 11-month residential leases].

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST
- [ ] Requirements fully aligned with `PRD.md` and business rules.
- [ ] Database requirements adhere to `Database_Schema.md`.
- [ ] API endpoints adhere to `API_Specification.md`.
- [ ] UI specifications adhere to `UI_Guid.md`.
- [ ] Security directives adhere to `SECURITY_GUIDELINES.md`.
- [ ] Testing requirements adhere to `Testing_Guidelines.md`.
- [ ] Central Phase Index updated in `PHASES_GUIDE.md`.
- [ ] **NO APPLICATION CODE CREATED OR MODIFIED.**
```
