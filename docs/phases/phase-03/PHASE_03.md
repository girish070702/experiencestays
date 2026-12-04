# EXPERIENCE STAYS — PHASE 03 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 03: Guest Profile System, Privacy & Visibility Controls, Interactive Profile Prompts, Travel Stamps & Lifestyle Interests Engine  
**File Identifier:** PHASE_03.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-03/PHASE_03.md`  
**Phase Status:** APPROVED FOR IMPLEMENTATION  
**Implementation Authorization:** AUTHORIZED BY USER (2026-11-26 16:16 IST)  
**Lead System Architect:** Principal Software Architect, Security Engineer & Lead Product Designer  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  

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
24. [Verification & Testing Matrix](#24-verification--testing-matrix)
25. [Verifiable Acceptance Criteria](#25-verifiable-acceptance-criteria)

---

## 1. PHASE OVERVIEW

Phase 03 establishes the complete, human-centered **Guest Profile & Social Trust Engine** for Experience Stays. Modeled directly on the modern Airbnb profile architecture (Reference Images 1 through 12), this phase transitions registered guests from anonymous transaction IDs into rich, authentic community members with full granular privacy control.

Key capabilities delivered:
1. **First-Time Profile Privacy Onboarding Sequence (Reference Images 1–4):** A 3-step introductory flow establishing profile privacy before editing:
   - *Step 1 (Image 1):* "Choose who can see your profile" value notice.
   - *Step 2 (Images 2 & 3):* "Profile visibility" tier selection (`Anyone on Experience Stays`, `People you travel and plan with`, `Only hosts and connections`) with real-time "Preview your profile" cards showing **Full view** vs **Limited view** (with security padlock).
   - *Step 3 (Image 4):* "About your profile" final confirmation ("Your profile is how you introduce yourself", "Hosts and guests access your profile when booking").
2. **Master Profile Studio (`/users/profile` - Reference Images 5–8):**
   - High-fidelity avatar display (custom photo or first-name initial circular badge) with an integrated `[📷 Add]` / `[📷 Edit]` photo upload button.
   - 2-column interactive grid of 13 authentic conversation prompts (Work, Dream Destination, Useless Skill, Pets, Decade Born, School, Time Spent On, Favourite Song, Fun Fact, Biography Title, Languages, Obsessions, Location).
   - "About me" punchy personal bio with editable rich text container.
   - "Where I've been" Travel Stamps carousel with an interactive toggled state (`ON` reveals active blue stamps; `OFF` disables stamps).
   - "My interests" lifestyle tag selection with interactive modal (Reference Images 11 & 12).
3. **Focused Contextual In-Modal Editing (Reference Image 9):** Clicking any profile prompt item launches a clean, focused modal with contextual prompt titles, instructions, character counters (e.g. `20 characters available`), and instant local/API synchronization.
4. **Lifestyle Interests Selector (Reference Image 11):** Visual tag picker supporting up to 20 selected categories with iconography (Food scenes, Outdoors, Live music, Photography, Films, Coffee, Cooking, Nightlife, Animals, Local culture, Swimming, Reading, Cars, Sports).

---

## 2. PHASE OBJECTIVES

* **Build Peer-to-Peer Hospitality Trust:** Provide hosts with rich personal context (interests, bio, languages, work) before accepting booking queries, reducing cancellation friction.
* **Granular Privacy By Design:** Ensure users retain 100% control over profile exposure through 3 discrete visibility tiers and full/limited preview visualization.
* **Frictionless, Delightful UX:** Eliminate heavy form walls by providing single-prompt lightweight edit modals with clear character bounds and instant autosave.
* **Mobile-Responsive & Scalable:** Ensure flawless 375px mobile and 1280px desktop views without horizontal overflow or tiny touch targets.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

* **The Impersonal Marketplace Problem:** Guests without profiles receive significantly lower acceptance rates from premium property hosts. When hosts only see an email or phone number, trust is low.
* **Privacy Concerns:** Modern users refuse to fill out rich personal information if they fear it is indexed publicly or visible to strangers. Clear privacy gates ("Only hosts and connections") unlock higher user profile completion rates.
* **Fragmented Editing Experience:** Monolithic 50-field settings pages result in form fatigue. Modular, card-based prompt chips (Image 5) encourage incremental profile enrichment.

---

## 4. EXPECTED OUTCOMES

* **100% Alignment with Reference Images:** Replicate the exact visual hierarchy, typography, border styling, toggles, and modals shown in Images 1–12.
* **Deterministic Privacy Enforcement:** Backend routes filter profile data according to viewer identity and author's privacy tier.
* **Persistent Relational Storage:** Store all prompt responses, selected interests, travel stamps, and privacy preferences in PostgreSQL via Prisma.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Decision Point | Chosen Technical Approach | Architectural Justification |
|---|---|---|
| **Privacy First** | 3-step modal sequence on first profile visit | Educates users about privacy before asking for personal data (GDPR / Indian DPDP compliance). |
| **Editing Pattern** | Discrete single-prompt edit modals (Image 9) | Prevents accidental data loss and massive forms; mirrors mobile app ergonomics. |
| **Interests Model** | Array of string identifiers mapped to static icons | Efficient relational indexing; zero unnecessary table joins for static tags. |
| **Travel Stamps** | Boolean toggle + JSON array of visited city/region IDs | Fast querying; toggle completely hides stamps from public view when disabled. |

---

## 6. USER ROLES & PERMISSION MATRIX

| Role | Edit Own Profile | View Full Profiles | View Limited Profiles | Toggle Visibility |
|---|---|---|---|---|
| **Anonymous Visitor** | No | No (Redirected to Auth) | No | No |
| **Guest** | Yes (Own profile) | If permitted by author's privacy tier | Yes (Public fallback) | Yes |
| **Host** | Yes (Own profile) | Yes (For guests with active booking/inquiry) | Yes | Yes |
| **Super Admin** | Moderation only | Yes (Audit view) | Yes | Yes |

---

## 7. FEATURE BREAKDOWN

### 7.1 Profile Privacy Onboarding Sequence (Images 1–4)
* **Trigger:** User clicks profile avatar in header or opens `/users/profile` for the first time (`hasSeenProfileOnboarding === false`).
* **Step 1 — Announcement Modal (Image 1):**
  - ID card illustration header.
  - Title: *"Choose who can see your profile"*.
  - Subtitle: *"We've added new ways for you to manage your profile's privacy. Learn more"*.
  - Action: Black pill `"Continue"` button; dismissive `"Learn more"` text link.
* **Step 2 — Visibility Tier & Preview Modal (Images 2 & 3):**
  - Title: *"Profile visibility"*.
  - Subtitle: *"Select which group can see your full guest profile. Everyone else will see a limited profile. Learn more"*.
  - Radio Options:
    1. `ANYONE`: *"Anyone on Experience Stays"* (Hosts, connections, reviewers).
    2. `TRAVEL_COMPANIONS`: *"People you travel and plan with"* (Trip companions, hosts, connections).
    3. `ONLY_HOSTS_CONNECTIONS`: *"Only hosts and connections"* (Confirmed hosts and personal connections).
  - Bottom Section: *"Preview your profile"* carousel comparing:
    - **Full view:** Avatar, name, prompt lines.
    - **Limited view:** Avatar, name, padlock security icon.
  - Action: Black pill `"Done"` button.
* **Step 3 — Confirmation Modal (Image 4):**
  - 3-character illustration header.
  - Title: *"About your profile"*.
  - Points:
    - User icon: *"Your profile is how you introduce yourself on Experience Stays."*
    - Eye icon: *"Hosts and other guests can access your profile when you book, join a trip or leave a review."*
  - Action: Black pill `"Create your profile"` button -> advances straight into Profile Studio.

### 7.2 Master Profile Studio (`/users/profile` - Images 5–8)
* **Header / Avatar Component:**
  - Extra-large 140px circular avatar with soft blue backdrop and navy initial (`B`).
  - Floating `[📷 Add]` pill button at bottom center for avatar photo selection.
* **Header Copy:**
  - Title: *"My profile"*.
  - Subtitle: *"Hosts and guests can see your profile and it may appear across Experience Stays to help us build trust in our community. Learn more"*.
* **Interactive Prompts Grid (13 Items):**
  1. `💼 My work`
  2. `🌐 Where I've always wanted to go`
  3. `🪄 My most useless skill`
  4. `🐾 Pets`
  5. `🎈 Decade I was born`
  6. `🎓 Where I went to school`
  7. `🕒 I spend too much time`
  8. `🎵 My favourite song in secondary school`
  9. `💡 My fun fact`
  10. `📖 My biography title would be`
  11. `🌐 Languages I speak`
  12. `❤️ I'm obsessed with`
  13. `🌐 Where I live`
  - Empty items show prompt title with soft border; filled items display user response in bold with pencil icon.
