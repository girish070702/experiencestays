# EXPERIENCE STAYS — PHASE 06: ADMIN LISTING APPROVAL, HOST LISTING VISIBILITY & GUEST EXPLORE DISCOVERY

**Document Name:** Phase Specification Document — Phase 06  
**File Identifier:** PHASE_06.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-06/PHASE_06.md`  
**Phase Status:** APPROVED FOR IMPLEMENTATION  
**Implementation Authorization:** AUTHORIZED BY USER (`02-12-2026 14:31:16 IST`)  
**Author / Architect:** Senior Solutions Architect & Engineering Lead  
**Created Date:** 2026-12-02  
**Last Updated:** 2026-12-02  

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
* **Executive Summary:** Phase 06 closes the end-to-end property publishing loop across Super Admin, Host, and Guest surfaces. Once a host completes the Become-a-Host wizard (`HostApplication` created with `PENDING_REVIEW`), the Super Admin can inspect **every single submitted field** in the Admin Portal (`/admin/host-queries`) and either **Approve** (`APPROVED`) or **Reject** (`REJECTED` with a mandatory reason). Immediately upon Admin approval: (1) the host sees their live `APPROVED` listing(s) in **My Listings** across both Web (`/hosting/listings`) and Mobile (`HostListingsScreen`), and (2) the approved property becomes publicly discoverable in **Guest Explore** on both Web (`/explore`) and Mobile (`Explore` tab), complete with category filters, search, and a full public property detail modal/view.
* **Core Value Proposition:** Connects host onboarding directly to marketplace supply so approved properties appear on Guest Explore and Host dashboards in real time without manual database edits or local-storage-only stubs.
* **Target Milestone:** Live Listing Approval & Multi-Platform Guest Discovery MVP.

---

## 2. PHASE OBJECTIVES
1. **Complete Admin Review & Governance:** Expose every submitted wizard field in `ApplicationDetailModal` and wire `PATCH /host-applications/admin/queries/:id/approve` and `PATCH /host-applications/admin/queries/:id/reject` with Super Admin JWT + `RolesGuard`.
2. **Real-Time Host Listing Sync (Web & Mobile):** Replace local-storage-only listing state in `HostListingsScreen` (Mobile) and `/hosting/listings` (Web) with live `GET /host-applications/my-listings` data showing accurate `PENDING_REVIEW`, `APPROVED`, and `REJECTED` statuses.
3. **Public Guest Explore Feed & Detail View (Web & Mobile):** Replace the "Site under development" / placeholder Explore screens on Web (`/explore`) and Mobile (`App.tsx` Explore tab) with live `GET /host-applications/public/explore` property grids, category filters, search, loading skeletons, and full PII-safe property detail views.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT
* **Current State:** Hosts can submit listings via Web and Mobile wizards (`POST /host-applications/submit`), storing all details in PostgreSQL `host_applications` with `status = PENDING_REVIEW`. However:
  * Admin `/admin/host-queries` is view-only and omits several submitted fields (discounts, safety disclosures, `beds`, `bathrooms`, `hasBedroomLock`, `queryNotes`, coordinates).
  * Host `My Listings` (`HostListingsScreen.tsx` & `/hosting/listings`) reads only local storage instead of the live database status.
  * Guest Explore (`/explore` on Web & `Explore` tab on Mobile) displays a static "under development" placeholder.
* **User Problem:** Admin cannot approve or reject listings; hosts cannot see when their listing is approved; guests cannot browse approved stays.
* **Commercial Rationale:** Marketplace liquidity requires a functioning supply moderation funnel from host submission -> admin approval -> public guest discovery.

---

## 4. EXPECTED OUTCOMES
* **User Experience Outcome:** Super Admins review complete listing data and approve/reject in one click; hosts see live status badges (`Pending Review`, `Live / Approved`, `Rejected` with reason) on Mobile & Web; guests browse, filter, and inspect approved stays with Airbnb-grade cards and skeletons.
* **Engineering & Architectural Outcome:** Strict server-side PII projection on public endpoints, IDOR-protected host endpoints, `< 400`-line modular Mobile & Web components, zero TypeScript errors.
* **Business Metrics Impact:** Enables live end-to-end host-to-guest listing publication across Web and Mobile.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Requirement Description | Classification Tag | Source / Decision Authority |
|---|---|---|
| Admin views all fields submitted by host in listing wizard | `[CONFIRMED REQUIREMENT]` | User Request (`02-12-2026 14:31:16 IST`) |
| Admin can Approve or Reject a submitted listing | `[CONFIRMED REQUIREMENT]` | User Request (`02-12-2026 14:31:16 IST`) |
| Approved listing immediately appears in Host's Mobile & Web My Listings | `[CONFIRMED REQUIREMENT]` | User Request (`02-12-2026 14:31:16 IST`) |
| Approved listing immediately appears in Guest Explore (Web & Mobile) | `[CONFIRMED REQUIREMENT]` | User Request (`02-12-2026 14:31:16 IST`) |
| Strict PII redaction on public Explore endpoints (no residential address, phone, email, applicant name) | `[CONFIRMED REQUIREMENT]` | `SECURITY_GUIDELINES.md` |
| Integer Paise (`basePricePaise`) converted cleanly for display (`₹`) | `[CONFIRMED REQUIREMENT]` | `Database_Schema.md` / `CODING_STANDARD.md` |
| Category & keyword search filtering on Explore + Listing Detail modal/view | `[DERIVED REQUIREMENT]` | `UI_Guid.md` |
| Live booking checkout / Razorpay payment on Explore detail view | `[OUT OF SCOPE]` | Deferred to Booking Phase |

---

## 6. USER ROLES & PERMISSION MATRIX

| Action / Capability | Guest (Public) | Host (Owner) | Co-Host (Delegated) | Super Admin |
|---|---|---|---|---|
| Browse `APPROVED` listings on Explore | Permitted (PII redacted) | Permitted | Permitted | Permitted |
| View `PENDING_REVIEW` / `REJECTED` listing in Explore | **DENIED** | **DENIED** (in Explore) | **DENIED** | **DENIED** (in Explore) |
| View own submitted listings & status (`my-listings`) | Denied | Permitted (strict `userId` filter) | **DENIED** (Phase 06 scope) | Permitted |
| View full listing submission + private residential/contact PII | **STRICTLY DENIED** | Own only | **STRICTLY DENIED** | Permitted (`@Roles(SUPER_ADMIN)`) |
| Approve or Reject `HostApplication` | **STRICTLY DENIED** | **STRICTLY DENIED** | **STRICTLY DENIED** | Permitted (`@Roles(SUPER_ADMIN)`) |

---

## 7. FEATURE BREAKDOWN
* **Core Primary Features:**
  1. **Backend Approval & Query Endpoints (`HostApplicationModule`):** `approve`, `reject`, `my-listings`, `public/explore`, `public/explore/:id`.
  2. **Admin Review & Action UI (`/admin/host-queries` + `ApplicationDetailModal`):** Complete field inspection (gallery, specs, bedroom lock, amenities, highlights, pricing + weekend surcharge + discounts, safety disclosures, coordinates, private residential address + business entity, applicant contact, review metadata) + Approve / Reject (with reason) controls + status filter tabs (`All`, `Pending`, `Approved`, `Rejected`).
  3. **Host My Listings Live Sync (`HostListingsScreen` Mobile + `/hosting/listings` Web):** Live list of host's submitted applications with status pills, rejection reason banner (if rejected), and summary specs.
  4. **Guest Explore Discovery (`Explore` Web + `Explore` Tab Mobile):** Search bar, category filter strip, Airbnb-grade property cards, loading skeletons, empty state, and Listing Detail modal/sheet.

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS
1. **Admin Approval (`PATCH /host-applications/admin/queries/:id/approve`):**
   * Protected by `JwtAuthGuard`, `RolesGuard`, `@Roles(RoleType.SUPER_ADMIN)`.
   * Updates `status = 'APPROVED'`, `reviewedBy = req.user.id`, `reviewedAt = new Date()`, `rejectionReason = null`.
   * If `application.userId` is present, grants `HOST` role in `user_roles` (idempotent `upsert` / `createMany({ skipDuplicates: true })`) so the user's host role is persisted in DB.
2. **Admin Rejection (`PATCH /host-applications/admin/queries/:id/reject`):**
   * Protected by `JwtAuthGuard`, `RolesGuard`, `@Roles(RoleType.SUPER_ADMIN)`.
   * Accepts `{ reason: string }` (validated non-empty, trimmed, max 1000 chars via DTO).
   * Updates `status = 'REJECTED'`, `rejectionReason = reason`, `reviewedBy = req.user.id`, `reviewedAt = new Date()`.
3. **Host My Listings (`GET /host-applications/my-listings`):**
   * Protected by `JwtAuthGuard`.
   * Queries `host_applications` where `userId = req.user.id`, ordered by `createdAt DESC`.
   * Returns serialized applications including `status`, `rejectionReason`, `reviewedAt`, `basePriceRupees`, `photos`, `city`, `state`, `category`, `placeType`, etc.
4. **Public Guest Explore (`GET /host-applications/public/explore` & `:id`):**
   * Public endpoints (no JWT required).
   * Filters strictly `where: { status: 'APPROVED' }`, optional `category` and `search` (case-insensitive `contains` on `propertyTitle`, `city`, `state`, `category`).
   * **Public Serializer** strips all PII (`residentialAddress`, `applicantName`, `applicantEmail`, `applicantPhone`, `queryNotes`, `rejectionReason`, `reviewedBy`, `userId`).

---

## 9. COMPLETE USER WORKFLOWS
1. **Host Submits -> Admin Approves -> Host & Guest See Live Listing:**
   1. Host finishes wizard on Mobile or Web -> `POST /host-applications/submit` creates `HostApplication` (`PENDING_REVIEW`).
   2. Host sees listing with **"Pending review"** badge in My Listings.
   3. Super Admin logs into `/admin/host-queries`, clicks **View**, inspects all submitted photos, capacity, discounts, safety disclosures, residential address, and contact info.
   4. Super Admin clicks **Approve Listing** -> `PATCH /approve` sets `status = 'APPROVED'`.
   5. Host refreshes / opens My Listings on Mobile or Web -> sees **"Approved • Live"** badge.
   6. Guest opens Explore on Web (`/explore`) or Mobile (`Explore` tab) -> sees the approved listing card, can filter by category/search, and tap to view full public listing details.

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS
* Enforce `UI_Guid.md`:
  * **Typography:** `Plus Jakarta Sans` across Web & clean native system weights on Mobile.
  * **Colors:** `#E51D53` / `#FF385C` brand accent, `#222222` primary text, `#717171` secondary text, `#EBEBEB` borders, `#FFFFFF` surfaces, `#008A05` / `#ECFDF5` approved badges, `#B45309` / `#FFFBEB` pending badges, `#C13515` / `#FEF2F2` rejected badges.
  * **States:** Loading skeletons on Explore & Host Listings, clean empty states, inline error banners with retry, 44px+ touch targets on Mobile.
  * **Zero Horizontal Overflow:** Responsive grids (`1` col mobile -> `2` col tablet -> `3/4` col desktop) on Web; `FlatList` / `ScrollView` cards on Mobile.

