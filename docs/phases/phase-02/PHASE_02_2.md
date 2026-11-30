# EXPERIENCE STAYS — PHASE 02.2 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 02.2: Host Wizard Photos Gallery, Listing Title & Description, Booking Rules, Dynamic Pricing, Discounts & Safety Disclosures  
**File Identifier:** PHASE_02_2.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-02/PHASE_02_2.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER (Implemented & Verified 2026-11-26)  
**Lead System Architect:** Senior Full-Stack Architect, Principal UI/UX Engineer & Pricing Domain Specialist  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  
**Target Milestone:** Full Airbnb-Grade Listing Customization & Pricing Engine (Pre-Launch v1.1.1)  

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
Phase 02.2 specifies the second major progression of the **Experience Stays Host Onboarding Wizard**, directly decomposing and translating reference images 1 through 15 into pixel-perfect, production-grade frontend components and supporting schema models. While Phase 02.1 established the property basics (location, structure, capacity, amenities), Phase 02.2 empowers prospective hosts to customize their presentation, configure booking controls, establish pricing strategies, configure promotional discounts, and declare statutory safety equipment.

This phase captures the complete user journey from media upload to pricing configuration:
1. **Interactive Photo Management (Images 1–6):** Drag-and-drop photo uploader, 5-photo minimum requirement, visual Cover Photo slot with badge, and multi-tile gallery layout.
2. **Title & Descriptive Storytelling (Images 7–9):** Concise title input with 50-character limit, highlight pill selector (`Peaceful`, `Unique`, `Family-friendly`, `Stylish`, `Central`, `Spacious`), and 500-character rich description textarea.
3. **Finish Up & Publish Intro (Image 10):** Step 3 transition featuring a clean 3D architectural illustration of a finished home.
4. **Booking Setting Selection (Image 11):** Choice between *"Approve your first 5 bookings"* (recommended manual review) and *"Use Instant Book"*.
5. **Nightly Pricing & Market Benchmarks (Images 12–13):** Base price in Indian Rupees (₹), weekend adjustment surcharge toggle (+6%), and an interactive *"Compare similar listings"* local map comparison modal.
6. **Incentive & Discount Rules (Image 14):** Checkbox matrix for Top-Rated guest discounts (15%), New listing promotion (20%), Weekly stay discounts (10%), and Last-minute booking discounts (6%).
7. **Statutory Safety Details (Image 15):** Mandatory disclosure of exterior security cameras, noise decibel monitors, and on-premises weapons, complying with hospitality trust & safety laws.

### Core Value Proposition
* **Visual & Commercial Polish:** Replicates Airbnb's high-conversion property setup experience with seamless client-side state transitions, responsive photo grids, and dynamic price previews.
* **Pricing Precision:** Enforces integer Indian Paise storage (`BIGINT`) behind user-friendly Rupee inputs, preventing floating-point rounding errors.
* **Trust & Compliance:** Captures critical guest safety disclosures upfront before listings are published or approved.

### Target Milestone
* Milestone: **Host Wizard Phase 02.2 (Media, Storytelling, Pricing & Safety Controls)**.

---

## 2. PHASE OBJECTIVES

1. **Build 5-Photo Upload & Reorder Grid (Images 1–6):** Implement modal uploader, file dropzone, cover photo designation, thumbnail deletion, and 5-photo minimum validation.
2. **Build Title, Highlight Pills & Description Form (Images 7–9):** Enforce 50-character title limit, allow selection of up to 2 descriptive highlight pills, and provide 500-character description with live character counter.
3. **Build Step 3 Section Intro (Image 10):** Render "Finish up and publish" milestone screen with isometric 3D home illustration and responsive layout.
4. **Build Booking Mode Selector (Image 11):** Implement dual-card selection for Request-to-Book vs. Instant Booking.
5. **Build Pricing & Similar Listings Modal (Images 12–13):** Implement numeric Rupee input with auto-formatting, weekend adjustment toggle (+6%), and interactive map comparison modal showing nearby stay prices.
6. **Build Discount Rules Matrix (Image 14):** Provide structured toggles for Top-Rated (15%), New Listing (20%), Weekly (10%), and Last-Minute (6%) discounts.
7. **Build Safety Details Checkbox Form (Image 15):** Capture exterior cameras, noise monitors, and weapons disclosures with statutory compliance notes.
8. **Enforce Global Wizard Prohibitions:** Maintain clean header without "Save & exit" and without "Questions?" buttons; keep bottom progress bar continuously synchronized.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

