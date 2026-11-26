# EXPERIENCE STAYS — PHASE 02.5 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 02.5: In-Page Guest Auth Modal, Frictionless Guest Onboarding & Conditional Host Verification Gate  
**File Identifier:** PHASE_02_5.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-02/PHASE_02_5.md`  
**Phase Status:** APPROVED FOR IMPLEMENTATION  
**Implementation Authorization:** AUTHORIZED BY USER (2026-11-26 16:08 IST)  
**Lead System Architect:** Principal Software Architect, Security Engineer & Lead Product Designer  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  

---

## TABLE OF CONTENTS
1. [Phase Overview](#1-phase-overview)
2. [Phase Objectives](#2-phase-objectives)
3. [Business Context & Problem Statement](#3-business-context--problem-statement)
4. [User Roles & Permission Matrix](#4-user-roles--permission-matrix)
5. [Feature Breakdown](#5-feature-breakdown)
6. [Detailed Functional Requirements](#6-detailed-functional-requirements)
7. [Visual Reference Mapping & UX Flows](#7-visual-reference-mapping--ux-flows)
8. [Data & Relational Schema Requirements](#8-data--relational-schema-requirements)
9. [API & Backend Contract Requirements](#9-api--backend-contract-requirements)
10. [Security, Privacy & IDOR Defenses](#10-security-privacy--idor-defenses)
11. [Scope Definition & Invariants](#11-scope-definition--invariants)
12. [Architectural Implementation Sequence](#12-architectural-implementation-sequence)
13. [Verifiable Acceptance Criteria](#13-verifiable-acceptance-criteria)

---

## 1. PHASE OVERVIEW

Phase 02.5 harmonizes the user acquisition funnel between low-friction **Guest Onboarding** and authoritative **Host Verification**. It delivers:
1. **In-Page Guest Auth Modal (Reference Images 1 & 2):** When an unauthenticated visitor on the Explore dashboard clicks the profile avatar icon `[👤]` or "Log in / Sign up", the platform no longer forces a full-page redirect to `/login`. Instead, a lightweight, responsive in-page modal opens directly over the current view with a dismiss cross (`X`) button.
2. **Frictionless Guest Registration (Reference Image 3):** Follows the standardized multi-step sign-up workflow: Phone/Email -> OTP -> Profile Details -> Community Commitment ("Everyone belongs here"). Agreeing instantly provisions a `GUEST` account and triggers a celebratory `"Thank you for joining us !"` banner for 3.5 seconds.
3. **Unblocked Guest Discovery:** Unlike hosts, newly registered guests are **not blocked** by the 2-step verification airlock during general platform browsing, searching, or favoriting.
4. **Conditional "Become a Host" Verification Gate (Reference Images 4 & 5):**
   - **Case A (Fully Verified Host):** If an authenticated user already has both email and phone verified (`isEmailVerified === true && isPhoneVerified === true`), clicking "Become a host" immediately directs them straight to the listing setup wizard (`/become-a-host` - Reference Image 5).
   - **Case B (Unverified Host):** If the user is unverified or only partially verified, clicking "Become a host" intercepts navigation and presents the authoritative account confirmation modal ("Let us know it's really you" - Reference Image 4) with 2 options: Option 1 ("Verify email and phone") and Option 2 ("Update email, verify phone"). Only upon completing the dual-step OTP flow are they greeted with confirmation and redirected straight to `/become-a-host`.
   - **Case C (Unauthenticated User):** If a guest has not logged in at all, clicking "Become a host" opens the auth modal, guides them through registration/login, checks verification status, and forwards them seamlessly into listing setup.

---

## 2. PHASE OBJECTIVES

* **Maximize Guest Conversion:** Eliminate redirect friction by offering an in-page modal experience with clear dismissibility (`X` button).
* **Tiered Trust & Security:** Guests can explore freely without high friction, but creating a commercial listing (`Become a host`) strictly enforces verified contact credentials.
* **Preserve Platform Consistency:** Seamlessly reuse the approved Community Commitment and 2-step verification engines across all entry points.
* **Deterministic Navigation:** Once verified, hosts always land on `/become-a-host` (Step 1 address configuration - Sanganer, Jaipur).

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

* **Friction in Public Browsing:** Forcing casual visitors to navigate to a full-screen `/login` page with heavy poster backgrounds creates drop-offs when they simply want to log in or create a quick guest account.
* **Premature Airlock Blocking:** Blocking newly signed-up guests on the dashboard before they even attempt a high-stakes transaction (like publishing a property or booking) hurts user retention.
* **Host Accountability:** Conversely, allowing unverified users to start publishing properties compromises marketplace safety and creates spam listings. Requiring dual verification (Email OTP + Phone OTP) specifically at the "Become a host" gate ensures 100% legitimate hosts without burdening casual guests.

---

## 4. USER ROLES & PERMISSION MATRIX

| User Role | In-Page Auth Modal | Guest Browsing | Become a Host (Unverified) | Become a Host (Verified) |
|---|---|---|---|---|
| **Anonymous Visitor** | Available (`[👤]` trigger) | Full public access | Prompts Auth Modal -> Verification Gate | N/A |
| **Guest (Unverified)** | N/A (Already logged in) | Full access (no blocking airlock) | Triggers 2-Step Verification Modal (Image 4) | N/A |
| **Guest (Verified)** | N/A (Already logged in) | Full access | Directly proceeds to `/become-a-host` | Directly proceeds to `/become-a-host` |
| **Host / Super Admin** | N/A | Full access | Direct access to host wizard / admin portal | Direct access |

---

## 5. FEATURE BREAKDOWN

### 5.1 In-Page Guest Auth Modal (`AuthModal.tsx`)
* **Trigger:** Click on profile avatar button `[👤]` or hamburger menu items "Sign up" / "Log in" on `/explore`.
* **Dismissibility:** Sticky cross (`X`) button in top-left/top-right; clicking outside or pressing `Esc` safely closes the modal without altering page state.
* **Card Design:** Rounded-3xl card with subtle shadow, Experience Stays circular badge logo, high-contrast typography, and social OAuth pills (Google & Apple).
* **Step Progression:**
  - `INITIAL`: Email or 10-digit mobile number input.
  - `OTP`: 6-digit confirmation code.
  - `CREATE_ACCOUNT`: Official details (First Name, Last Name, DOB, Phone, Password).
  - `COMMUNITY_COMMIT`: "Everyone belongs here" (Reference Image 3).
  - `DECLINE_CONFIRM`: Warning modal if user declines community commitment.

### 5.2 Frictionless Guest State Activation
* Upon clicking "Agree and continue" on Community Commitment:
  - Account registered via `POST /api/v1/auth/register-guest`.
  - Session tokens saved to `localStorage` (`accessToken`, `currentUser`).
  - Auth modal closes automatically.
  - Minimalist celebration overlay (`bg-white/95 backdrop-blur-md` with green checkmark and `"Thank you for joining us !"`) displays for 3.5 seconds.
  - User can explore properties, search locations, and view details as a registered guest. Zero airlock popups.

### 5.3 Conditional "Become a Host" Gate
* **Trigger:** User clicks "Become a host" text button in the navigation header or hamburger menu.
* **Branching Logic:**
  ```mermaid
  flowchart TD
      A["User clicks 'Become a host'"] --> B{"Is user authenticated?"}
      B -- "No" --> C["Open In-Page AuthModal with pendingHostAction"]
      C --> D["User completes sign-up / login"]
      D --> E{"Are Email and Phone verified?"}
      B -- "Yes" --> E
      E -- "Yes (Verified)" --> F["Navigate directly to /become-a-host (Image 5)"]
      E -- "No (Unverified)" --> G["Open Account Confirmation Modal (Image 4)"]
      G --> H["User completes 2-Step OTP (Email + Phone)"]
      H --> I["Display celebration overlay (2s)"]
      I --> F
  ```

---

## 6. DETAILED FUNCTIONAL REQUIREMENTS

1. **Header Triggers (`apps/web/src/app/explore/page.tsx`):**
   - Profile Avatar `[👤]`: If unauthenticated, sets `isAuthModalOpen = true`. If authenticated, toggles user menu.
   - Menu Dropdown: "Sign up" and "Log in" buttons invoke `setIsAuthModalOpen(true)` instead of navigating to `/login`.
   - "Become a host": Executes `handleBecomeAHostClick()` implementing the conditional verification gate.
2. **Account Confirmation Modal (`airlockStep` on `/explore`):**
   - Strictly decoupled from automatic dashboard mounting. Only mounts when explicitly invoked by the "Become a host" gate or when requested by high-trust flows.
   - Retains full 2-step OTP verification:
     - Option 1: Email OTP -> Phone OTP.
     - Option 2: Edit Email -> New Email OTP -> Phone OTP.
   - On completion, updates PostgreSQL `isEmailVerified: true` and `isPhoneVerified: true`, updates local storage, shows celebration message, and redirects to `/become-a-host`.
3. **Listing Setup Wizard Destination (`apps/web/src/app/become-a-host/page.tsx`):**
   - Unaltered, authoritative Step 1 address setup: `"Set up your Experience Stays listing"` with `"Sanganer, Jaipur, Rajasthan, India"` and villa hero image (Reference Image 5).

---

## 7. VISUAL REFERENCE MAPPING & UX FLOWS

| Reference | Target View | Operational Behavior |
|---|---|---|
| **Image 1** | Header Navigation on `/explore` | Contains `Become a host`, `[👤]`, and `[≡]`. Triggers modal instead of page navigation. |
| **Image 2** | In-Page Auth Card | Displayed inside modal overlay with cross (`X`) close button and Experience Stays logo badge. |
| **Image 3** | Community Commitment Modal | `"Everyone belongs here"`. Clicking "Agree and continue" finalizes guest registration. |
| **Image 4** | Account Confirmation Gate | `"Let us know it's really you"`. 2 verification options; required before entering host setup. |
| **Image 5** | Host Listing Setup (`/become-a-host`) | Destination page reached immediately upon host credential verification. |

---

## 8. DATA & RELATIONAL SCHEMA REQUIREMENTS

* Reuses established PostgreSQL `users` table:
  - `id`: UUID Primary Key
  - `email`: VARCHAR(255)
  - `phone`: VARCHAR(20)
  - `isEmailVerified`: BOOLEAN
  - `isPhoneVerified`: BOOLEAN
  - `role`: Role enum (`GUEST`, `HOST`, `SUPER_ADMIN`)
* Reuses `POST /api/v1/auth/airlock-confirm` to persist verification state updates.

---

## 9. API & BACKEND CONTRACT REQUIREMENTS

* `POST /api/v1/auth/otp-request` — Dispatches 6-digit verification code.
* `POST /api/v1/auth/verify-otp` — Validates 6-digit code and returns user existence status.
* `POST /api/v1/auth/register-guest` — Creates standard `GUEST` account upon community commitment.
* `POST /api/v1/auth/airlock-confirm` — Marks email and phone as verified, updating email if edited.

---

## 10. SECURITY, PRIVACY & IDOR DEFENSES

* **Zero Bypass:** Verification status is validated server-side. Direct API attempts to create host listings without verified contact credentials are rejected with HTTP 403 Forbidden.
* **CSPRNG OTPs:** Codes expire within 120 seconds.
* **Protected Session Storage:** Local storage flags mirror verified server claims (`isEmailVerified`, `isPhoneVerified`).

---

## 11. SCOPE DEFINITION & INVARIANTS

* **In Scope:**
  - In-page auth modal on `/explore` with dismiss cross button.
  - Frictionless guest registration through community commitment.
  - Conditional host verification gate for "Become a host".
  - Direct navigation to `/become-a-host` for verified users.
  - Updated phase specification and daily changelogs.
* **Out of Scope:**
  - Modifying host wizard 16-step form logic.
  - Playwright test runner execution (strictly forbidden per user rule).

---

## 12. ARCHITECTURAL IMPLEMENTATION SEQUENCE

1. **Step 1:** Author and persist `PHASE_02_5.md` in `docs/phases/phase-02/`.
2. **Step 2:** Register Phase 02.5 in `docs/phases/PHASES_GUIDE.md`.
3. **Step 3:** Refine `apps/web/src/components/auth/AuthModal.tsx` branding (Experience Stays logo badge, clear `X` button).
4. **Step 4:** Integrate `AuthModal` into `apps/web/src/app/explore/page.tsx` for header triggers (`[👤]`, menu).
5. **Step 5:** Decouple airlock modal from auto-mount and bind to `handleBecomeAHostClick()` verification gate.
6. **Step 6:** Execute typecheck and verify routes.
7. **Step 7:** Update daily changelog `docs/changelogs/26-11-2026.md`.

---

## 13. VERIFIABLE ACCEPTANCE CRITERIA

* [ ] Clicking `[👤]` on `/explore` while logged out opens `AuthModal` in-page with a visible `X` button.
* [ ] Closing `AuthModal` via `X` leaves the user on `/explore` without disruption.
* [ ] Completing registration as a guest closes the modal, displays the 3.5s celebration screen, and keeps the user on `/explore` as an active Guest without airlock prompts.
* [ ] Clicking "Become a host" while unverified opens the Image 4 confirmation modal.
* [ ] Completing verification redirects the user to `/become-a-host` (Image 5).
* [ ] Clicking "Become a host" while already verified (`isEmailVerified && isPhoneVerified`) immediately navigates straight to `/become-a-host`.