* **"About me" Section:**
  - Dashed card with placeholder: *"Write something fun and punchy."*
  - Action link: `"Add intro"` / `"Edit intro"`.
* **"Where I've been" Travel Stamps Section (Images 7 & 10):**
  - Section title and subtitle: *"Pick the stamps you want other people to see on your profile."*
  - Toggle Switch:
    - **OFF State (Image 7):** Gray switch, 4 muted stamp outlines (`Next destination`), disabled `"Edit travel stamps"` button.
    - **ON State (Image 10):** Dark toggle with checkmark `(✓)`, active blue stamps (Globe, Sun, Airplane, Suitcase), active `"Edit travel stamps"` button.
* **"My interests" Section (Images 8, 11, 12):**
  - Subtitle: *"Find common ground with other guests and hosts by adding interests to your profile."*
  - Empty state: 3 dashed pill placeholders `[+ ]`, `[+ ]`, `[+ ]` + `"Add interests"` button.
  - Filled state (Image 12): Active pills with icons (e.g. `[🍜 Food scenes]`) + `"Edit interests"` button.
* **Bottom Controls:**
  - Sticky bottom bar with `"Done"` button returning to Explore dashboard.

### 7.3 Contextual Single-Prompt Edit Modal (Image 9)
* Dynamic modal launched on clicking any of the 13 prompts.
* Top left cross (`X`) close button.
* Title dynamically mapped to prompt (e.g. *"What do you do for work?"*).
* Helpful guidance text and examples (e.g. *"Tell us what your profession is... Example: Nurse, parent to four kids..."*).
* Styled single-line or multi-line input box.
* Character counter: `20 characters available` (or prompt-specific limit).
* Black pill `"Save"` button with instant backend mutation.

