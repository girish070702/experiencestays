# EXPERIENCE STAYS — PHASE 02.1 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 02.1: Public Website Shell, Airbnb-Style Multi-Step Host Onboarding Wizard & Super Admin Query Portal  
**File Identifier:** PHASE_02_1.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-02/PHASE_02_1.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER (Implemented & Verified 2026-11-26)  
**Lead System Architect:** Senior Full-Stack Architect, Principal UI/UX Engineer & Security Lead  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  
**Target Milestone:** Host Application Acquisition & Admin Review Infrastructure (Pre-Launch v1.1.1)  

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

### Executive Summary
Phase 02.1 introduces the public-facing brand shell and an Airbnb-grade, multi-step **Host Onboarding Application Wizard** for **Experience Stays**, coupled with an administrative **Super Admin Requested Host Query Portal**.

Following the successful landing of Phase 01 (PostgreSQL migration, Argon2id hashing, and dual-token JWT auth engine), Phase 02.1 establishes the primary host acquisition funnel. Instead of a generic, boring, single-page web form, prospective property owners and managers experience a world-class, fluid, animated, step-by-step onboarding journey benchmarked directly against Airbnb's host onboarding patterns (reference images 1 through 15). 

Upon completion, the application data is securely validated and persisted to the database under the `host_applications` entity (`PENDING_REVIEW` status). Authorized Super Administrators can then log in using designated administrative credentials (`admin@experiencestays.com` / `Girish@123`) to access the **"Requested Host Query"** review dashboard to inspect all submitted property queries with crystal-clear formatting and zero visual clutter.

### Core Value Proposition
* **Consumer-Grade Host Experience:** Elevates the host acquisition journey with engaging micro-interactions, segmented progress tracking, structured property classification, and location pinning.
* **Streamlined Back-Office Visibility:** Centralizes inbound property queries for Super Admin review without manual spreadsheet tracking or offline inquiries.
* **Lightweight Public Portfolio Shell:** Delivers responsive public pages (Home, About Us, Contact Us) featuring the required maintenance notice: `"Site under mantaination of Girish Goswami"`.

### Target Milestone
* Milestone: **Host Application & Admin Ingestion System (Phase 02.1)** for deployment readiness.

---

## 2. PHASE OBJECTIVES

1. **Deploy Public Brand Shell:** Construct responsive Header, Footer, and placeholder routes for Home (`/`), About Us (`/about`), and Contact Us (`/contact`) containing the exact text `"Site under mantaination of Girish Goswami"`.
2. **Build Header Host Call-To-Action:** Prominent, high-contrast button labeled **"Apply For Host"** opening the onboarding flow.
3. **Build Airbnb-Style Multi-Step Host Wizard (`/become-a-host`):** Implement the step-by-step onboarding wizard matching reference images 1–15:
   * Address search modal with autocomplete and "Use my current location".
   * Structured address form (Flat, Street, Landmark, Locality, City, State, PIN).
   * Property Category picker (House, Flat/Apartment, Villa, Farm, Cabin, etc.).
   * Occupancy Type picker (An entire place, A room, A shared room).
   * Interactive location map pin & privacy toggle ("Show precise location").
   * Basics counter steppers (Overnight guests, Bedrooms, Beds, Bathrooms).
   * Categorized amenities selector (Basics, Popular, Features, Location, Safety).
   * Photos upload preview, Title, Description, Expected Nightly Price (in INR Paise), and Host Contact information.
   * Smooth animated bottom navigation bar with live multi-segment progress line, "Back", and "Next" triggers.
   * **Explicit Exclusions Enforced:** Zero top "Save & exit" button and zero top "Questions?" button.
4. **Persist Submission to PostgreSQL (`host_applications`):** Store complete validated applicant data with `PENDING_REVIEW` status.
5. **Implement Super Admin "Requested Host Query" Portal:**
   * Login screen accepting administrative credentials (`admin@experiencestays.com` / `Girish@123`).
   * High-density, professional query table displaying all submitted host applications.
   * Slide-over / modal detail drawer showing complete property parameters, address, amenities, and contact info.
   * Read-only view (no approval/rejection mutations in Phase 02.1 per user instruction).

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