* **Current State:** The onboarding flow captures basic room counts and address, but lacks visual media, storytelling, pricing parameters, and safety disclosures.
* **User Problem:** Hosts cannot showcase their properties visually, set their nightly tariffs, or specify booking terms. Guests cannot evaluate photo quality or know if security cameras exist on the property.
* **Commercial Rationale:** Professional photography and competitive pricing drive 85%+ of booking conversions. Providing pricing comparison tools and transparent safety disclosures builds immediate consumer trust in Experience Stays.

---

## 4. EXPECTED OUTCOMES

* **User Experience:** Hosts experience an effortless, enjoyable listing creation flow that feels as fluid and refined as Airbnb's web application.
* **Data Completeness:** Property listings contain full metadata (photos, highlights, pricing, discounts, safety disclosures) ready for Super Admin inspection.
* **Zero Regressions:** Preserves existing public header, footer, Phase 01 authentication engine, and database integrity.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Requirement Description | Classification Tag | Source / Decision Authority |
|---|---|---|
| Photo uploader with minimum 5 photos requirement | `[CONFIRMED REQUIREMENT]` | Ref Images 1–6 |
| Visual Cover Photo designation with badge | `[CONFIRMED REQUIREMENT]` | Ref Images 4–5 |
| Listing title with 50-character counter | `[CONFIRMED REQUIREMENT]` | Ref Image 7 |
| Highlight pills (up to 2 selections) | `[CONFIRMED REQUIREMENT]` | Ref Image 8 |
| Listing description with 500-character counter | `[CONFIRMED REQUIREMENT]` | Ref Image 9 |
| Step 3 Intro card with 3D illustration | `[CONFIRMED REQUIREMENT]` | Ref Image 10 |
| Booking settings: "Approve first 5" vs "Instant Book" | `[CONFIRMED REQUIREMENT]` | Ref Image 11 |
| Base price input with weekend +6% toggle | `[CONFIRMED REQUIREMENT]` | Ref Image 12 |
| "Compare similar listings" map modal | `[CONFIRMED REQUIREMENT]` | Ref Image 13 |
| Discount matrix (Top-rated 15%, New 20%, Weekly 10%, Last-minute 6%) | `[CONFIRMED REQUIREMENT]` | Ref Image 14 |
| Safety details disclosures (cameras, noise monitors, weapons) | `[CONFIRMED REQUIREMENT]` | Ref Image 15 |
| Strict exclusion: Zero "Save & exit" / "Questions?" buttons | `[CONFIRMED REQUIREMENT]` | User Prompt |

---

## 6. USER ROLES & PERMISSION MATRIX

| Screen / Step | Anonymous Visitor | Prospective Host | Authenticated Host | Super Admin |
|---|---|---|---|---|
| Photo Upload & Grid (`/become-a-host`) | Permitted | Permitted | Permitted | Permitted |
| Title & Description (`/become-a-host`) | Permitted | Permitted | Permitted | Permitted |
| Pricing & Discount Setup (`/become-a-host`) | Permitted | Permitted | Permitted | Permitted |
| Safety Disclosures (`/become-a-host`) | Permitted | Permitted | Permitted | Permitted |
| Inspect Completed Query with Photos & Pricing | Denied | Denied | Denied | **Permitted (Admin Portal)** |

---

## 7. FEATURE BREAKDOWN

### 1. Photo Management Module (Images 1–6)
* Initial empty state: Dashed border with 3D camera illustration and "Add photos" button.
* Drag-and-drop modal: Drop zone supporting multi-file selection (`image/jpeg`, `image/png`, `image/webp`).
* Photo Grid:
  - Large Primary Slot: "Cover Photo" badge, options menu.
  - 4 Secondary Slots: Grid tiles with delete/reorder handles.
  - "+ Add more" action slot.
* Validation: Blocks "Next" button until at least 5 photos are uploaded.

