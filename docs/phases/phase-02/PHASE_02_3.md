# EXPERIENCE STAYS — PHASE 02.3 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 02.3: Final Regulatory Details, Residential Verification, Listing Submission Engine & Celebratory Confirmation Modal  
**File Identifier:** PHASE_02_3.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-02/PHASE_02_3.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER (Implemented & Verified 2026-11-26)  
**Lead System Architect:** Principal Solutions Architect, Senior UI/UX Engineer & Compliance Officer  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  
**Target Milestone:** Host Onboarding Completion & Ingestion Lifecycle (Pre-Launch v1.1.1)  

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
Phase 02.3 represents the final and culminating stage of the **Experience Stays Host Onboarding Wizard** and query ingestion pipeline. Building directly upon the foundation established in Phase 02.1 (Property classification, location, physical layout, amenities) and Phase 02.2 (Photo gallery, title, highlights, description, dynamic pricing, discounts, and safety disclosures), Phase 02.3 provides the critical regulatory compliance, identity security, and submission finalization layers.

In this phase, prospective hosts provide mandatory residential address details (strictly segregated from public view) and declare business entity status to comply with Indian financial and tax regulations (e.g. TDS/GST compliance under Indian hospitality norms). Upon completing this step, the wizard replaces Airbnb's standard *"Create listing"* button with a prominent, unambiguous **"Submit Listing"** action. 

Once clicked, the client payload is securely transmitted to the NestJS backend, creating an immutable `HostApplication` record in PostgreSQL with status `PENDING_REVIEW`. Instantly, an animated, polished celebratory modal pops onto the center of the viewport, thanking the host with warm, professional messaging:
> *"Thank You for Submitting Your Listing! We have received your property details. Our team will review your submission and send your approval status directly to your registered email address shortly."*

Simultaneously, this newly created submission becomes immediately visible on the **Super Admin Portal** under the *"Requested Host Query"* dashboard for authorized review.

```mermaid
flowchart TD
    P1["Phase 02.1: Property Basics & Amenities"] --> P2["Phase 02.2: Media, Pricing & Safety"]
    P2 --> P3["Phase 02.3: Regulatory Details & Address"]
    P3 --> S1["Submit Listing Action (Replaces 'Create listing')"]
    S1 --> API["POST /api/v1/host-applications/submit"]
    API --> DB[("PostgreSQL: HostApplication (PENDING_REVIEW)")]
    API --> UI["Center Screen Celebratory Pop Modal"]
    DB --> SA["Super Admin Portal: 'Requested Host Query' View"]
```

---

## 2. PHASE OBJECTIVES

1. **Regulatory Address Capture:** Collect the host's legal residential address (Country, Flat/House, Street, Landmark, Locality, City, State, 6-digit Indian PIN code) with clear disclosures that this data remains strictly private.
2. **Business Entity Declaration:** Provide binary radio/pill controls (`Yes` / `No`) for "Are you hosting as a business?", enabling tax categorization.
3. **Renamed Action Button:** Explicitly replace the default "Create listing" button with an active **"Submit Listing"** CTA on the wizard bottom navigation bar.
4. **Celebratory Center-Screen Modal:** Render a responsive, micro-animated celebratory modal in the center of the screen with a friendly, confidence-inspiring confirmation message, unique tracking ID, and clean exit routes.
5. **End-to-End Pipeline Ingestion:** Aggregate the complete state accumulated across Phase 02.1, 02.2, and 02.3 into a unified server payload and persist it to PostgreSQL with audit timestamps.
6. **Super Admin Ingestion Readiness:** Expose the complete submitted query in the Super Admin *"Requested Host Query"* view-only panel.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

