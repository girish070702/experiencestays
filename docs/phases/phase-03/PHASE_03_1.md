# EXPERIENCE STAYS — PHASE 03.1 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 03.1: Public Help Centre Portal, Knowledge Base CMS & Admin Query Desk  
**File Identifier:** PHASE_03_1.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-03/PHASE_03_1.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER (Implemented & Verified 2026-11-27)  
**Lead System Architect:** Principal Software Architect, UI/UX Systems Specialist & Backend Engineering Lead  
**Created Date:** 2026-11-27  
**Last Updated:** 2026-11-27  
**Target Milestone:** Customer Support & Operational Knowledge Base for Milestone v1.1.2 (Pre-Launch)  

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

Phase 03.1 establishes the self-service **Help Centre & Knowledge Base Ecosystem** alongside a centralized **Super Admin Query Desk** for Experience Stays. 

Modeled directly on the modern Airbnb Help Center architecture (Reference Images 1 & 2), this system solves two critical hospitality operational challenges:
1. **Self-Service Support for Community Personas:** Unauthenticated visitors, registered guests, and multi-tier hosts (Home, Experience, Service, and Travel Admins) can search comprehensive how-to articles, browse role-specific guides with rich cover photography, and obtain immediate answers to booking, cancellation, payment, and KYC questions without manual human intervention.
2. **Direct Inbound Query Ingestion & Administrative Query Desk:** For nuanced or unaddressed inquiries, guests and hosts can submit a custom query directly from the bottom of the Help Centre. Submissions are instantly ingested into an administrative queue with a unique tracking reference (`QRY-YYYYMMDD-XXXX`). In strict adherence to operational simplicity, the admin portal functions as a self-managed status desk (tracking queries as `UNREAD`, `READ`, `RESOLVED`) without unnecessary or bloated outbound messaging engines.

### Core Value Proposition:
* **For Guests & Hosts:** Instant, transparent guidance tailored specifically to their active persona with zero wait times.
* **For Super Admins:** Full CMS control over help topics and an organized internal docket to review, prioritize, and track customer inquiries without operational clutter.

---

## 2. PHASE OBJECTIVES

1. **New Tab Help Centre Launch:** Wire the user menu "Help Centre" option to open `/help` in an isolated new browser tab (`target="_blank" rel="noopener noreferrer"`).
2. **Dynamic Personalized Knowledge Portal (Image 2 Parity):** Render an Airbnb-grade header with personalized greeting (`"Hi {FirstName}, how can we help?"`), a real-time keyword search bar (`"Search how-tos and more"` with brand crimson search action `#e51d53`), and five category tabs (`Guest`, `Home host`, `Experience host`, `Service host`, `Travel admin`).
3. **Rich Visual Guide Cards:** Display curated, category-filtered article cards featuring high-quality photography, clear titles, reading time estimates, and full-article markdown reader views.
4. **Direct User Query Submission Box:** Provide an accessible inquiry box below the knowledge base allowing users to submit direct questions with contact details, category tags, and query text.
5. **Super Admin Knowledge Base CMS:** Provide a management interface (`/admin/help-center`) allowing administrators to create, edit, categorize, publish, and delete help articles.
6. **Super Admin Queries Tracking Desk:** Provide a dedicated sidebar section `Queries` (`/admin/help-center/queries`) for internal review, status toggling (`Mark as Read`, `Mark as Resolved`), and search—strictly avoiding complex email/chat reply bloat.
7. **Zero Typo Standard:** Guarantee 100% typographical precision and orthographic accuracy across all user-facing labels, routes, and database entities per `skills/UI_Guid.md` Section 3.14.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

* **Current Gap:** Currently, clicking "Help Centre" in the header user menu has no destination route. When users have questions regarding refund rules, listing KYC requirements, or account verification, there is no centralized, self-service knowledge base.
* **Operational Strain:** Without a structured query box, support queries arrive through disparate channels (email, phone, direct host questions), leading to untracked requests and inconsistent user assistance.
* **Commercial Risk:** In hospitality marketplaces, trust collapses if guests cannot easily discover cancellation and safety policies, or if hosts cannot understand payout schedules. A world-class Help Centre is a foundational conversion and trust driver.