### 7.4 Lifestyle Interests Selector Modal (Image 11)
* Title: *"What are you into?"*.
* Subtitle: *"Pick some interests that you enjoy and that you want to show on your profile."*.
* Grid of pill tags with clean line-art icons:
  - `🍜 Food scenes`
  - `🏞️ Outdoors`
  - `🎵 Live music`
  - `📷 Photography`
  - `🎬 Films`
  - `☕ Coffee`
  - `🍳 Cooking`
  - `🪩 Nightlife`
  - `🛍️ Shopping`
  - `🏋️ Fitness`
  - `🐾 Animals`
  - `🔭 Local culture`
  - `🏊 Swimming`
  - `📖 Reading`
  - `🚗 Cars`
  - `🎽 Live sports`
* Selection counter: `X/20 selected`.
* Black pill `"Save"` button.

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS

1. **State Persistence:**
   - All profile changes (bio, prompts, interests, visibility, stamps toggle) must be saved via `PUT /api/v1/users/profile/me` and stored in PostgreSQL.
2. **Onboarding Flag:**
   - `hasSeenProfileOnboarding` stored on the user record. Once completed, visiting `/users/profile` opens the editor directly without re-displaying the 3 intro modals.
   - Users can manually re-trigger the visibility modal via a *"Privacy settings"* link on the profile page.
3. **Character Limits:**
   - Prompt responses: Max 50 characters (Work: 20 chars per Image 9).
   - "About me" bio: Max 500 characters.
   - Interests: Max 20 selections.

---

## 9. COMPLETE USER WORKFLOWS

