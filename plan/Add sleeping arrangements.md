# Implementation Plan: Add Sleeping Arrangements (Listing Editor)

**Document Name:** `Add sleeping arrangements.md`  
**Folder Package:** `plan/` (includes `./images/` visual references)  
**Target Surface:** Host Listing Editor (`/hosting/listings/[listingId]/editor`) & Host Application API (`PATCH /api/v1/host-applications/:id/editor`)  
**Target Tech Stack:** Next.js 14.2 (App Router, TypeScript, Tailwind CSS), NestJS 10, Prisma ORM, PostgreSQL 16  

---

## 1. Purpose & High-Level User Flow

Implement the **Sleeping arrangements** feature inside the Host Listing Editor (**Your space** tab), positioned directly **below the `Property type` card** in the left sidebar.

### End-to-End Flow Summary
1. **Conditional Visibility Gate (Driven by Photo Tour):**
   * Inspect the listing's **Photo tour** (`photoTour`).
   * The **`Sleeping arrangements`** card in the left sidebar MUST **ONLY appear** when the host has uploaded **at least 1 photo in `Living room` (`living-room`) AND at least 1 photo in `Bedroom` (`bedroom` or `bedroom-*`)**.
   * If either `Living room` or `Bedroom` has `0` photos in Photo tour, the `Sleeping arrangements` card MUST remain hidden.
2. **Left Sidebar Summary Card (Reference: Image 2):**
   * Positioned directly below `Property type` inside the left sidebar (`Your space` tab).
   * Displays the heading **`Sleeping arrangements`** and a stacked list of room rows (`Living room`, `Bedroom 1`, `Bedroom 2`, ...), each showing a rounded square thumbnail from Photo tour, the room name, and a live bed summary (e.g., `1 sofa`, `1 king bed`, or `Add beds` if none configured yet).
3. **Overview Panel — "Add sleeping arrangements" (Reference: Image 4):**
   * Clicking the `Sleeping arrangements` sidebar card highlights the sidebar card (`border-2 border-neutral-900`) and opens the right-hand panel:
     * Title: **`Add sleeping arrangements`**
     * Subtitle: **`Make it clear to guests which type of bed is in each room.`**
     * Full-width clickable room cards (`Living room`, `Bedroom 1`, `Bedroom 2`, ...) showing room thumbnail, room label, and current bed summary.
