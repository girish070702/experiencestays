# EXPERIENCE STAYS — PHASE 05: PROFILE HUB, COMPLETE/EDIT PROFILE WORKFLOW & WEB/MOBILE PARITY

**Document Name:** Phase 05 Specification — Profile Hub, View/Edit Profile Flow & Feature Sub-Pages  
**File Identifier:** `docs/phases/phase-05/PHASE_05.md`  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Surfaces:** `apps/mobile` (React Native + Expo) & `apps/web` (`/users/profile` Mobile Viewport `< 768px`)  
**Status:** APPROVED FOR IMPLEMENTATION  

---

## 1. OBJECTIVE & SCOPE

Align the **Profile** experience in both the **Guest Mobile App (`apps/mobile`)** and **Web Mobile View (`apps/web` `< 768px`)** to a unified Airbnb-style **Profile Hub → View/Complete Profile → Edit Profile** workflow, while keeping Web Desktop (`>= 768px`) intact.

### In-Scope (Phase 05)
1. **Profile Hub Screen (Image 1 & Image 5):**
   - Header with `"Profile"` title and Notification Bell button.
   - **Primary Profile Card:** Rose circular avatar with user initial, `firstName`, and `"Guest"` subtitle. Tapping opens **View / Complete Profile (Image 2)**.
   - **Feature Cards Row:** `"Past trips"` (`NEW` badge) and `"Connections"` (`NEW` badge) — tapping opens a dedicated `"Under Development by Girish"` sub-view.
   - **Become a host Card:** Tapping launches the existing `/become-a-host` flow on Web (and `"Under Development by Girish"` on Mobile).
   - **Menu List (Image 5):**
     - `Account settings` → `"Under Development by Girish"`
     - `Get help` → Web: `/help` (existing Help Center); Mobile: `"Under Development by Girish"`
     - `View profile` → Opens **View / Complete Profile (Image 2)**
     - `Privacy` → Opens **Profile Visibility / Privacy** modal (`ANYONE`, `TRAVEL_COMPANIONS`, `ONLY_HOSTS_CONNECTIONS`)
     - `Refer a host` → `"Under Development by Girish"`
     - `Find a co-host` → `"Under Development by Girish"`
     - `Refer an experience` → `"Under Development by Girish"`
     - `Legal` → `"Under Development by Girish"`
     - `Log out` → Signs out user cleanly via `/auth/logout` and clears tokens.
   - **Floating `"Switch to hosting"` Pill:** Web navigates to `/hosting/listings` (or `/become-a-host`); Mobile opens `"Under Development by Girish"`.
   - **Web Mobile Bottom Nav Bar:** `Explore`, `Wishlists`, `Trips`, `Messages`, `Profile` shown on mobile viewport (`md:hidden`) on `/users/profile`.

2. **View / Complete Your Profile Screen (Image 2):**
   - Top bar with Back arrow (`<-`) to Profile Hub and `"Edit"` pill button.
   - Primary Profile Card (Avatar + `firstName` + `"Guest"`).
   - `"Complete your profile"` prompt with `"Get started"` CTA (rose `#E51D53`) opening **Edit Profile Studio (Images 3 & 4)**, plus live display of saved profile details when populated.

3. **Edit Profile Studio (Images 3 & 4):**
   - Header `"Edit profile"` with close `X` button.
   - Avatar with `"Add"` camera pill, `"My profile"` + `"Learn more"`, all 13 prompt rows, `"About me"`, `"Where I've been"` travel stamps, `"My interests"`, and sticky bottom `"Done"` button returning to **View / Complete Profile**.

4. **`"Under Development by Girish"` Sub-Page:**
   - Clean reusable view with Back button, selected feature title, and `"Under Development by Girish"` message for upcoming features not yet built.

### Out-of-Scope (Phase 05)
* Implementing full Past Trips history, Social Connections, Referral payouts, or Legal CMS pages.
* Changing Web Desktop (`>= 768px`) `/users/profile` layout.

---

## 2. ACCEPTANCE CRITERIA

1. Both `apps/mobile` (`PROFILE` tab) and `apps/web` (`/users/profile` on `< 768px`) render the **Profile Hub** (Image 1 & 5) by default when signed in.
2. Tapping the **Profile Card** or **`View profile`** opens **Complete your profile / View Profile** (Image 2); tapping **`Get started`** or **`Edit`** opens **Edit Profile Studio** (Images 3 & 4) with sticky **`Done`** button.
3. All profile edits (`prompts`, `aboutMe`, `showTravelStamps`, `travelStamps`, `interests`, `visibility`) persist via `PUT /api/v1/users/profile/me`.
4. Unbuilt menu items (`Past trips`, `Connections`, `Account settings`, `Refer a host`, `Find a co-host`, `Refer an experience`, `Legal`) open a clean `"Under Development by Girish"` page with Back navigation.
5. `Become a host`, `Get help`, `Switch to hosting` (Web), `Privacy`, and `Log out` execute their real workflows.
6. `pnpm typecheck` passes with 0 errors in both `apps/web` and `apps/mobile`.