```mermaid
flowchart TD
    A["User clicks Profile Avatar in Header"] --> B{"Has seen privacy onboarding?"}
    B -- "No" --> C["Modal 1: Choose who can see your profile"]
    C --> D["Modal 2: Select Visibility & Preview Full/Limited"]
    D --> E["Modal 3: About your profile"]
    E --> F["Enter Profile Studio (/users/profile)"]
    B -- "Yes" --> F
    F --> G["Click Prompt (e.g. My Work)"]
    G --> H["Prompt Edit Modal -> Enter text -> Save"]
    H --> F
    F --> I["Click Add/Edit Interests"]
    I --> J["Interests Picker Modal -> Select tags -> Save"]
    J --> F
    F --> K["Toggle Travel Stamps ON/OFF"]
    K --> F
    F --> L["Click Done -> Return to Explore"]
```

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS

* **Color Palette:**
  - Backgrounds: Pure `#FFFFFF` and neutral `#F7F7F7`.
  - Borders: `#E5E7EB` (neutral-200) and `#D1D5DB` (neutral-300).
  - Primary text: `#111827` (neutral-900).
  - Secondary text: `#6B7280` (neutral-500).
  - Active Blue Stamps: `#3B82F6` (blue-500).
  - Buttons: Black `#222222` with `#000000` hover, white text.
* **Typography:**
  - Headings: Bold, tracking-tight, sans-serif.
  - Subtitles: Regular weight, leading-relaxed, text-sm.
* **Touch Targets:**
  - Minimum 44x44px for all mobile buttons, tags, and close triggers.

---

## 11. BUSINESS LOGIC & INVARIANT RULES

* `[BR-PROFILE-01]`: A user can only edit their own profile (`req.user.id === targetUserId`).
* `[BR-PROFILE-02]`: Limited View profiles must NEVER leak phone numbers, private emails, work history, or birth decade to unauthorized viewers.
* `[BR-PROFILE-03]`: Disabling the travel stamps toggle immediately hides all stamp metadata from public endpoints.
* `[BR-PROFILE-04]`: Interests selection is capped strictly at 20 items.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS

Extend Prisma schema in `packages/database/prisma/schema.prisma`:

```prisma
enum ProfileVisibility {
  ANYONE
  TRAVEL_COMPANIONS
  ONLY_HOSTS_CONNECTIONS
}

model UserProfile {
  id                        String             @id @default(uuid())
  userId                    String             @unique @map("user_id")
  visibility                ProfileVisibility  @default(ANYONE)
  hasSeenOnboarding         Boolean            @default(false) @map("has_seen_onboarding")
  avatarUrl                 String?            @map("avatar_url")
  aboutMe                   String?            @map("about_me") @db.Text
  work                      String?            @db.VarChar(50)
  dreamDestination          String?            @map("dream_destination") @db.VarChar(100)
  uselessSkill              String?            @map("useless_skill") @db.VarChar(100)
  pets                      String?            @db.VarChar(100)
  birthDecade               String?            @map("birth_decade") @db.VarChar(50)
  school                    String?            @db.VarChar(100)
  timeSpentOn               String?            @map("time_spent_on") @db.VarChar(100)
  favSong                   String?            @map("fav_song") @db.VarChar(100)
  funFact                   String?            @map("fun_fact") @db.VarChar(100)
  biographyTitle            String?            @map("biography_title") @db.VarChar(100)
  languages                 String[]           @default([])
  obsessedWith              String?            @map("obsessed_with") @db.VarChar(100)
  location                  String?            @db.VarChar(100)
  showTravelStamps          Boolean            @default(false) @map("show_travel_stamps")
  travelStamps              Json?              @map("travel_stamps")
  interests                 String[]           @default([])
  createdAt                 DateTime           @default(now()) @map("created_at")
  updatedAt                 DateTime           @updatedAt @map("updated_at")

  user                      User               @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("user_profiles")
}
```

---

## 13. API & BACKEND CONTRACT REQUIREMENTS

1. `GET /api/v1/users/profile/me`:
   - Returns `{ success: true, data: UserProfile }`.
   - Auto-creates an empty `UserProfile` if one does not exist for the authenticated user.
2. `PUT /api/v1/users/profile/me`:
   - Accepts partial update DTO (validates character bounds and max 20 interests).
   - Returns `{ success: true, data: UserProfile }`.