4. **Room Bed-Type Editor Split View (Reference: Image 5):**
   * Clicking any room card (e.g., `Living room` or `Bedroom 1` or `Bedroom 2`) transitions into the split room editor:
     * **Left Column:** Back arrow (`←` returning to the overview list or Photo tour), **`Add sleeping arrangements`** heading + subtitle, and the selectable room cards (`Living room`, `Bedroom 1`, `Bedroom 2`, ...) with an active `border-2 border-neutral-900` outline on the currently selected room.
     * **Right Column:**
       * Room heading (e.g., `Living room` or `Bedroom 1`).
       * Centered rounded square room photo (`96px–112px`) with a circular dark edit-pencil button at the bottom-right corner (allows switching the cover photo from that space's uploaded Photo tour photos or jumping to that space in Photo tour).
       * Subheading: **`Choose bed types`**.
       * Interactive `- / count / +` stepper rows for **all 14 bed types** (`Single`, `Double`, `Queen`, `King`, `Small double`, `Bunk bed`, `Sofa bed`, `Sofa`, `Floor mattress`, `Airbed`, `Cot`, `Toddler bed`, `Hammock`, `Water bed`).
       * Sticky footer bar with **`Cancel`** (discards unsaved room edits) and **`Done`** (saves the room's bed counts to backend PostgreSQL and updates the overview + sidebar card immediately).

---

## 2. Visual Reference Gallery

> All 5 client reference images are bundled in `./images/` inside this `plan/` folder. Match their layout, hierarchy, spacing, and interactions faithfully while honoring `skills/UI_Guid.md`.

### Image 1 — Listing Editor Sidebar (`Property type` position; `Sleeping arrangements` goes right below it)
![Image 1: Listing Editor with Property type card in sidebar](./images/image-1-listing-editor-property-type.jpg)

### Image 2 — `Sleeping arrangements` Left Sidebar Card Anatomy
![Image 2: Sleeping arrangements sidebar summary card](./images/image-2-sleeping-arrangements-card.png)

### Image 3 — Photo Tour Condition (`Living room` & `Bedroom` photos required)
![Image 3: Photo tour showing Living room and Bedroom photos](./images/image-3-photo-tour-rooms.jpg)

### Image 4 — Clicking Sidebar Card Opens `Add sleeping arrangements` Room List
![Image 4: Add sleeping arrangements overview list](./images/image-4-add-sleeping-arrangements-list.jpg)

### Image 5 — Clicking a Room Opens `Choose bed types` Split Editor (All 14 Bed Types + Cancel/Done)
![Image 5: Living room bed types stepper split view](./images/image-5-room-bed-types-stepper.png)

---

## 3. Mandatory Engineering & Project Rules (Read Before Coding)

Before writing any code, the implementing agent MUST read and follow:
1. `AGENTS.md` and `PROJECT_RULES.md`
2. `PRD.md`, `docs/TECH_STACK.md`, `skills/CODING_STANDARD.md`, `skills/SECURITY_GUIDELINES.md`, `docs/changelogs/rule.md`
3. Task-specific rules: `skills/UI_Guid.md`, `docs/Database_Schema.md`, `docs/API_Specification.md`, `skills/Testing_Guidelines.md`, `workflow-scripts/README.md`
4. **Hard `< 400` Lines Per File Limit (`AGENTS.md` / `CODING_STANDARD.md`):**
   * Every source file created or modified MUST stay strictly under **400 lines**.
   * Put types/constants in dedicated helper files and split UI sub-views cleanly (`SleepingArrangementsCard.tsx`, `SleepingArrangementsEditor.tsx`, `sleeping-arrangements.types.ts`).
   * Note: `apps/web/src/app/hosting/listings/[listingId]/editor/page.tsx` is currently `~380–420` lines — extract its left-sidebar cards or Arrival Guide placeholder if needed so `editor/page.tsx` stays strictly under `400` lines!
5. **No Native Browser Popups:** NEVER use `window.alert()`, `window.confirm()`, or `window.prompt()`. Use `showAppAlert()` from `@/components/common/AppDialogProvider` for any error or session-expired popup.
6. **Auth & Session Handling:** Use `getValidAccessToken()` and `refreshAccessToken()` from `@/lib/auth-session` for API calls so the 7-day rolling session stays intact.
7. **Portal-Wide Font & UI Standards (`UI_Guid.md`):**
   * Use `Plus Jakarta Sans` (already configured in `globals.css` / `layout.tsx`).
   * Enforce `44px` minimum mobile touch targets on interactive controls, crisp `1px` / `2px` neutral borders, tabular numbers (`tabular-nums`) for bed counts, and zero horizontal overflow across `375px`, `768px`, and `1280px`.
8. **Automatic Daily Changelog:** Record the completed work in `docs/changelogs/DD-MM-YYYY.md`.

---

## 4. Current Codebase Inspection & Critical Gaps Found

The implementing agent should know the exact current state of the repository:

1. **Frontend Editor Entry (`apps/web/src/app/hosting/listings/[listingId]/editor/page.tsx`):**
   * Currently renders a left sidebar (`Your space` / `Arrival guide` tabs) with 3 cards: `Photo tour`, `Title`, and `Property type`.
   * Currently calls `PATCH ${apiUrl}/host-applications/${listing.id}/editor` sending `{ title, photos, photoTour }` or `{ category, placeType }`.
   * Currently reads `found.payload?.photoTour || {}`, which is NOT yet persisted in PostgreSQL!
2. **Photo Tour Presets (`apps/web/src/components/hosting/photo-tour-presets.ts`):**
   * Space IDs in `ALL_SPACE_OPTIONS`: `'living-room'`, `'kitchen'`, `'dining-area'`, `'bedroom'`, `'bathroom'`, `'balcony'`, `'patio'`, `'garden'`, `'pool'`, `'outdoor-space'`, `'entrance'`, `'exterior'`, `'workspace'`.
   * Legacy IDs handled in `getSpaceLabel`: `'bedroom-1'`, `'bedroom-2'`, `'sleeping-area'`.
3. **Database & Backend Gap (`packages/database/prisma/schema.prisma` & `apps/api/src/modules/host-application/`):**
   * `HostApplication` in `schema.prisma` currently has `photos Json` and `bedrooms Int`, **but does NOT have `photoTour` or `sleepingArrangements` columns yet!**
   * `HostApplicationService.updateEditorForHost` (`apps/api/src/modules/host-application/host-application.service.ts` lines 661–737) accepts `photoTour` in its TypeScript parameter type, **but does NOT save `photoTour` in `prisma.hostApplication.update()`**.
   * `HostApplicationController.updateHostEditor` (`apps/api/src/modules/host-application/host-application.controller.ts` lines 251–274) currently uses an inline TypeScript body type instead of a `class-validator` DTO. Remember `apps/api/src/main.ts` enables `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`! Any DTO update MUST explicitly declare and whitelist `photoTour` and `sleepingArrangements`.

---

## 5. Exact Data Model & Business Rules

### 5.1 Complete List of 14 Bed Types (Exact Order & Labels from Image 5)
Must appear in this exact order inside `Choose bed types`:

| # | Key (`BedTypeKey`) | Display Label | Singular / Plural Display Format |
|---|---|---|---|
| 1 | `single` | `Single` | `1 single bed` / `2 single beds` |
| 2 | `double` | `Double` | `1 double bed` / `2 double beds` |
| 3 | `queen` | `Queen` | `1 queen bed` / `2 queen beds` |
| 4 | `king` | `King` | `1 king bed` / `2 king beds` |
| 5 | `small_double` | `Small double` | `1 small double bed` / `2 small double beds` |
| 6 | `bunk_bed` | `Bunk bed` | `1 bunk bed` / `2 bunk beds` |
| 7 | `sofa_bed` | `Sofa bed` | `1 sofa bed` / `2 sofa beds` |
| 8 | `sofa` | `Sofa` | `1 sofa` / `2 sofas` |
| 9 | `floor_mattress` | `Floor mattress` | `1 floor mattress` / `2 floor mattresses` |
| 10 | `airbed` | `Airbed` | `1 airbed` / `2 airbeds` |
| 11 | `cot` | `Cot` | `1 cot` / `2 cots` |
| 12 | `toddler_bed` | `Toddler bed` | `1 toddler bed` / `2 toddler beds` |
| 13 | `hammock` | `Hammock` | `1 hammock` / `2 hammocks` |
| 14 | `water_bed` | `Water bed` | `1 water bed` / `2 water beds` |

* **Summary Formatting Rules (matching Image 2, 4, 5):**
  * Join non-zero entries in display order with `, ` (e.g., `1 sofa`, `1 king bed`, `1 queen bed, 1 sofa bed`).
  * If all 14 bed counts are `0` for a room, display `Add beds` (muted neutral text) in the summary subtitle so the host knows beds can be configured.
  * Note singular/plural grammar cleanly: e.g., `1 sofa` vs `2 sofas`, `1 king bed` vs `2 king beds`, `1 floor mattress` vs `2 floor mattresses`, `1 cot` vs `2 cots`, `1 hammock` vs `2 hammocks`.

### 5.2 JSON Schema for `sleepingArrangements`
Persist on `HostApplication.sleepingArrangements` (`Json?`):

```ts
export type BedTypeKey =
  | 'single'
  | 'double'
  | 'queen'
  | 'king'
  | 'small_double'
  | 'bunk_bed'
  | 'sofa_bed'
  | 'sofa'
  | 'floor_mattress'
  | 'airbed'
  | 'cot'
  | 'toddler_bed'
  | 'hammock'
  | 'water_bed';

export interface SleepingRoomArrangement {
  roomId: string;           // 'living-room' | 'bedroom-1' | 'bedroom-2' ...
  label: string;            // 'Living room' | 'Bedroom 1' | 'Bedroom 2' ...
  photoUrl?: string | null; // Selected room thumbnail (defaults to Photo tour photo)
  beds: Partial<Record<BedTypeKey, number>>; // Non-negative integers (0..20)
}

export type SleepingArrangementsMap = Record<string, SleepingRoomArrangement>;
```

### 5.3 Strict Conditional Visibility & Room Derivation Rules
Implement a pure, unit-testable helper (`deriveSleepingRooms` & `isSleepingArrangementsVisible`) in `sleeping-arrangements.types.ts`:

1. **Photo Tour Extraction:**
   * Living room photos: `livingPhotos = (photoTour['living-room'] || []).filter(Boolean)`
   * Bedroom photos: Collect photos from `photoTour['bedroom']` plus any `bedroom-1`, `bedroom-2`, ..., `sleeping-area` keys in `photoTour`.
2. **Visibility Condition (CRITICAL):**
   * `isSleepingArrangementsVisible = livingPhotos.length > 0 && bedroomPhotos.length > 0`
   * If `false`:
     * Do NOT render the `Sleeping arrangements` card in the left sidebar.
     * If `activeSection === 'sleeping-arrangements'` (e.g., host just deleted the last Living room or Bedroom photo in Photo tour), automatically reset `activeSection` to `'photo-tour'`.
3. **Room List Construction (when visible):**
   * **Room 1 — Living room:**
     * `roomId = 'living-room'`
     * `label = 'Living room'`
     * `photoUrl = saved?.['living-room']?.photoUrl || livingPhotos[0]` (verify `photoUrl` still exists in `livingPhotos` or fallback to `livingPhotos[0]`)
   * **Rooms 2..N+1 — Bedrooms (`1` to `bedroomCount`):**
     * Determine `bedroomCount = Math.max(1, Number(listing.bedroomCount ?? listing.bedrooms ?? 1))`
     * For `index = 1 .. bedroomCount`:
       * `roomId = 'bedroom-' + index`
       * `label = 'Bedroom ' + index`
       * Specific segment photos: `photoTour[roomId]` if non-empty, else `bedroomPhotos`
       * `photoUrl = saved?.[roomId]?.photoUrl || specificPhotos[0] || bedroomPhotos[(index - 1) % bedroomPhotos.length] || bedroomPhotos[0]`
   * **Preserving Existing Bed Counts:**
     * Merge saved `beds` from `sleepingArrangements[roomId]?.beds` (default `{}` -> all `0`).
     * Note: If the host has `2` bedrooms (`bedrooms = 2`) and 1+ photos in `Bedroom` and 1+ photos in `Living room` (exactly as shown in Image 3 where sidebar shows `2 bedrooms · 2 beds · 2 baths` and Photo tour shows `Living room: 1 photo` and `Bedroom: 1 photo`), this automatically generates **`Living room`**, **`Bedroom 1`**, and **`Bedroom 2`** — matching Images 2, 4, and 5!

---

## 6. Database Changes (`packages/database`)

### 6.1 Update `packages/database/prisma/schema.prisma`
Inside `model HostApplication`, add two nullable JSONB columns (near `photos`):

```prisma
  // Media & Room Details
  photos               Json              // Array of { url: string, isCover: boolean, orderIndex: number }
  photoTour            Json?             @map("photo_tour") // Record<spaceId, string[]>
  sleepingArrangements Json?             @map("sleeping_arrangements") // Record<roomId, { roomId, label, photoUrl?, beds }>
```

### 6.2 Migration Command
Run from repo root (with PostgreSQL running):
```bash
pnpm --filter @experiencestays/database exec prisma migrate dev --name add_photo_tour_and_sleeping_arrangements
pnpm --filter @experiencestays/database build
```

---

## 7. Backend API Changes (`apps/api`)

### 7.1 Create DTO: `apps/api/src/modules/host-application/dto/update-host-editor.dto.ts`
Create a dedicated `class-validator` DTO (strictly `< 120` lines) instead of an inline TypeScript body so `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`) accepts and validates all fields safely:

* `title?: string` (`@IsOptional() @IsString() @MaxLength(100)`)
* `photos?: Array<string | { url: string; isCover?: boolean; orderIndex?: number }>` (`@IsOptional() @IsArray()`)
* `photoTour?: Record<string, string[]>` (`@IsOptional() @IsObject()` + custom validation ensuring keys are non-empty strings and values are string arrays)
* `sleepingArrangements?: Record<string, SleepingRoomPayload>` (`@IsOptional() @IsObject()` + validation ensuring each room has valid `roomId`, `label`, optional `photoUrl`, and non-negative integer bed counts `0..20` for valid `BedTypeKey` entries)
* `category?: string` (`@IsOptional() @IsString()`)
* `placeType?: string` (`@IsOptional() @IsString()`)

### 7.2 Update Controller: `apps/api/src/modules/host-application/host-application.controller.ts`
* Update `@Patch(':id/editor')` `updateHostEditor` to use `@Body() body: UpdateHostEditorDto`.
* Keep `@UseGuards(JwtAuthGuard)` and ownership enforcement inside `service.updateEditorForHost`.

### 7.3 Update Service: `apps/api/src/modules/host-application/host-application.service.ts`
1. In `updateEditorForHost(id, userId, body, clientIp)`:
   * Sanitize and persist `photoTour` when `body.photoTour !== undefined`.
   * Sanitize and persist `sleepingArrangements` when `body.sleepingArrangements !== undefined`:
     * Validate each bed count is a finite integer between `0` and `20`.
     * Strip unknown bed keys and strip zero-count keys (or store clean normalized counts).
     * Optionally: compute total beds count across all rooms if `sleepingArrangements` is updated? **Important:** Do NOT overwrite `bedrooms` or `beds` unless explicitly desired, OR check whether `beds` in the sidebar should stay synced — wait: keep `beds` intact unless the host updates bed counts and total > 0, or keep `bedrooms`/`beds` untouched unless explicitly requested so existing capacity checks don't break unexpectedly. (Recommended: persist `sleepingArrangements` cleanly in its own column and keep `bedrooms`/`beds` untouched unless a separate capacity sync is requested.)
   * Ensure updating `photoTour` or `sleepingArrangements` alone (without adding new image URLs to `photos`) does NOT trigger `requiresReapproval = true`.
2. In `serializeApplication(app)` and `serializePublicListing(app)`:
   * Explicitly include `photoTour: app.photoTour ?? {}` and `sleepingArrangements: app.sleepingArrangements ?? {}` (sanitizing safe JSON output).
3. Add backend unit tests (`apps/api/src/modules/host-application/host-application.editor.spec.ts`) verifying:
   * Saving `photoTour` and `sleepingArrangements` for the owning host succeeds (`IDOR`: non-owner gets `403 Forbidden`).
   * Negative or non-integer bed counts or unknown bed keys are rejected/sanitized.
   * Existing `APPROVED` listing stays `APPROVED` when updating `sleepingArrangements`.

---

## 8. Frontend Implementation Plan (`apps/web`)

Keep every file modular and strictly **`< 400` lines**:

### 8.1 File 1 (New): `apps/web/src/components/hosting/sleeping-arrangements.types.ts` (~150 lines)
* Define `BED_TYPES` array with all 14 bed types in exact Image 5 order (`Single`, `Double`, `Queen`, `King`, `Small double`, `Bunk bed`, `Sofa bed`, `Sofa`, `Floor mattress`, `Airbed`, `Cot`, `Toddler bed`, `Hammock`, `Water bed`), along with singular/plural labels and icon identifiers.
* Implement:
  * `isSleepingArrangementsVisible(photoTour)` -> returns `true` iff `living-room` has `>= 1` photo AND `bedroom` (`bedroom` / `bedroom-*`) has `>= 1` photo.
  * `deriveSleepingRooms(photoTour, bedroomCount, savedArrangements)` -> returns ordered `SleepingRoomArrangement[]` (`Living room`, `Bedroom 1`, `Bedroom 2`, ...).
  * `formatRoomBedSummary(beds)` -> returns e.g. `"1 sofa"`, `"1 king bed"`, `"2 single beds, 1 sofa"`, or `"Add beds"` when all counts are `0`.
  * `getAvailablePhotosForRoom(roomId, photoTour)` -> returns selectable photos for the room photo-picker modal when clicking the edit-pencil icon on the room thumbnail (Image 5).

### 8.2 File 2 (New): `apps/web/src/components/hosting/SleepingArrangementsCard.tsx` (~80 lines)
Matches **Image 2** and **Image 4 (sidebar)**:
* Props: `rooms: SleepingRoomArrangement[]`, `isActive: boolean`, `onClick: () => void`, `resolvePhotoUrl: (url: unknown) => string`.
* Renders a clickable sidebar card directly below `Property type`:
  * Active state: `border-2 border-neutral-900`
  * Inactive state: `border border-neutral-200 hover:border-neutral-400`
  * Title: `Sleeping arrangements` (`text-sm font-semibold text-neutral-900`)
  * Stacked list of rooms:
    * Thumbnail (`w-11 h-11 rounded-lg object-cover bg-neutral-100 shrink-0`)
    * Room name (`text-sm font-medium text-neutral-900`)
    * Bed summary (`text-xs text-neutral-500`)

### 8.3 File 3 (New): `apps/web/src/components/hosting/SleepingArrangementsEditor.tsx` (~300 lines)
Handles **both Image 4 (Overview) and Image 5 (Room Bed-Type Split View)**:

* **Mode A — Overview List (`selectedRoomId === null`, Image 4):**
  * Heading: `Add sleeping arrangements` (`text-2xl sm:text-3xl font-semibold text-neutral-900`)
  * Subtitle: `Make it clear to guests which type of bed is in each room.` (`text-sm text-neutral-500 mt-1`)
  * Vertical list of full-width rounded room cards (`rounded-2xl border border-neutral-200 hover:border-neutral-400 p-4 flex items-center gap-4 cursor-pointer`):
    * Left thumbnail (`w-14 h-14 rounded-xl object-cover bg-neutral-100 shrink-0`)
    * Right text stack: Room label (`text-sm font-semibold text-neutral-900`) + bed summary (`text-xs sm:text-sm text-neutral-500`)
  * Clicking any room card sets `selectedRoomId = room.roomId` and copies that room's current beds into `draftBeds` + `draftPhotoUrl`.

* **Mode B — Split Room Editor (`selectedRoomId !== null`, Image 5):**
  * Responsive layout: `grid grid-cols-1 lg:grid-cols-12 gap-8` (on desktop, left column ~5 cols / right column ~7 cols; on mobile, tapping a room focuses the room editor with a clear `← Back to rooms` button).
  * **Left Column (Room Selector):**
    * Circular back button (`←`, `w-9 h-9 rounded-full border border-neutral-200 hover:bg-neutral-100`) that returns to Overview (`selectedRoomId = null`).
    * Heading `Add sleeping arrangements` + subtitle `Make it clear to guests which type of bed is in each room.`
    * Selectable room cards (`Living room`, `Bedroom 1`, `Bedroom 2`, ...):
      * Active room highlighted with `border-2 border-neutral-900`.
      * Inactive rooms with `border border-neutral-200 hover:border-neutral-400`.
      * Switching rooms discards unsaved edits (or prompts if dirty — simplest & cleanest: reset `draftBeds` to the newly clicked room's saved state).
  * **Right Column (Bed Type Configurator for `selectedRoom`):**
    * Room Title: e.g., `Living room` or `Bedroom 1` (`text-2xl font-semibold text-neutral-900`).
    * Centered room image (`w-28 h-28 rounded-2xl object-cover`) with a circular black edit-pencil button (`w-8 h-8 rounded-full bg-neutral-900 text-white`) overlapping bottom-right:
      * Clicking the pencil button opens a clean small photo-picker popover/modal showing all photos in that room's Photo tour space (or a button `"Manage photos in Photo tour"` that navigates to `Photo tour`!).
    * Section subheading: `Choose bed types` (`text-base font-semibold text-neutral-900 mt-6 mb-2`).
    * Scrollable list of **all 14 bed types**:
      * Each row (`min-h-[52px] py-3 flex items-center justify-between border-b border-neutral-100 last:border-b-0`):
        * Left: clean `20px` outline bed icon (`strokeWidth={1.6}`) + Bed type label (`text-sm sm:text-base text-neutral-800`).
        * Right: `-` button (`w-8 h-8 min-w-[32px] rounded-full border border-neutral-300 flex items-center justify-center disabled:opacity-30`, `aria-label="Decrease Single"`), count (`w-6 text-center text-sm font-medium tabular-nums`), `+` button (`w-8 h-8 rounded-full border border-neutral-400 hover:border-neutral-900 flex items-center justify-center`, `aria-label="Increase Single"`).
    * **Sticky Bottom Action Bar (`Cancel` / `Done`):**
      * `border-t border-neutral-200 bg-white pt-4 pb-2 flex items-center justify-between sticky bottom-0`:
      * Left: `Cancel` button (`min-h-[44px] px-3 text-sm font-semibold text-neutral-900 hover:underline`) — resets draft and exits room editor (`selectedRoomId = null`).
      * Right: `Done` button (`min-h-[44px] px-6 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed`) — disabled when no changes have been made or while saving; on click, persists updated `sleepingArrangements` via `onSave(nextArrangements)` and stays on the overview or shows saved feedback cleanly.

### 8.4 File 4 (Modify): `apps/web/src/app/hosting/listings/[listingId]/editor/page.tsx`
1. Extend `HostListingData` interface with `photoTour?: Record<string, string[]>` and `sleepingArrangements?: SleepingArrangementsMap`.
2. Initialize `photoTour` from `found.photoTour || found.payload?.photoTour || {}` and `sleepingArrangements` from `found.sleepingArrangements || {}`.
3. Update `activeSection` union type: `'photo-tour' | 'property-type' | 'sleeping-arrangements'`.
4. Compute:
   * `showSleepingCard = isSleepingArrangementsVisible(photoTour)`
   * `sleepingRooms = deriveSleepingRooms(photoTour, bedrooms, sleepingArrangements)`
   * Effect/guard: if `!showSleepingCard && activeSection === 'sleeping-arrangements'`, switch `setActiveSection('photo-tour')`.
5. Render `<SleepingArrangementsCard />` directly below the `Property type` card inside the left sidebar when `showSleepingCard === true`.
6. When `activeSection === 'sleeping-arrangements'`, render `<SleepingArrangementsEditor />` in the right main panel (note: when `selectedRoomId !== null` on Image 5 split view, hide or collapse the outer left listing-editor sidebar OR replace the main viewport cleanly as shown in Image 5 where the back arrow + `Add sleeping arrangements` room list sits on the left and the `Living room` / `Bedroom 1` bed configurator sits on the right!).
   * **Important Layout Detail from Image 5:** Look closely at Image 4 vs Image 5!
     * In **Image 4**, the outer Listing Editor left sidebar (`Title`, `Property type`, `Sleeping arrangements`) is visible on the left, and `Add sleeping arrangements` room list is on the right.
     * In **Image 5**, once the host clicks a room (`Living room` / `Bedroom 1`), the view expands into the focused 2-pane split editor (left pane = `←` back button + `Add sleeping arrangements` + room list; right pane = selected room photo + `Choose bed types` 14-bed list + `Cancel` / `Done` footer)! Clicking `←` (or `Cancel` / `Done`) returns cleanly to Image 4!
7. Persist `sleepingArrangements` via `PATCH /api/v1/host-applications/${listing.id}/editor` using `getValidAccessToken()` + `refreshAccessToken({ force: true })` and `showAppAlert` on failure.
8. Keep `editor/page.tsx` strictly `< 400` lines (if close to 400 lines, extract the sidebar section into `ListingEditorSidebar.tsx`).

---

## 9. Step-by-Step Verification & Acceptance Checklist

The implementing developer/agent MUST verify every item below before marking the task complete:

1. **Database & API:**
   * [ ] `prisma migrate dev` succeeds and `HostApplication` persists both `photoTour` and `sleepingArrangements`.
   * [ ] `PATCH /api/v1/host-applications/:id/editor` validates DTO (`forbidNonWhitelisted: true`), enforces owner check (`403` for non-owners), saves `photoTour` and `sleepingArrangements`, and returns them in `GET /api/v1/host-applications/my-listings`.
   * [ ] Refreshing the browser after saving retains both Photo Tour assignments and all Sleeping Arrangements bed counts.
2. **Conditional Visibility Gate:**
   * [ ] Listing with `0` Living room photos and `>= 1` Bedroom photo -> `Sleeping arrangements` card is **HIDDEN**.
   * [ ] Listing with `>= 1` Living room photo and `0` Bedroom photos -> `Sleeping arrangements` card is **HIDDEN**.
   * [ ] Uploading at least `1` photo in Living room AND `1` photo in Bedroom -> `Sleeping arrangements` card **immediately appears** below `Property type` showing both Living room and Bedroom cards + photos.
   * [ ] Removing all photos from Living room or Bedroom -> `Sleeping arrangements` card hides again cleanly.
3. **Overview & Split Bed Editor (Images 4 & 5):**
   * [ ] Clicking `Sleeping arrangements` card opens `Add sleeping arrangements` with `Living room`, `Bedroom 1`, `Bedroom 2`, etc.
   * [ ] Clicking `Living room` (or any `Bedroom N`) opens the split view with all **14 bed types** in exact order (`Single`, `Double`, `Queen`, `King`, `Small double`, `Bunk bed`, `Sofa bed`, `Sofa`, `Floor mattress`, `Airbed`, `Cot`, `Toddler bed`, `Hammock`, `Water bed`).
   * [ ] Incrementing/decrementing bed counts updates totals, enables `Done`, and `Cancel` discards unsaved edits.
   * [ ] Clicking `Done` saves to backend, updates the room summary (e.g., `1 sofa`, `1 king bed`) in both the overview list and the left sidebar card, and persists across reload.
4. **Code Quality, Tests & Responsive Checks:**
   * [ ] All modified/created files are strictly `< 400` lines.
   * [ ] Zero native `alert()`/`confirm()`/`prompt()` calls.
   * [ ] Unit tests pass for bed summary/visibility helpers and backend editor persistence.
   * [ ] Typecheck (`tsc --noEmit`) and build (`nest build`) pass with 0 errors.
   * [ ] Verified visually at `375px` (mobile), `768px` (tablet), and `1280px` (desktop) with zero horizontal overflow and `44px` touch targets.
   * [ ] Recorded completion entry in `docs/changelogs/DD-MM-YYYY.md`.