### The Problem
- **Regulatory Non-Compliance Risk:** Listing properties without knowing the legal identity and residential base of the host exposes platforms to municipal liabilities, unauthorized sub-leasing disputes, and tax withholding issues under Indian law.
- **Premature Instant Publishing:** In an unverified marketplace, allowing newly registered users to instantly publish live listings leads to fake properties, scam rentals, and reputational collapse.
- **Poor Post-Submission Feedback:** Generic alerts or silent redirects leave hosts confused about whether their application was received, who will review it, or when they can expect to start hosting.

### The Solution
Experience Stays enforces an upfront verification gate. The host submits an exhaustive application that must be reviewed and approved by Super Admin before going live. The final screen collects necessary compliance data cleanly, provides an immediate feeling of accomplishment via an animated celebration modal, and sets clear expectations regarding email communication.

---

## 4. EXPECTED OUTCOMES

1. **100% Validated Address Data:** Every submission contains a verified 6-digit Indian postal code, state, city, and street line.
2. **Clear Separation of Private vs. Public Data:** Residential address is stored under host profile/application metadata and is cryptographically guarded from ever appearing on public listing pages.
3. **Zero UI Disconnects:** The wizard header remains clean (no "Save & exit", no "Questions?"), the bottom bar features a 100% completed progress track, and the action button displays "Submit Listing".
4. **Delightful Host Experience:** A center-viewport modal pops up with confetti/checkmark animation and elegant typography, providing immediate psychological closure.
5. **Complete Admin Visibility:** Super Admin can log in (`admin@experiencestays.com` / `Girish@123`) and inspect all 3 phases of submitted data in one cohesive view.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Item # | User Decision / Specification | Implementation Blueprint | Justification |
|---|---|---|---|
| **D-01** | Replace "Create listing" button text | Button label is strictly **"Submit Listing"** (or "Submit Application") | Reflects the reality that the listing requires administrative review prior to going live. |
| **D-02** | Center Screen "Thank You" Pop Modal | Micro-animated modal centered on viewport with backdrop blur (`backdrop-blur-md`) | User explicit instruction: *"1 final mid screen per aaye thank you !! pop kerte hue aaye"*. |
| **D-03** | Email Review Notice | Text: *"For submitting your listing! We will review it and send your approval update soon to your registered email."* | User explicit instruction: *"niche likha ho for submiting your listing we will review it send you approval soon to your email"*. |
| **D-04** | Residential Address Privacy | Helper note: *"Guests won't see this information."* | Reassures hosts that their personal domicile is never revealed to guests. |
| **D-05** | Business Hosting Toggle | Two buttons: `Yes` / `No` with explainer: *"This means your business is most likely registered with your government."* | Direct translation of reference image `media_1795677248973_43117076.png`. |

---

## 6. USER ROLES & PERMISSION MATRIX

| User Role | Can Fill Regulatory Form? | Can Click "Submit Listing"? | Can See Thank You Modal? | Can View Submitted Query in Admin? |
|---|---|---|---|---|
| **Anonymous / Prospective Host** | ✅ Yes | ✅ Yes (with valid inputs) | ✅ Yes | ❌ Strictly Prohibited |
| **Registered Host** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ Strictly Prohibited |
| **Guest** | ❌ N/A | ❌ N/A | ❌ N/A | ❌ Strictly Prohibited |
| **Super Admin** | ❌ (Reviewer only) | ❌ N/A | ❌ N/A | ✅ Yes (Full Read-Only Access) |

---

## 7. FEATURE BREAKDOWN

### 7.1 Residential Address Form (Reference Image)
- **Header Section:**
  - Heading: `"Provide a few final details"` (Bold, 30px font).
  - Sub-heading: `"This is required to comply with financial regulations and helps us prevent fraud."` (Muted gray, 16px).
- **Address Card (`What's your residential address?`):**
  - Informational tag: `"Guests won't see this information."`
  - Country/Region dropdown: Default selected to `"India"`.
  - Stacked input field group with contiguous borders:
    1. `Flat, house, etc. (if applicable)` (Optional text input).
    2. `Street address` (Mandatory text input, min 5 chars).
    3. `Nearby landmark (if applicable)` (Optional text input).
    4. `District/locality (if applicable)` (Optional text input).
    5. `City/town` (Mandatory text input).
    6. `State/union territory` (Mandatory select / autocomplete across 28 states & 8 UTs).
    7. `PIN code` (Mandatory 6-digit numeric input with regex `^[1-9][0-9]{5}$`).

