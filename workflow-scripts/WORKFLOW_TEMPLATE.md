# EXPERIENCE STAYS — WORKFLOW SPECIFICATION & SCRIPT TEMPLATE (`WORKFLOW_TEMPLATE.md`)

**Document Name:** Mandatory Feature Workflow Specification & Executable Script Template  
**File Identifier:** workflow-scripts/WORKFLOW_TEMPLATE.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Location:** `d:\experiencestays\workflow-scripts/WORKFLOW_TEMPLATE.md`  
**Target Roles:** AI Coding Agents, Software Engineers, QA Automation Leads  
**Authority Level:** MANDATORY TEMPLATE FOR ALL WORKFLOW SCRIPTS  
**Usage:** When authorized to capture an approved feature workflow, copy this template, author the specification in full, and pair it with its corresponding `.spec.ts` executable script in the appropriate domain folder.

---

# PART 1: WORKFLOW SPECIFICATION (27 MANDATORY SECTIONS)

```markdown
# WORKFLOW SPECIFICATION: [WORKFLOW_ID] — [WORKFLOW_NAME]

## 1. Workflow ID
`WF-[DOMAIN]-[XXX]` (e.g., `WF-GST-001`, `WF-HST-002`, `WF-BKG-001`, `WF-PAY-001`)

## 2. Workflow Name
[Full concise descriptive name, e.g., "Guest Instant Booking with UPI Payment"]

## 3. Feature Name
[Feature title as defined in PRD.md, e.g., "Instant Booking Flow"]

## 4. User Role
[Select one or more: Guest | Host | Co-Host | Super Admin | System]

## 5. Workflow Purpose
[1-2 sentences explaining what user problem or operational journey this workflow executes]

## 6. Business Objective
[Specific business outcome and reference to PRD business rules, e.g., "Fulfill instant reservation without host manual pre-approval compliant with [BR-01], [BR-02], and [BR-08]"]

## 7. Preconditions
- [System precondition 1, e.g., "Property is in PUBLISHED state and marked isInstantBookable = true"]
- [Precondition 2, e.g., "Property has no active bookings for requested date range"]
- [Precondition 3, e.g., "Host payout bank account is verified in Super Admin"]

## 8. Required Test Environment
- **Environment:** Local Development / Isolated Staging
- **Frontend URL:** `http://localhost:3000`
- **Backend API URL:** `http://localhost:4000/api/v1`
- **Database:** PostgreSQL 16 Test DB (`experiencestays_test`)
- **Redis:** Redis 7.x Test Instance (`localhost:6379/1`)
- **Third-Party Mode:** Razorpay Test Mode, MSG91 Mock Gateway

## 9. Test Data Requirements
- **Actor Credentials:**
  - Phone: `+919876543210` (Deterministic Test Guest)
  - OTP: `123456` (Mock Test OTP bypass)
  - Full Name: `Test Guest User`
- **Entity Under Test:**
  - Property ID: `prop_test_villa_goa_001`
  - Base Nightly Price: `₹5,000.00` (`500000` Paise)
  - Cleaning Fee: `₹1,000.00` (`100000` Paise)
  - Dates: `Check-in: T+5 days`, `Check-out: T+8 days` (3 nights)

## 10. Authentication Requirements
- **Auth Type:** Bearer JWT in `Authorization` header / `access_token` HTTP-only Cookie
- **Session State:** Authenticated Guest role with verified phone number

## 11. Starting State
- Browser is navigated to `http://localhost:3000/properties/test-villa-goa-001`
- Property detail page is fully rendered
- Date range picker has zero pre-selected dates

## 12. Complete Step-by-Step Workflow
1. **Step 1:** Guest loads property detail page and verifies listing details (title, pricing, capacity).
2. **Step 2:** Guest clicks check-in date input and selects valid check-in date (T+5).
3. **Step 3:** Guest clicks check-out date input and selects valid check-out date (T+8).
4. **Step 4:** Guest selects guest count (2 Adults, 1 Child).
5. **Step 5:** System triggers availability check and displays live pricing quote breakdown.
6. **Step 6:** Guest clicks "Reserve / Instant Book" button.
7. **Step 7:** System navigates guest to `/checkout/confirm` with temporary 15-minute inventory lock.
8. **Step 8:** Guest reviews price breakdown (subtotal, cleaning fee, 10% platform fee, 18% GST).
9. **Step 9:** Guest selects Razorpay UPI payment option and clicks "Pay Now".
10. **Step 10:** Razorpay mock modal opens; test UPI ID `success@razorpay` is submitted.
11. **Step 11:** Payment succeeds; webhook or callback dispatches confirmation to backend.
12. **Step 12:** System redirects guest to `/booking/confirmation/:bookingId`.
13. **Step 13:** Guest navigates to `/account/trips` and verifies booking is listed under "Upcoming".

