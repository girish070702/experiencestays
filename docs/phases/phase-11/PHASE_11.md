# Phase 11: Host Listing Editor & Categorized Photo Tour

## 1. Objective
Provide hosts with an Airbnb-style **Listing Editor** (`/hosting/listings/[listingId]/editor`) when clicking any listing in `/hosting/listings`. Hosts can view all uploaded photos, dynamically select which rooms/spaces exist for their property type (e.g., House vs. Cave/Tent/Cabin), drag-and-drop photos into categorized segments, upload new photos directly into any segment, and sync all updates in real time to the backend so Super Admin & Sub-Admin portals immediately reflect the latest photos and segments.

## 2. Scope & Architecture
- **Frontend Route:** `apps/web/src/app/hosting/listings/[listingId]/editor/page.tsx`
  - **Left Sidebar (`Your space` / `Arrival guide`):**
    - `Photo tour` summary card with photo stack & total count
    - `Title` (editable)
    - `Property type` (read-only/display)
    - `Sleeping arrangements` / `Capacity` summary
  - **Right Panel (`Photo tour`):**
    - `All photos` modal/drawer view & `+` (Add/Configure Spaces) modal
    - Smart space presets by property type (`House`/`Flat`/`Villa` vs. `Cave`/`Tent`/`Cabin`/`Treehouse`/`Dome`)
    - Drag-and-drop photo assignment across segments (`Additional photos` / `Unassigned` -> `Living room`, `Full kitchen`, `Bedroom 1`, `Full bathroom 1`, `Balcony`, etc.)
    - Direct per-segment photo upload
- **Backend Sync:**
  - `PATCH /api/v1/host-applications/:id/editor` (authenticated host owner) updates `photos`, `photoTour` (segment-to-photo mapping), and `title` in `HostApplication` so Super Admin (`GET /api/v1/host-applications/admin/queries`) immediately sees all newly uploaded/arranged photos.

## 3. Acceptance Criteria
1. Clicking a listing in `/hosting/listings` opens `/hosting/listings/[listingId]/editor`.
2. Host can toggle/add/remove available spaces/segments for their property.
3. Host can drag-and-drop existing photos into any segment and upload new photos directly into a segment.
4. Saving/updating persists to the backend and is immediately visible in Super Admin's listing review modal.
5. All files remain `< 400` lines and pass `npx tsc --noEmit`.
