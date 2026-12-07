# PHASE 07 — DYNAMIC PRICING & MIN/MAX PRICE RANGE ENGINE

**Phase ID:** Phase 07  
**Module:** Host Pricing Wizard, Public Explore/Rooms & Dynamic Pricing Service  
**Status:** SPECIFICATION & IMPLEMENTATION  
**Owner:** Experience Stays Engineering  

---

## 1. PROBLEM STATEMENT & CLIENT REQUIREMENT

Hosts want automated demand-driven pricing within safe guardrails:
* During listing onboarding (`BasePriceModal`), the host sets:
  * **Minimum Price (`minPricePaise`):** Floor price below which the system will NEVER drop.
  * **Maximum Price (`maxPricePaise`):** Ceiling price above which the system will NEVER rise.
  * **Base / Starting Price (`basePricePaise`):** Initial nightly rate (clamped between `minPricePaise` and `maxPricePaise`).
* As guests view and interact with the listing:
  * **High Skip Rate (Low Demand):** If a listing receives `>= 30` views in the evaluation window and `>= 7` guests skip/leave without booking (`skipRate >= 23.3%`), the algorithm automatically lowers the active price by a step (e.g. `10%` of the `[min, max]` range or `₹500` step, clamped at `minPricePaise`).
  * **High Booking Rate (High Demand):** If a listing receives `>= 30` views and `>= 5` bookings (`bookingRate >= 16.7%`), the algorithm automatically raises the active price by a step (clamped at `maxPricePaise`).
  * **Reset Window:** After a price adjustment triggers, the rolling window counters (`windowViews`, `windowSkips`, `windowBookings`) reset so the next 30-view cycle evaluates fresh demand at the new price.

---

## 2. ARCHITECTURE & ALGORITHM SPECIFICATION

### 2.1 Database Fields (`HostApplication` / `Listing`)
* `minPricePaise` (`BIGINT`, nullable / default `basePricePaise`)
* `maxPricePaise` (`BIGINT`, nullable / default `basePricePaise`)
* `windowViews` (`INTEGER`, default `0`)
* `windowSkips` (`INTEGER`, default `0`)
* `windowBookings` (`INTEGER`, default `0`)

### 2.2 Pure Algorithm Function (`evaluateDynamicPrice`)
```ts
// Window threshold: 30 views
// Skip threshold: >= 7 skips in 30 views (~23.3%) -> step down
// Booking threshold: >= 5 bookings in 30 views (~16.7%) -> step up
// Step size: max(100_00 paise, Math.round((maxPricePaise - minPricePaise) * 0.25))
```
* **Clamping Invariant:** `minPricePaise <= nextPricePaise <= maxPricePaise` ALWAYS holds.
* **Integer Paise Invariant:** All calculations use integer Paise (`Math.round`), zero floating-point currency drift.

### 2.3 API Endpoints
* `POST /api/v1/host-applications/public/explore/:id/track` (`{ event: 'VIEW' | 'SKIP' | 'BOOKING' }`):
  * Increments the corresponding window counter.
  * Runs `evaluateDynamicPrice()` when `windowViews >= 30`.
  * Updates `basePricePaise` and resets window counters if adjusted.

### 2.4 Frontend UI (`BasePriceModal.tsx`)
* Add **Minimum price (₹)** and **Maximum price (₹)** inputs alongside **Base price (₹)**.
* Validate `minPrice <= basePrice <= maxPrice`.
* Persist `minPrice` and `maxPrice` in `ListingDraft` (`wizard-types.ts`) and submit to `POST /api/v1/host-applications`.

---

## 3. ACCEPTANCE CRITERIA
1. Host can set Min, Max, and Base price in `BasePriceModal.tsx` with validation (`min <= base <= max`).
2. `SubmitHostApplicationDto` accepts `minPricePaise` and `maxPricePaise` (optional, validated `>= 0`).
3. `evaluateDynamicPrice` unit/logic cleanly steps down on `>= 7/30` skips and steps up on `>= 5/30` bookings, strictly clamped to `[minPricePaise, maxPricePaise]`.
4. `npx tsc --noEmit` passes on both `apps/web` and `apps/api`.