## 13. Expected Result for Every Step
- **Step 1:** Page displays property title "Luxury Goa Villa", base price "₹5,000 / night", and instant book badge.
- **Step 2 & 3:** Date picker highlights 3 nights; total nights computed as 3.
- **Step 4:** Guest count updates without exceeding max guest limit (4).
- **Step 5:** Pricing quote breakdown displays: Subtotal ₹15,000, Cleaning Fee ₹1,000, Service Fee ₹1,600, GST ₹288, Gross Total ₹17,888.
- **Step 6 & 7:** Checkout page loads with 15:00 countdown timer indicating active inventory lock.
- **Step 8:** Subtotal and fees on checkout page match server-side calculated quote exactly.
- **Step 9 & 10:** Razorpay checkout iframe triggers and accepts test payment authorization.
- **Step 11 & 12:** Backend returns HTTP 201; confirmation screen shows green success state and valid `bookingReference` (e.g. `BK-GOA-2026-XXXX`).
- **Step 13:** Trips list displays booking with status badge `CONFIRMED`.

## 14. API Interactions
| Step | Method | Route | Payload | Expected Status |
|---|---|---|---|---|
| Step 5 | `POST` | `/api/v1/properties/:id/quote` | `{ checkIn, checkOut, adultCount: 2, childCount: 1 }` | `200 OK` |
| Step 7 | `POST` | `/api/v1/bookings/lock` | `{ propertyId, checkIn, checkOut }` | `201 Created` |
| Step 9 | `POST` | `/api/v1/payments/create-order` | `{ bookingId, amountPaise: 1788800 }` | `200 OK` |
| Step 11 | `POST` | `/api/v1/payments/webhook` | Razorpay payment payload + valid HMAC signature | `200 OK` |

## 15. Database State Expectations
- `bookings` table: 1 new row inserted with `status = 'CONFIRMED'`, `guestId = test_guest_id`, `grossTotalPaise = 1788800`.
- `payments` table: 1 new row inserted with `status = 'CAPTURED'`, `gatewayOrderId = order_xxxx`.
- `room_inventory_locks` table: Lock status transitioned to `COMMITTED` or cleared.
- `audit_logs` table: Booking confirmation event recorded with guest IP and timestamp.

## 16. UI State Expectations
- Mobile viewport (375px) and Desktop viewport (1280px) display zero horizontal scrollbars.
- Buttons display loading skeleton / spinner state during async API calls.
- Success banner displays accessible `aria-live="polite"` confirmation message.

## 17. Validation Rules
- Check-out date must be strictly after check-in date.
- Minimum stay requirement (2 nights) must be satisfied.
- Guest count must not exceed property max capacity.
- Payment amount sent to Razorpay must match server-calculated gross total in integer Paise.

## 18. Negative Scenarios
- **Negative 1: Past Dates:** Selecting check-in in the past disables the date or rejects with validation error.
- **Negative 2: Conflicting Dates:** Selecting dates overlapping an existing booking returns `409 Conflict`.
- **Negative 3: Payment Declined:** Submitting `failure@razorpay` displays clear error message and leaves booking in `PAYMENT_PENDING` without locking dates permanently.

## 19. Error Handling
- Network disconnection during checkout shows retry button with preserved form state.
- Expired lock (after 15 minutes) displays "Session expired. Dates have been released" and redirects to explore page.

## 20. Final Expected State
- Booking is persisted in PostgreSQL with status `CONFIRMED`.
- Host and Guest receive confirmation notifications (queued in BullMQ).
- Property calendar displays selected dates as blocked.

## 21. Cleanup Requirements
- Teardown hook executes: `DELETE FROM bookings WHERE id = :testBookingId;`
- Release Redis lock key `lock:property:test-villa-goa-001`.

## 22. Related Workflows
- `WF-GST-002` (Guest Login & OTP Verification)
- `WF-HST-001` (Host Property Listing & Availability Setup)
- `WF-PAY-001` (Razorpay Webhook Ingestion)

## 23. Dependencies
- NestJS Booking Module
- PostgreSQL 16 `btree_gist` exclusion constraint
- Redis 7.x Distributed Locking
- Mocked Razorpay Gateway Service

## 24. Execution Command
`pnpm test:e2e -- workflow-scripts/[category]/[filename].spec.ts`

## 25. Actual Test Results
- **Execution Date:** [YYYY-MM-DD HH:mm:ss IST]
- **Duration:** [e.g. 4.2s]
- **Assertions Passed:** [e.g. 18 / 18]
- **Exit Code:** `0`

## 26. Workflow Status
[Draft | Awaiting Verification | Verified | Active Regression Test | Failed | Needs Review | Deprecated]