---

## 4. EXPECTED OUTCOMES

* **User Experience:** Instant access to authoritative policies and guides; frictionless query submission when articles do not resolve their question.
* **Architectural Cleanliness:** High-performance static and server-rendered articles in Next.js, backed by PostgreSQL relational models with indexed text search.
* **Operational Control:** Admins retain full autonomy to publish seasonal updates (e.g. holiday cancellation advisories) and maintain an organized internal resolution log.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Requirement Description | Classification Tag | Source / Decision Authority |
|---|---|---|
| User Menu "Help Centre" opens new tab to `/help` | `[CONFIRMED REQUIREMENT]` | User Prompt / Image 1 |
| Image 2 layout parity: Personalized greeting + Search bar + 5 category tabs | `[CONFIRMED REQUIREMENT]` | User Prompt / Image 2 |
| Five persona categories: `Guest`, `Home host`, `Experience host`, `Service host`, `Travel admin` | `[CONFIRMED REQUIREMENT]` | User Prompt / Image 2 |
| Visual guide cards with thumbnail photography, title, excerpt, and reader route | `[CONFIRMED REQUIREMENT]` | User Prompt / Image 2 |
| User custom query submission box at bottom of Help Centre | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Super Admin Help Center CMS to manage articles by category | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Super Admin Sidebar tab named `Queries` (strict spelling) | `[CONFIRMED REQUIREMENT]` | User Prompt |
| Admin Query Desk strictly read-only with status toggles (`READ`, `RESOLVED`) — No reply flow | `[CONFIRMED REQUIREMENT]` | User Prompt ("admin reply wagera na ker pay... bas wo kudhki side hi resolved, mark read etc. ker sake") |
| Mandatory spelling check rule in `UI_Guid.md` | `[CONFIRMED REQUIREMENT]` | User Prompt (Section 3.14 added) |
| Rate-limiting on public query submissions (max 5 per hour per IP/identifier) | `[DERIVED REQUIREMENT]` | SECURITY_GUIDELINES.md |
| Client-side live search filtering across loaded articles | `[DERIVED REQUIREMENT]` | UI_Guid.md |

---

## 6. USER ROLES & PERMISSION MATRIX

| User Role | View Articles | Live Search | Submit Query | Create/Edit Articles | Review Inbound Queries | Update Query Status |
|---|---|---|---|---|---|---|
| **Unauthenticated Guest** | Yes (Public) | Yes | Yes (With Email/Phone) | No (401) | No (401) | No (401) |
| **Registered Guest** | Yes (Public) | Yes | Yes (Pre-filled Profile) | No (403) | No (403) | No (403) |
| **Host / Co-Host** | Yes (Public) | Yes | Yes (Pre-filled Profile) | No (403) | No (403) | No (403) |
| **Super Admin** | Yes (Public) | Yes | Yes | Yes (`/admin/help-center`) | Yes (`/admin/help-center/queries`) | Yes (`/admin/help-center/queries`) |

---

## 7. FEATURE BREAKDOWN

### 7.1 Public Help Centre Portal (`/help`)
* **F-01: Header & Isolated Tab Launch:** External link from main app user menu; sticky clean header with logo, search shortcut, and account navigation.
* **F-02: Personalized Hero & Live Search:** Dynamic greeting based on auth state (`Hi {Name}` vs `Hi there`); debounced client and server keyword search across knowledge articles.
* **F-03: Category Navigation Tabs:** Horizontal pill tabs with active indicator underline for the 5 target personas.
* **F-04: Category Guides Grid:** Visual card layout with cover image, category tag, title, reading time, and click-through.
* **F-05: Article Reader View (`/help/articles/:slug`):** Full markdown reader view with breadcrumbs (`Help Centre > Home host > Getting paid as a new host`), table of contents, and "Was this helpful?" feedback trigger.
* **F-06: Custom Inbound Query Box:** Embedded submission form with validation, character counter, and instant reference receipt (`QRY-20261127-XXXX`).