3. `GET /api/v1/users/profile/:userId`:
   - Public/authenticated endpoint.
   - Computes viewing relationship (Owner, Confirmed Host, Travel Companion, General Public).
   - Sanitizes response to Full View or Limited View based on `visibility`.

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES

* S3 / Cloudflare R2 / Local Storage for custom profile photo uploads (`avatarUrl`).

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS

* Toast notification upon saving prompt edits or updating privacy visibility.

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS

* OWASP IDOR mitigation: Users cannot pass arbitrary `userId` to mutation endpoints.
* Input Sanitization: Strip dangerous HTML/script tags from `aboutMe` and prompts to prevent Stored XSS.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE

* **Empty State:** Profile studio cleanly displays placeholders and prompt labels when zero prompts have been answered.
* **Network Drop:** Edit modals display inline error messages without wiping user draft input.
* **Concurrency:** Uses Prisma atomic update with timestamp check.

---

## 18. VALIDATION RULES

* `work`: max 50 chars.
* `aboutMe`: max 500 chars.
* `interests`: max 20 items.
* `visibility`: Must be one of `ANYONE`, `TRAVEL_COMPANIONS`, `ONLY_HOSTS_CONNECTIONS`.

---

## 19. COMPONENT STATE MATRIX

| Component | Default | Loading | Success | Error |
|---|---|---|---|---|
| Privacy Modal | Open on first visit | Skeleton placeholder | Closes on Step 3 | Error banner |
| Prompt Item | Gray border, prompt label | Spinner in modal | Bold answer + check | Inline retry |
| Travel Stamps | OFF (gray outline) | Toggle lock | ON (blue glow + check) | Reverts state |
| Interests Modal | 0/20 counter | Saving spinner | Tag rendered on page | Error message |

---

## 20. SCOPE DEFINITION

* In Scope: Full onboarding sequence (Images 1–4), Profile Studio page (Images 5–8), prompt edit modal (Image 9), travel stamps toggle (Image 10), interests selector modal (Images 11–12), backend schema & controller.
* Out of Scope: Direct social messaging between guests (deferred to Phase 4).

---

## 21. OUT-OF-SCOPE ITEMS

* Social feed or algorithmic recommendations based on interests (deferred to later phases).

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS

* Requires Phase 01 authentication engine (`currentUser`, JWT tokens).
* Requires Phase 02.5 in-page auth and guest session management.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE

1. **Step 1:** Author and commit `PHASE_03.md` and register in `PHASES_GUIDE.md`.
2. **Step 2:** Update Prisma schema with `UserProfile` model and generate migration.
3. **Step 3:** Implement NestJS `UserProfileModule`, Service, Controller, and DTOs.
4. **Step 4:** Build Next.js Profile page (`apps/web/src/app/users/profile/page.tsx`).
5. **Step 5:** Build interactive Privacy Onboarding Modals (Steps 1–3).
6. **Step 6:** Build Prompt Edit Modal and Interests Selector Modal.
7. **Step 7:** Connect explore header profile avatar to navigate directly to `/users/profile`.
8. **Step 8:** Typecheck, build, and record changelog entry.

---

## 24. VERIFICATION & TESTING MATRIX

* `pnpm --filter @experiencestays/web typecheck`: 0 errors.
* `pnpm --filter @experiencestays/api typecheck`: 0 errors.
* Endpoint verification via `curl` for profile retrieval and mutation.
* Zero Playwright commands (strictly adheres to user directive).

---

## 25. VERIFIABLE ACCEPTANCE CRITERIA

* [ ] Clicking profile avatar when logged in opens `/users/profile`.
* [ ] First-time visitor sees Privacy Onboarding Modals (Images 1, 2, 4) in sequence.
* [ ] User can select Visibility tier with real-time preview (Full vs Limited).
* [ ] Clicking any of the 13 prompts opens edit modal (Image 9) and saves response.
* [ ] Toggling "Where I've been" dynamically activates blue stamps and enables edit button (Image 10).
* [ ] "My interests" modal allows selecting up to 20 tags with counter and renders selected pills (Images 11 & 12).
* [ ] Clicking "Done" persists all data and navigates cleanly back to Explore.
