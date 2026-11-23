# EXPERIENCE STAYS — QUALITY ASSURANCE & TESTING GUIDELINES

**Document Name:** Comprehensive Quality Assurance, Test Automation & Verification Guidelines  
**File Identifier:** Testing_Guidelines.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Roles:** Senior QA Architects, Software Test Engineers, Full-Stack Engineers, DevOps Engineers, AI Coding Agents (Antigravity, Cursor, Windsurf)  
**Document Status:** MANDATORY OPERATIONAL RULEBOOK — STRICTLY ENFORCEABLE  
**Author Baseline:** Senior QA Architect, Software Test Engineer, Automation Engineer & Security Specialist (8+ Years Production Experience)  
**Project Baseline Note:** The project is currently in the technical specification and architectural rulebook phase. Application code and test runners have not yet been instantiated in the workspace. Tooling and framework recommendations herein serve as the authoritative standard to be installed and adhered to during implementation.

---

## TABLE OF CONTENTS

1. [Testing Philosophy & Principles](#1-testing-philosophy--principles)
2. [Testing Strategy](#2-testing-strategy)
3. [Unit Testing](#3-unit-testing)
4. [Integration Testing](#4-integration-testing)
5. [Component & UI Testing](#5-component--ui-testing)
6. [API Testing](#6-api-testing)
7. [Authentication & Authorization Testing](#7-authentication--authorization-testing)
8. [Database Testing](#8-database-testing)
9. [End-to-End (E2E) Testing](#9-end-to-end-e2e-testing)
10. [Regression Testing](#10-regression-testing)
11. [Negative & Edge Case Testing](#11-negative--edge-case-testing)
12. [Responsive UI Testing](#12-responsive-ui-testing)
13. [Cross-Browser Testing](#13-cross-browser-testing)
14. [Accessibility Testing](#14-accessibility-testing)
15. [Performance Testing](#15-performance-testing)
16. [Security Testing](#16-security-testing)
17. [Payment Testing](#17-payment-testing)
18. [Booking & Marketplace Workflow Testing](#18-booking--marketplace-workflow-testing)
19. [Test Data Management](#19-test-data-management)
20. [Test Environment Management](#20-test-environment-management)
21. [Test Automation & CI/CD](#21-test-automation--cicd)
22. [Bug Reporting & Defect Management](#22-bug-reporting--defect-management)
23. [Test Coverage & Quality Standards](#23-test-coverage--quality-standards)
24. [Test Documentation](#24-test-documentation)
25. [AI Agent Specific Testing Rules](#25-ai-agent-specific-testing-rules)
26. [Definition of Testing Completion](#26-definition-of-testing-completion)
27. [Testing Tools & Frameworks](#27-testing-tools--frameworks)
28. [Additional Project-Specific Testing Requirements](#28-additional-project-specific-testing-requirements)
    * [Section A: Explore & Discovery Testing](#section-a-explore--discovery-testing)
    * [Section B: Property & Listing Testing](#section-b-property--listing-testing)
    * [Section C: Wishlist Testing](#section-c-wishlist-testing)
    * [Section D: Trips & Map Testing](#section-d-trips--map-testing)
    * [Section E: Messaging & Booking Requests](#section-e-messaging--booking-requests)
    * [Section F: Profile & Account Testing](#section-f-profile--account-testing)
    * [Section G: Media & File Upload Testing](#section-g-media--file-upload-testing)
    * [Section H: OTP & Third-Party Integration Testing](#section-h-otp--third-party-integration-testing)

---

## 1. TESTING PHILOSOPHY & PRINCIPLES

Quality assurance at Experience Stays is not an afterthought or an isolated post-development phase; it is an active engineering discipline integrated directly into every layer of software design, code authoring, and CI/CD automation.

### 1.1 Non-Negotiable Core Tenets
1. **Testing is Mandatory, Not Optional:** No feature, API endpoint, service method, UI component, or database migration is considered complete without automated tests proving its correctness and stability.
2. **Behavior Verification Over Execution:** Tests must verify observable business behavior, contract invariants, and side effects rather than superficial code execution or tautological mock evaluations.
3. **Pervasive Negative & Edge Case Validation:** A test suite that only verifies happy paths is deficient. Tests must intentionally inject invalid types, expired timestamps, malformed signatures, boundary numbers, concurrent race requests, and unauthorized contexts.
4. **Zero Tolerance for Fabricated Results:** Engineers and AI coding agents MUST NEVER fabricate test reports, suppress legitimate assertions to make pipelines green, or mock away core business logic just to achieve coverage percentages.
5. **Failures Are Diagnostic Signals:** When a test fails, the root cause in the production or application code must be diagnosed, analyzed, and corrected. Altering tests to accept broken behavior is strictly prohibited.
6. **Regression Invariance:** Every bug fix must be accompanied by a reproducing regression test that permanently prevents reintroduction of the defect.
7. **Business Risk Alignment:** Critical financial transactions (booking quotes, payment captures, platform commissions, host payouts) require exhaustive, deterministic verification with 100% boundary testing.

---

## 2. TESTING STRATEGY

Experience Stays employs a multi-tiered testing pyramid tailored for a high-availability hospitality marketplace. Each tier addresses specific risk profiles, architectural boundaries, and performance characteristics.

### 2.1 The Testing Pyramid Overview

| Testing Tier | Primary Scope | Execution Speed | Frequency | Responsibility |
|---|---|---|---|---|
| **Unit Testing** | Domain math, pricing engines, validators, utility algorithms | Milliseconds | On every file save / pre-commit | Individual Author |
| **Component Testing** | UI component rendering, user interactions, local states | Seconds | Pre-commit / PR pipeline | Frontend Engineers |
| **API Testing** | NestJS controllers, DTO validation, HTTP status codes, guards | Seconds | PR pipeline / CI build | Backend Engineers |
| **Integration Testing** | Services + PostgreSQL + Redis + Mocked External Services | Seconds to Minutes | PR pipeline / CI build | Full-Stack Engineers |
| **Database Testing** | Migrations, constraints, transactional rollbacks, triggers | Seconds | PR pipeline / Schema changes | Database Engineers |
| **End-to-End (E2E)** | Critical user journeys in real browser sessions via Playwright | Minutes | Nightly / Pre-merge staging | QA / Automation Lead |
| **Security Testing** | DAST, SAST, dependency audits, RBAC/IDOR boundary checks | Minutes | Weekly / Pre-release audit | DevSecOps / QA |
| **Performance Testing** | Load, stress, concurrency race conditions (k6) | Minutes to Hours | Sprint release gates | QA / DevOps |
| **Accessibility (a11y)**| WCAG 2.2 AA compliance, keyboard navigation, axe-core | Seconds | PR pipeline / Design QA | Frontend / QA |
| **UAT (Acceptance)** | Business stakeholder verification against acceptance criteria | Hours | Pre-production staging | Product Manager / QA |

### 2.2 Tier Selection Matrix: Risk-Based Testing
Not every modification requires running every testing tier. Engineers and AI agents select testing tiers based on change surface:

* **Utility / Helper / Mathematical Changes:** Mandatory Unit Tests.
* **UI Component / Styling Changes:** Unit + Component + Responsive UI + Accessibility Tests.
* **API Controller / DTO Changes:** Unit + API + Security (Auth Guard) Tests.
* **Database Schema / Migration Changes:** Database Migration + Concurrency + Integration Tests.
* **Booking / Financial Flow Changes:** Full Pyramid: Unit + Integration + API + Concurrency + Security + E2E Tests.

---

## 3. UNIT TESTING

Unit tests verify discrete, isolated algorithmic units, domain calculations, pure functions, and stateless classes without instantiating database connections or external network dependencies.

### 3.1 Unit Testing Standards
* **Isolation:** Dependencies must be replaced by lightweight test doubles (spies, stubs, or in-memory mocks).
* **Determinism:** Tests must produce identical results regardless of execution order, time zone, or host operating system.
* **Speed:** Individual unit tests must execute in under 10 milliseconds; an entire unit suite of 500+ tests should complete in under 5 seconds.
* **AAA Pattern (Arrange-Act-Assert):** Every test must clearly demarcate setup, invocation, and expectation verification.

### 3.2 Project-Specific Unit Testing Scenarios

#### Scenario A: Server-Side Booking Price Calculation (Integer Paise)
Unit tests must verify that accommodation subtotals, extra guest charges, cleaning fees, 10% platform commission, and 18% GST match exact integer arithmetic without floating-point drift.

```typescript
// Example: Domain calculation unit test (Vitest / Jest)
describe('BookingPriceCalculator', () => {
  it('should accurately calculate total price and platform fees in integer Paise', () => {
    const input = {
      basePricePaise: 500000n, // ₹5,000.00
      totalNights: 3,
      extraGuests: 1,
      extraGuestFeePaise: 50000n, // ₹500.00 per night
      cleaningFeePaise: 100000n,  // ₹1,000.00
      platformFeePercentage: 0.10, // 10%
      gstPercentage: 0.18          // 18%
    };

    const result = calculateBookingPrice(input);

    // Accommodation subtotal: (₹5,000 * 3) + (₹500 * 3) = ₹16,500.00 (1,650,000 paise)
    expect(result.nightlySubtotalPaise).toBe(1650000n);
    // Cleaning: ₹1,000.00 (100,000 paise)
    expect(result.cleaningFeePaise).toBe(100000n);
    // Platform Service Fee: 10% of (1,650,000 + 100,000) = ₹1,750.00 (175,000 paise)
    expect(result.platformServiceFeePaise).toBe(175000n);
    // GST on Platform Fee: 18% of 175,000 = ₹315.00 (31,500 paise)
    expect(result.taxGstPaise).toBe(31500n);
    // Gross Total: 1,650,000 + 100,000 + 175,000 + 31,500 = ₹19,565.00 (1,956,500 paise)
    expect(result.grossTotalPaise).toBe(1956500n);
    // Host Net Payout: (Accommodation + Cleaning) - TDS (1%) = ₹17,500 - ₹175 = ₹17,325.00
    expect(result.hostNetPayoutPaise).toBe(1732500n);
  });

  it('should reject non-positive night counts or base prices', () => {
    expect(() => calculateBookingPrice({ basePricePaise: -100n, totalNights: 1 })).toThrow(
      InvalidPricingException
    );
    expect(() => calculateBookingPrice({ basePricePaise: 500000n, totalNights: 0 })).toThrow(
      InvalidDateRangeException
    );
  });
});
```

#### Scenario B: Co-Host Granular Permission Evaluation
Unit tests must verify that Co-Host permission queries evaluate correctly against assigned capability flags and completely reject unauthorized administrative or financial operations.

```typescript
describe('CoHostPermissionEvaluator', () => {
  it('should permit property editing only when CAN_EDIT_PROPERTY is granted', () => {
    const activeGrants = ['CAN_VIEW_PROPERTY', 'CAN_MANAGE_CALENDAR'];
    
    expect(canPerformAction(activeGrants, 'CAN_MANAGE_CALENDAR')).toBe(true);
    expect(canPerformAction(activeGrants, 'CAN_EDIT_PROPERTY')).toBe(false);
  });

  it('should unconditionally reject financial payout permissions for Co-Hosts', () => {
    const allAssignedGrants = ['CAN_VIEW_PROPERTY', 'CAN_EDIT_PROPERTY', 'CAN_MANAGE_BOOKINGS'];
    
    // Invariant: Co-hosts can NEVER view host banking credentials or initiate payouts
    expect(canPerformAction(allAssignedGrants, 'VIEW_BANK_DETAILS')).toBe(false);
    expect(canPerformAction(allAssignedGrants, 'INITIATE_PAYOUT')).toBe(false);
  });
});
```

---

## 4. INTEGRATION TESTING

Integration testing validates the interplay between application service components, the PostgreSQL relational database, Redis cache/distributed locks, and external vendor adapters.

### 4.1 Standards for Integration Tests
* **Test Isolation via Isolated Test Databases:** Tests must execute against a dedicated PostgreSQL container (via Docker / Testcontainers) or an isolated testing database schema (`exp_stays_test`). Production databases must never be used.
* **Transactional Rollbacks:** Integration test suites must execute each test case within an isolated database transaction that rolls back automatically (`ROLLBACK`) upon test conclusion, guaranteeing zero cross-test state pollution.
* **Controlled Mocks vs Sandbox Environments:**
  * In standard automated CI runs, third-party network APIs (Razorpay, MSG91, WhatsApp) must be mocked using reliable HTTP interception (e.g. `nock` or MSW) returning deterministic payloads.
  * In staging integration runs, actual vendor test/sandbox credentials must be verified to ensure contract compatibility.

### 4.2 Critical Integration Scenarios

#### Scenario A: Database Transaction & Atomic Rollback on Payment Failure
Validates that if a payment record creation or ledger entry fails midway during booking confirmation, the entire database transaction rolls back, leaving no orphaned reservations.

```typescript
describe('BookingConfirmationService (Integration)', () => {
  it('should atomically rollback booking confirmation if ledger entry fails', async () => {
    const booking = await createPendingBookingFixture();
    
    // Force an unhandled failure in ledger service
    vi.spyOn(ledgerService, 'recordTransaction').mockRejectedValueOnce(
      new Error('Database disk write error')
    );

    await expect(
      bookingService.confirmBookingWithPayment(booking.id, validPaymentPayload)
    ).rejects.toThrow('Database disk write error');

    // Verify booking status remained PENDING_PAYMENT and was NOT updated to CONFIRMED
    const persistedBooking = await prisma.booking.findUnique({ where: { id: booking.id } });
    expect(persistedBooking.status).toBe('PENDING_PAYMENT');
  });
});
```

#### Scenario B: Distributed Redis Lock Integration for Calendar Blocking
Validates that Redis locks prevent conflicting simultaneous requests from mutating the same property availability calendar.

---

## 5. COMPONENT & UI TESTING

Component testing in the Next.js React frontend ensures that individual interface blocks render correctly, handle interactive state mutations, display accessible labels, and transition gracefully across loading, error, empty, and populated states.

### 5.1 Standards for Component Testing
* **Library:** React Testing Library (`@testing-library/react`) paired with Vitest or Jest.
* **Guiding Principle:** "The more your tests resemble the way your software is used, the more confidence they can give you." Test from the user's perspective by querying user-visible text, accessible roles (`getByRole`), and aria labels, rather than implementation details (e.g. CSS class names or internal component state).
* **Mocking Network Calls:** Use Mock Service Worker (MSW) or stub client-side hooks (`useSWR` / TanStack Query) to supply deterministic UI state fixtures.

### 5.2 Mandatory UI State Coverage
Every visual component (e.g., Property Card, Explore Carousel, Date Picker, Booking Price Widget) must have explicit component tests covering:
1. **Initial Populated State:** Renders all primary text, images, ratings, and price badges accurately.
2. **Loading / Skeleton State:** Displays accessible loading skeletons without layout shifting.
3. **Empty State:** Shows meaningful fallback guidance when arrays or query results are empty (e.g., "No properties available in Udaipur for selected dates").
4. **Error State:** Renders actionable error messages with a retry trigger when an API fetch fails.
5. **Interactive Actions:** Verifies that clicking buttons (e.g., "Reserve", "Save to Wishlist", "Next Photo") fires expected callbacks or updates state.

```tsx
// Example: Component test for Property Card (React Testing Library)
import { render, screen, fireEvent } from '@testing-library/react';
import { PropertyCard } from '@/components/property/PropertyCard';

describe('PropertyCard Component', () => {
  const mockProperty = {
    id: 'prop-123',
    title: 'Luxury Heritage Haveli',
    city: 'Jaipur',
    rankingTier: 'GOLD',
    isGuestFavourite: true,
    ratingOverall: 4.95,
    basePricePaise: 850000n, // ₹8,500
    coverImageUrl: 'https://cdn.experiencestays.com/img1.webp'
  };

  it('renders property title, rating, and formatted INR price', () => {
    render(<PropertyCard property={mockProperty} onWishlistToggle={vi.fn()} />);

    expect(screen.getByRole('heading', { name: /luxury heritage haveli/i })).toBeInTheDocument();
    expect(screen.getByText(/jaipur/i)).toBeInTheDocument();
    expect(screen.getByText(/4\.95/)).toBeInTheDocument();
    expect(screen.getByText(/₹8,500/)).toBeInTheDocument();
    expect(screen.getByText(/guest favourite/i)).toBeInTheDocument();
  });

  it('fires wishlist toggle callback when heart button is pressed', () => {
    const handleWishlist = vi.fn();
    render(<PropertyCard property={mockProperty} onWishlistToggle={handleWishlist} />);

    const wishlistBtn = screen.getByRole('button', { name: /save to wishlist/i });
    fireEvent.click(wishlistBtn);

    expect(handleWishlist).toHaveBeenCalledTimes(1);
    expect(handleWishlist).toHaveBeenCalledWith('prop-123');
  });
});
```

---

## 6. API TESTING

API testing validates backend NestJS endpoints across contract conformance, HTTP status codes, request body validation, authentication guards, and response payload formatting.

### 6.1 Standards for API Testing
* **Test Harness:** `@nestjs/testing` paired with `supertest`.
* **Standard Response Envelope:** All successful responses must return `{ success: true, statusCode: 200|201, data: ..., timestamp }`.
* **Standard Error Envelope:** All error responses must return `{ success: false, statusCode: 4xx|5xx, message: ..., error: ..., timestamp, path: ... }`.
* **Strict DTO Validation (`ValidationPipe`):** Verify that extra unwhitelisted properties are stripped or rejected (`forbidNonWhitelisted: true`) and invalid types trigger HTTP `400 Bad Request`.

### 6.2 Key API Test Scenarios

#### Scenario A: Booking Creation API Endpoint (`POST /api/v1/bookings`)
```typescript
describe('POST /api/v1/bookings (API)', () => {
  it('should reject booking requests with invalid date chronology (HTTP 400)', async () => {
    const invalidPayload = {
      propertyId: '11111111-1111-1111-1111-111111111111',
      checkInDate: '2026-12-10',
      checkOutDate: '2026-12-05', // Earlier than check-in
      adultsCount: 2
    };

    const response = await request(app.getHttpServer())
      .post('/api/v1/bookings')
      .set('Authorization', `Bearer ${validGuestJwt}`)
      .send(invalidPayload)
      .expect(400);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('checkOutDate must be after checkInDate');
  });

  it('should enforce rate limiting on booking attempts (HTTP 429)', async () => {
    const payload = { propertyId: validPropId, checkInDate: '2026-12-01', checkOutDate: '2026-12-03', adultsCount: 1 };

    // Burst 35 rapid requests when rate limit is 30/min
    for (let i = 0; i < 30; i++) {
      await request(app.getHttpServer())
        .post('/api/v1/bookings')
        .set('Authorization', `Bearer ${validGuestJwt}`)
        .send(payload);
    }

    const blockedResponse = await request(app.getHttpServer())
      .post('/api/v1/bookings')
      .set('Authorization', `Bearer ${validGuestJwt}`)
      .send(payload)
      .expect(429);

    expect(blockedResponse.body.message).toContain('ThrottlerException: Too Many Requests');
  });
});
```

---

## 7. AUTHENTICATION & AUTHORIZATION TESTING

Authentication establishes identity; authorization enforces granular permissions. Testing must prove that privilege boundaries cannot be breached via parameter tampering or direct object reference (IDOR).

### 7.1 Authentication Lifecycle Verification
* **User Registration & Login:** Validates Argon2id hashing, email normalization, and E.164 phone formats.
* **OTP Verification (MSG91 Flow):**
  * Validates that submitting the correct 6-digit OTP within 120 seconds consumes the token and returns JWT credentials.
  * Validates that submitting 3 consecutive incorrect OTPs permanently marks the record invalid.
  * Validates that requesting a new OTP within 60 seconds triggers HTTP 429 (cooldown throttle).
* **Dual-Token JWT Security:**
  * Validates that access tokens expire after exactly 15 minutes.
  * Validates that refresh tokens are stored in `HttpOnly; SameSite=Strict; Secure` cookies.
  * Validates that reusing an invalidated refresh token triggers family revocation, terminating all active sessions for that user.

### 7.2 Role & Permission Boundary Matrix Testing

| Role | Permitted Action | Prohibited Action (Must Yield 403 Forbidden) |
|---|---|---|
| **Guest** | Search stays, create booking, message host, leave review for completed stay | Access host property edit screen, access admin metrics, approve payouts |
| **Host** | Update owned listings, block availability, accept reservations, view earnings | Access another host's private bank info, modify platform commission rates |
| **Co-Host** | Perform delegated actions (e.g. upload photos, chat with guests) | View host bank accounts, view host PAN/GSTIN, initiate payout transfers |
| **Super Admin** | Verify properties, inspect audit logs, suspend fraudulent accounts | Cannot execute monetary payouts without secondary admin maker-checker approval |

#### Scenario: Object-Level Authorization (IDOR Prevention Test)
```typescript
describe('PropertyManagementController (Authorization & IDOR)', () => {
  it('should prevent Host A from modifying Host B property (HTTP 403)', async () => {
    const hostA_Token = await generateUserToken({ role: 'HOST', id: 'host-a-uuid' });
    const propertyOfHostB = await createPropertyFixture({ hostId: 'host-b-uuid' });

    const response = await request(app.getHttpServer())
      .put(`/api/v1/properties/${propertyOfHostB.id}`)
      .set('Authorization', `Bearer ${hostA_Token}`)
      .send({ title: 'Hacked Title Attempt' })
      .expect(403);

    expect(response.body.message).toContain('You do not have permission to manage this property');
  });
});
```

---

## 8. DATABASE TESTING

Database tests verify that data integrity, schema constraints, foreign key actions, and concurrency primitives are upheld directly by PostgreSQL.

### 8.1 Constraints & Referential Integrity Verification
* **Check Constraints:** Verify that inserting invalid enums, negative night counts, zero guest capacities, or end dates prior to start dates throws database constraint violation errors (`23514 check_violation`).
* **Foreign Key Actions:** Verify that deleting a user fails with `23503 foreign_key_violation` when active bookings or financial transactions reference that user.
* **Soft Deletion Verification:** Verify that soft-deleted properties or users are excluded from standard explore queries while remaining intact in the database for financial audit joins.

### 8.2 Database Concurrency & Double-Booking Exclusion Testing
Validates that the PostgreSQL `btree_gist` exclusion constraint (`excl_booking_no_overlap`) reliably intercepts concurrent reservation attempts for identical dates.

```typescript
describe('Database Concurrency (Exclusion Constraint)', () => {
  it('should reject overlapping confirmed bookings at the database level', async () => {
    const propertyId = (await createPropertyFixture()).id;
    const checkIn = new Date('2026-11-01');
    const checkOut = new Date('2026-11-05');

    // Insert first confirmed booking
    await prisma.booking.create({
      data: {
        propertyId,
        guestUserId: (await createUserFixture()).id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        stayDaterange: '[2026-11-01, 2026-11-05)',
        status: 'CONFIRMED'
      }
    });

    // Attempt second confirmed booking with overlapping dates: 2026-11-03 to 2026-11-07
    await expect(
      prisma.booking.create({
        data: {
          propertyId,
          guestUserId: (await createUserFixture()).id,
          checkInDate: new Date('2026-11-03'),
          checkOutDate: new Date('2026-11-07'),
          stayDaterange: '[2026-11-03, 2026-11-07)',
          status: 'CONFIRMED'
        }
      })
    ).rejects.toThrow(/excl_booking_no_overlap/);
  });
});
```

---

## 9. END-TO-END (E2E) TESTING

End-to-End (E2E) testing validates complete user journeys through the real application stack (Next.js frontend, NestJS backend, PostgreSQL database, and sandbox payment flows) executed in headless Chromium, Firefox, and WebKit browser sessions.

### 9.1 Standards for E2E Testing
* **Automation Framework:** **Playwright** is the designated, authoritative E2E testing framework for Experience Stays.
* **Test Isolation:** Each test run must create its own isolated user and property fixtures via API seeding helpers, avoiding dependencies on static database states.
* **Resilient Selectors:** Prioritize user-facing accessibility selectors (`page.getByRole()`, `page.getByLabel()`, `page.getByPlaceholder()`). Avoid brittle CSS selectors or XPath.
* **Deterministic Waits:** Never use arbitrary timeouts (`sleep()` or `page.waitForTimeout()`). Always wait for network idle, specific API responses, or DOM visibility (`page.waitForResponse()`, `expect(locator).toBeVisible()`).

### 9.2 Critical E2E User Journeys

#### Journey 1: Guest Search, Reservation & Payment Checkout Flow
```typescript
// tests/e2e/guest-booking-flow.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Guest Booking Journey', () => {
  test('should allow a guest to search, book, pay, and see reservation in Trips', async ({ page }) => {
    // 1. Visit Explore Homepage
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /discover extraordinary stays/i })).toBeVisible();

    // 2. Search for Jaipur stays
    await page.getByPlaceholder(/where are you going/i).fill('Jaipur');
    await page.getByRole('button', { name: /search/i }).click();

    // 3. Select first matching property card
    const firstProperty = page.getByRole('article').first();
    await expect(firstProperty).toBeVisible();
    await firstProperty.click();

    // 4. Select Dates & Guests
    await page.getByLabel(/check-in date/i).fill('2026-12-10');
    await page.getByLabel(/check-out date/i).fill('2026-12-14');
    await page.getByRole('button', { name: /guests/i }).click();
    await page.getByRole('button', { name: /add adult/i }).click(); // 2 adults

    // 5. Review Price Breakdown
    await expect(page.getByText(/total before taxes/i)).toBeVisible();
    await expect(page.getByText(/platform service fee/i)).toBeVisible();

    // 6. Click Reserve & Continue to Checkout
    await page.getByRole('button', { name: /reserve/i }).click();

    // 7. Complete Payment via Sandbox Modal
    await expect(page.getByText(/payment summary/i)).toBeVisible();
    await page.getByRole('button', { name: /pay with razorpay/i }).click();
    
    // Simulate sandbox UPI success in iframe
    const paymentFrame = page.frameLocator('iframe.razorpay-checkout-frame');
    await paymentFrame.getByRole('button', { name: /success/i }).click();

    // 8. Verify Booking Confirmation & Trips Tab
    await expect(page.getByRole('heading', { name: /booking confirmed/i })).toBeVisible();
    const referenceCode = await page.getByTestId('booking-reference').innerText();
    expect(referenceCode).toMatch(/^EXP-2026-\d{4}$/);

    await page.getByRole('link', { name: /trips/i }).click();
    await expect(page.getByText(referenceCode)).toBeVisible();
  });
});
```

#### Journey 2: Host Listing Management & Co-Host Delegation
1. Host logs into dashboard, navigates to "Listings", updates property pricing from ₹5,000 to ₹6,500.
2. Host navigates to "Co-Hosts", enters email of prospective co-host, checks `CAN_MANAGE_CALENDAR` and `CAN_MESSAGE_GUESTS` (leaving `CAN_EDIT_PROPERTY` unchecked).
3. Co-Host logs in, accepts invitation, verifies they can adjust calendar dates but the property title and pricing fields are disabled/read-only.
4. Host clicks "Revoke Access"; Co-Host's active session immediately loses ability to edit the calendar (HTTP 403 upon submission).

---

## 10. REGRESSION TESTING

Regression testing ensures that new feature additions, framework updates, or bug fixes do not silently degrade existing functionality.

### 10.1 Regression Testing Protocols
* **Bug Fix Invariant:** When a production defect is identified (e.g., issue #104: "Extra guest charge applied twice on weekend nights"), a dedicated automated test reproducing the exact failure must be written **before** the code fix is implemented. The test must fail against the unfixed code and pass against the fix.
* **Automated Regression Suite Execution:** A lightweight regression test suite (comprising all unit, API, and smoke component tests) executes on every Pull Request. The full comprehensive regression suite (including all Playwright E2E flows) executes nightly.
* **Test Tagging Strategy:** Tag tests using annotations (`@smoke`, `@regression`, `@financial`, `@critical`) to facilitate targeted execution:
  ```bash
  # Execute only critical financial regression tests
  npx playwright test --grep "@financial"
  ```

---

## 11. NEGATIVE & EDGE CASE TESTING

Negative and edge case testing is mandatory and subject to strict QA inspection. The application must fail safely, securely, and informatively under adversarial or erratic conditions.

### 11.1 Mandatory Negative Scenarios

| Scenario Category | Test Input / Action | Expected System Behavior |
|---|---|---|
| **Input Boundaries** | 0 guests, 100 guests (capacity is 4) | Form displays validation error; API returns HTTP 400; submission blocked |
| **Chronological Inversion** | Check-out date earlier than check-in date | Date picker disables inverted dates; API rejects with HTTP 400 |
| **Duplicate Form Clicks** | Rapid double-click on "Pay Now" or "Confirm Booking" | Idempotency guard absorbs second request; only one transaction created |
| **Network Interruption** | Network drops midway through payment capture | UI shows recoverable timeout modal; polling checks server ledger status |
| **Browser Back Navigation** | User clicks back button after successful payment | Does not resubmit payment; redirects cleanly to existing confirmed booking summary |
| **Rate Limit Throttling** | 10 rapid OTP dispatch requests | First 5 succeed; remaining requests return HTTP 429 with 60s retry header |
| **Expired OTP Verification** | Submitting OTP after 121 seconds | Rejects with message "OTP expired. Please request a new code" |
| **Malicious Media Upload** | Uploading `.exe` renamed to `.png` with invalid headers | Magic-byte inspection detects invalid MIME type; file rejected immediately |
| **Contact Info Redaction** | Sending "call me at 9876543210" in pre-booking chat | Message sanitized/redacted: "call me at [PHONE NUMBER REDACTED]" |
| **Concurrent Booking Race**| 2 users click "Confirm" on same property for same dates | First user succeeds; second user receives HTTP 409 "Dates no longer available" |

---

## 12. RESPONSIVE UI TESTING

In accordance with [UI_Guid.md](file:///d:/experiencestays/UI_Guid.md), Experience Stays must provide an immaculate, native-feeling user experience across desktop, tablet, and mobile devices without horizontal overflow or touch target collisions.

### 12.1 Breakpoint Testing Standards
Testing must verify interfaces against the standard project viewport dimensions:

| Viewport Tier | Viewport Width | Typical Target Device | Key Validation Checks |
|---|---|---|---|
| **Mobile Portrait** | 375px – 430px | iPhone 15, Pixel 8 | Single column cards, bottom navigation bar, 44px touch targets |
| **Tablet Portrait** | 768px – 820px | iPad 10th Gen, Galaxy Tab | 2-column card grid, collapsible filter tray, fluid typography |
| **Desktop / Laptop** | 1280px – 1440px| MacBook Pro, Desktop Monitor | Full sticky map view, 4-column property grid, top header navigation |

### 12.2 Automated Responsive Verification via Playwright
```typescript
test.describe('Responsive Layout Verification', () => {
  const viewports = [
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1280, height: 800 }
  ];

  for (const vp of viewports) {
    test(`should render explore grid without horizontal scrollbar on ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      // Invariant: Document scroll width must exactly equal viewport width (zero horizontal overflow)
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasHorizontalScroll).toBe(false);
    });
  }
});
```

---

## 13. CROSS-BROWSER TESTING

Testing must confirm consistent visual rendering, state management, and API handling across major browser rendering engines.

### 13.1 Supported Browser Matrix
1. **Desktop Browsers:**
   * Google Chrome / Chromium (Blink Engine) — Latest 2 major versions.
   * Mozilla Firefox (Gecko Engine) — Latest 2 major versions.
   * Apple Safari (WebKit Engine) — Latest 2 major versions.
   * Microsoft Edge (Chromium Engine) — Latest 2 major versions.
2. **Mobile Browsers:**
   * Mobile Chrome (Android 13+).
   * Mobile Safari (iOS 16+).

### 13.2 Execution Strategy
Cross-browser verification is automated via Playwright's multi-project configuration:
```typescript
// playwright.config.ts snippet
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  { name: 'mobile-safari', use: { ...devices['iPhone 14'] } }
]
```

---

## 14. ACCESSIBILITY TESTING

Experience Stays mandates **WCAG 2.2 Level AA** compliance across all guest, host, and administrative interfaces.

### 14.1 Key Accessibility Requirements
* **Keyboard Navigability:** All interactive controls (buttons, links, date pickers, modal close triggers) must be accessible via `Tab`, `Enter`, `Space`, and `Escape` keys with clearly visible focus rings.
* **Accessible Contrast:** Text and interactive elements must maintain a minimum contrast ratio of **4.5:1** against backgrounds (3:1 for large text).
* **Semantic HTML & ARIA:** Interactive dialogs, dropdowns, and tabs must declare appropriate ARIA roles (`role="dialog"`, `aria-modal="true"`, `aria-expanded`).
* **Screen Reader Labels:** All icon-only buttons (e.g. wishlist heart, close button, image carousel arrows) must possess explicit `aria-label` or visually hidden screen reader text.

### 14.2 Automated Accessibility Auditing (`@axe-core/playwright`)
```typescript
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Audits (WCAG 2.2 AA)', () => {
  test('property detail page should have zero critical accessibility violations', async ({ page }) => {
    await page.goto('/properties/luxury-heritage-haveli');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
```

---

## 15. PERFORMANCE TESTING

Performance testing validates that Experience Stays maintains sub-second responsiveness, stable memory profiles, and consistent throughput under high concurrent traffic loads.

### 15.1 Proposed Performance Thresholds `[PROPOSED TARGET]`
* **API Response Time (p95):** `< 200 ms` for standard read queries; `< 500 ms` for complex multi-attribute property searches.
* **Booking Creation Response Time (p99):** `< 800 ms` under 50 concurrent requests per second.
* **Core Web Vitals (Frontend):**
  * Largest Contentful Paint (LCP): `< 2.5 seconds` on 4G networks.
  * Interaction to Next Paint (INP): `< 200 milliseconds`.
  * Cumulative Layout Shift (CLS): `< 0.1`.
* **Database Query Latency:** No query on production tables may exceed `100 ms` without triggering a slow query alert in PostgreSQL telemetry.

### 15.2 Load & Stress Testing with k6
Automated load testing is conducted using **k6** scripts simulating realistic user sessions (e.g. 100 concurrent virtual users searching properties, viewing details, and attempting reservations).

```javascript
// tests/performance/search-load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },  // Ramp-up to 50 concurrent virtual users
    { duration: '1m', target: 100 },  // Sustain 100 virtual users
    { duration: '30s', target: 0 }    // Ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'], // 95% of requests must complete under 300ms
    http_req_failed: ['rate<0.01']    // Less than 1% errors permitted
  }
};

export default function () {
  const res = http.get('http://localhost:3000/api/v1/properties/search?city=jaipur&maxGuests=2');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'returned properties': (r) => JSON.parse(r.body).data.length > 0
  });
  sleep(1);
}
```

---

## 16. SECURITY TESTING

Security testing verifies that the application strictly complies with [SECURITY_GUIDELINES.md](file:///d:/experiencestays/SECURITY_GUIDELINES.md) and defends against the OWASP Top 10 vulnerabilities.

### 16.1 Security Verification Requirements
1. **Static Application Security Testing (SAST):** Automated code scanning via Semgrep / SonarQube in CI to detect hardcoded secrets, dangerous regexes, and raw SQL interpolations.
2. **Dynamic Application Security Testing (DAST):** Automated vulnerability scanning using OWASP ZAP targeting staging API endpoints to intercept header misconfigurations, missing CSRF tokens, and insecure cookies.
3. **Software Composition Analysis (SCA):** Automated dependency vulnerability inspection (`npm audit --audit-level=high`) in every CI pipeline build.

### 16.2 Targeted Penetration Testing Scenarios

#### Scenario A: Insecure Direct Object Reference (IDOR) on Host Banking Data
Validates that requesting `/api/v1/hosts/:hostId/bank-details` with an unauthorized user JWT or a Co-Host JWT returns HTTP `403 Forbidden` and redacts all banking payload fields.

#### Scenario B: Input Sanitization & Stored XSS Prevention
Validates that property titles, descriptions, and user profile bios containing `<script>` or `<img src=x onerror=alert(1)>` are sanitized via DOMPurify before storage and HTML rendering.

---

## 17. PAYMENT TESTING

Payment processing is business-critical. Testing must guarantee financial accuracy down to the single integer Paisa, prevent duplicate charges, and strictly isolate sandbox credentials from production environments.

### 17.1 Mandatory Payment Testing Rules
* **Sandbox Exclusivity:** All testing must execute against Razorpay sandbox mode (`rzp_test_*` credentials). Live production credentials MUST NEVER be used in automated tests or local development.
* **Integer Currency Invariant:** All amounts must be verified as integer Paise (`BIGINT`). Test assertions verifying `₹4,999.00` must assert `499900n`.
* **Zero Frontend Trust:** Frontend success callbacks (e.g. `handler(response)`) are treated solely as UI feedback cues. A booking transitions to `CONFIRMED` **only** upon backend verification of the server-to-server Razorpay webhook or direct gateway status API.
* **Webhook Signature Verification:** Tests must verify that incoming webhook requests with invalid or tampered HMAC-SHA256 signatures are rejected immediately with HTTP `401 Unauthorized`.
* **Idempotent Webhook Replays:** Tests must verify that receiving duplicate webhook payloads for the same payment event (`event_id`) processes the financial credit exactly once without generating duplicate ledger entries.

```typescript
describe('RazorpayWebhookHandler (Payment Testing)', () => {
  it('should accept and process a valid signed payment.captured webhook', async () => {
    const rawPayload = JSON.stringify({
      event: 'payment.captured',
      payload: { payment: { entity: { id: 'pay_test123', order_id: 'order_test123', amount: 500000 } } }
    });

    const validSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(rawPayload)
      .digest('hex');

    const response = await request(app.getHttpServer())
      .post('/api/v1/payments/webhook')
      .set('x-razorpay-signature', validSignature)
      .send(rawPayload)
      .expect(200);

    expect(response.body.received).toBe(true);
  });

  it('should reject tampered webhook signatures (HTTP 401)', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/payments/webhook')
      .set('x-razorpay-signature', 'invalid_tampered_signature_hex')
      .send({ event: 'payment.captured' })
      .expect(401);
  });
});
```

---

## 18. BOOKING & MARKETPLACE WORKFLOW TESTING

Booking workflow tests validate the end-to-end operational rules governing reservations, host payouts, calendar blocks, and dispute holds.

### 18.1 Concurrency & Double-Booking Stress Testing
To guarantee that two guests attempting to book the identical property for overlapping dates cannot both succeed, concurrency stress tests execute parallel asynchronous requests:

```typescript
describe('Concurrent Booking Race Condition Test', () => {
  it('should allow only one successful confirmation when two guests book overlapping dates simultaneously', async () => {
    const property = await createPropertyFixture({ basePricePaise: 400000n });
    const guestA_Token = await generateUserToken({ role: 'GUEST' });
    const guestB_Token = await generateUserToken({ role: 'GUEST' });

    const bookingPayload = {
      propertyId: property.id,
      checkInDate: '2026-12-20',
      checkOutDate: '2026-12-25',
      adultsCount: 2
    };

    // Dispatch two simultaneous reservation requests
    const [responseA, responseB] = await Promise.all([
      request(app.getHttpServer()).post('/api/v1/bookings').set('Authorization', `Bearer ${guestA_Token}`).send(bookingPayload),
      request(app.getHttpServer()).post('/api/v1/bookings').set('Authorization', `Bearer ${guestB_Token}`).send(bookingPayload)
    ]);

    const statuses = [responseA.status, responseB.status];
    
    // Exactly one request must succeed (HTTP 201), and the other must be rejected (HTTP 409 Conflict)
    expect(statuses).toContain(201);
    expect(statuses).toContain(409);

    // Verify only 1 reservation exists in database for this date window
    const confirmedCount = await prisma.booking.count({
      where: { propertyId: property.id, status: 'CONFIRMED' }
    });
    expect(confirmedCount).toBe(1);
  });
});
```

### 18.2 Core Marketplace Business Rules Verification
* **Rule BR-01 (Duration Hard Cap):** Reservations exceeding 30 nights must be rejected with HTTP 400 (`"Short-stay bookings cannot exceed 30 nights"`).
* **Rule BR-03 (Checkout-Date Host Payout):** Payout records must specify `scheduled_payout_date = check_out_date`.
* **Rule BR-04 (Dispute Payout Freeze):** Logging an unresolved dispute against a booking prior to checkout date must lock the payout status to `ON_HOLD`.

---

## 19. TEST DATA MANAGEMENT

Test data management guarantees that tests run in clean, reproducible, and isolated environments without data leakage or inter-test coupling.

### 19.1 Standards for Test Data
* **Zero Production Data Usage:** Real user profiles, phone numbers, email addresses, government IDs, and payment credentials MUST NEVER be imported into development or test databases.
* **Deterministic Test Factories:** Use structured factory libraries (e.g. `@faker-js/faker` combined with Prisma client helpers) to generate test fixtures dynamically with predictable overrides:
  ```typescript
  // tests/factories/property.factory.ts
  export async function createPropertyFixture(overrides: Partial<Prisma.PropertyCreateInput> = {}) {
    return prisma.property.create({
      data: {
        title: overrides.title ?? 'Sample Luxury Villa',
        slug: overrides.slug ?? `sample-villa-${Date.now()}`,
        description: 'Clean test property description',
        basePricePaise: overrides.basePricePaise ?? 500000n,
        maxGuests: overrides.maxGuests ?? 4,
        status: overrides.status ?? 'PUBLISHED',
        ...overrides
      }
    });
  }
  ```
* **Automated Ephemeral Cleanup:** Test suites running against local or containerized databases must truncate or cascade-delete created test rows during `afterEach` or `afterAll` hooks, preventing test database bloat.

---

## 20. TEST ENVIRONMENT MANAGEMENT

Experience Stays maintains strict isolation between operational runtime environments.

### 20.1 Environment Classification Matrix

| Environment | Purpose | Database | External APIs | Permitted Tests |
|---|---|---|---|---|
| **Local Development** | Rapid feature authoring | Local Docker PostgreSQL / Redis | Mocked / Local stubs | Unit, Component, local API |
| **Testing / CI** | Automated PR gates | Ephemeral Docker container | Mocked / HTTP Interception | Unit, Component, API, Integration, SAST |
| **Staging** | Production mirror / UAT | Dedicated staging VPS DB | Vendor Sandbox (Razorpay, MSG91) | Full E2E, Regression, Load, DAST |
| **Production** | Live consumer traffic | Production KVM VPS DB | Live Production Gateways | Synthetic Health Checks only (NO destructive tests) |

* **Zero Secret Leakage:** Production database credentials and encryption keys MUST NEVER exist in local `.env` files or CI runners. Testing environments utilize isolated test keys declared in CI pipeline secrets.

---

## 21. TEST AUTOMATION & CI/CD

Automated quality gates are enforced on every Git commit, Pull Request, and scheduled branch merge.

### 21.1 Continuous Integration Pipeline Stages
Every Pull Request must pass the following linear quality pipeline before merge authorization:

```mermaid
flowchart LR
    A[Lint & Format Check] --> B[TypeScript Typecheck]
    B --> C[Unit & Component Tests]
    C --> D[Prisma Schema Migration Test]
    D --> E[API & Integration Tests]
    E --> F[Security & Dependency Scan]
    F --> G[Smoke Playwright E2E Tests]
    G --> H[Pull Request Merge Approved]
```

1. **Lint & Code Style:** `eslint` and `prettier` execution.
2. **Type Checking:** `tsc --noEmit` on both Next.js and NestJS workspaces.
3. **Unit & Component Testing:** Fast Vitest/Jest suite with coverage validation.
4. **Database Migration Integrity:** Verifies `npx prisma migrate status` against an ephemeral test container.
5. **API & Integration Tests:** Supertest suite evaluating endpoints and guards.
6. **Security Audit:** `npm audit --audit-level=high` and Semgrep static analysis.
7. **Smoke E2E Verification:** Core Playwright user journeys in headless mode.

* **Strict Policy:** Pipeline failures CANNOT be bypassed. Skipping tests via `--no-verify` or commenting out failing assertions to force green status is a gross protocol violation.

---

## 22. BUG REPORTING & DEFECT MANAGEMENT

When defects are discovered during automated testing or exploratory QA, they must be documented using a structured defect report to facilitate rapid reproduction and root cause resolution.

### 22.1 Standard Defect Report Template
```markdown
### [BUG] Clear, Concise Title (e.g. Booking total excludes cleaning fee on mobile checkout)

**Severity:** Critical | High | Medium | Low  
**Priority:** P1 (Immediate) | P2 (High) | P3 (Normal) | P4 (Low)  
**Environment:** Staging / Local / Mobile Safari iOS 17  
**Reporter:** Name / Role  

#### Steps to Reproduce:
1. Log in as a registered Guest.
2. Navigate to `/properties/luxury-haveli-jaipur`.
3. Select dates 2026-11-10 to 2026-11-12.
4. Click "Reserve" on mobile viewport (375px width).
5. Inspect the "Price Breakdown" summary table.

#### Expected Result:
Gross total must equal accommodation subtotal + cleaning fee (₹1,000) + service fee + GST.

#### Actual Result:
Cleaning fee row displays ₹0 and gross total is undercharged by ₹1,000.

#### Error Logs / Screenshots:
[Attach browser console logs, network response JSON, or screenshot]

#### Suspected Root Cause:
Mobile summary component props omitted `cleaningFeePaise` in calculateBookingTotal call.
```

### 22.2 Severity vs Priority Classification

| Severity Level | Definition | Typical Resolution SLA |
|---|---|---|
| **Critical** | Payment failure, security vulnerability, data loss, booking double-booking | P1: Immediate hotfix within 4 hours |
| **High** | Core feature broken (e.g. search returns 500 error, host cannot upload photos) | P2: Resolved within 24 hours |
| **Medium** | Secondary feature failure (e.g. wishlist filter bug, notification email delayed) | P3: Addressed in current sprint |
| **Low** | Minor visual defect, cosmetic alignment issue, typo in help modal | P4: Backlog / next sprint polish |

---

## 23. TEST COVERAGE & QUALITY STANDARDS

Coverage metrics provide structural visibility into code execution paths. However, high coverage percentages alone do not guarantee quality; meaningful behavioral assertions are paramount.

### 23.1 Proposed Code Coverage Thresholds `[PROPOSED TARGET]`
* **Financial & Pricing Engine (`src/pricing/`, `src/payments/`):** Minimum **95%** statement and branch coverage.
* **Authentication & Authorization Guards (`src/auth/`, `src/rbac/`):** Minimum **90%** branch coverage.
* **Core Domain Services & Repositories (`src/modules/*/services`):** Minimum **85%** branch coverage.
* **UI Components & Pages (`components/`, `pages/`):** Minimum **75%** branch coverage.
* **Overall Monorepo Target:** Minimum **80%** aggregate test coverage.

### 23.2 Elimination of Flaky Tests
A test that fails intermittently without code changes (a flaky test) erodes confidence in the CI pipeline:
* **Root Causes:** Unhandled async promises, race conditions in DOM rendering, hardcoded timeouts (`sleep`), or shared database state across concurrent tests.
* **Protocol:** Any test identified as flaky must be immediately quarantined in a dedicated `@flaky` test suite and repaired or replaced within 48 hours.

---

## 24. TEST DOCUMENTATION

All testing artifacts, test execution histories, and known limitations must be documented and maintained alongside the codebase.

### 24.1 Test Documentation Artifacts
1. **Test Plans:** Maintained in project repositories under `/docs/qa/test-plans/` for major feature releases.
2. **Traceability Matrix:** Maps requirements from [PRD.md](file:///d:/experiencestays/PRD.md) to specific unit, API, and E2E automated test suites.
3. **Release Test Sign-Off Notes:** Summary report signed by QA and engineering leads prior to staging-to-production promotion.

---

## 25. AI AGENT SPECIFIC TESTING RULES

Autonomous AI coding agents (Antigravity, Cursor, Windsurf) operating on the Experience Stays codebase are bound by the following mandatory operational directives:

### 25.1 The 22 Mandatory Directives for AI Agents
1. **Inspect Before Modifying:** Always inspect existing tests and testing conventions before writing or modifying any application code.
2. **Co-Deliver Tests:** Write or update relevant automated tests in the same turn or commit as new feature code.
3. **No Unilateral Test Deletion:** Never delete, disable, or comment out existing tests without documented, explicit user approval.
4. **Never Weaken Assertions:** Never alter legitimate assertions (e.g. changing `expect(total).toBe(1500)` to `expect(total).toBe(1000)`) merely to force a broken build to turn green.
5. **Investigate Root Causes:** When a test fails, diagnose the flaw in the production implementation rather than assuming the test is wrong.
6. **Test Negative Scenarios:** Always write negative test cases and boundary conditions alongside happy path tests.
7. **No Mocking as Proof:** Never claim an integration works based solely on a mocked unit test. Clearly differentiate mock-verified logic from real network/database verifications.
8. **Verify Database Integrity:** Run migration tests and verify foreign key and check constraints after altering database entities.
9. **Real Browser UI Verification:** Perform visual and DOM validation in an actual browser session after making significant frontend changes.
10. **Check Browser Console:** Inspect browser console output and verify zero unhandled exceptions, hydration errors, or failed network requests.
11. **Regression Testing:** Run related existing test suites to confirm that modifications did not break downstream features.
12. **Execute Before Reporting:** Always execute test runner commands and observe exit codes before claiming tests have passed.
13. **Report Incomplete Tests:** Honestly report any untested paths, environmental limitations, or skipped tests.
14. **Zero Fabrication:** Never fabricate test output, fake assertion summaries, or simulate passing results.
15. **Never Use Production Data:** Never connect to or execute automated tests against live production databases.
16. **Preserve Code Coverage:** Ensure new code meets or exceeds existing project coverage thresholds.
17. **Integer Currency Rule:** Always formulate financial test assertions in integer Paise (`BIGINT`), never floating-point rupees.
18. **Verify Co-Host Redactions:** Ensure any test modifying Co-Host views verifies that host bank and tax details remain completely redacted.
19. **Test Idempotency:** Ensure payment and reservation API tests evaluate idempotency key absorption.
20. **Isolate Test State:** Ensure tests clean up created database records and do not leave orphaned test artifacts.
21. **Report Environment Blocks:** If required external CLI tools (e.g. Docker, Playwright browsers) are not installed on the system, state the limitation clearly rather than inventing results.
22. **Ask for Clarification:** When business rules or edge case expectations are ambiguous, pause and prompt the user for clarification.

### 25.2 AI Agent Change Protocol
* **Phase 1 (Pre-Implementation):**
  1. Read relevant specs in `PRD.md`, `TECH_STACK.md`, `CODING_STANDARD.md`, `SECURITY_GUIDELINES.md`, and `Database_Schema.md`.
  2. Locate existing test files in `tests/` or alongside the target component/service.
  3. Formulate testing criteria covering happy path, negative path, and boundary conditions.
* **Phase 2 (Post-Implementation):**
  1. Author unit tests for new domain functions and DTO validations.
  2. Author API / component tests for interface controllers or UI components.
  3. Execute `npm test` or specific test runner commands.
  4. Execute `npm run build` and `tsc --noEmit` to confirm zero type errors.
  5. Document testing results, coverage impact, and any observed edge cases.

---

## 26. DEFINITION OF TESTING COMPLETION

A user story, feature branch, or bug fix can ONLY be declared "Tested & Complete" when the following quality criteria are met:

### Quality Sign-Off Checklist
- [ ] **Functional Requirements Verified:** Implementation matches the specified requirements in PRD.md.
- [ ] **Unit Tests Passing:** All new and existing unit tests pass with zero errors.
- [ ] **Integration & API Tests Passing:** Endpoints return valid HTTP status codes and strict schema envelopes.
- [ ] **Negative & Edge Cases Verified:** Tested with invalid inputs, boundary dates, null values, and concurrent actions.
- [ ] **Security & Authorization Verified:** RBAC guards tested; IDOR vulnerabilities prevented; PII redacted.
- [ ] **Database Integrity Confirmed:** Migrations execute without data corruption; exclusion constraints verified.
- [ ] **Responsive & Accessible UI:** Verified on mobile (375px), tablet (768px), and desktop (1280px) viewports with zero horizontal overflow; WCAG 2.2 AA compliant.
- [ ] **Clean Console & Logs:** Zero unhandled promise rejections, React hydration mismatches, or error traces.
- [ ] **Static Analysis Clean:** TypeScript type checks pass (`tsc --noEmit`); ESLint and Prettier pass.
- [ ] **No Skipped or Broken Tests:** Zero unexplained skipped tests (`test.skip`) or commented-out assertions.

---

## 27. TESTING TOOLS & FRAMEWORKS

The following testing frameworks are established as the official, authoritative testing stack for Experience Stays:

| Layer / Purpose | Recommended Framework | Execution Target | Configuration Standard |
|---|---|---|---|
| **Unit & Component Testing (Frontend)** | **Vitest** + **React Testing Library** | Next.js Components & Hooks | Fast JSDOM environment with `@testing-library/react` |
| **Unit & Service Testing (Backend)** | **Jest** or **Vitest** | NestJS Services, Repositories, Domain Engines | Isolated Node.js runner with TS-Jest / Vitest |
| **API & Controller Testing** | **Supertest** + `@nestjs/testing` | NestJS HTTP Controllers & DTOs | Real in-memory HTTP server instance |
| **End-to-End (E2E) Testing** | **Playwright** | Complete user browser workflows | Headless Chromium, Firefox, WebKit multi-device runs |
| **Database Container Isolation** | **Testcontainers** (PostgreSQL 16) | Database integration & migration runs | Ephemeral Docker containers instantiated per test run |
| **Load & Concurrency Testing** | **k6** | API endpoints & reservation locks | Multi-VU load scripts with p95/p99 latency thresholds |
| **Accessibility Auditing** | **axe-core** (`@axe-core/playwright`) | Rendered Next.js page views | Automated WCAG 2.2 AA violation scans |
| **Static Security Scanning** | **Semgrep** & `npm audit` | Full Monorepo source code | Automated static analysis & dependency checking |

---

## 28. ADDITIONAL PROJECT-SPECIFIC TESTING REQUIREMENTS

The following domain-specific testing requirements are mandatory across core Experience Stays functional modules:

### Section A: Explore & Discovery Testing
* **Recently Viewed Properties:** Verify that viewing a property appends it to `recently_viewed_items` and accurately populates the explore carousel in descending chronological order.
* **Geographical Filtering:** Verify that clicking destination pills (e.g. "Homes in Jaipur", "Popular Homes in Jodhpur", "Stay in North Goa") filters listings strictly by the selected city ID and displays correct price markers.
* **Guest Favourite & Tier Badges:** Verify that properties with `is_guest_favourite = true` display the distinct Guest Favourite badge and properties with `ranking_tier = 'GOLD'` render the Gold verified ribbon.
* **Empty Results Gracefulness:** Verify that filtering by dates where no inventory exists renders an informative empty state with suggestions to expand the date range or clear filters.

### Section B: Property & Listing Testing
* **Listing Lifecycle States:** Test transitions across `DRAFT` -> `UNDER_REVIEW` -> `PUBLISHED` -> `PAUSED` -> `BANNED`. Verify that non-published listings are invisible in public explore queries.
* **Capacity & Amenities:** Test that property creation rejects zero max guests, negative bedrooms, or missing cover images.
* **Ownership Verification:** Verify that only the verified property Host (or a Co-Host with `CAN_EDIT_PROPERTY`) can modify title, description, or house rules.

### Section C: Wishlist Testing
* **Wishlist Creation & Item Addition:** Test that clicking the heart icon on a property card immediately adds it to the guest's default or chosen wishlist.
* **Duplicate Prevention:** Verify that attempting to add an already saved property does not create duplicate entries in `wishlist_items` (enforced via database unique constraint).
* **Privacy Isolation:** Verify that Wishlist A created by Guest 1 cannot be inspected or modified by Guest 2.

### Section D: Trips & Map Testing
* **Map Coordinate Binding:** Test that properties without valid coordinates (`latitude = null`) do not crash the interactive map and log a diagnostic warning.
* **Map Viewport Bounding Box:** Verify that panning or zooming the map triggers a debounced bounding-box API fetch returning only properties within the visible coordinates.
* **Price Marker Click Action:** Verify that clicking a map price marker highlights and centers the corresponding property card in the listing drawer.

### Section E: Messaging & Booking Requests
* **Structured Context Binding:** Verify that conversations are strictly linked to a valid property and booking context.
* **Pre-Booking Contact Info Redaction:** Test that regex filters detect and redact phone numbers, email addresses, and external URLs sent prior to confirmed booking to prevent off-platform bypass.
* **Co-Host Access Delegation:** Verify that Co-Hosts with `CAN_MESSAGE_GUESTS` can view and reply to guest inquiries, but lose access immediately when revoked.

### Section F: Profile & Account Testing
* **Profile Data Updates:** Test updating legal name, avatar URL, bio, and preferred language.
* **Session Invalidation on Password Change:** Verify that changing the password immediately invalidates all other active user sessions across devices.
* **Sensitive Data Redaction:** Verify that user profile API responses never return password hashes, raw OTPs, or internal audit metadata.

### Section G: Media & File Upload Testing
* **Magic-Byte MIME Verification:** Verify that file uploads inspect binary magic bytes (e.g. `\xFF\xD8\xFF` for JPEG, `\x89\x50\x4E\x47` for PNG) and immediately reject disguised executable payloads.
* **Sharp Image Optimization:** Verify that uploaded images are automatically re-encoded, stripped of EXIF metadata, and converted to modern WebP format.
* **Size Boundary Enforcement:** Verify that image files exceeding 10MB or non-image documents are rejected with HTTP 400.

### Section H: OTP & Third-Party Integration Testing
* **CSPRNG 6-Digit Generation:** Verify that dispatched OTPs are exactly 6 numeric digits generated using cryptographic pseudo-random number generators (`crypto.randomInt`).
* **TTL Expiration:** Verify that OTPs expire after exactly 120 seconds.
* **Max Attempts & Lockout:** Verify that 3 failed submission attempts permanently lock the OTP.
* **Throttling & Cooldown:** Verify that a minimum of 60 seconds is enforced between successive OTP dispatch requests.
* **Provider Degradation:** Test application resilience when the MSG91 SMS gateway returns HTTP 500 or times out, ensuring users receive clear retry guidance without application crashes.