### 7.2 Super Admin Knowledge Base CMS (`/admin/help-center`)
* **F-07: Article Management Dashboard:** Tabular CMS listing articles with cover preview, category, status (`PUBLISHED`/`DRAFT`), views counter, and edit actions.
* **F-08: Article Authoring Drawer / Modal:** Markdown or structured text editor for creating and updating articles with cover image upload, slug generation, and category assignment.

### 7.3 Super Admin Queries Desk (`/admin/help-center/queries`)
* **F-09: Dedicated Sidebar Tab `Queries`:** Distinct navigation item in `AdminSidebar` with unread badge counter.
* **F-10: Inbound Query List:** High-density operational table showing ref number, submission timestamp, user contact details, category, subject, and status.
* **F-11: Query Inspection Modal:** Modal displaying full user problem statement and contact context.
* **F-12: Internal Operational Status Toggling:** One-click status transitions (`Mark as Read`, `Mark as Resolved`, `Revert to Unread`) with optional internal administrative note. No customer reply engine.

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS

### 8.1 Menu Entry Point (Image 1 Alignment)
* The user menu dropdown in `ExploreHeader.tsx` (and public headers) must update the `Help Centre` item:
  ```tsx
  <a
    href="/help"
    target="_blank"
    rel="noopener noreferrer"
    className="flex w-full items-center px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50"
  >
    Help Centre
  </a>
  ```
* Must open in an isolated, secure browser tab so the user's current browsing or booking state is never lost.

### 8.2 Hero Section & Search Engine (Image 2 Alignment)
* **Greeting:**
  - If authenticated: `Hi ${user.firstName}, how can we help?`
  - If unauthenticated: `Hi there, how can we help?`
* **Search Input:**
  - Center-aligned search bar (`max-w-2xl mx-auto`).
  - Placeholder: `Search how-tos and more`.
  - Icon: Clean magnifying glass.
  - Submit Button: Right circular icon button styled with brand crimson (`bg-[#e51d53] text-white hover:bg-[#d0184b]`).
  - Search Execution: Real-time debounced query filtering articles matching title, excerpt, content, or category keywords.

### 8.3 Persona Tabs
* Five horizontal tabs:
  1. `Guest`
  2. `Home host`
  3. `Experience host`
  4. `Service host`
  5. `Travel admin`
* Active tab styling: Black bottom border (`border-b-2 border-neutral-900 pb-2 text-neutral-900 font-semibold`).
* Inactive tab styling: `text-neutral-500 hover:text-neutral-800 transition-colors`.