## 27. Last Verified Date
[DD-MM-YYYY HH:mm:ss IST]
```

---

# PART 2: EXECUTABLE TEST SCRIPT CODE STRUCTURE (`.spec.ts`)

Every workflow specification must have a corresponding TypeScript test script using Playwright or Supertest following this production-grade structure:

```typescript
/**
 * ============================================================================
 * EXPERIENCE STAYS — AUTOMATED WORKFLOW REGRESSION TEST
 * ============================================================================
 * Workflow ID:          WF-[DOMAIN]-[XXX]
 * Workflow Name:        [Workflow Name]
 * Feature Name:         [Feature Name]
 * User Role:            [Role]
 * Status:               Active Regression Test
 * Last Verified:        [DD-MM-YYYY HH:mm:ss IST]
 * ============================================================================
 */

import { test, expect } from '@playwright/test';

test.describe('Workflow: [WORKFLOW_NAME] (ID: WF-[DOMAIN]-[XXX])', () => {

  // Preconditions & Test Data Setup
  const TEST_CONFIG = {
    baseUrl: process.env.TEST_BASE_URL || 'http://localhost:3000',
    propertyId: 'test-property-001',
    user: {
      phone: '+919876543210',
      otp: '123456',
    },
    dates: {
      checkInOffsetDays: 5,
      checkOutOffsetDays: 8,
    },
  };

  test.beforeEach(async ({ page }) => {
    // 1. Establish deterministic starting state (e.g. login or session cookie)
    // 2. Navigate to starting URL
    await page.goto(`${TEST_CONFIG.baseUrl}/properties/${TEST_CONFIG.propertyId}`);
    await page.waitForLoadState('networkidle');
  });

  test.afterEach(async ({ request }) => {
    // Cleanup ephemeral state created during test run
  });

  test('should successfully execute the complete end-to-end journey without regressions', async ({ page }) => {
    // -------------------------------------------------------------------------
    // STEP 1: Verify Initial Page Render & Details
    // -------------------------------------------------------------------------
    const titleElement = page.locator('[data-testid="property-title"]');
    await expect(titleElement).toBeVisible();
    await expect(titleElement).toContainText('Luxury Goa Villa');

    // -------------------------------------------------------------------------
    // STEP 2 & 3: Select Check-In & Check-Out Dates
    // -------------------------------------------------------------------------
    const datePickerButton = page.locator('[data-testid="date-picker-trigger"]');
    await datePickerButton.click();

    const checkInCell = page.locator('[data-testid="calendar-day-active"]').first();
    await checkInCell.click();

    const checkOutCell = page.locator('[data-testid="calendar-day-active"]').nth(3);
    await checkOutCell.click();

    // -------------------------------------------------------------------------
    // STEP 4: Select Guest Count
    // -------------------------------------------------------------------------
    const guestSelector = page.locator('[data-testid="guest-counter-trigger"]');
    await guestSelector.click();
    await page.locator('[data-testid="guest-increment-adults"]').click(); // 2 adults

    // -------------------------------------------------------------------------
    // STEP 5: Verify Server Pricing Quote Breakdown
    // -------------------------------------------------------------------------
    const priceBreakdown = page.locator('[data-testid="pricing-quote-breakdown"]');
    await expect(priceBreakdown).toBeVisible();
    await expect(page.locator('[data-testid="quote-total-price"]')).toContainText('₹17,888');

    // -------------------------------------------------------------------------
    // STEP 6 & 7: Proceed to Checkout
    // -------------------------------------------------------------------------
    const reserveButton = page.locator('[data-testid="reserve-submit-button"]');
    await expect(reserveButton).toBeEnabled();
    await reserveButton.click();

    await page.waitForURL('**/checkout/confirm**');
    await expect(page.locator('[data-testid="lock-countdown-timer"]')).toBeVisible();

    // -------------------------------------------------------------------------
    // STEP 8 & 9: Select Payment Option & Trigger Razorpay Mock
    // -------------------------------------------------------------------------
    const upiOption = page.locator('[data-testid="payment-method-upi"]');
    await upiOption.click();

    const payNowButton = page.locator('[data-testid="pay-now-button"]');
    await payNowButton.click();

    // -------------------------------------------------------------------------
    // STEP 10 & 11: Complete Payment Flow
    // -------------------------------------------------------------------------
    // Wait for payment modal or sandbox interaction
    const confirmationBanner = page.locator('[data-testid="booking-confirmation-banner"]');
    await expect(confirmationBanner).toBeVisible({ timeout: 15000 });

    // -------------------------------------------------------------------------
    // STEP 12 & 13: Verify Confirmation & Trips Status
    // -------------------------------------------------------------------------
    await expect(page.locator('[data-testid="booking-status-badge"]')).toHaveText('CONFIRMED');
    
    // Final Invariant Check
    await page.goto(`${TEST_CONFIG.baseUrl}/account/trips`);
    await expect(page.locator(`[data-testid="trip-card-${TEST_CONFIG.propertyId}"]`)).toBeVisible();
  });

  test('should reject invalid dates or overlapping booking attempts (Negative Scenario)', async ({ page }) => {
    // Verify appropriate negative scenario handling
  });

});
```