---

## 11. BUSINESS LOGIC & INVARIANT RULES
* `[INV-01]` Only `status === 'APPROVED'` records may EVER appear on `GET /host-applications/public/explore` or `:id`.
* `[INV-02]` Public Explore responses MUST NEVER include `residentialAddress`, `applicantEmail`, `applicantPhone`, `applicantName`, `queryNotes`, `rejectionReason`, or `reviewedBy`.
* `[INV-03]` `GET /host-applications/my-listings` MUST scope strictly to `req.user.id` (IDOR defense).
* `[INV-04]` Monetary values remain integer Paise (`basePricePaise`) in DB; UI formats `Math.round(basePricePaise / 100)` as `₹`.
* `[INV-05]` Every source file modified/created in `apps/mobile` and `apps/web` new modules MUST remain `< 400` lines.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS
* **Existing Model Used:** `HostApplication` (`host_applications` table in `packages/database/prisma/schema.prisma`) already contains all required columns (`status`, `rejectionReason`, `reviewedBy`, `reviewedAt`, `userId`, `photos`, `amenityIds`, `highlights`, `discounts`, `safetyDisclosures`, `residentialAddress`, `hasBedroomLock`, etc.).
* **Migration Needed:** **None** (`0` destructive or additive schema migrations required for Phase 06).