### 7.2 Business Entity Radio Selector
- Heading: `"Are you hosting as a business?"`
- Sub-heading: `"This means your business is most likely registered with your government. Learn more"`.
- Segmented Card Selectors:
  - Button `Yes`: Marks `isBusinessEntity = true`.
  - Button `No`: Marks `isBusinessEntity = false` (Default selection).

### 7.3 Bottom Action Bar
- Left: `Back` button (returns to Phase 02.2 Safety Disclosures screen).
- Center: Progress Bar at 100% filled width.
- Right: **"Submit Listing"** button:
  - Disabled if mandatory address fields (`streetAddress`, `city`, `state`, `pinCode`) are empty or invalid.
  - Enabled when valid; triggers loading spinner on click during network flight.

### 7.4 Center-Screen Celebratory Pop Modal
- **Overlay:** Fullscreen backdrop with dark semi-transparent tint (`bg-black/60`) and blur effect (`backdrop-blur-sm`).
- **Modal Container:** Centered dialog with entrance animation (`scale-95 opacity-0` -> `scale-100 opacity-100`, spring duration 300ms).
- **Visual Elements:**
  - Top Icon: Animated green checkmark badge with radiant sparkle accents (`✨`).
  - Title: `"Thank You, Host! 🎉"`
  - Subtitle: `"Your Listing Application Has Been Successfully Submitted"`
  - Core Message Box (Warm & Professional):
    > *"Thank you for submitting your property listing to Experience Stays! Our onboarding and quality assurance team is currently reviewing your property details, photographs, and compliance records.*
    > 
    > *We will carefully evaluate your listing and send an official approval confirmation along with next steps directly to your email address within **24 to 48 hours**."*
  - Application Tracking Snapshot:
    - Reference Number: `EXP-XXXXXX` (Unique alphanumeric code).
    - Submission Date & Time: Current IST timestamp.
    - Status Pill: `Under Review` (Amber badge).
  - Footer Action:
    - Primary CTA: `"Back to Homepage"` (Navigates to `/` public portfolio).
    - Secondary CTA: `"Download / Print Application Summary"` (Client-side print friendly snapshot).

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS

### 8.1 State Aggregation Engine
The frontend wizard store (Zustand or React Context) must maintain and compile the entire dataset before calling the submission endpoint:

```typescript
export interface CompleteHostSubmissionPayload {
  // Phase 02.1 Data
  category: string;
  placeType: 'ENTIRE_PLACE' | 'ROOM' | 'SHARED_ROOM';
  propertyAddress: {
    formattedAddress: string;
    latitude: number;
    longitude: number;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    isPreciseLocation: boolean;
  };
  capacity: {
    guests: number;
    bedrooms: number;
    beds: number;
    bathrooms: number;
  };
  amenityIds: string[];

  // Phase 02.2 Data
  photos: {
    url: string;
    isCover: boolean;
    orderIndex: number;
  }[];
  title: string;
  highlights: string[];
  description: string;
  bookingType: 'MANUAL_REVIEW' | 'INSTANT_BOOK';
  pricing: {
    basePricePaise: number; // Stored in Indian Paise (e.g. ₹2,201 = 220100)
    hasWeekendSurcharge: boolean;
    weekendSurchargePercent: number; // Default 6%
  };
  discounts: {
    topRatedPercent?: number;
    newListingPercent?: number;
    weeklyPercent?: number;
    lastMinutePercent?: number;
  };
  safetyDisclosures: {
    hasExteriorCameras: boolean;
    hasNoiseMonitors: boolean;
    hasWeaponsOnProperty: boolean;
  };

  // Phase 02.3 Data
  residentialAddress: {
    country: string;
    flatHouse?: string;
    streetAddress: string;
    landmark?: string;
    districtLocality?: string;
    city: string;
    state: string;
    pinCode: string;
  };
  isBusinessEntity: boolean;

  // Applicant Contact Info (from registration/auth session)
  hostContact: {
    fullName: string;
    email: string;
    phoneNumber: string;
  };
}
```