### 2. Title & Storytelling Module (Images 7–9)
* **Title Screen:** Large headline, clean rounded textarea, character counter (`0/50`).
* **Highlight Selector:** 6 pill buttons with icons:
  - `Peaceful` (Slippers icon)
  - `Unique` (Lighthouse icon)
  - `Family-friendly` (Rocking horse icon)
  - `Stylish` (Framed art icon)
  - `Central` (Pin target icon)
  - `Spacious` (People group icon)
  - Maximum 2 selectable simultaneously.
* **Description Screen:** Textarea pre-filled with dynamic draft based on selected highlights, character counter (`63/500`).

### 3. Step 3 Intro & Booking Mode (Images 10–11)
* **Step 3 Transition Screen:** "Finish up and publish" headline with architectural 3D render.
* **Booking Settings Cards:**
  - Option A: "Approve your first 5 bookings" (Recommended badge, Calendar checkmark icon).
  - Option B: "Use Instant Book" (Lightning bolt icon).

### 4. Pricing & Market Comparison Module (Images 12–13)
* **Base Price Card:** Large typography displaying `₹X,XXX` with editable numeric input.
* **Weekend Adjustment Card:** Toggle switch applying `+6%` surcharge for Friday and Saturday nights.
* **Similar Listings Trigger:** "📍 Show similar listings" pill button opening full map modal showing nearby properties with price pins.

### 5. Promotional Discounts & Safety Disclosures (Images 14–15)
* **Discount Cards:**
  - Top-rated guests: 15% discount (rated 4.8+).
  - New listing promotion: 20% discount (first 3 bookings).
  - Weekly discount: 10% discount (7+ nights).
  - Last-minute discount: 6% discount (<=14 days before arrival).
* **Safety Details Checkboxes:**
  - Exterior security camera present.
  - Noise decibel monitor present.
  - Weapon(s) on the property.
  - Explanatory compliance box: Indoor cameras strictly prohibited.

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS

### FR-P01: Multi-Image File Ingestion
* The photo uploader shall accept JPEG, PNG, and WebP formats.
* Individual photo size shall be capped at 10 MB.
* The uploader shall generate local client previews (`URL.createObjectURL`) instantly with zero network delay.

### FR-P02: Title Validation
* Title input shall enforce a strict maximum length of 50 characters.
* Title must contain at least 5 alphanumeric characters.

### FR-P03: Highlight Pill Toggle
* Clicking a highlight pill toggles its active state (black fill, white text).
* Clicking a 3rd pill shall be rejected with a subtle warning: `"You can select up to 2 highlights"`.

### FR-P04: Description Validation
* Description shall support 10 to 500 characters.

### FR-P05: Pricing Calculation & Storage
* Base nightly price input shall accept positive integers in INR.
* Input shall convert and store price as integer Indian Paise (`BIGINT`).
* Minimum nightly price allowed: ₹500 (50,000 paise); Maximum: ₹5,00,000 (50,000,000 paise).
* Weekend pricing shall compute base price * 1.06 rounded to nearest rupee.

### FR-P06: Discount Calculation
* Active discounts shall be recorded as percentage integers in the application metadata payload.

### FR-P07: Safety Declaration
* All 3 safety checkboxes shall default to unchecked (`false`).
* Checking any box updates the safety disclosure array in the application state.

---

## 9. COMPLETE USER WORKFLOWS

### Complete Step Progression (Wizard Flow 2.2)
```
[Step 6: Amenities Completed (Phase 02.1)]
      │
      ▼
[Step 7: Add Photos] ➔ User uploads 5+ images ➔ Arranges Cover Photo
      │
      ▼
[Step 8: Set Title] ➔ Enters catchy headline (e.g. "Serene Pink City Villa") (max 50 chars)
      │
      ▼
[Step 9: Describe House] ➔ Selects 2 highlights ("Peaceful", "Spacious") ➔ Enters Description
      │
      ▼
[Step 10: Step 3 Intro] ➔ "Finish up and publish" transition card
      │
      ▼
[Step 11: Booking Mode] ➔ Selects "Approve your first 5 bookings" or "Use Instant Book"
      │
      ▼
[Step 12: Set Pricing] ➔ Inputs Base Price ₹2,201 ➔ Toggles Weekend +6% ➔ Views Map Comparison
      │
      ▼
[Step 13: Discounts] ➔ Reviews and toggles Top-Rated, New Listing, Weekly, and Last-Minute discounts
      │
      ▼
[Step 14: Safety Details] ➔ Discloses exterior cameras or confirms zero hazards
      │
      ▼
[Proceeds to Phase 02.3 Final Review & Submission]
```

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS

Adheres strictly to [UI_Guid.md](file:///d:/experiencestays/skills/UI_Guid.md):
* **Photo Grid Layout:** 1 large hero thumbnail (height 320px) + 2x2 grid below with crisp 8px rounded corners.
* **Pricing Typography:** Large, prominent font (`text-3xl font-extrabold`) for Rupee amounts.
* **Map Overlay Modal:** Clean, high-contrast modal with pill-shaped price markers (`bg-white shadow-md text-sm font-bold`).
* **Active Progress Line:** Smooth transition across the bottom 3-segment progress indicator line.

---

## 11. BUSINESS LOGIC & INVARIANT RULES

* **`[BR-WIZ-01]`**: Minimum 5 photos are mandatory to proceed from Step 7.
* **`[BR-WIZ-02]`**: Base price must be positive and stored in integer Indian Paise.
* **`[BR-WIZ-03]`**: Indoor security cameras are strictly prohibited on Experience Stays properties.
* **`[BR-WIZ-04]`**: Zero "Save & exit" or "Questions?" buttons in wizard header.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS

All parameters collected in Phase 02.2 serialize into the `query_notes` JSON payload or extend `host_applications`:
```json
{
  "photos": [
    "https://cdn.experiencestays.com/listings/serene-pink-city-villa/cover.jpg",
    "https://cdn.experiencestays.com/listings/serene-pink-city-villa/living.jpg"
  ],
  "title": "Serene Pink City Villa",
  "highlights": ["Peaceful", "Spacious"],
  "description": "Take it easy at this unique and tranquil getaway.",
  "bookingMode": "REVIEW_FIRST_5",
  "basePricePaise": 220100,
  "weekendAdjustmentPercent": 6,
  "discounts": {
    "topRated": 15,
    "newListing": 20,
    "weekly": 10,
    "lastMinute": 6
  },
  "safety": {
    "exteriorCamera": false,
    "noiseMonitor": false,
    "weapons": false
  }
}
```

---

## 13. API & BACKEND CONTRACT REQUIREMENTS

* Enhanced payload for `POST /api/v1/host-applications` accommodating Phase 02.2 metadata:
  ```typescript
  export class HostApplicationMetadataDto {
    title: string;
    description: string;
    highlights: string[];
    bookingMode: 'REVIEW_FIRST_5' | 'INSTANT_BOOK';
    basePricePaise: number;
    weekendAdjustmentPercent?: number;
    discounts: {
      topRated?: number;
      newListing?: number;
      weekly?: number;
      lastMinute?: number;
    };
    safety: {
      exteriorCamera: boolean;
      noiseMonitor: boolean;
      weapons: boolean;
    };
    photoUrls?: string[];
  }
  ```

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES

* Image blob generation: Native browser `FileReader` / `URL.createObjectURL` for lightweight, zero-latency local photo rendering.
* Map comparison: Interactive local leaflet/Google Maps component showing simulated neighborhood price benchmarks.

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS

* Interactive counter alert: Turns amber when approaching 50 characters in Title.
* Inline warning when uploading files exceeding 10 MB or non-image extensions.

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS

* Client-side sanitization of Title and Description strings against HTML injection.
* Compliance with Indian hospitality safety norms: mandatory disclosure of exterior cameras.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE

* User uploads fewer than 5 photos: "Next" button remains disabled with helper prompt: `"Upload at least 5 photos to continue"`.
* Negative price input: Blocked by numeric keypad and input sanitization.
* Rapid back/forward navigation: State preserved in React Hook Form / Zustand store with zero data loss.

---

## 18. VALIDATION RULES

* Photos: Array length >= 5.
* Title: 5 <= length <= 50.
* Highlights: 0 <= length <= 2.
* Description: 10 <= length <= 500.
* Price: 50,000 <= paise <= 50,000,000.

---

## 19. COMPONENT STATE MATRIX

| Step Component | Empty State | Filled State | Error State |
|---|---|---|---|
| Photo Uploader | Dashed box, camera icon | 5+ photo grid, cover badge | Less than 5 photos warning |
| Title Input | "Give your house a title" (0/50) | Typed title with live count | Red border if < 5 characters |
| Highlight Pills | 6 unselected outline pills | 1 or 2 dark active pills | 3rd click blocked with toast |
| Price Input | ₹0 | Formatted ₹2,201 | Helper text if below ₹500 |

---

## 20. SCOPE DEFINITION

### In-Scope:
* Photo upload modal, preview, reordering, and 5-photo validation.
* Title input with 50-char limit and highlight pills selector.
* Description textarea with 500-char limit.
* Step 3 Intro card with 3D render.
* Booking mode selection (Review vs Instant).
* Base price setup with weekend adjustment toggle and map comparison modal.
* Promotional discounts checklist.
* Safety disclosures checklist.

---

## 21. OUT-OF-SCOPE ITEMS

* Final applicant KYC document upload (Phase 02.3).
* Cloudflare R2 direct S3 upload bucket (deferred to production deployment; local preview used in wizard).
* Super Admin approval mutation buttons (Phase 02.3).

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS

* Phase 02.1 wizard scaffold active in `apps/web/src/app/become-a-host`.
* Design tokens and icons configured in `apps/web`.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE

```mermaid
flowchart TD
    T1["Task 1: Build Photo Upload Modal & 5-Photo Grid Component"] --> T2["Task 2: Build Title, Highlight Pills & Description Screens"]
    T2 --> T3["Task 3: Build Step 3 Intro & Booking Mode Selector Cards"]
    T3 --> T4["Task 4: Build Price Input, Weekend Adjustment & Map Comparison Modal"]
    T4 --> T5["Task 5: Build Discounts Matrix & Safety Disclosures Form"]
    T5 --> T6["Task 6: Wire Full Multi-Step State & Bottom Progress Bar"]
    T6 --> T7["Task 7: Automated Typechecks & Responsive UI Verification"]
```

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA

1. Wizard progresses seamlessly from Step 6 (Amenities) into Step 7 (Photos).
2. Photo uploader enforces minimum 5 photos before enabling "Next".
3. Title input rejects strings exceeding 50 characters.
4. Highlight pills allow a maximum of 2 active selections.
5. Base price displays in Rupee format and accurately toggles +6% weekend adjustment.
6. "Show similar listings" opens modal map with Jaipur price pins.
7. Discounts and safety details checkboxes correctly serialize into application state.
8. Zero "Save & exit" and zero "Questions?" buttons present on any wizard screen.
9. `pnpm typecheck` completes with 0 errors across all monorepo packages.

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS

* **Component Tests:** Photo upload count validation, Title length limit enforcement, Highlight max-2 check.
* **Pricing Math Tests:** Integer Paise conversion, 6% weekend math precision.
* **Viewport Tests:** Responsive layout tested at 375px (mobile) and 1280px (desktop).

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS

* Image previews render in <100ms using local object URLs.
* High contrast (WCAG 2.2 AA) across all card borders and buttons.

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES

| Identified Risk | Severity | Mitigation Strategy |
|---|---|---|
| Large photo uploads freezing browser | Medium | Resize client-side or restrict upload sizes to max 10 MB per image. |
| Accidental page refresh losing photos | Medium | Store photo metadata and form state in `sessionStorage`. |

---

## 28. OPEN QUESTIONS & PENDING DECISIONS

* Cloud storage: Local object URLs serve as dev representation until Cloudflare R2 bucket credentials are provisioned for production.

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS

* Dynamic Smart Pricing algorithm can plug directly into the `basePricePaise` and `weekendAdjustmentPercent` fields in future OTA releases.

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST

- [ ] Phase 02.2 Specification reviewed and approved.
- [ ] Photo upload grid and 5-photo gate verified.
- [ ] Title, highlights, and description forms verified.
- [ ] Booking mode, pricing, and discount matrix verified.
- [ ] Safety disclosures form verified.
- [ ] Daily changelog updated in `docs/changelogs/26-11-2026.md`.
