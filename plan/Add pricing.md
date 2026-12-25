# Implementation Plan: Add Pricing (Listing Editor & Global Price Sync)

**Document Name:** `Add pricing.md`  
**Folder:** `plan/`  
**Target Surface:** Host Listing Editor (`/hosting/listings/[listingId]/editor`), Host Listings (`/hosting/listings`), Guest Explore (`/explore`), and Backend API (`PATCH /api/v1/host-applications/:id/editor`)  
**Target Tech Stack:** Next.js 14.2 (App Router, TypeScript, Tailwind CSS), NestJS 10, Prisma ORM, PostgreSQL 16  

---

## 1. Purpose & High-Level Flow

1. **Sidebar Entry (Directly below `Sleeping arrangements`):**
   * Always visible inside the **Your space** tab of Listing Editor (below `Sleeping arrangements`, or directly below `Property type` if `Sleeping arrangements` is hidden).
   * Displays the exact nightly rate (`₹X,XXX per night` or `₹X,XXX – ₹Y,YYY per night` when Fri–Sat weekend surcharge is active) originally saved during listing creation (`basePricePaise`, `hasWeekendSurcharge`, `weekendSurchargeRate`).
2. **Pricing Overview Panel (Reference Image 1 Parity):**
   * Clicking the **Pricing** sidebar card highlights it (`border-2 border-neutral-900`) and displays the right-hand **Pricing** panel with two clickable setting cards:
     - **Nightly base price** (`₹X,XXX / night` + net `You earn`)
     - **Weekend price** (`+Z% · ₹W,WWW` for Fri & Sat nights, or `Off (same as base price)`)
   * No dummy/dead calendar discount buttons (`PROJECT_RULES.md` Section 7).
3. **Split Pricing Editor (Reference Image 2 Layout Without Fake Graph):**
   * Clicking either **Nightly base price** or **Weekend price** hides the outer sidebar and opens the 2-column split editor:
     - **Left Column:** Circular back button (`←`), `Pricing` heading & subtitle, and selectable `Nightly base price` / `Weekend price` cards (`border-2 border-neutral-900` active border).
     - **Right Column (Experience Stays Real Controls — Zero Fake Competitive Charts):**
       - **Nightly base price:** Interactive INR (`₹`) input + `- ₹100` / `+ ₹100` circular steppers + `- ₹500` / `+ ₹500` quick pills (`44px` touch targets, `tabular-nums`, `₹100`–`₹10,00,000` validation) and a live **Guest Price vs. You Earn (10% PRD commission)** breakdown card.
       - **Weekend price:** Enable/disable surcharge toggle (`hasWeekendSurcharge`), `+X%` display, range slider (`0%–50%`), steppers, numeric `%` input (`0–100%`), and live Fri–Sat earnings preview.
       - Sticky bottom footer with `Cancel` and `Save`.
4. **Global Database & Route Synchronization:**
   * Saves via `PATCH /api/v1/host-applications/:id/editor` directly into PostgreSQL `host_applications` (`base_price_paise`, `has_weekend_surcharge`, `weekend_surcharge_rate`) while preserving `APPROVED` status.
   * Synchronizes updated prices immediately across Listing Editor, `/hosting/listings` (including `localStorage` host cache), `/explore`, `PublicListingDetailModal`, and Admin views.

---

## 5. Discounts Enhancement (Directly Below `Pricing`)

1. **Sidebar Summary Card (`DiscountsSummaryCard.tsx`):**
   * Rendered directly below `Pricing` inside `Your space` tab.
   * Lists configured non-zero discounts (e.g. `10% weekly discount`, `25% monthly discount`, `20% new listing discount`) or `No discounts set`.
2. **Discounts Overview (Image 1 Parity + Experience Stays Promotional Discounts):**
   * Length-of-stay cards: **Weekly** (`For 7 nights or more`, live 7-night average including Fri–Sat weekend rate) and **Monthly** (`For 28–30 night stays` honoring `PRD.md` BR-01 max 30 nights, live 28-night average).
   * Promotional discount cards (from Step 17): **Top-rated guests** (`4.8+` with 3+ reviews), **New listing promotion**, **Last-minute discount** (`<= 14 days` before arrival).
   * Zero dummy calendar links.
3. **Split Discount Editor (Image 2 Parity):**
   * Left column: Back arrow (`←`), `Discounts` heading, selectable discount cards (`border-2 border-neutral-900` active border).
   * Right column: Large INR discounted total/rate preview + expandable **`You earn`** breakdown (`10%` platform commission per `PRD.md`) + `Set a discount` card (helpful tip, `Learn more` dialog, `0%–90%` numeric input & slider) + sticky `Cancel` / `Save` footer.
4. **Global Sync (`PATCH /api/v1/host-applications/:id/editor`):**
   * Validated via `UpdateHostEditorDto` (`IsValidDiscounts`, integer `0..90`) -> sanitized & saved to `host_applications.discounts` -> immediately served on `my-listings`, `public/explore`, and `PublicListingDetailModal`.