* **Current State:** The backend has auth and database models, but the frontend lacks host onboarding forms and public pages.
* **User Problem:** Property owners who want to list their villas or apartments have no way to apply or provide stay specifications. Administrators have no central UI to inspect incoming host inquiries.
* **Commercial Rationale:** The property supply side is the lifeblood of a short-stay marketplace. A seamless, high-trust onboarding wizard drastically reduces drop-offs compared to generic contact forms, setting the benchmark for the upcoming v1.1.1 launch.

---

## 4. EXPECTED OUTCOMES

* **User Experience:** Prospective hosts experience a frictionless, intuitive 8-step wizard with visual feedback, zero lag, and instant validation.
* **Admin Experience:** Super Admin logs in and instantly accesses a neat, well-organized list of all incoming host inquiries.
* **Engineering Standards:** Pure Next.js App Router, Tailwind CSS, Lucide icons, Framer Motion transitions, zero horizontal overflow at 375px/768px/1280px, and full adherence to `UI_Guid.md`.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Requirement Description | Classification Tag | Source / Decision Authority |
|---|---|---|
| Public Header with Home, About Us, Contact Us, and "Apply For Host" button | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Home, About, Contact placeholder text: "Site under mantaination of Girish Goswami" | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Normal clean footer | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Multi-step wizard matching reference images 1–15 | `[CONFIRMED REQUIREMENT]` | User Prompt & Image Teardowns |
| Animated bottom progress line with working Back & Next buttons | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Removal of top "Save & exit" and "Questions?" buttons | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Completion of remaining listing steps (Photos, Title, Price, Contact) | `[CONFIRMED REQUIREMENT]` | User Prompt ("apne hisab se bana le") |
| Super Admin login with `admin@experiencestays.com` / `Girish@123` | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Super Admin portal "Requested Host Query" tab (View-only, no action yet) | `[CONFIRMED REQUIREMENT]` | User Prompt |
| WCAG 2.2 AA contrast & 44px mobile touch targets | `[CONFIRMED REQUIREMENT]` | `skills/UI_Guid.md` |

---

## 6. USER ROLES & PERMISSION MATRIX

| Screen / Feature | Anonymous Visitor | Prospective Host | Authenticated Guest | Super Admin |
|---|---|---|---|---|
| Public Website (Home, About, Contact) | Viewable | Viewable | Viewable | Viewable |
| "Apply For Host" Wizard (`/become-a-host`) | Accessible | Accessible | Accessible | Accessible |
| Submit Host Application (`POST /api/v1/host-applications`) | Permitted | Permitted | Permitted | Permitted |
| Super Admin Login (`/admin/login`) | Accessible | Accessible | Accessible | Accessible |
| "Requested Host Query" Portal (`/admin/host-applications`) | **Denied (401/403)** | **Denied (401/403)** | **Denied (401/403)** | **Accessible** |

---

## 7. FEATURE BREAKDOWN

### 1. Public Portfolio Shell
* **Header Component:** Logo (`Experience Stays`), navigation links (Home, About Us, Contact Us), and CTA button (`Apply For Host`).
* **Placeholder Pages (`/`, `/about`, `/contact`):** Minimalist, centered card displaying:  
  `"Site under mantaination of Girish Goswami"`
* **Footer Component:** Brand copyright, quick links, and platform badges.

### 2. Multi-Step Host Onboarding Wizard (`/become-a-host`)
* **Step 1: Address Entry & Geolocation (Ref Images 1–5):**
  - Search input with autocomplete suggestions.
  - "Use my current location" option.
  - Structured confirmation form (Flat/House, Street, Landmark, Locality, City, State, PIN).
  - "Is your address correct?" confirmation dialog.
* **Step 2: Property Category (Ref Images 6–8):**
  - Section intro card: "Tell us about your place" with 3D illustration.
  - Grid of selectable category cards with icons (House, Villa, Apartment, Cabin, Farm, Homestay, etc.).
* **Step 3: Place Type (Ref Image 9):**
  - Single-choice selection: "An entire place", "A room", "A shared room in a hostel".
* **Step 4: Map Pin & Privacy (Ref Images 10–11):**
  - Pin adjustment map container.
  - "Show precise location" toggle switch with explainer.