---

## 9. COMPLETE USER WORKFLOWS

### Workflow 1: Completing Final Details & Submitting Listing (Happy Path)
1. Host completes Phase 02.2 (Safety Disclosures) and clicks "Next".
2. Wizard advances to Phase 02.3: *"Provide a few final details"*.
3. Host reviews Country (`India`), fills in Street Address, City, State, and 6-digit PIN code.
4. Host selects "No" for business entity.
5. All mandatory fields satisfy validation constraints; "Submit Listing" button transitions to active black state.
6. Host clicks **"Submit Listing"**.
7. Button displays a spinning loader (`submitting...`); wizard dispatches payload to `/api/v1/host-applications/submit`.
8. Server returns HTTP 201 with `{ success: true, applicationId: 'HA-20261126-0042' }`.
9. Viewport displays dark frosted backdrop; celebratory "Thank You!" modal pops smoothly into center screen.
10. Host reads confirmation, notes the reference number, and clicks "Back to Homepage".
11. Host lands on `/` where header shows maintenance notice.

### Workflow 2: Validation Failure Handling
1. Host enters an invalid 5-digit PIN code (`30202`).
2. Input field displays inline error in red: *"Please enter a valid 6-digit Indian PIN code"*.
3. "Submit Listing" button remains disabled with opacity 0.5.
4. Host corrects input to `302029`; error vanishes, button becomes enabled.

### Workflow 3: Network Resilience & Error Recovery
1. Host clicks "Submit Listing" during a transient network disconnect.
2. API call rejects with timeout or HTTP 500.
3. System triggers an alert toast: *"Submission failed due to a network error. Your data is safe; please click Submit again."*
4. All entered form data remains 100% intact in local state; no inputs are wiped.

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS

### Design Tokens Alignment (from `skills/UI_Guid.md`)
- **Primary Font:** Inter / System Sans-serif, crisp rendering with `-webkit-font-smoothing: antialiased`.
- **Card Styling:** Clean white containers (`#FFFFFF`), subtle border (`#E5E7EB` / `border-neutral-200`), rounded corners (`rounded-xl` / `16px`).
- **Button Styling:**
  - Submit Button: Solid Charcoal/Black (`#222222`), hover `#000000`, white text, 48px height, `rounded-lg`, smooth transition.
  - Segmented Business Buttons (`Yes`/`No`): Inactive border `#D1D5DB`, active border `#222222` with 2px ring.
- **Center Modal Specifications:**
  - Width: 520px max on desktop, 92vw on mobile.
  - Border radius: `rounded-2xl` (24px).
  - Padding: `p-8` (32px).
  - Shadow: `shadow-2xl` with ambient glow.
  - Animation: CSS `@keyframes popIn { 0% { transform: scale(0.9) translateY(20px); opacity: 0; } 100% { transform: scale(1) translateY(0); opacity: 1; } }`.

---

## 11. BUSINESS LOGIC & INVARIANT RULES

1. **[BR-REG-01] Indian PIN Code Validation:** Residential PIN code must strictly conform to the 6-digit Indian Postal standard (`^[1-9][0-9]{5}$`). Alphanumeric or non-6-digit entries must be rejected immediately at client and server.
2. **[BR-REG-02] Segregation of Private Data:** The `residentialAddress` field must be stored in a dedicated confidential column / relation and NEVER returned by public listing search APIs.
3. **[BR-REG-03] Immutable Initial Submission:** Once submitted, `HostApplication` receives status `PENDING_REVIEW`. The applicant cannot edit the submission while under review unless Super Admin transitions status to `CHANGES_REQUESTED`.
4. **[BR-REG-04] Unique Tracking Identifier:** Every submission receives a deterministic reference ID in format `EXP-YYYYMMDD-XXXX` for support correspondence.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS

### Prisma Schema Updates (`packages/database/prisma/schema.prisma`)
The existing `HostApplication` model in Phase 01 must be expanded or reinforced to hold the structured payload:

```prisma
enum ApplicationStatus {
  PENDING_REVIEW
  APPROVED
  REJECTED
  CHANGES_REQUESTED
}

model HostApplication {
  id                    String            @id @default(uuid())
  applicationNumber     String            @unique // e.g. "EXP-20261126-0042"
  userId                String?           // Nullable for unauthenticated wizard submitters, or linked to User
  user                  User?             @relation(fields: [userId], references: [id], onDelete: SetNull)
  
  // Property Basic Information
  category              String
  placeType             String            // ENTIRE_PLACE, ROOM, SHARED_ROOM
  propertyTitle         String
  propertyDescription   String            @db.Text
  highlights            String[]          // Array of strings
  
  // Physical & Geo Location
  formattedAddress      String
  latitude              Float
  longitude             Float
  city                  String
  state                 String
  country               String            @default("India")
  postalCode            String
  isPreciseLocation     Boolean           @default(false)
  
  // Layout & Amenities
  guestCapacity         Int
  bedrooms              Int
  beds                  Int
  bathrooms             Float
  amenityIds            String[]
  
  // Media Gallery (JSON array or relation)
  photos                Json              // [{ url, isCover, orderIndex }]
  
  // Commercial & Pricing
  bookingType           String            // MANUAL_REVIEW, INSTANT_BOOK
  basePricePaise        BigInt            // In Indian Paise
  hasWeekendSurcharge   Boolean           @default(false)
  weekendSurchargeRate  Int               @default(6) // 6%
  discounts             Json?             // { topRated, newListing, weekly, lastMinute }
  safetyDisclosures     Json?             // { exteriorCameras, noiseMonitors, weapons }
  
  // Regulatory & Residential Address (Private)
  residentialAddress    Json              // { street, flatHouse, landmark, locality, city, state, pinCode }
  isBusinessEntity      Boolean           @default(false)
  
  // Contact Snapshot
  applicantName         String
  applicantEmail        String
  applicantPhone        String
  
  // Workflow & Review State
  status                ApplicationStatus @default(PENDING_REVIEW)
  adminReviewNotes      String?           @db.Text
  reviewedByAdminId     String?
  reviewedAt            DateTime?
  
  createdAt             DateTime          @default(now())
  updatedAt             DateTime          @updatedAt

  @@index([status])
  @@index([applicantEmail])
  @@index([createdAt])
  @@map("host_applications")
}
```

---

## 13. API & BACKEND CONTRACT REQUIREMENTS

### 13.1 Endpoint Specification

#### Endpoint: Submit Host Application
- **Method:** `POST`
- **Route:** `/api/v1/host-applications/submit` *(supersedes the initial Phase 02.1 `/api/v1/host-applications` draft route)*
- **Auth:** Required (`JwtAuthGuard` Bearer Token).
- **Request Headers:** `Content-Type: application/json`