---

## 13. API & BACKEND CONTRACT REQUIREMENTS
All responses follow `{ success, statusCode, message, data }`:
* `PATCH /api/v1/host-applications/admin/queries/:id/approve` -> Admin approves application.
* `PATCH /api/v1/host-applications/admin/queries/:id/reject` -> Body `{ reason: string }` (DTO validated).
* `GET /api/v1/host-applications/my-listings` -> Authenticated host's own applications.
* `GET /api/v1/host-applications/public/explore?category=&search=` -> Public approved listings (PII-redacted).
* `GET /api/v1/host-applications/public/explore/:id` -> Single public approved listing detail (PII-redacted).

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES
* `Not Applicable [N/A]` for Phase 06 (no external payment/SMS gateway calls required for listing approval or Explore browsing).

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS
* In-app status badges and rejection reason banners in Host My Listings (Web & Mobile); email/SMS dispatch on approval is deferred to the Notifications phase.

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS
* Super Admin endpoints guarded by `JwtAuthGuard` + `RolesGuard` + `@Roles(RoleType.SUPER_ADMIN)`.
* `RejectHostApplicationDto` uses `class-validator` (`@IsString()`, `@IsNotEmpty()`, `@MaxLength(1000)`), respecting global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })`.
* Strict public DTO/serializer for Explore strips all PII and private regulatory data.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE
* Rejecting without a reason -> blocked client-side & `400 Bad Request` server-side.
* Approving an already-approved or non-existent ID -> `404` if missing; idempotent if already approved.
* Expired admin/host JWT -> `401` redirects to login cleanly (no infinite spinner).
* Empty Explore state (0 approved listings) -> friendly Airbnb-style empty state rather than broken grid or "under development" text.
* Photo URLs (`data:` or `http(s):` or local fallback) -> graceful fallback placeholder if an image fails to load.

---

## 18. VALIDATION RULES
* `RejectHostApplicationDto`: `reason` required, non-empty string, `1..1000` chars.
* Explore query params: `category` & `search` sanitized/trimmed strings.

---

## 19. COMPONENT STATE MATRIX
* **Admin Queries:** `Loading Skeleton` | `Populated Table + Status Filter` | `Empty` | `Error + Retry` | `Detail Modal (Pending / Approved / Rejected + Actioning)`.
* **Host My Listings (Web & Mobile):** `Loading` | `Listings List (Pending / Approved / Rejected)` | `Empty (CTA: Create Listing)` | `Error + Retry`.
* **Guest Explore (Web & Mobile):** `Loading Skeleton` | `Approved Stays Grid + Category Filter` | `Empty Search/Category` | `Listing Detail Modal` | `Error + Retry`.

---

## 20. SCOPE DEFINITION
* **In Scope:** Backend approve/reject/my-listings/public-explore endpoints; Admin full-field modal + approve/reject + status filters; Web & Mobile Host My Listings API integration; Web & Mobile Guest Explore live feed + detail view.

---

## 21. OUT-OF-SCOPE ITEMS
* Guest booking checkout, availability calendar blocking, Razorpay payments, and guest-host messaging (covered in Booking/Messaging phases).
* Editing an already-submitted listing's fields from My Listings (future host edit phase).

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS
* Existing `HostApplication` Prisma model & `AuthModule` (`JwtAuthGuard`, `RolesGuard`).
* Existing `admin-auth.ts` token storage on Web Admin and `token-storage.ts` on Mobile.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE
1. Backend: Add `RejectHostApplicationDto`, service methods (`approveForAdmin`, `rejectForAdmin`, `getMyListings`, `getPublicExplore`, `getPublicExploreById`), and controller routes in `apps/api/src/modules/host-application/`.
2. Admin Web: Upgrade `ApplicationDetailModal.tsx` (show all fields + Approve/Reject actions) and `apps/web/src/app/admin/host-queries/page.tsx` (status filter tabs + live refresh).
3. Host My Listings: Wire `apps/web/src/app/hosting/listings/page.tsx` and `apps/mobile/src/screens/HostListingsScreen.tsx` + `GuestHomeScreen.tsx` to `GET /host-applications/my-listings`.
4. Guest Explore: Wire `apps/web/src/app/explore/page.tsx` (with modular `ExploreListingsSection` + `PublicListingModal`) and `apps/mobile/src/screens/ExploreScreen.tsx` (wired into `apps/mobile/App.tsx`).
5. Verify `tsc --noEmit` across `apps/api`, `apps/web`, and `apps/mobile`, verify `< 400` line limits, and log in daily changelog.

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA
1. `PATCH /admin/queries/:id/approve` sets `status = APPROVED` and persists `reviewedBy`/`reviewedAt`.
2. `PATCH /admin/queries/:id/reject` sets `status = REJECTED` with `rejectionReason`.
3. Admin modal displays 100% of `HostApplication` fields (including bedrooms, beds, bathrooms, `hasBedroomLock`, highlights, amenities, discounts, safety disclosures, weekend surcharge, coordinates, residential address, business entity, contact, review metadata).
4. Host My Listings on both Web and Mobile reflects live DB status (`PENDING_REVIEW`, `APPROVED`, `REJECTED`).
5. Guest Explore on both Web and Mobile displays only `APPROVED` listings, exposes zero PII, and supports category/search filtering + detail view.
6. `tsc --noEmit` passes with 0 errors across `apps/api`, `apps/web`, and `apps/mobile`.

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS
* TypeScript compilation (`tsc --noEmit`) across `apps/api`, `apps/web`, `apps/mobile`.
* API unit/service verification and manual/UI state verification across loading, empty, pending, approved, and rejected states.

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS
* Public Explore query uses `select` projection (no over-fetching PII or heavy residential JSON).
* Keyboard-accessible buttons and modals on Web (`Escape` / focusable controls); 44px+ touch targets on Mobile.

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES
* **Risk:** `HostApplication` records submitted before login might have `userId: null`. **Mitigation:** `getMyListings(userId, email)` can match `userId === req.user.id` (primary) and fallback-match `applicantEmail === req.user.email` only when `userId` is null and user's email is verified, or strictly `userId` for authenticated submissions.
* **Risk:** File length exceeding 400 lines in `apps/web/src/app/explore/page.tsx` or `apps/mobile/App.tsx`. **Mitigation:** Extract modular components (`ExploreStaysSection.tsx`, `ListingDetailModal.tsx`, `ExploreScreen.tsx`, `MobileListingDetailModal.tsx`) so all new/mobile files remain strictly `< 400` lines.

---

## 28. OPEN QUESTIONS & PENDING DECISIONS
* None — all scope items were explicitly specified by the user.

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS
* Phase 07+ will attach `AvailabilityCalendar`, `Booking` (`btree_gist`), and `Review` aggregations directly to approved `HostApplication` / `Property` records.

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST
- [x] Phase specification reviewed against `AGENTS.md`, `PROJECT_RULES.md`, `PHASES_GUIDE.md`, `UI_Guid.md`, `SECURITY_GUIDELINES.md`.
- [ ] Backend endpoints implemented and typechecked.
- [ ] Admin portal review & approve/reject implemented.
- [ ] Host My Listings (Web & Mobile) synced with live API.
- [ ] Guest Explore (Web & Mobile) synced with live API.
- [ ] Daily changelog updated.
