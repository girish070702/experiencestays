# EXPERIENCE STAYS — PHASE 03.2 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 03.2: Become a Host Reference Video-Matched Property Showcase Animation Engine  
**File Identifier:** PHASE_03_2.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-03/PHASE_03_2.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER (Implemented & Verified 2026-11-27)  
**Lead System Architect:** Principal Software Architect & UI/UX Systems Specialist  
**Created Date:** 2026-11-27  
**Last Updated:** 2026-11-27  
**Target Milestone:** Host Acquisition & Onboarding Flow Polish (Milestone v1.1.3)  

---

## TABLE OF CONTENTS
1. [Phase Overview](#1-phase-overview)
2. [Phase Objectives](#2-phase-objectives)
3. [Business Context & Problem Statement](#3-business-context--problem-statement)
4. [Animation Reference & State Machine](#4-animation-reference--state-machine)
5. [Visual Design & Aesthetic Standards](#5-visual-design--aesthetic-standards)
6. [Animation Timing & Cadence](#6-animation-timing--cadence)
7. [Component Architecture & Exact Placement](#7-component-architecture--exact-placement)
8. [Responsive Behavior Matrix](#8-responsive-behavior-matrix)
9. [Performance, Memory & Preloading Strategy](#9-performance-memory--preloading-strategy)
10. [Verifiable Acceptance Criteria](#10-verifiable-acceptance-criteria)

---

## 1. PHASE OVERVIEW

Phase 03.2 introduces a world-class, fluid property animation showcase on the **Become a Host** onboarding portal (`/become-a-host`). Modeled faithfully on the iconic reference video animation, this visual showcase replaces the static placeholder image in Step 1 of the onboarding wizard with an automated, infinite-looping showcase that transitions between a compact property card and a grand expanded hero view.

### Core Value Proposition:
* **Inspiration & Aspiration:** Prospective hosts immediately visualize how their property will look on Experience Stays—from a crisp search card to an expansive, high-resolution visual showcase.
* **Elevated Brand Perception:** Replaces a flat static stock photo with smooth, hardware-accelerated transitions that communicate luxury, premium hospitality, and technological sophistication.

---

## 2. PHASE OBJECTIVES

1. **Faithful Video Parity:** Recreate the exact animation sequence: Initial Card View ➔ Smooth Image Expansion ➔ Grand Showcase ➔ Smooth Return to Card ➔ Crossfade Blur/Zoom Transition to Next Property.
2. **Zero Layout Disruption:** Confine all animation strictly inside the existing right-hand container frame beside the heading *"Set up your Experience Stays listing"*, without shifting page layouts or modifying surrounding steps.
3. **Hardware-Accelerated Fluidity:** Utilize CSS transforms (`scale`, `translate3d`, `opacity`, `filter: blur`) to ensure 60fps performance on mobile, tablet, and desktop viewports.
4. **Memory & Lifecycle Safety:** Guarantee zero memory leaks, full cleanup of intervals and timers on unmount, and image preloading to prevent blank frame flashes.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

On the initial step of the Host Onboarding Wizard (`/become-a-host`), hosts are invited to enter their address to begin listing a home. Previously, the adjacent column displayed a static uncurated image (`photo-1580587771525-78b9dba3b914`). 

While functional, it failed to convey the premium, multi-device listing preview experience that top hospitality platforms use to inspire prospective hosts. By introducing a continuous animated loop of curated Indian luxury stays (villas, havelis, chalets, and beachfront homes), the page immediately boosts onboarding conversion and emotional buy-in.

---

## 4. ANIMATION REFERENCE & STATE MACHINE

The animation operates across a 5-phase deterministic finite state machine (FSM):

```mermaid
stateDiagram-v2
    [*] --> CARD_VIEW
    CARD_VIEW --> EXPANDING: After 1.5s
    EXPANDING --> SHOWCASE_EXPANDED: After 1.0s (Smooth Zoom Out)
    SHOWCASE_EXPANDED --> COLLAPSING: After 2.0s
    COLLAPSING --> TRANSITION_NEXT: After 0.9s (Return to Card)
    TRANSITION_NEXT --> CARD_VIEW: After 0.8s (Next Property Blur/Fade)
```

### Detailed State Specifications:

1. **State 1 — `CARD_VIEW` (1.5s):**
   - Soft lavender background canvas (`#F5F2FD` / subtle lilac gradient).
   - Centered floating card with white background, rounded corners (`rounded-2xl`), and subtle elevation (`shadow-lg`).
   - Displays property photo (compact aspect ratio), property title, location, host badge, and nightly rate.
   - All text and badges are fully visible at 100% opacity.

2. **State 2 — `EXPANDING` (1.0s):**
   - Card textual details (title, location, price) smoothly fade out (`opacity: 0`, `translateY: 8px`).
   - The property image smoothly scales and expands outwards (`transform: scale(...)` or width/height transition) using a gentle cubic-bezier curve (`cubic-bezier(0.16, 1, 0.3, 1)`).
   - The image maintains high visual quality and rounded corners (`rounded-3xl`).

3. **State 3 — `SHOWCASE_EXPANDED` (2.0s):**
   - The property image occupies 92–95% of the frame canvas.
   - Text remains hidden; focus is 100% on the architecture, pool, interior, or scenic view.
   - Subtle high-end presentation with soft edge shadows.

4. **State 4 — `COLLAPSING` (0.9s):**
   - The expanded image smoothly contracts back down to its initial card position and dimensions.
   - The white card surface re-establishes its boundary.
   - Property title, location, and metadata slide back up into view (`opacity: 1`, `translateY: 0`).

5. **State 5 — `TRANSITION_NEXT` (0.8s):**
   - Applies a subtle motion blur and scale pulse (`filter: blur(6px)` / `opacity: 0.6`).
   - Active property index increments to the next curated property.
   - New property initializes directly into `CARD_VIEW`, seamlessly looping indefinitely.

---

## 5. VISUAL DESIGN & AESTHETIC STANDARDS

* **Canvas Background:** Soft lavender / lilac tint (`#F5F2FD` to `#ECE6FA` subtle radial/linear wash).
* **Corner Radius:** 24px (`rounded-3xl`) on the outer canvas frame; 18px–20px (`rounded-2xl`) on the floating card; 16px (`rounded-xl`) on the inner property photo.
* **Typography:** Clean, sans-serif, high-contrast typography (`font-semibold` / `font-bold` for titles, `text-neutral-500` for location/host badges).
* **Restraint:** Zero neon glows, zero jiggling, zero unnecessary bounce. All transitions adhere to standard luxury hospitality pacing.

---

## 6. ANIMATION TIMING & CADENCE

| State | Duration | Transition Curve | Visual Activity |
|---|---|---|---|
| `CARD_VIEW` | 1500ms | Static | Compact card displayed with complete metadata. |
| `EXPANDING` | 1000ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Image expands to frame margins; text fades out. |
| `SHOWCASE_EXPANDED` | 2000ms | Static | Grand photo showcase held steady. |
| `COLLAPSING` | 900ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Image contracts back into card; text fades in. |
| `TRANSITION_NEXT` | 800ms | `ease-in-out` | Gentle blur & crossfade to next property. |
| **Total Cycle Time** | **~6.2 seconds** | Continuous Loop | Progresses to next property index modulo count. |

---

## 7. COMPONENT ARCHITECTURE & EXACT PLACEMENT

* **Component Path:** `apps/web/src/components/host/BecomeAHostHeroShowcase.tsx`
* **Consumer File:** `apps/web/src/app/become-a-host/page.tsx`
* **Mount Point:** Located strictly within Step 1 (`currentStep === 1`), replacing the static `<Image>` inside:
  ```tsx
  <div className="rounded-3xl overflow-hidden shadow-xl border border-neutral-100 aspect-square relative bg-neutral-100">
    <BecomeAHostHeroShowcase />
  </div>
  ```
* **Surrounding Elements:** The heading *"Set up your Experience Stays listing"*, address search input, category selection (Step 2+), and wizard footer remain 100% untouched.

---

## 8. RESPONSIVE BEHAVIOR MATRIX

| Viewport | Frame Behavior | Card Dimensions | Expansion Scale |
|---|---|---|---|
| **Mobile (< 640px)** | `aspect-square`, full width | `w-[260px]`, compact padding | Expands to `w-[92%]` of container |
| **Tablet (640px–1024px)** | `aspect-square`, max 420px | `w-[280px]`, standard padding | Expands to `w-[94%]` of container |
| **Desktop (> 1024px)** | `aspect-square`, persistent | `w-[320px]`, luxury padding | Expands to `w-[94%]` of container |

---

## 9. PERFORMANCE, MEMORY & PRELOADING STRATEGY

1. **Image Preloading:** All property imagery is preloaded via browser cache on initial mount (`new Image().src = ...`) to eliminate blank white flashes during state transitions.
2. **Timer Cleanup:** All `setTimeout` and `requestAnimationFrame` references are stored and systematically cleared in the `useEffect` cleanup return.
3. **Zero Layout Shifts (CLS 0.0):** Dimensions of the outer canvas are locked via `aspect-square`, and all inner card expansions use absolute positioning and transforms.
4. **Reduced Motion:** If `@media (prefers-reduced-motion: reduce)` is active, transitions switch to instantaneous opacity crossfades without zoom.

---

## 10. VERIFIABLE ACCEPTANCE CRITERIA

1. [x] Component renders strictly inside the existing frame on `/become-a-host`.
2. [x] Animation smoothly cycles through the 5 distinct phases.
3. [x] Floating card displays title, location, and host metadata in `CARD_VIEW`.
4. [x] Image expands smoothly without aspect ratio distortion or pixelation.
5. [x] Next property transition uses gentle blur/fade crossfade.
6. [x] Runs continuously in an infinite loop.
7. [x] Zero console warnings, errors, or hydration mismatches.
8. [x] Fully responsive across mobile (375px), tablet (768px), and desktop (1280px).