#### Request Body DTO (`SubmitHostApplicationDto`):
```json
{
  "category": "House",
  "placeType": "ENTIRE_PLACE",
  "propertyTitle": "Lakeside Heritage Villa with Private Pool",
  "propertyDescription": "Enjoy your vacation in our serene lake-facing luxury villa...",
  "highlights": ["Peaceful", "Spacious"],
  "formattedAddress": "Plot 42, Lakeview Enclave, Udaipur, Rajasthan, India",
  "latitude": 24.5854,
  "longitude": 73.7125,
  "city": "Udaipur",
  "state": "Rajasthan",
  "postalCode": "313001",
  "isPreciseLocation": true,
  "guestCapacity": 6,
  "bedrooms": 3,
  "beds": 4,
  "bathrooms": 3.0,
  "amenityIds": ["wifi", "pool", "kitchen", "air_conditioning"],
  "photos": [
    { "url": "https://storage.experiencestays.com/p1.jpg", "isCover": true, "orderIndex": 0 },
    { "url": "https://storage.experiencestays.com/p2.jpg", "isCover": false, "orderIndex": 1 },
    { "url": "https://storage.experiencestays.com/p3.jpg", "isCover": false, "orderIndex": 2 },
    { "url": "https://storage.experiencestays.com/p4.jpg", "isCover": false, "orderIndex": 3 },
    { "url": "https://storage.experiencestays.com/p5.jpg", "isCover": false, "orderIndex": 4 }
  ],
  "bookingType": "MANUAL_REVIEW",
  "basePricePaise": 450000,
  "hasWeekendSurcharge": true,
  "discounts": {
    "newListingPercent": 20,
    "weeklyPercent": 10
  },
  "safetyDisclosures": {
    "hasExteriorCameras": true,
    "hasNoiseMonitors": false,
    "hasWeaponsOnProperty": false
  },
  "residentialAddress": {
    "country": "India",
    "flatHouse": "Flat 402, Royal Residency",
    "streetAddress": "MG Road, Civil Lines",
    "nearbyLandmark": "Opposite City Mall",
    "districtLocality": "Civil Lines",
    "city": "Jaipur",
    "state": "Rajasthan",
    "pinCode": "302006"
  },
  "isBusinessEntity": false,
  "applicantName": "Girish Goswami",
  "applicantEmail": "girish@experiencestays.com",
  "applicantPhone": "+919876543210"
}
```

#### Success Response Envelope (`HTTP 201 Created`):
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Host application submitted successfully. Our team will review your application and send approval details to your email.",
  "data": {
    "applicationId": "HA-20261126-0042",
    "applicationNumber": "EXP-20261126-0042",
    "status": "PENDING_REVIEW",
    "submittedAt": "2026-11-26T12:50:00.000Z",
    "applicantEmail": "girish@experiencestays.com",
    "propertyTitle": "Lakeside Heritage Villa with Private Pool"
  },
  "meta": {
    "estimatedReviewTimeHours": "24-48"
  }
}
```

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES

- **Email Service (MSG91 / Nodemailer / SendGrid Sandbox):** Generates automated application submission confirmation email to the host with tracking ID.
- **Local Storage / Session Storage:** Wizard state caching to prevent accidental loss if the user refreshes during form entry.

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS

### 15.1 Host Submission Confirmation Email Template
- **Subject:** `Application Received: We're reviewing your listing on Experience Stays (Ref: EXP-20261126-0042)`
- **Body Content:**
  - Greeting: *"Hello Girish,"*
  - Body: *"Thank you for submitting your listing '**Lakeside Heritage Villa with Private Pool**'. Our hospitality verification team is currently reviewing your property details, photographs, and regulatory documentation."*
  - Review Timeline: *"Expected review duration: 24 to 48 business hours."*
  - Action: *"You don't need to take any action right now. We will notify you at this email address once your listing is approved."*

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS

1. **PII Isolation:** The host's residential street address and PIN code are confidential personal identifiers. They must never be returned across public `/api/v1/properties/*` endpoints.
2. **Input Sanitization:** All text inputs (`flatHouse`, `streetAddress`, `landmark`) must undergo string trimming and XSS tag escaping via Class-Validator decorators (`@IsString()`, `@MaxLength(255)`).
3. **Audit Log Trail:** Submission generates an audit entry capturing IP address, user agent, and timestamp for anti-fraud auditing.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE

1. **Duplicate Rapid Submissions:** If the user double-clicks "Submit Listing", the client immediately disables the button upon first click and generates an idempotency key to prevent double database insertion.
2. **Missing Photos in State:** If a user navigates directly to Phase 2.3 via URL without completing Phase 2.2 photos, the submission endpoint rejects with HTTP 422: *"A minimum of 5 photos is required to submit a listing application"*.
3. **Modal Dismissal Protection:** Clicking outside the celebratory modal does not abruptly vanish the modal without offering the user a button to safely navigate to the homepage.

---

## 18. VALIDATION RULES

| Field Name | Type | Constraint | Error Message |
|---|---|---|---|
| `streetAddress` | String | Required, min 5 chars, max 150 chars | "Please enter a valid street address." |
| `city` | String | Required, min 2 chars, max 60 chars | "Please enter your city." |
| `state` | String | Required, valid Indian state or UT | "Please select a valid state or union territory." |
| `pinCode` | String | Required, exactly 6 digits `^[1-9][0-9]{5}$` | "Please enter a valid 6-digit PIN code." |
| `isBusinessEntity`| Boolean | Required (boolean) | "Please indicate if you are hosting as a business." |

---

## 19. COMPONENT STATE MATRIX

| UI Component | Initial State | User Input State | Submitting State | Success State | Error State |
|---|---|---|---|---|---|
| Residential Address Inputs | Country='India', others empty | User types; valid fields show neutral border | Inputs disabled / read-only | Reset or preserved | Red border with error text below |
| Business Entity Toggle | `No` selected by default | User can click `Yes` or `No` | Disabled | Disabled | Neutral |
| Submit Listing Button | Disabled (opacity 50%) | Active black (`bg-neutral-900`) when valid | Shows spinning SVG icon | Hidden | Re-enabled with error toast |
| Celebratory Modal | Hidden (`display: none`) | Hidden | Hidden | Pops up with backdrop blur | Hidden |

---

## 20. SCOPE DEFINITION

### Included in Scope:
- Residential address capture with 7 form fields.
- Business hosting declaration toggle.
- Button renamed to **"Submit Listing"**.
- Center-screen celebratory "Thank You!" modal with micro-animations and warm confirmation copy.
- Full payload aggregation across Phases 02.1, 02.2, and 02.3.
- Database persistence in `HostApplication` table.
- Read-only reflection of submitted applications in the Super Admin *"Requested Host Query"* view.

---

## 21. OUT-OF-SCOPE ITEMS

- PAN card / Aadhaar card document file upload (Reserved for formal Phase 3 Host KYC verification).
- Bank account IFSC payout verification (Reserved for Phase 3 Payout Module).
- Automated SMS broadcast via MSG91 (Scheduled for live production deployment).

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS

- **Prerequisites:** 
  - Phase 01: Core Database schema and authentication engine (Completed).
  - Phase 02.1: Portfolio shell, wizard basics & Super Admin query portal (Draft ready).
  - Phase 02.2: Media gallery, pricing, discounts, and safety disclosures (Draft ready).
- **Blockers:** Zero blockers. All UI references, workflows, and specifications are completely resolved.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE

```mermaid
sequenceDiagram
    autonumber
    actor Host as Prospective Host
    participant UI as Wizard UI (Next.js)
    participant API as HostApplicationController (NestJS)
    participant DB as PostgreSQL (Prisma)
    participant Admin as Super Admin Portal

    Host->>UI: Fills Residential Address & Business Toggle
    UI->>UI: Validates 6-digit PIN code & mandatory fields
    Host->>UI: Clicks "Submit Listing"
    UI->>API: POST /api/v1/host-applications/submit (Complete Payload)
    API->>DB: INSERT into host_applications (status: PENDING_REVIEW)
    DB-->>API: Application Created (ID: HA-20261126-0042)
    API-->>UI: HTTP 201 Created { success: true, applicationNumber }
    UI->>Host: Renders Center-Screen Celebratory "Thank You!" Pop Modal
    Admin->>API: GET /api/v1/host-applications/admin/queries
    API->>DB: SELECT * FROM host_applications ORDER BY createdAt DESC
    DB-->>Admin: Returns submitted listing with all 3 phases of data
```

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA

1. **Button Text Criterion:** The bottom right button on the final wizard step displays **"Submit Listing"** (never "Create listing").
2. **Validation Criterion:** Submitting with an invalid PIN code (e.g. `12345` or `012345`) is blocked with visible error feedback.
3. **Celebration Modal Criterion:** Upon successful submission, a center-screen pop modal displays:
   - Heading: *"Thank You, Host! 🎉"*
   - Body copy highlighting review duration and email confirmation notice.
   - Distinct reference tracking number.
   - Primary action button returning to Homepage.
4. **Data Integrity Criterion:** Complete submission payload containing all Phase 02.1, 02.2, and 02.3 attributes is persisted to PostgreSQL table `host_applications`.
5. **Super Admin Visibility Criterion:** Logging in with `admin@experiencestays.com` / `Girish@123` displays the newly submitted application in the "Requested Host Query" table.

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS

- **Unit Tests:**
  - PIN code regex validator test (`validates 302001 -> true; 30200 -> false; abcdef -> false`).
  - DTO class-validator tests for `SubmitHostApplicationDto`.
- **E2E Component Tests (Playwright):**
  - Fill wizard from step 1 to final step, click "Submit Listing", assert celebratory modal renders in viewport with text *"Thank You"*, assert navigation to `/` on button click.
- **Admin Verification:**
  - Verify admin query table displays new entry with status badge `PENDING_REVIEW`.

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS

- **Lighthouse Performance Score:** >= 90 on mobile and desktop.
- **Touch Target:** "Submit Listing" button >= 48px height for effortless mobile tapping.
- **Contrast Ratio:** Body text contrast ratio >= 4.5:1 against modal white background (WCAG 2.2 AA).
- **Keyboard Navigation:** Escape key or Enter key accessibility inside celebratory modal.

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES

| Risk | Impact | Likelihood | Mitigation Strategy |
|---|---|---|---|
| Incomplete wizard data sent | Medium | Low | Strict server-side Class-Validator DTO pipes reject incomplete payloads with detailed 400 Bad Request error envelopes. |
| Spam / bot listing submissions | High | Low | Rate limiting on `/api/v1/host-applications/submit` (Max 5 submissions per IP per hour) and captcha readiness. |
| Host closes tab before modal | Low | Medium | Submission is already saved server-side; automated confirmation email guarantees host receives reference ID. |

---

## 28. OPEN QUESTIONS & PENDING DECISIONS

1. *Decision Confirmed:* Action button renamed from "Create listing" to "Submit Listing".
2. *Decision Confirmed:* Celebratory center modal with email notification copy specified.
3. *Pending Developer Review:* Should unauthenticated guests be prompted to set a quick password inside the celebration modal, or proceed purely via email link? (Defaulted to email confirmation link).

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS

- **Phase 3 Evolution:** Automated document OCR for Aadhaar/PAN extraction and bank verification via Razorpay Fund Accounts.
- **Phase 4 Evolution:** Multi-language host onboarding support (Hindi, Rajasthani, English).

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST

- [x] Phase directory named strictly `phase-02` with matching `PHASE_02_3.md`.
- [x] Adheres strictly to the 30-section template (`PHASE_TEMPLATE.md`).
- [x] Decomposes uploaded reference image (`media_1795677248973_43117076.png`) accurately.
- [x] Replaces "Create listing" with **"Submit Listing"** action button.
- [x] Specifies center-screen celebratory "Thank You!" pop modal with elegant copy.
- [x] Links Phase 02.1, 02.2, and 02.3 into a unified end-to-end data submission pipeline.
- [x] Aligned with Super Admin "Requested Host Query" review dashboard.
- [x] **ZERO APPLICATION CODE WRITTEN OR MODIFIED WITHOUT EXPLICIT USER AUTHORIZATION.**