* **Step 5: Room & Capacity Basics (Ref Image 12):**
  - Stepper controls (`-` / `+`) for Overnight guests, Bedrooms, Beds, and Bathrooms.
* **Step 6: Amenities Selection (Ref Images 13–15):**
  - Categorized checklist: Basics (Wifi, AC, Kitchen), Popular, Features (Pool, Parking), Location, Safety.
* **Step 7: Photos, Title & Description (Completion Steps):**
  - Multi-photo upload preview dropzone.
  - Catchy title input (max 50 chars) and descriptive summary text area.
* **Step 8: Pricing & Host Contact (Final Step & Submission):**
  - Base nightly price in Indian Rupees (₹).
  - Applicant contact details: Full Name, Phone number, Email address, and custom onboarding query notes.
  - Review summary card with final "Submit Host Application" button.
* **Bottom Navigation Bar (All Steps):**
  - Multi-segment active progress line indicator.
  - "Back" button (disabled on Step 1).
  - "Next" / "Submit" button with loading state.

### 3. Super Admin Query Review Portal (`/admin/host-applications`)
* **Authentication Gate:** Login form pre-populated or validating against `admin@experiencestays.com` / `Girish@123`.
* **Sidebar / Navigation:** Top header or sidebar featuring **"Requested Host Query"**.
* **Query Table:**
  - Columns: Applicant Name, Property Name, Stay Type, City/State, Bedrooms, Expected Price, Submission Date, Status (`PENDING_REVIEW`).
* **Detail Inspection Drawer:**
  - Clicking any row opens an accessible side-panel displaying complete submitted details: Address, capacity, selected amenities, query notes, and contact phone/email.
  - View-only mode with clear status badge.

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS

### FR-01: Public Shell & Navigation
* The header shall be sticky, featuring high-contrast brand links.
* Clicking "Apply For Host" shall route seamlessly to `/become-a-host`.
* Home, About, and Contact pages shall cleanly render `"Site under mantaination of Girish Goswami"`.

### FR-02: Wizard State Management
* The wizard state shall persist in local state or URL step parameters (`/become-a-host?step=1`).
* Navigating "Back" and "Next" shall preserve all entered data without reset.
* Step transitions shall render subtle horizontal sliding animations (150–200ms) with zero layout shift.

### FR-03: Address & Category Capture
* Step 1 shall validate that City, State, and PIN code are non-empty before enabling "Next".
* Step 2 shall require exactly one property category to be selected.
* Step 3 shall require exactly one place type to be selected.

### FR-04: Basics & Amenities Capture
* Basics steppers shall prevent values less than 1 for guests, bedrooms, and beds.
* Amenities shall allow multiple toggle selections with clear active borders.

### FR-05: Submission & API Persistence
* Final submit button shall dispatch `POST /api/v1/host-applications`.
* The API shall validate fields with Class-Validator DTO and insert into PostgreSQL `host_applications`.
* Upon success, the wizard shall display a celebration screen:  
  `"Application Submitted! Our team will review your property inquiry and contact you shortly."`

### FR-06: Super Admin Query Ingestion
* Admin login shall verify admin credentials and issue JWT with `SUPER_ADMIN` role.
* `GET /api/v1/admin/host-applications` shall return all pending applications ordered by `created_at DESC`.
* The admin UI shall display complete applicant data with clean formatting.

---

## 9. COMPLETE USER WORKFLOWS

### Workflow 1: Host Application Journey
```
[User visits Homepage] ➔ [Clicks "Apply For Host"] ➔ [Opens /become-a-host]
  │
  ├─ Step 1: Enters Address (Jaipur, Rajasthan, 302020) & Confirms
  ├─ Step 2: Selects Category (e.g., "Villa")
  ├─ Step 3: Selects Place Type ("An entire place")
  ├─ Step 4: Reviews Location Pin & Toggles Privacy
  ├─ Step 5: Configures Capacity (4 Guests, 2 Bedrooms, 2 Beds, 2 Baths)
  ├─ Step 6: Selects Amenities (Wifi, AC, Pool, Kitchen)
  ├─ Step 7: Adds Title ("Luxury Heritage Villa") & Photos
  └─ Step 8: Sets Expected Price (₹12,000/night) & Contact Details ➔ [Submits]
       │
       ▼
[Success Confirmation Screen Displayed]
```