### 8.4 Visual Guides Grid
* Section title: Dynamically updates to `Guides for Guests`, `Guides for Hosts`, `Guides for Experience Hosts`, `Guides for Service Hosts`, `Guides for Travel Admins`.
* Sub-link: `Browse all topics >`.
* Card Layout:
  - 2 columns on mobile/tablet, 3-4 columns on desktop (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`).
  - Card anatomy:
    - Cover image: `aspect-[4/3] rounded-2xl object-cover w-full`.
    - Title: Bold, 16px, line-clamp-2 (`font-medium text-neutral-900 mt-3`).
    - Excerpt: 14px muted text (`text-neutral-500 line-clamp-2 mt-1`).
    - Read link / time badge: e.g. `4 min read`.

### 8.5 Inbound Query Box ("Still need help?")
* Container: Spacious, high-trust card placed below the guide cards (`max-w-3xl mx-auto my-12 bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-10`).
* Headline: `Still need help? Send us your query`.
* Subtitle: `Can't find the answer in our guides? Write to our support team and we will review your request.`
* Form Fields:
  1. `Full Name`: Required, text (auto-filled if authenticated).
  2. `Email Address`: Required, email format (auto-filled if authenticated).
  3. `Phone Number`: Optional, numeric string.
  4. `Topic / Category`: Dropdown (`Guest Inquiry`, `Home Host Inquiry`, `Experience Host Inquiry`, `Service Host Inquiry`, `Travel Admin Inquiry`, `Other`).
  5. `Subject`: Required, text (min 5, max 120 chars).
  6. `Your Query`: Required, textarea (min 20, max 2000 chars) with live character counter.
* Submit Action: Primary pill button `Submit Query` (`bg-[#e51d53] text-white`).
* Feedback:
  - Loading spinner.
  - Success banner with reference badge: `Your query has been received! Reference: QRY-20261127-4821. Our team has logged your inquiry.`

### 8.6 Admin Queries Management (`/admin/help-center/queries`)
* **Sidebar Placement:**
  ```text
  GOVERNANCE
  ├── Users
  ├── Host Queries
  ├── Users Appeals
  SUPPORT
  ├── Help Center (Articles CMS)
  └── Queries (Inbound Support Desk)
  ```
* **Strict Spelling:** Every reference in code and UI must strictly be `Queries` (never `Queiries` or `Querys`).
* **Desk Functionality:**
  - Search by query reference number, user name, email, or subject.
  - Status filter pill buttons: `All`, `Unread`, `Read`, `Resolved`.
  - Table Columns:
    - `Reference #`: Mono badge (`QRY-20261127-XXXX`).
    - `Submitted At`: Formatted date & time (`DD Mon YYYY, HH:MM`).
    - `User`: Name + email + phone.
    - `Category`: Role category badge.
    - `Subject`: Bold headline with preview snippet.
    - `Status`: `UNREAD` (blue dot), `READ` (neutral dot), `RESOLVED` (emerald dot).
    - `Actions`: `View Details` button.
  - Detail Inspection Drawer/Modal:
    - Displays complete message text in readable container.
    - One-click status triggers:
      - `[Mark as Read]` (transitions `UNREAD` -> `READ`).
      - `[Mark as Resolved]` (transitions to `RESOLVED` with timestamp).
      - `[Revert to Unread]` (if review needs to be repeated).
    - Internal Note field: Private textarea where the admin can save a quick remark (e.g. "Checked payout ID 9821, settlement cleared on RazorpayX").
    - **No outbound reply composer:** Explicitly excluded to maintain single-responsibility operational focus.

---

## 9. COMPLETE USER WORKFLOWS

### 9.1 Guest/Host Knowledge Discovery Workflow
```mermaid
sequenceDiagram
    autonumber
    actor User as Guest / Host
    participant Web as Web Client (/help)
    participant API as NestJS Help API
    participant DB as PostgreSQL (HelpArticle)

    User->>Web: Clicks "Help Centre" in User Menu
    Web->>Web: Opens new tab at /help
    Web->>API: GET /api/v1/help/articles?category=GUEST
    API->>DB: Query published articles (isPublished: true)
    DB-->>API: Return article records
    API-->>Web: 200 OK with articles
    Web->>User: Displays greeting, search bar, category tabs, and guides
    User->>Web: Clicks "Home host" category tab
    Web->>API: GET /api/v1/help/articles?category=HOME_HOST
    API->>DB: Query HOME_HOST articles
    DB-->>API: Return records
    API-->>Web: 200 OK
    Web->>User: Renders "Guides for Hosts" with cover photography
    User->>Web: Clicks "Getting paid as a new host"
    Web->>User: Navigates to /help/articles/getting-paid-as-a-new-host
```

### 9.2 Custom Query Submission & Admin Status Workflow
```mermaid
sequenceDiagram
    autonumber
    actor User as Guest / Host
    participant Web as Web Client (/help)
    participant API as NestJS Help API
    participant DB as PostgreSQL (HelpQuery)
    actor Admin as Super Admin

    User->>Web: Fills "Still need help?" query form
    User->>Web: Clicks "Submit Query"
    Web->>API: POST /api/v1/help/queries (payload)
    API->>API: Validate fields (Class-Validator)
    API->>DB: Create HelpQuery (status: UNREAD, ref: QRY-YYYYMMDD-XXXX)
    DB-->>API: Saved query record
    API-->>Web: 201 Created with reference number
    Web->>User: Displays success confirmation with QRY reference
    Note over Admin,API: Later in Super Admin Portal
    Admin->>API: GET /api/v1/admin/help/queries
    API->>DB: Query all queries ordered by createdAt DESC
    DB-->>API: Return queries list
    API-->>Admin: Render queries table in /admin/help-center/queries
    Admin->>API: PATCH /api/v1/admin/help/queries/:id/status (status: RESOLVED)
    API->>DB: Update status = RESOLVED, resolvedAt = NOW()
    DB-->>API: Updated record
    API-->>Admin: Table reflects RESOLVED status (emerald pill)
```

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS

### 10.1 Typography & Layout Standards
* **Page Base:** Background `#FFFFFF`, primary text `neutral-900` (`#111827`), secondary text `neutral-500` (`#6B7280`).
* **Container Max-Width:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`.
* **Cover Photography:** Fixed aspect ratio `aspect-[4/3]` with `rounded-2xl overflow-hidden`.
* **Zero Horizontal Scroll:** 100% responsive across 375px (mobile), 768px (tablet), and 1280px (desktop).
* **Touch Targets:** Minimum 44x44px for category tabs, search triggers, and action buttons.

### 10.2 Color Tokens
* Brand Crimson: `#e51d53` (Search button, active accents, primary submit).
* Brand Crimson Hover: `#d0184b`.
* Neutral Light Background: `#F9FAFB` (Query card background).
* Status Pills:
  - `UNREAD`: Blue (`bg-blue-50 text-blue-700 border-blue-200`).
  - `READ`: Slate (`bg-neutral-100 text-neutral-700 border-neutral-200`).
  - `RESOLVED`: Emerald (`bg-emerald-50 text-emerald-700 border-emerald-200`).

---

## 11. BUSINESS LOGIC & INVARIANT RULES

* `[BR-HC-01] New Tab Isolation:` All external triggers navigating to Help Centre MUST open in a new tab (`target="_blank" rel="noopener noreferrer"`).
* `[BR-HC-02] Reference Generation:` Every inbound query MUST receive a deterministic reference number formatted as `QRY-<YYYYMMDD>-<4-DIGIT-RANDOM>` (e.g. `QRY-20261127-8912`).
* `[BR-HC-03] Read-Only User Queries for Admin:` Admins cannot author replies or trigger transactional outgoing emails from the `Queries` desk. The desk exists strictly for tracking, auditing, and status recording.
* `[BR-HC-04] Immutable User Submission:` Once a query is submitted by a user, its `name`, `email`, `subject`, and `message` cannot be edited by the user or admin. Only admin status and internal notes may change.
* `[BR-HC-05] Draft Protection:` Articles marked `isPublished: false` MUST NOT be returned by public endpoints `/api/v1/help/articles`.
* `[BR-HC-06] Category Conformance:` All articles and queries must belong strictly to one of the five approved domain categories.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS

### 12.1 PostgreSQL Enum Types
```prisma
enum HelpCategory {
  GUEST
  HOME_HOST
  EXPERIENCE_HOST
  SERVICE_HOST
  TRAVEL_ADMIN
}

enum QueryStatus {
  UNREAD
  READ
  RESOLVED
  ARCHIVED
}
```

### 12.2 Prisma Schema Models
```prisma
model HelpArticle {
  id           String       @id @default(uuid()) @db.Uuid
  title        String       @db.VarChar(255)
  slug         String       @unique @db.VarChar(255)
  category     HelpCategory @default(GUEST)
  coverImage   String       @db.VarChar(500)
  excerpt      String       @db.VarChar(500)
  content      String       @db.Text
  readingTime  Int          @default(3) // In minutes
  isPublished  Boolean      @default(true)
  displayOrder Int          @default(0)
  viewsCount   Int          @default(0)
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt

  @@index([category, isPublished])
  @@index([slug])
  @@map("help_articles")
}

model HelpQuery {
  id              String       @id @default(uuid()) @db.Uuid
  referenceNumber String       @unique @db.VarChar(50)
  userId          String?      @db.Uuid
  name            String       @db.VarChar(150)
  email           String       @db.VarChar(255)
  phone           String?      @db.VarChar(50)
  category        HelpCategory @default(GUEST)
  subject         String       @db.VarChar(255)
  message         String       @db.Text
  status          QueryStatus  @default(UNREAD)
  internalNotes   String?      @db.Text
  resolvedAt      DateTime?
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt

  user User? @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([status])
  @@index([category])
  @@index([createdAt])
  @@map("help_queries")
}
```

---

## 13. API & BACKEND CONTRACT REQUIREMENTS

### 13.1 Public Endpoints
* `GET /api/v1/help/articles`
  - Query Params: `category?: HelpCategory`, `search?: string`, `page?: number`, `limit?: number`.
  - Response: `{ success: true, statusCode: 200, data: HelpArticle[], meta: { total, page, limit } }`.
* `GET /api/v1/help/articles/:slug`
  - Response: `{ success: true, statusCode: 200, data: HelpArticle }`.
* `POST /api/v1/help/queries`
  - Payload:
    ```typescript
    export class CreateHelpQueryDto {
      @IsString()
      @IsNotEmpty()
      name: string;

      @IsEmail()
      email: string;

      @IsOptional()
      @IsString()
      phone?: string;

      @IsEnum(HelpCategory)
      category: HelpCategory;

      @IsString()
      @Length(5, 255)
      subject: string;

      @IsString()
      @Length(20, 2000)
      message: string;
    }
    ```
  - Response (201 Created):
    ```json
    {
      "success": true,
      "statusCode": 201,
      "message": "Help query submitted successfully",
      "data": {
        "referenceNumber": "QRY-20261127-8912",
        "createdAt": "2026-11-27T10:45:00.000Z"
      }
    }
    ```

### 13.2 Protected Admin Endpoints (`Roles(RoleType.SUPER_ADMIN)`)
* `GET /api/v1/admin/help/articles` — List all articles with draft status.
* `POST /api/v1/admin/help/articles` — Create new knowledge base article.
* `PATCH /api/v1/admin/help/articles/:id` — Update article details.
* `DELETE /api/v1/admin/help/articles/:id` — Delete article.
* `GET /api/v1/admin/help/queries` — List inbound user queries with status filter.
* `GET /api/v1/admin/help/queries/:id` — Single query inspection.
* `PATCH /api/v1/admin/help/queries/:id/status` — Update query status:
  ```typescript
  export class UpdateQueryStatusDto {
    @IsEnum(QueryStatus)
    status: QueryStatus;

    @IsOptional()
    @IsString()
    internalNotes?: string;
  }
  ```

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES

* **Cloudflare R2 / S3 Object Storage:** Storage for article cover photography (or vetted local asset URLs `/images/help/...`).
* **Lucide Icons:** System iconography (`Search`, `BookOpen`, `HelpCircle`, `Clock`, `ArrowRight`, `ChevronRight`, `CheckCircle2`, `Inbox`, `Filter`).

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS

* **Client Confirmation Toast:** Instant feedback on query submission displaying the tracking reference number.
* **No Unsolicited Emails:** Per user specification, zero outgoing email jobs are triggered upon query creation to avoid spam or unverified mailer failure modes.

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS

* **Rate Limiting:** Protect `POST /api/v1/help/queries` via NestJS Throttler (`@Throttle({ default: { limit: 5, ttl: 60000 } })`) to prevent spam/denial-of-service.
* **XSS Sanitization:** All inbound query messages and admin notes must be sanitized to eliminate embedded HTML/JavaScript execution vectors.
* **Strict Admin Authorization:** Inbound queries contain user emails and phone numbers; access is strictly guarded by `RolesGuard` and `RoleType.SUPER_ADMIN`.
* **Zero Secret Exposure:** No authentication tokens or session secrets involved in public article browsing.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE

1. **Unpublished Article Access:** Direct navigation to `/help/articles/:slug` for a draft article returns 404 for non-admin users.
2. **Missing Category Articles:** If a newly selected category tab contains zero published articles, render a polished empty state (`No articles published yet for this category. Check back soon or submit a query below.`).
3. **Database Downtime during Query Submission:** Display friendly error banner (`Unable to record query. Please try again or reach out directly to support@experiencestays.com`).
4. **Duplicate Slugs:** Automated slug generation appends random 4-character hash if title collision occurs.

---

## 18. VALIDATION RULES

* `Query Message:` Minimum 20 characters, maximum 2,000 characters.
* `Query Subject:` Minimum 5 characters, maximum 255 characters.
* `Article Title:` Minimum 5 characters, maximum 255 characters.
* `Article Slug:` Lowercase kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`).
* `Cover Image URL:` Must be valid URI format.

---

## 19. COMPONENT STATE MATRIX

| Component | Initial State | Loading State | Empty State | Error State |
|---|---|---|---|---|
| **Search & Guides Feed** | Displays featured articles for active tab | Skeleton cards with pulsing aspect-ratio boxes | "No articles found matching '{keyword}'" | "Failed to load guides. Please retry." |
| **Inbound Query Form** | Empty form (or prefilled with user name/email) | Submit button displays `<Loader2 className="animate-spin" />` | N/A | Red validation error banners under offending inputs |
| **Admin Queries Table** | Inbound queries sorted by newest | 5-row pulse skeleton | "Zero queries in this view" | Red retry alert |

---

## 20. SCOPE DEFINITION

### In-Scope:
* Public `/help` portal matching Image 2 layout with 5 category tabs.
* Public article reader route (`/help/articles/:slug`).
* Live keyword search input with brand crimson button.
* Embedded "Still need help?" inbound query submission box.
* Database models: `HelpArticle`, `HelpQuery`, and associated enums.
* Backend NestJS endpoints for public reading and admin management.
* Super Admin CMS for article creation/editing.
* Super Admin `Queries` desk with status toggles (`UNREAD`, `READ`, `RESOLVED`).

---

## 21. OUT-OF-SCOPE ITEMS

* **Outbound Email Reply System:** Admins will NOT compose or send emails to users from this portal (explicit user prohibition).
* **Live Chat / WebSocket Support:** No real-time chat widgets (Zendesk, Intercom, or custom sockets).
* **Multi-Language Translation Engine:** Content is managed in English; localization deferred to future horizon.

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS

* **Prerequisites:**
  - Phase 01: Core database, Prisma engine, and `User` model.
  - Phase 02.1: `AdminSidebar` component layout and Super Admin role guards.
* **Blockers:** Zero blockers. All prerequisites are in active code.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE

```text
Step 1: Database Migration
        └── Add HelpCategory & QueryStatus enums to schema.prisma
        └── Add HelpArticle & HelpQuery models to schema.prisma
        └── Execute prisma db push & client generation

Step 2: Backend Help Module (apps/api)
        └── Create HelpModule, HelpController, AdminHelpController
        └── Create HelpService with article CRUD and query submission/status logic
        └── Implement Class-Validator DTOs with rate limiting

Step 3: Public Help Portal Frontend (apps/web)
        └── Wire "Help Centre" in user menu to open /help in new tab
        └── Build /help page with Hero, Search, Category Tabs, Guides Grid, and Query Box
        └── Build /help/articles/[slug] article reader view

Step 4: Super Admin CMS & Queries Desk (apps/web)
        └── Update AdminSidebar with SUPPORT section (Help Center & Queries)
        └── Build /admin/help-center (Articles CMS)
        └── Build /admin/help-center/queries (Queries Desk with Read/Resolved actions)

Step 5: Verification & Typo Audit
        └── Execute pnpm typecheck across web & api
        └── Verify 0 horizontal scrollbars and 44px touch targets
        └── Conduct thorough typographical audit (spelling check)
```

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA

1. Clicking "Help Centre" in the header user dropdown opens `/help` in a new browser tab (`target="_blank"`).
2. The `/help` page accurately replicates Image 2:
   - Personalized hero greeting (`Hi {FirstName}, how can we help?`).
   - Search bar with placeholder `Search how-tos and more` and circular `#e51d53` submit button.
   - 5 Category Tabs (`Guest`, `Home host`, `Experience host`, `Service host`, `Travel admin`).
   - Guide cards with rounded cover photography and click-through reader view.
3. Submitting the query form at the bottom stores a `HelpQuery` record with status `UNREAD` and displays a reference badge (`QRY-YYYYMMDD-XXXX`).
4. Super Admin sidebar includes a `Queries` tab under `SUPPORT` with correct spelling.
5. In `/admin/help-center/queries`, queries can be viewed and marked as `READ` or `RESOLVED`.
6. No reply composer or outbound email interface is rendered in the admin desk.
7. Zero TypeScript or build errors across `@experiencestays/web` and `@experiencestays/api`.

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS

* **Unit Tests:** Validate query reference number generator (`QRY-YYYYMMDD-XXXX` pattern).
* **DTO Tests:** Verify rejection of query messages with < 20 characters or invalid emails.
* **Access Control Tests:** Confirm that non-super-admin users receive 403 Forbidden when calling `/api/v1/admin/help/*`.
* **Responsive Visual Audit:** Viewports 375px, 768px, and 1280px inspected for clean alignment and zero overflow.

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS

* **Lighthouse Score:** >= 90 on Help Centre landing page.
* **Search Performance:** Debounced search results returned within < 150ms.
* **WCAG 2.2 AA:** Color contrast >= 4.5:1 on all text; search input and category tabs accessible via keyboard navigation.

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES

| Risk Identified | Severity | Mitigation Strategy |
|---|---|---|
| Query Form Spam / Bot Submissions | High | Apply NestJS Throttler rate limiting (max 5 requests/min per IP) and input length sanitization. |
| Inconsistent Spelling in Admin Desk | Medium | Mandatory compliance with `UI_Guid.md` Section 3.14; explicit automated grep check for `Queries`. |
| Excessive Article Content Bloat | Low | Excerpts capped at 500 characters; full content rendered in markdown reader with table of contents. |

---

## 28. OPEN QUESTIONS & PENDING DECISIONS

1. *Initial Seed Articles:* Would the product owner like a pre-seeded set of 10 standard articles (2 per category covering bookings, payouts, rules, cancellations, and KYC) upon initial database push? *(Architectural recommendation: Yes, seed 10 realistic guides for immediate visual polish).*

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS

* Automated AI Article Suggestions based on query subject keywords.
* Community Discussion Forum or Host Q&A Threads (Phase 04+).
* In-app push notification when Super Admin resolves a flagged inquiry.

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST

- [x] Phase specification document authored strictly following `PHASE_TEMPLATE.md` (30 sections).
- [x] Evaluated against all user roles (`Guest`, `Home host`, `Experience host`, `Service host`, `Travel admin`, `Super Admin`).
- [x] Exact layout and UX mapped from user reference Images 1 & 2.
- [x] Mandatory spelling rule added to `skills/UI_Guid.md` (Section 3.14).
- [x] Central Phase Index updated in `docs/phases/PHASES_GUIDE.md`.
- [x] **ZERO APPLICATION SOURCE CODE MODIFIED OR WRITTEN (CREATION SEPARATION RULE PRESERVED).**