### Workflow 2: Super Admin Review Journey
```
[Admin visits /admin/login] ➔ [Enters admin@experiencestays.com / Girish@123]
  │
  ▼
[Redirected to /admin/host-applications]
  │
  ├─ Sees "Requested Host Query" Dashboard
  ├─ Views Table with New Submission ("Luxury Heritage Villa", Jaipur)
  └─ Clicks Row ➔ Opens Detailed Drawer viewing all amenities & contact info
```

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS

Adheres strictly to [UI_Guid.md](file:///d:/experiencestays/skills/UI_Guid.md):
* **Colors:** Navy (`#17365d`) for primary buttons and text, Pale Blue (`#eaf3fb`) for active card fills, crisp slate borders (`#dce5ef`).
* **Typography:** Clean sans-serif, bold clear step headings (24px–32px).
* **Card Anatomy:** Crisp border radii (8px–12px), subtle hover state without excessive scaling.
* **Progress Bar:** High-contrast 2px progress track at the bottom of the viewport with active progress indicator.
* **Mobile Responsiveness:** Full viewport fit on mobile (375px) with bottom fixed navigation bar and 44px touch targets.

---

## 11. BUSINESS LOGIC & INVARIANT RULES

* **`[BR-HOST-01]`**: Expected price must be stored in integer Indian Paise (`BIGINT`).
* **`[BR-HOST-02]`**: In Phase 02.1, Super Admin view is strictly read-only (no approve/reject status changes).
* **`[BR-HOST-03]`**: No top "Save & exit" or "Questions?" buttons on wizard screens.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS

The database schema defined in Phase 01 (`host_applications` and `users`) already supports all required fields:
* `id` (UUIDv4)
* `user_id` (UUIDv4) or public contact phone/email
* `property_name` (VARCHAR 255)
* `stay_type` (VARCHAR 50)
* `city` (VARCHAR 100), `state` (VARCHAR 100)
* `bedroom_count` (INT)
* `expected_price_paise` (BIGINT)
* `query_notes` (TEXT - stores structured JSON summary of amenities, capacity, and full address)
* `status` (`PENDING_REVIEW`)

---

## 13. API & BACKEND CONTRACT REQUIREMENTS

### Endpoints:
1. `POST /api/v1/host-applications` (Public submission)
   - Payload: `{ propertyName, stayType, city, state, address, bedroomCount, guestCount, expectedPricePaise, amenities, contactName, contactEmail, contactPhone, queryNotes }`
   - Response: `201 Created` with standard envelope.
2. `GET /api/v1/admin/host-applications` (Super Admin Protected)
   - Headers: `Authorization: Bearer <AdminJWT>`
   - Response: `200 OK` with array of applications and count.

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES

* Geolocation / Address search: Lightweight mock autocomplete for local dev with Google Maps address loader compatibility.
* Photo storage: Local object URL preview for wizard submission.

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS

* Toast notification upon successful host application submission.
* Visual badge count on Super Admin dashboard.

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS

* Admin endpoints guarded with `JwtAuthGuard` and `@Roles(RoleType.SUPER_ADMIN)`.
* Seed script creates Super Admin account `admin@experiencestays.com` with Argon2id hash of `Girish@123`.
* Client inputs sanitized via Class-Validator DTO to prevent XSS.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE

* Empty submissions: Form validation blocks progression until mandatory fields are filled.
* Network disconnect: Displays error toast with retry trigger.
* Admin unauthorized access: Redirects to `/admin/login` with session expiration message.

---

## 18. VALIDATION RULES

* Title: 3 to 100 characters.
* Price: Minimum ₹500/night (50,000 paise).
* Phone: E.164 valid phone number.
* Email: Valid RFC 5322 email.

---

## 19. COMPONENT STATE MATRIX

| Component | Initial State | Active / Filled State | Error State |
|---|---|---|---|
| Address Search | Empty input with placeholder | Dropdown suggestions visible | "Address not found" warning |
| Category Card | White background, slate border | Pale blue fill, bold black border | N/A |
| Stepper (`- / +`) | Default value (e.g. 1) | Incremented value | Minus button disabled at 1 |
| Admin Query Table | Loading skeleton | Data rows with badges | Empty state: "No queries pending" |

---

## 20. SCOPE DEFINITION

### In-Scope:
* Public website Header, Footer, and placeholder routes (`/`, `/about`, `/contact`).
* "Apply For Host" button in header.
* Multi-step wizard matching reference images 1–15 with bottom navigation line.
* Host application API endpoint and PostgreSQL persistence.
* Seeded Super Admin user (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` configured via environment; random one-time password generated in dev if unset).
* Super Admin login and "Requested Host Query" read-only portal.

---

## 21. OUT-OF-SCOPE ITEMS

* Super Admin approval / rejection status mutation (deferred to Phase 02.2).
* Host authenticated property management dashboard (deferred to Phase 02.2).
* Top "Save & exit" and "Questions?" buttons (explicitly forbidden by user).
* Payment gateway integrations (Phase 2 core).

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS

* Phase 01 completed (PostgreSQL running, `users` and `host_applications` tables created).
* Next.js App Router and Tailwind CSS configured in `apps/web`.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE

```mermaid
flowchart TD
    T1["Task 1: Seed Super Admin (admin@experiencestays.com / Girish@123)"] --> T2["Task 2: Implement POST /api/v1/host-applications Endpoint"]
    T2 --> T3["Task 3: Implement GET /api/v1/admin/host-applications Endpoint"]
    T3 --> T4["Task 4: Build Public Header, Footer & Maintenance Routes"]
    T4 --> T5["Task 5: Build Airbnb-Style Multi-Step Host Wizard UI"]
    T5 --> T6["Task 6: Build Super Admin Login & Requested Host Query Portal"]
    T6 --> T7["Task 7: Automated Verification, Responsive Checks & Changelog"]
```

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA

1. Visiting `/`, `/about`, and `/contact` displays `"Site under mantaination of Girish Goswami"`.
2. Clicking "Apply For Host" opens `/become-a-host`.
3. Wizard smoothly transitions through steps (Address, Category, Place Type, Pin, Basics, Amenities, Photos, Price, Contact).
4. No "Save & exit" or "Questions?" buttons appear on the wizard header.
5. Bottom progress bar updates accurately and Back/Next buttons function properly.
6. Submitting the wizard writes a new row to `host_applications` in PostgreSQL with `PENDING_REVIEW` status.
7. Logging into `/admin/login` with `admin@experiencestays.com` / `Girish@123` succeeds and redirects to `/admin/host-applications`.
8. The "Requested Host Query" screen shows the submitted application with all details viewable.
9. `pnpm typecheck` passes with 0 errors across all workspace packages.

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS

* **Component Tests:** Wizard navigation, stepper boundary validation.
* **API Tests:** `POST /host-applications` payload validation, `GET /admin/host-applications` RBAC guard checks.
* **Viewport Tests:** Responsive verification at 375px (mobile) and 1280px (desktop).

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS

* Wizard step transitions under 16ms frame budget (60 FPS).
* Zero layout shifts (CLS < 0.05).
* All interactive cards accessible via keyboard (`Tab` and `Space`/`Enter`).

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES

| Identified Risk | Severity | Mitigation Strategy |
|---|---|---|
| User drops off mid-wizard | Medium | Auto-save form draft in browser `sessionStorage` so refresh doesn't lose data. |
| Insecure admin endpoint | Critical | Enforce `JwtAuthGuard` + `RolesGuard` (`SUPER_ADMIN` only) on `/admin/host-applications`. |
| Unformatted pricing display | Low | Always format integer Paise to `₹XX,XXX` display strings using standard helper. |

---

## 28. OPEN QUESTIONS & PENDING DECISIONS

* Photo upload handling in local dev: Use instant client-side preview (`URL.createObjectURL`) for initial query submission.

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS

* In Phase 02.2, Super Admin will gain "Approve" and "Reject" buttons to trigger Host role activation and email notifications.

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST

- [ ] Phase 02.1 Specification document reviewed and approved.
- [ ] Super Admin credentials seeded in local database.
- [ ] Backend API endpoints implemented and guarded.
- [ ] Public shell and maintenance pages verified.
- [ ] Airbnb-style host wizard built and tested.
- [ ] Super Admin "Requested Host Query" review UI verified.
- [ ] Daily changelog updated in `docs/changelogs/26-11-2026.md`.
