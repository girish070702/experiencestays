# EXPERIENCE STAYS — CODING STANDARDS & SOFTWARE ENGINEERING SPECIFICATION

**Document Name:** Comprehensive Coding Standards & Software Engineering Specification  
**File Identifier:** CODING_STANDARD.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Roles:** AI Coding Agents, Full-Stack Engineers, Backend Developers, Frontend Engineers, Code Reviewers, Technical Leads  
**Document Status:** MANDATORY OPERATIONAL RULEBOOK — STRICTLY ENFORCEABLE  
**Author Baseline:** Principal Software Engineer, Senior Full-Stack Developer, Code Quality Specialist, Standards Architect (7+ Years Production Experience)  

---

## TABLE OF CONTENTS

1. [Project Technology Context](#1-project-technology-context)
2. [General Coding Principles](#2-general-coding-principles)
3. [Naming Conventions](#3-naming-conventions)
4. [Code Structure and Organisation](#4-code-structure-and-organisation)
5. [File Size and Code Modularity Policy](#5-file-size-and-code-modularity-policy)
6. [Professional File and Folder Naming](#6-professional-file-and-folder-naming)
7. [Repository Organisation and Project Structure Standards](#7-repository-organisation-and-project-structure-standards)
8. [Component Development Standards](#8-component-development-standards)
9. [Function and Method Standards](#9-function-and-method-standards)
10. [TypeScript and Type Safety](#10-typescript-and-type-safety)
11. [Comments and Code Documentation Policy](#11-comments-and-code-documentation-policy)
12. [Backend Coding Standards — NestJS](#12-backend-coding-standards--nestjs)
13. [Frontend Coding Standards — Next.js](#13-frontend-coding-standards--nextjs)
14. [Database Coding Standards — PostgreSQL and Prisma](#14-database-coding-standards--postgresql-and-prisma)
15. [API Development Standards](#15-api-development-standards)
16. [Error Handling and Logging](#16-error-handling-and-logging)
17. [Security Coding Standards](#17-security-coding-standards)
18. [Performance and Optimisation Standards](#18-performance-and-optimisation-standards)
19. [Code Reusability and DRY Principles](#19-code-reusability-and-dry-principles)
20. [State Management Standards](#20-state-management-standards)
21. [Dependency and Third-Party Package Management](#21-dependency-and-third-party-package-management)
22. [Testing Standards](#22-testing-standards)
23. [Temporary Scripts, Test Files and Project Cleanup](#23-temporary-scripts-test-files-and-project-cleanup)
24. [Comments, Debugging and Cleanup Before Completion](#24-comments-debugging-and-cleanup-before-completion)
25. [Git and Version Control Standards](#25-git-and-version-control-standards)
26. [Refactoring Standards](#26-refactoring-standards)
27. [AI Agent Specific Development Rules](#27-ai-agent-specific-development-rules)
28. [Financial and Booking Logic Standards](#28-financial-and-booking-logic-standards)
29. [External Integration Standards](#29-external-integration-standards)
30. [Configuration and Environment Management](#30-configuration-and-environment-management)
31. [Accessibility and Frontend Quality](#31-accessibility-and-frontend-quality)
32. [Build, Lint and Quality Checks](#32-build-lint-and-quality-checks)
33. [Documentation and Maintainability](#33-documentation-and-maintainability)
34. [Final Code Review Checklist](#34-final-code-review-checklist)
35. [Final Engineering Principles](#35-final-engineering-principles)
36. [Operational Governance & Rulebook Enforcement](#36-operational-governance--rulebook-enforcement)

---

## 1. PROJECT TECHNOLOGY CONTEXT

Experience Stays is a high-volume, multi-vertical hospitality, property management, and residential rental marketplace. All development must strictly adhere to the confirmed production technology stack:

* **Frontend Framework:** Next.js 14.2.x LTS (App Router architecture, React 18.3.x LTS, TypeScript 5.4+)
* **Backend Framework:** NestJS 10.3.x+ LTS on Node.js 20.x LTS (Express HTTP adapter, TypeScript 5.4+)
* **Primary Database:** PostgreSQL 16.x LTS with PostGIS 3.4+ and pgcrypto extensions
* **Object-Relational Mapping (ORM):** Prisma ORM (v5.x / v6.x) with declarative migrations
* **Hosting Environment:** Hostinger Linux KVM VPS (Ubuntu 24.04 LTS, Nginx, Docker Compose, Redis 7)
* **Communications & External Services:** MSG91 (DLT SMS & SendOTP), WhatsApp Business Cloud API, Google Maps Platform, Resend Email, Razorpay Gateway (Route & RazorpayX payouts)

### 1.1 Strict Tech Stack Invariance
* Developers and AI agents **MUST NOT** introduce alternative web frameworks, databases, or runtime environments (e.g., Express standalone, Fastify, MongoDB, TypeORM, MySQL, AWS DynamoDB) without formal stakeholder sign-off.
* Code must be engineered with architectural readiness for all three business verticals:
  1. *Vertical 1 (Active Phase 1 Scope):* Short-Stay Marketplace & Property Management (1–30 night duration cap, 10% commission, checkout-date payouts).
  2. *Vertical 2 (Future Phase 2 Scope):* OTA / Channel Manager (External two-way reservation & rate synchronization).
  3. *Vertical 3 (Future Phase 3 Scope):* Long-Term Rental Marketplace (Mandatory 11-month minimum lease term).

---

## 2. GENERAL CODING PRINCIPLES

Every line of code written in the Experience Stays repository must exhibit enterprise-grade clarity, modularity, security, and testability.

### 2.1 The Core Engineering Mandates
1. **Readability Over Cleverness:** Write code that is straightforward to read and understand. Avoid arcane one-liners, deeply nested ternary expressions, or obscure language tricks that require mental gymnastics.
2. **Single Responsibility Principle (SRP):** Every function, class, service, and React component MUST have exactly one well-defined responsibility.
3. **Explicit Over Implicit:** Prefer explicit variable declarations, return types, and parameter names. Never rely on implicit type coercion or hidden side effects.
4. **Zero Dead Code Standard:** Unused functions, commented-out legacy code blocks, dead variables, orphaned interfaces, and unused imports MUST be completely deleted before submitting code.
5. **Preservation of Working Functionality:** Never break existing working features or tests when introducing new capabilities. If refactoring is required, verify that existing test suites continue to pass.
6. **No "Temporary" Shortcuts:** A "temporary hack" or "TODO: fix later" frequently becomes permanent technical debt. Implement the correct, secure solution the first time.
7. **Empathetic Engineering:** Write code with the assumption that the next engineer maintaining it is a colleague who joined the team today. Code must be self-explanatory.

---

## 3. NAMING CONVENTIONS

Naming is a primary communication tool in software engineering. Names MUST be descriptive, unambiguous, and adhere strictly to standard casing conventions across both frontend and backend layers.

### 3.1 Casing Standards Matrix
| Identifier Category | Casing Convention | Code Example | Anti-Pattern to Avoid |
| :--- | :--- | :--- | :--- |
| **Variables & Properties** | `camelCase` | `totalBookingAmountInPaise` | `total_amount`, `TotalAmount`, `x` |
| **Functions & Methods** | `camelCase` (Verb-first) | `calculateHostPayoutNet()` | `calc()`, `payoutData()`, `process()` |
| **Classes & Services** | `PascalCase` | `BookingSettlementService` | `booking_settlement`, `bookingService` |
| **React Components** | `PascalCase` | `PropertyCardGallery` | `propertyCard`, `property-gallery` |
| **TypeScript Types & Interfaces**| `PascalCase` | `PriceQuoteBreakdown` | `price_quote`, `IPriceQuote` (No 'I' prefix) |
| **Enums & Enum Members** | `PascalCase` / `UPPER_SNAKE`| `BookingStatus.PENDING_PAYMENT` | `bookingStatus.pending` |
| **Database Tables & Columns** | `snake_case` (in SQL/Postgres)| `booking_reference_code` | `bookingReferenceCode`, `tbl_booking` |
| **Filenames (Typescript/Code)**| `kebab-case.extension` | `booking-price-calculator.ts` | `BookingCalculator.ts`, `calcHelper.ts` |
| **Filenames (React Components)**| `kebab-case.tsx` (or `PascalCase`) | `property-card-gallery.tsx` | `cardGallery.tsx`, `component.tsx` |
| **Environment Variables** | `UPPER_SNAKE_CASE` | `RAZORPAY_KEY_SECRET` | `razorpayKeySecret`, `Razorpay_Secret` |

### 3.2 Variable Naming Rules
* Variables storing Boolean values MUST use an interrogative prefix: `is`, `has`, `can`, `should`.
  ```typescript
  // GOOD
  const isInstantBookingEligible = true;
  const hasActiveDispute = false;
  const canManageCalendar = coHostPermissions.canManageCalendar;

  // BAD
  const instant = true;
  const dispute = false;
  const calendarFlag = true;
  ```
* Monetary variables MUST explicitly state their currency unit. Because Experience Stays models all financials in integer Indian Paise, append `InPaise` to monetary variables:
  ```typescript
  // GOOD
  const roomTariffInPaise = 3000000; // ₹30,000.00
  const platformCommissionInPaise = 300000; // ₹3,000.00

  // BAD
  const price = 30000;
  const commission = 3000;
  ```
* Date variables MUST indicate whether they represent a timestamp, start, or cutoff:
  ```typescript
  // GOOD
  const checkInDate = new Date('2026-12-15');
  const quoteExpiresAtTimestamp = 1735123200000;

  // BAD
  const d = new Date();
  const expires = 1735123200000;
  ```

### 3.3 Function Naming Rules
* Function names MUST begin with a descriptive, active verb that reflects the actual operation:
  ```typescript
  // GOOD
  async function validateUnitAvailability(): Promise<boolean> {}
  function formatPaiseToDisplayCurrency(amountInPaise: number): string {}
  async function initiateCheckoutDatePayout(): Promise<PayoutResult> {}

  // BAD
  function check() {}
  function data() {}
  function doPayout() {}
  function handleStuff() {}
  ```

---

## 4. CODE STRUCTURE AND ORGANISATION

Every file in the repository must occupy a logical home in the architecture. Unorganized files, circular dependencies, and tangled imports destroy codebase maintainability.

### 4.1 Separation of Concerns (SoC)
* **Controllers:** Strictly handle HTTP request routing, input DTO extraction, calling the appropriate domain service, and returning standardized HTTP response envelopes. **Controllers MUST NEVER contain SQL queries, Prisma calls, or complex business calculations.**
* **Services / Use-Cases:** Contain the authoritative business logic, domain validations, orchestration of database transactions, and dispatching of background jobs.
* **Repositories / Data Access:** Dedicated data persistence calls (via Prisma Client).
* **DTOs & Schemas:** Define the strict shape of incoming network payloads and validate them before controllers execute.

### 4.2 Import Ordering Standards
Imports within every file MUST be grouped logically and separated by a single blank line, organized from outermost to innermost:
```typescript
// 1. Node.js built-in modules
import * as path from 'path';
import * as crypto from 'crypto';

// 2. External third-party packages (NestJS, React, Prisma, Zod)
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

// 3. Internal shared libraries & cross-package contracts
import { PriceQuote, BookingStatus } from '@experience-stays/types';
import { formatPaiseToDisplayCurrency } from '@experience-stays/utils';

// 4. Local module imports (Services, DTOs, Entities, Constants)
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingCalculationService } from './booking-calculation.service';
```
* **No Relative Path Traversal Beyond 2 Levels:** Avoid `../../../..` import chains. Use configured TypeScript path aliases (`@experience-stays/...` or `@/modules/...`).

---

## 5. FILE SIZE AND CODE MODULARITY POLICY

To maintain readability and prevent the emergence of unmaintainable "God Objects", Experience Stays strictly regulates file sizes across the entire codebase.

### 5.1 Enforceable File Length Thresholds
* **Target File Size (Preferred):** **100 to 300 lines of code.** This represents the sweet spot of cohesive, focused responsibility.
* **Review Threshold (Soft Cap):** **500 lines of code.** Any file exceeding 500 lines MUST be reviewed during pull requests for meaningful architectural separation.
* **Hard Refactoring Ceiling:** **800 lines of code.** Files approaching or exceeding 800 lines MUST be split into cohesive sub-modules unless covered by an explicit documented exception.
* **Prohibited Standard:** Creating 1,000 to 1,500+ line monolithic files simply because it is convenient is a **critical defect** that will block pull request approval.

```
+--------------------------------------------------------------------------------------------------+
|                                    FILE MODULARITY GUIDELINE                                     |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   0 to 300 Lines    |  OPTIMAL: Cohesive, readable, testable (Target zone)                       |
|   300 to 500 Lines  |  ACCEPTABLE: Slightly complex service; monitor for growth                  |
|   500 to 800 Lines  |  WARNING: Requires PR justification; identify sub-service extraction      |
|   800+ Lines        |  VIOLATION: Must be decomposed into smaller units                          |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 5.2 Legitimate Exceptions to File Length Thresholds
The following specific file types are exempted from the 800-line limit, as artificial splitting damages readability or external tool contracts:
1. **Prisma Schema (`schema.prisma`):** The unified relational data model naturally spans multiple models.
2. **Database Migration SQL Files (`migration.sql`):** Auto-generated by Prisma Migrate; must not be manually chopped up.
3. **OpenAPI / Swagger Generation Definitions:** Auto-generated contract schemas.
4. **Comprehensive Test Suites:** An extensive integration test file testing 30 edge cases for booking checkout may legitimately reach 600–700 lines to preserve scenario narrative.

### 5.3 Intelligent Splitting vs. Artificial Fragmentation
* **Do NOT split code artificially:** Never create one-line files or split a cohesive 80-line function into 5 disjointed files merely to lower line counts.
* **Split by Responsibility:** Extract cohesive sub-domains:
  * Extract DTO definitions into `./dto/<action>.dto.ts`
  * Extract complex mathematical pricing out of `booking.service.ts` into `booking-price-calculator.ts`
  * Extract custom database queries into query helper services.

---

## 6. PROFESSIONAL FILE AND FOLDER NAMING

File and folder names must communicate their exact purpose without requiring an engineer or AI agent to open the file.

### 6.1 Naming Pattern Catalog
* **NestJS Controllers:** `<domain>.controller.ts` (e.g., `payout-settlement.controller.ts`)
* **NestJS Services:** `<domain>.service.ts` (e.g., `payout-settlement.service.ts`)
* **NestJS Modules:** `<domain>.module.ts` (e.g., `payout-settlement.module.ts`)
* **Data Transfer Objects:** `<action>-<domain>.dto.ts` (e.g., `create-booking.dto.ts`, `filter-listings.dto.ts`)
* **Authentication Guards:** `<name>.guard.ts` (e.g., `roles.guard.ts`, `jwt-auth.guard.ts`)
* **Custom Decorators:** `<name>.decorator.ts` (e.g., `current-user.decorator.ts`)
* **React Components:** `<component-name>.tsx` (e.g., `property-card.tsx`, `date-range-picker.tsx`)
* **React Custom Hooks:** `use-<hook-name>.ts` (e.g., `use-booking-quote.ts`, `use-property-search.ts`)
* **Pure Utility Functions:** `<utility-name>.util.ts` (e.g., `currency-formatter.util.ts`, `date-math.util.ts`)
* **Unit Test Files:** `<subject-file>.spec.ts` (e.g., `booking-price-calculator.spec.ts`)
* **E2E Test Files:** `<subject-feature>.e2e-spec.ts` (e.g., `instant-booking.e2e-spec.ts`)

### 6.2 Prohibited Generic Filenames
Files MUST NOT be named generically:
* ❌ `helper.ts` or `helpers.ts`
* ❌ `common2.ts` or `utils2.ts`
* ❌ `new-file.ts` or `temp.ts`
* ❌ `misc.ts` or `data.ts`
* ❌ `index.ts` files that exceed 50 lines (index files are strictly for barrel exports, never for implementation logic).

---

## 7. REPOSITORY ORGANISATION AND PROJECT STRUCTURE STANDARDS

The Experience Stays codebase is organized as a clean, modular **Monorepo managed by pnpm workspaces** (or structured as clean, tightly coordinated applications). This guarantees unified type sharing between the Next.js frontend and NestJS backend without duplicate contract definitions.

### 7.1 Monorepo Workspace Directory Architecture
```
experience-stays/
├── apps/
│   ├── web/                          # Next.js 14.2+ Frontend Application (Guest, Host, Admin views)
│   │   ├── src/
│   │   │   ├── app/                  # Next.js App Router (routes, layouts, route handlers)
│   │   │   ├── components/           # Reusable UI & domain components
│   │   │   ├── hooks/                # Custom React hooks (useBooking, useGeolocation)
│   │   │   ├── lib/                  # Frontend utilities, API client, query clients
│   │   │   └── providers/            # React context & state providers (TanStack Query, Auth)
│   │   ├── public/                   # Static public assets (icons, brand marks)
│   │   └── package.json
│   │
│   └── api/                          # NestJS 10.3+ Backend Application
│       ├── src/
│       │   ├── modules/              # Cohesive domain feature modules
│       │   │   ├── auth/             # Authentication & MFA module
│       │   │   ├── properties/       # Property hierarchy & listing moderation module
│       │   │   ├── bookings/         # Booking lifecycle & concurrency locks
│       │   │   ├── payments/         # Razorpay gateway & checkout-date payouts
│       │   │   ├── messaging/        # In-app chat & structured requests
│       │   │   └── notifications/    # MSG91 SMS/OTP, WhatsApp & Resend email
│       │   ├── common/               # Shared backend guards, interceptors, filters, decorators
│       │   └── main.ts               # Application bootstrap entry point
│       └── package.json
│
├── packages/
│   ├── database/                     # Centralized Prisma schema & migrations
│   │   ├── prisma/
│   │   │   ├── schema.prisma         # Authoritative PostgreSQL schema
│   │   │   └── migrations/           # Versioned SQL migration files
│   │   ├── src/                      # Exported PrismaClient instance
│   │   └── package.json
│   │
│   ├── types/                        # Shared TypeScript interfaces, DTOs & Enums
│   │   ├── src/
│   │   │   ├── booking.types.ts      # PriceQuote, BookingStatus, ReservationRules
│   │   │   ├── property.types.ts     # PropertySpecs, AmenityCategory
│   │   │   └── user.types.ts         # UserRole, HostPermissions
│   │   └── package.json
│   │
│   └── ui/                           # Shared headless accessible UI component library
│       ├── src/                      # Buttons, Dialogs, Tables, Form Inputs
│       └── package.json
│
├── scripts/                          # Verified CI/CD, backup, and database maintenance scripts
├── .github/                          # GitHub Actions CI/CD workflows
├── package.json                      # Monorepo root package descriptor
├── pnpm-workspace.yaml               # Workspace member definitions
└── tsconfig.base.json                # Centralized compiler baseline
```

### 7.2 Cross-Package Boundary Rules
* **Frontend (`apps/web`) MUST NOT import backend modules (`apps/api`):** The frontend communicates strictly over HTTP/JSON or shared data contracts from `packages/types`.
* **Backend (`apps/api`) MUST NOT import UI components:** Total separation of presentation and server runtimes.
* **Shared Types (`packages/types`) MUST be platform-agnostic:** Contains zero React hooks, zero NestJS decorators, and zero DOM APIs. Pure TypeScript types only.

---

## 8. COMPONENT DEVELOPMENT STANDARDS

React components in Next.js App Router must be engineered with explicit data boundaries, clear props, and strict separation of presentation from client state.

### 8.1 Server Components vs. Client Components
* **Server Components by Default:** Components are Server Components unless client-side browser interactivity is explicitly required. Server Components fetch data directly on the server with zero client bundle impact.
* **Client Components Strictly When Necessary:** Add the `'use client';` directive ONLY when a component:
  1. Uses React state or lifecycle hooks (`useState`, `useEffect`, `useReducer`, `useRef`).
  2. Binds browser event listeners (`onClick`, `onChange`, `onScroll`).
  3. Utilizes browser-only APIs (`window`, `localStorage`, `navigator.geolocation`).
  4. Integrates third-party client interactive libraries (FullCalendar, Google Maps Loader, interactive sliders).

### 8.2 Component Composition & Prop Interface Standards
* Every React component MUST define an explicit, typed TypeScript interface for its props.
* Avoid prop drilling beyond 2 component levels; use composition (`children` prop) or dedicated stores.
```typescript
// GOOD: Cohesive, strongly typed, accessible component
interface PropertyPriceCardProps {
  nightlyPriceInPaise: number;
  ratingAverage: number;
  totalReviewsCount: number;
  isGuestFavourite: boolean;
  onReserveClick: () => void;
  className?: string;
}

export function PropertyPriceCard({
  nightlyPriceInPaise,
  ratingAverage,
  totalReviewsCount,
  isGuestFavourite,
  onReserveClick,
  className = '',
}: PropertyPriceCardProps) {
  const formattedPrice = formatPaiseToDisplayCurrency(nightlyPriceInPaise);

  return (
    <div className={`p-4 rounded-lg border border-neutral-200 bg-white \${className}`}>
      <div className="flex items-baseline justify-between">
        <span className="text-xl font-semibold text-neutral-900">{formattedPrice}</span>
        <span className="text-sm text-neutral-500">/ night</span>
      </div>
      {isGuestFavourite && (
        <span className="inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded-full bg-amber-50 text-amber-800">
          Guest Favourite
        </span>
      )}
      <button
        type="button"
        onClick={onReserveClick}
        className="mt-4 w-full h-10 px-4 rounded-md bg-neutral-900 text-white font-medium hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900"
      >
        Reserve
      </button>
    </div>
  );
}
```

---

## 9. FUNCTION AND METHOD STANDARDS

Functions are the fundamental units of computation. They must be small, deterministic, testable, and free of hidden side effects.

### 9.1 Guard Clauses & Early Returns
Avoid deeply nested `if/else` ladders (the "Arrow Anti-Pattern"). Use early returns to validate preconditions immediately:
```typescript
// GOOD: Clean guard clauses, early exit
function calculateCancellationRefund(
  bookingSubtotalInPaise: number,
  hoursBeforeCheckIn: number,
  policyType: CancellationPolicyType
): number {
  if (bookingSubtotalInPaise <= 0) {
    return 0;
  }

  if (policyType === CancellationPolicyType.NON_REFUNDABLE) {
    return 0;
  }

  if (hoursBeforeCheckIn >= 48) {
    return bookingSubtotalInPaise; // 100% refund
  }

  if (hoursBeforeCheckIn >= 24) {
    return Math.floor(bookingSubtotalInPaise * 0.5); // 50% refund
  }

  return 0; // Under 24h: Zero refund
}

// BAD: Deeply nested, error-prone pyramid
function calculateRefundBad(subtotal: number, hours: number, policy: string): number {
  let refund = 0;
  if (subtotal > 0) {
    if (policy !== 'NON_REFUNDABLE') {
      if (hours >= 24) {
        if (hours >= 48) {
          refund = subtotal;
        } else {
          refund = subtotal * 0.5;
        }
      }
    }
  }
  return refund;
}
```

### 9.2 Function Parameter Limits
* A function SHOULD accept **at most 3 positional arguments**.
* If an operation requires 4 or more parameters, group them into a single, strongly typed parameter object:
```typescript
// GOOD: Clean parameter object with type safety
interface GenerateQuoteParams {
  unitId: string;
  checkInDate: Date;
  checkOutDate: Date;
  adultsCount: number;
  childrenCount: number;
  petsCount: number;
  promoCode?: string;
}

async function generateAuthoritativeQuote(params: GenerateQuoteParams): Promise<PriceQuote> {}

// BAD: Unwieldy argument list prone to positional mix-ups
async function generateQuote(unitId: string, inDate: Date, outDate: Date, adults: number, kids: number, pets: number, promo: string) {}
```

---

## 10. TYPESCRIPT AND TYPE SAFETY

TypeScript must be treated as a strict compile-time guarantee, not an optional hint.

### 10.1 Absolute Prohibition of Unnecessary `any`
* The use of `any` is **STRICTLY PROHIBITED** across the entire repository.
* When working with untyped third-party inputs or raw network payloads, use `unknown` and perform explicit type narrowing or Zod parsing:
```typescript
// GOOD: Safe parsing of unknown external data
function parsePaymentWebhookPayload(rawPayload: unknown): RazorpayPaymentWebhookEvent {
  const parseResult = RazorpayWebhookSchema.safeParse(rawPayload);
  if (!parseResult.success) {
    throw new BadRequestException('Malformed payment webhook payload structure');
  }
  return parseResult.data;
}

// BAD: Unsafe, bypasses compiler
function parsePaymentBad(rawPayload: any): any {
  return rawPayload.event_data;
}
```

### 10.2 Type Assertion & Suppression Restrictions
* **No Blind Type Assertions (`as SomeType`):** Type assertions silence compiler errors without runtime validation. Assertions are permitted ONLY when an external library's types are provably incomplete, and MUST be accompanied by an explanatory comment.
* **Prohibition of `@ts-ignore` and `@ts-expect-error`:** Suppressing compiler errors is strictly forbidden in production code. Fix the underlying type signature.

---

## 11. COMMENTS AND CODE DOCUMENTATION POLICY

Experience Stays enforces a strict **Self-Documenting Code Standard**. Source files must not be polluted with redundant comments that merely restate what clean code already says.

### 11.1 The Golden Rule of Comments
* **Code explains WHAT is happening. Comments explain WHY it was designed that way.**
* If code requires a comment to explain *what* it is doing, the code must be refactored into descriptive function and variable names.

### 11.2 Prohibited Comments
```typescript
// BAD: Redundant comment restating obvious code
// Calculate total by multiplying nightly price with number of nights
const totalAmountInPaise = nightlyRateInPaise * nightsCount;

// BAD: Comment repeating function name
// Validates whether the guest is eligible
function validateGuest() {}

// BAD: Commented-out dead code (Delete immediately; Git preserves history!)
// const oldPrice = calculateOldPrice(unit);
```

### 11.3 Permissible & Encouraged Comments
Comments are mandatory when explaining non-obvious business rules, regulatory statutes, or external platform workarounds:
```typescript
// GOOD: Explains statutory business rule and regulatory justification
// Under Section 194-O of the Indian Income Tax Act, e-commerce operators must
// withhold 0.1% TDS on gross marketplace sales for PAN-verified resident hosts.
// If the host lacks a verified PAN, Section 206AA mandates an escalated 1.0% rate.
const tdsRatePercentage = hostProfile.hasVerifiedPan ? 0.1 : 1.0;

// GOOD: Explains external API limitation or non-standard behavior
// Google Places Autocomplete charges per session only if a session token is
// reused across all autocomplete keystrokes until place selection.
const sessionToken = this.getOrCreatePlacesSessionToken(sessionCookie);
```

---

## 12. BACKEND CODING STANDARDS — NESTJS

NestJS backend development must follow clean architectural principles, dependency injection, and declarative validation.

### 12.1 Controller Responsibilities
Controllers are thin network adapters. They MUST NOT contain SQL queries, direct Prisma calls, or multi-step calculations.
```typescript
// GOOD: Thin, declarative controller with DTO validation and guards
@Controller('api/v1/bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post('checkout')
  @Roles(UserRole.GUEST)
  @HttpCode(HttpStatus.CREATED)
  async createReservation(
    @CurrentUser('id') guestId: string,
    @Body() dto: CreateBookingDto
  ): Promise<StandardResponse<BookingConfirmationResponse>> {
    const confirmation = await this.bookingsService.createReservation(guestId, dto);
    return StandardResponse.success(confirmation, 'Booking confirmed successfully');
  }
}
```

### 12.2 Request Validation via DTOs
Every inbound request body, query parameter, and route parameter MUST be validated using a dedicated Data Transfer Object (DTO) powered by `class-validator`:
```typescript
export class CreateBookingDto {
  @IsUUID('4', { message: 'Unit ID must be a valid UUIDv4' })
  @IsNotEmpty()
  unitId!: string;

  @IsDateString({}, { message: 'Check-in date must be an ISO 8601 date string' })
  @IsNotEmpty()
  checkInDate!: string;

  @IsDateString({}, { message: 'Checkout date must be an ISO 8601 date string' })
  @IsNotEmpty()
  checkOutDate!: string;

  @IsInt()
  @Min(1, { message: 'Adults count must be at least 1' })
  @Max(20, { message: 'Adults count cannot exceed 20' })
  adultsCount!: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  childrenCount?: number = 0;

  @IsString()
  @IsOptional()
  promoCode?: string;
}
```

---

## 13. FRONTEND CODING STANDARDS — NEXT.JS

Frontend development with Next.js 14.2+ (App Router) must leverage modern server-first architectures while avoiding common client-side hydration pitfalls.

### 13.1 App Router Conventions & Route Organisation
* **File-Based Routing Roles:**
  * `page.tsx`: Defines the unique UI for a specific URL route.
  * `layout.tsx`: Defines persistent shared UI (e.g., global navigation, sidebar) across child routes without re-rendering.
  * `loading.tsx`: Automated React Suspense fallback rendered while `page.tsx` data streams in.
  * `error.tsx`: Client-side error boundary catching unhandled runtime exceptions within that route segment.
  * `not-found.tsx`: Tailored 404 UI for resource-not-found states.
* **Hydration Mismatch Prevention:** Never render client-dependent values (e.g., `window.innerWidth`, current local time `new Date().toLocaleTimeString()`) directly in the initial SSR markup. Use `useEffect` or dedicated client wrappers to prevent React Hydration Error #418.

### 13.2 Data Fetching & Caching Strategy
* **Public Discovery Pages (Explore, PDP):** Utilize native Next.js extended `fetch` with appropriate revalidation tags (`next: { revalidate: 60, tags: ['listing-detail'] }`).
* **Authenticated Interactive Dashboards (Host/Admin):** Utilize **TanStack Query (React Query v5)** on client components to handle real-time polling, mutation invalidations, and optimistic UI updates.
* **Image Optimization:** All images MUST be rendered using `next/image` with explicit `width` and `height` or `fill` properties paired with modern responsive `sizes` attributes to eliminate Cumulative Layout Shift (CLS).

### 13.3 Dedicated Slug URLs, Route-Level Code Splitting & Contextual Redirection (`redirect_url`)
To match top-tier travel platforms (e.g., Airbnb, Booking.com) and achieve optimal performance and UX:
1. **Route-Level Code Splitting & Performance:**
   * Critical authentication, onboarding, and transactional flows must exist on dedicated page routes (e.g., `/login`, `/explore`, `/become-a-host`) rather than purely embedded client modals that inflate the discovery page bundle.
   * Next.js automatically code-splits per page route. Users browsing `/explore` or `/` do NOT download heavy form validation, hashing, or OTP logic until they navigate to `/login`. This maximizes Google Lighthouse Core Web Vitals (FCP, LCP, INP).
2. **Contextual Post-Auth Redirection (`redirect_url`) & Open Redirect Prevention:**
   * Whenever an unauthenticated user attempts a restricted action (e.g., clicking "Become a host" or initiating a reservation), the client must navigate to `/login?redirect_url=%2Fbecome-a-host`.
   * **Mandatory Open Redirect Validation:** Before redirecting after login or registration, the application MUST validate `redirect_url` to ensure it is strictly a safe, same-origin relative path (e.g., starts with a single `/` and is not `//`, `/\`, or an external scheme like `https://` or `javascript:`), falling back to `/explore` if invalid. Never pass an unvalidated `redirect_url` directly to `router.push()` or `window.location`.
3. **Native History, Deep Linking & Shareability:**
   * Dedicated slug routes ensure native browser back/forward navigation works cleanly, pages survive hard-refreshes, and specific screens can be bookmarked or shared.

---

## 14. DATABASE CODING STANDARDS — POSTGRESQL AND PRISMA

Database interactions govern financial ledgers, guest stays, and host inventory. Queries must be transactional, index-aware, and performant.

### 14.1 Transaction Boundaries & Atomic Concurrency
Operations that mutate multiple related tables (e.g., creating a booking, decrementing inventory, and writing a ledger entry) MUST be wrapped in a serializable **Prisma Transaction** (`prisma.$transaction`):
```typescript
// GOOD: Atomic transaction ensuring zero partial writes
async confirmBookingTransaction(dto: ConfirmBookingDto): Promise<Booking> {
  return this.prisma.$transaction(async (tx) => {
    // 1. Check & lock calendar inventory
    const existingLock = await tx.inventoryLock.findUnique({
      where: { unitId_dateRange: { unitId: dto.unitId, ... } },
    });
    if (existingLock) {
      throw new ConflictException('Inventory locked by another active checkout');
    }

    // 2. Commit booking record
    const booking = await tx.booking.create({ data: { ... } });

    // 3. Commit permanent calendar block
    await tx.calendarBlock.create({ data: { ... } });

    // 4. Commit financial transaction ledger entry
    await tx.financialLedgerEntry.create({ data: { ... } });

    return booking;
  });
}
```

### 14.2 Prevention of N+1 Query Anti-Patterns
* Never execute database queries inside iteration loops (`forEach`, `map`).
* Use Prisma's relational `include` or `select` to fetch related data in optimized batch queries:
```typescript
// GOOD: Single optimized SQL query with join/batching
const propertiesWithUnits = await this.prisma.property.findMany({
  where: { hostId },
  select: {
    id: true,
    title: true,
    city: true,
    units: {
      select: { id: true, name: true, basePriceInPaise: true },
    },
  },
});

// BAD: Severe N+1 query disaster (1 query for properties + N queries for units!)
const properties = await this.prisma.property.findMany({ where: { hostId } });
for (const prop of properties) {
  prop.units = await this.prisma.unit.findMany({ where: { propertyId: prop.id } });
}
```

### 14.3 Financial Precision & Schema Migration Standards
* **Integer Paise Standard:** Monetary values MUST be modeled as **64-bit BigInt or Integer** representing Paise (₹1.00 = 100 Paise). Never use floating-point `Float` in database schemas or calculations.
* **Migrations via Version Control:** Schema changes MUST be executed strictly through `prisma migrate dev` in development and `prisma migrate deploy` in CI/CD. Manual direct modifications to production database schemas are strictly prohibited.

---

## 15. API DEVELOPMENT STANDARDS

All HTTP APIs exposed by the NestJS backend must conform to uniform RESTful standards, predictable resource naming, and standardized response envelopes.

### 15.1 Standardized HTTP Response Envelope
Every successful API response MUST return a standardized JSON envelope:
```typescript
export class StandardResponse<T> {
  success: boolean;
  data: T;
  message: string;
  timestamp: string;
  correlationId: string;

  constructor(data: T, message = 'Success', correlationId?: string) {
    this.success = true;
    this.data = data;
    this.message = message;
    this.timestamp = new Date().toISOString();
    this.correlationId = correlationId || crypto.randomUUID();
  }

  static success<T>(data: T, message = 'Success', correlationId?: string): StandardResponse<T> {
    return new StandardResponse(data, message, correlationId);
  }
}
```

### 15.2 Standardized Error Envelope
When an exception occurs, the global exception filter intercepts it and returns a clean, structured error envelope without exposing internal server paths:
```json
{
  "success": false,
  "error": {
    "code": "BOOKING_DATES_UNAVAILABLE",
    "message": "The selected unit is already reserved for the requested dates.",
    "details": []
  },
  "timestamp": "2026-11-23T14:40:00.000Z",
  "correlationId": "f7b1c2d3-4e5f-6a7b-8c9d-0e1f2a3b4c5d"
}
```

### 15.3 Pagination Standards
High-volume query endpoints (e.g., listing search, reservations, audit logs) MUST enforce pagination parameters (`page`, `limit`) with a hard ceiling (e.g., maximum `limit = 100`) to prevent memory exhaustion:
```typescript
export interface PaginatedResult<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
```

---

## 16. ERROR HANDLING AND LOGGING

Errors must be intercepted gracefully, logged with rich contextual diagnostic data, and communicated to clients safely.

### 16.1 Absolute Prohibition of Swallowed Exceptions
Empty catch blocks (`catch (err) {}`) are **STRICTLY PROHIBITED**. Every catch block MUST either:
1. Handle the error completely with a fallback and a diagnostic log warning.
2. Rethrow the error wrapped in an appropriate domain-specific NestJS exception.
```typescript
// GOOD: Proper error interception, logging, and domain exception translation
try {
  await this.paymentGatewayClient.capturePayment(transactionId, amountInPaise);
} catch (error) {
  this.logger.error(`Failed to capture payment for transaction \${transactionId}`, {
    transactionId,
    amountInPaise,
    error: error instanceof Error ? error.message : String(error),
  });
  throw new BadGatewayException('Payment capture failed with upstream banking partner');
}

// BAD: Critical defect — silently swallowing error!
try {
  await this.paymentGatewayClient.capturePayment(transactionId, amountInPaise);
} catch (e) {
  // do nothing
}
```

### 16.2 Structured Logging & Strict PII Masking Standards
* Logs MUST be emitted as structured JSON objects via **Winston**, capturing: `timestamp`, `level`, `correlationId`, `context`, and `message`.
* **Zero PII in Logs Mandate:** Passwords, plain-text OTPs, JWT access tokens, host bank accounts, PAN numbers, Aadhaar numbers, and credit card details MUST NEVER be written to logs. Implement automated regex redaction interceptors.

---

## 17. SECURITY CODING STANDARDS

Security is an active engineering requirement in every pull request.

### 17.1 Injection & Cross-Site Scripting (XSS) Prevention
* **SQL Injection:** 100% prevented by Prisma's compiled parameterized query architecture. Any raw query (`$queryRaw`) MUST utilize tagged template literals (`Prisma.sql`). Raw string interpolation (``$queryRaw`SELECT * FROM users WHERE email = '\${email}'```) is an **instant critical security violation**.
* **XSS Prevention:** React JSX escapes dynamic strings automatically. When rendering dynamic user descriptions, NEVER use `dangerouslySetInnerHTML` without prior sanitization via **DOMPurify**.

### 17.2 Backend Authorization Enforcement
* Never trust client-side claims or boolean flags sent in JSON payloads (e.g., `body.isAdmin = true` or `body.isOwner = true`).
* User identities and permissions MUST be extracted directly from the verified cryptographic JWT session token on the server using NestJS Guards (`@UseGuards(JwtAuthGuard, RolesGuard)`).

---

## 18. PERFORMANCE AND OPTIMISATION STANDARDS

Performance engineering must be guided by empirical measurement rather than premature speculation.

### 18.1 Node.js Event Loop Hygiene
* **Zero Synchronous I/O in Request Handlers:** Never use `fs.readFileSync`, `crypto.pbkdf2Sync`, or blocking while-loops inside NestJS controllers or services. Synchronous operations freeze the entire Node.js single-threaded event loop, blocking all concurrent users.
* **Streaming for File Uploads & Downloads:** Process document uploads and large report exports as asynchronous streams rather than buffering entire multi-megabyte payloads in RAM.

### 18.2 Measured Optimization vs. Premature Complexity
* **Do NOT over-optimize prematurely:** Do not introduce complex distributed caching layers, multi-tier worker pools, or micro-services until performance profiling (via Sentry, `pg_stat_statements`, or Lighthouse) proves a measurable bottleneck.

---

## 19. CODE REUSABILITY AND DRY PRINCIPLES

Duplication of business calculations leads to synchronization bugs and audit failures. However, premature abstraction can create rigid, unmaintainable code.

### 19.1 Single Source of Truth (SSOT) for Business Calculations
* Financial calculations—such as the **10% platform take-rate**, **18% GST on service commission**, and **Section 194-O TDS withholding (0.1% / 1%)**—MUST reside in exactly one centralized, test-backed domain utility (`packages/types` or `apps/api/src/modules/payments/calculators/payout-calculator.ts`).
* Never reimplement tax or commission percentage logic ad-hoc inside a controller, frontend component, or background job.

### 19.2 The "Rule of Three" for Abstractions
* **Avoid Premature Abstraction:** Do not create a complex generic abstraction the first time two pieces of code look similar.
* **The Rule of Three:** Wait until identical or near-identical business logic appears in **three distinct locations** before extracting it into a shared utility. Ensure the abstraction solves a genuine domain commonality, not a coincidental structural resemblance.

---

## 20. STATE MANAGEMENT STANDARDS

State must be categorized cleanly and managed at the lowest appropriate scope in the component tree.

### 20.1 Server State vs. Client State Demarcation
```
+--------------------------------------------------------------------------------------------------+
|                                    STATE MANAGEMENT PARADIGM                                     |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   SERVER STATE (Data belonging to the backend database)                                          |
|   - Tool: TanStack Query (React Query v5)                                                        |
|   - Scope: Property listings, active bookings, user profiles, earnings statements                |
|   - Mechanics: Asynchronous caching, automated background refetching, mutation invalidation      |
|                                                                                                  |
|   GLOBAL CLIENT UI STATE (Ephemeral UI settings shared across disconnected components)          |
|   - Tool: Zustand (v4/v5)                                                                        |
|   - Scope: Search filter drawer open/close, active map viewport bounds, modal step indices       |
|   - Mechanics: Lightweight, unopinionated, zero boilerplate, outside React context               |
|                                                                                                  |
|   LOCAL COMPONENT STATE (Private to a single component or its immediate children)                |
|   - Tool: Native React useState / useReducer                                                     |
|   - Scope: Input field value, dropdown menu open state, photo gallery active slide index          |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 20.2 Immutability in State Updates
* State MUST NEVER be mutated directly. Always use functional immutable updates:
```typescript
// GOOD: Immutable state update using spread
setBookedDates((prevDates) => [...prevDates, newDate]);

// BAD: Direct mutation destroys React re-rendering tracking!
bookedDates.push(newDate);
setBookedDates(bookedDates);
```

---

## 21. DEPENDENCY AND THIRD-PARTY PACKAGE MANAGEMENT

Third-party dependencies introduce security vulnerabilities, bundle bloat, and long-term maintenance liabilities. Dependencies MUST be strictly vetted before installation.

### 21.1 The Pre-Installation Evaluation Checklist
Before adding any package via `pnpm add`, the developer or AI agent MUST verify:
1. *Does the repository or native language already provide this capability?* (e.g., Use native `crypto.randomUUID()` instead of installing `uuid`; use `date-fns` instead of adding `moment`).
2. *Is the package actively maintained?* Check commit activity within the past 6 months.
3. *Does the package introduce security advisories?* Verify via `pnpm audit`.
4. *What is the bundle footprint?* Check `bundlephobia.com`. Packages over 50 KB must be strongly justified.
5. *Is the license compatible?* Strictly MIT, Apache 2.0, or BSD. GPL/AGPL packages are prohibited due to proprietary commercial licensing restrictions.

### 21.2 Lockfile Integrity Standard
* `pnpm-lock.yaml` MUST be committed to version control on every dependency mutation.
* CI/CD pipelines MUST execute `pnpm install --frozen-lockfile` to guarantee deterministic dependency resolution.

---

## 22. TESTING STANDARDS

Automated testing is the primary safety net protecting Experience Stays from regressions and financial errors.

### 22.1 Testing Pyramid Allocations
* **Unit Tests (Vitest / Jest):** Fast, isolated tests for pure functions, pricing calculators, DTO validators, and utility math. Target coverage: **>= 85% on critical business logic**.
* **Integration Tests (Supertest):** Test NestJS HTTP controllers, middleware, guards, and Prisma transactional boundaries against a live test database.
* **End-to-End Tests (Playwright):** Test critical user journeys across headless browsers:
  * Guest property search -> map interaction -> booking checkout -> payment webhook -> confirmed voucher.
  * Host listing onboarding -> title deed upload -> admin approval.
  * Co-host RBAC boundary enforcement (verifying 403 Forbidden on host banking).

### 22.2 Testing Anti-Patterns
* **Never Delete Failing Tests:** When a test fails after your changes, investigate the regression. NEVER delete, comment out, or modify assertions simply to force a green CI build.
* **Never Claim Unverified Success:** Developers and AI agents MUST NOT declare a feature complete without executing the relevant test suite and reporting actual test run results.

---

## 23. TEMPORARY SCRIPTS, TEST FILES AND PROJECT CLEANUP

During feature development, engineers and AI agents frequently generate scratchpad scripts, temporary database migration helpers, and diagnostic test files. These MUST NOT pollute production directories.

### 23.1 Temporary File Location Standards
* One-off scripts, data inspection utilities, and benchmark runners MUST be stored strictly in the dedicated `scripts/scratch/` directory or the platform artifact directory.
* **Zero Clutter in Root Directory:** The project root directory MUST NEVER contain temporary files (e.g., `temp.js`, `test-api.ts`, `debug.log`, `scratch.json`).

### 23.2 Post-Task Cleanup Protocol
Upon completing an implementation:
1. Delete all temporary debug scripts, scratch files, and manual test payloads.
2. If a script has ongoing operational value (e.g., a database seed script or bulk verification helper), move it to `scripts/`, give it a descriptive name, and document its execution in a companion markdown note.

---

## 24. COMMENTS, DEBUGGING AND CLEANUP BEFORE COMPLETION

Before declaring any task or pull request ready for review, the developer or AI agent MUST perform a comprehensive hygiene sweep across all modified files.

### 24.1 Pre-Completion Cleanup Checklist
* [ ] **Remove Debug Statements:** Delete all `console.log`, `console.warn`, `debugger`, and temporary `print` statements.
* [ ] **Remove Unused Imports:** Ensure TypeScript compiler flags (`noUnusedLocals: true`, `noUnusedParameters: true`) trigger zero warnings.
* [ ] **Eliminate Dead Code:** Delete commented-out blocks of JSX, inactive functions, and orphaned types.
* [ ] **Verify Circular Dependencies:** Ensure no circular import loops exist between modules (`madge --circular apps/api/src`).
* [ ] **Inspect Git Diff:** Review the unified diff to ensure zero accidental whitespace modifications or unintended file touches occurred.

---

## 25. GIT AND VERSION CONTROL STANDARDS

Git commit history is the permanent audit trail of engineering decisions. Commits MUST be atomic, descriptive, and follow the Conventional Commits standard.

### 25.1 Conventional Commit Specification
Commit messages MUST follow the format: `<type>(<scope>): <short description>`:
* `feat(bookings): add 15-minute distributed inventory lock on checkout`
* `fix(payouts): prevent automated execution if open guest dispute exists`
* `refactor(pricing): centralize paise-to-inr formatting in shared package`
* `test(auth): add integration tests for argon2id password hashing`
* `docs(standards): update CODING_STANDARD.md file-size threshold policy`

### 25.2 Branch Naming Conventions
Branches MUST be prefixed by their intent followed by the ticket/requirement ID and descriptor:
* `feat/GUEST-001-explore-carousels`
* `fix/PAY-003-webhook-idempotency-collision`
* `refactor/HOST-004-calendar-state`

### 25.3 Non-Destructive Git Policies
* **Never Force-Push to Protected Branches:** `git push --force` is strictly disabled on `main` and `staging`.
* **Zero Secrets in Git Mandate:** The pre-commit hook (`Gitleaks`) automatically blocks commits containing private keys, AWS tokens, Razorpay secrets, or database passwords.

---

## 26. REFACTORING STANDARDS

Refactoring is the process of improving internal code structure without changing external behavior.

### 26.1 Golden Rules of Refactoring
1. **Never Combine Refactoring with Feature Additions:** Refactor in a dedicated pull request, verify tests pass, and only then introduce the new feature.
2. **Preserve External API & Database Contracts:** Refactoring MUST NOT silently alter API response payloads or database column semantics without coordinating with upstream consumers.
3. **Never Rewrite Working Code for Aesthetic Preference:** Do not rewrite a tested, functioning service simply because you prefer a different coding style. Refactor only to resolve verified architectural debt, performance bottlenecks, or testability hurdles.

---

## 27. AI AGENT SPECIFIC DEVELOPMENT RULES

AI coding agents (Antigravity, Cursor, Windsurf, Claude Code) operating in this repository MUST comply with the following strict behavioral constraints:

```
+--------------------------------------------------------------------------------------------------+
|                                  AI AGENT OPERATIONAL DIRECTIVES                                 |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. READ BEFORE WRITING (MANDATORY):                                                            |
|   - The agent MUST inspect the relevant existing files and dependencies before editing.          |
|   - Understand existing architectural patterns, token structures, and data contracts.            |
|                                                                                                  |
|   2. SURGICAL EDITS OVER FILE REPLACEMENTS:                                                      |
|   - Never replace an entire 300-line file to change a 5-line function.                           |
|   - Make targeted, surgical edits that preserve surrounding code, comments, and structure.       |
|                                                                                                  |
|   3. ZERO HALLUCINATION STANDARD:                                                                |
|   - Never invent NPM packages that do not exist or are not installed.                            |
|   - Never invent database columns, API endpoints, or business terminology.                       |
|   - Adhere strictly to the approved PRD, TECH_STACK.md, and UI_Guid.md baselines.                |
|                                                                                                  |
|   4. VERIFICATION BEFORE DECLARING COMPLETION:                                                   |
|   - Run TypeScript type checks (pnpm type-check) and tests (pnpm test).                          |
|   - Inspect the git diff to verify that zero unintended changes or whitespace corruptions occurred.|
|   - Report any incomplete work, ambiguities, or test failures honestly.                          |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 28. FINANCIAL AND BOOKING LOGIC STANDARDS

Experience Stays is a high-value commercial hospitality platform. Financial calculations and booking integrity demand zero tolerance for approximation or race conditions.

### 28.1 The Integer Paise Standard (Zero Floating-Point Money)
* JavaScript `number` floats are fundamentally imprecise (`0.1 + 0.2 === 0.30000000000000004`).
* **Inviolable Rule:** All internal monetary storage, database columns, API amounts, and arithmetic MUST be computed in **Integer Indian Paise** (1 INR = 100 Paise):
```typescript
// GOOD: Precise integer paise math
function calculateCommission(tariffInPaise: number, commissionPercent: number): number {
  return Math.round((tariffInPaise * commissionPercent) / 100);
}
const tariffInPaise = 1000000; // ₹10,000.00
const commissionInPaise = calculateCommission(tariffInPaise, 10); // Exactly 100,000 Paise (₹1,000.00)

// BAD: Floating point rounding disaster!
const tariff = 10000.00;
const commission = tariff * 0.10; // Prone to floating point drift over thousands of transactions!
```

### 28.2 Distributed Concurrency & Idempotency Safeguards
* **15-Minute Inventory Lock (BR-14):** When a guest initiates checkout, the system atomically locks the unit inventory using a Redis/Postgres distributed lock with a 15-minute TTL to prevent concurrent double-booking.
* **Webhook Idempotency Layer:** All payment gateway webhooks MUST verify the gateway's cryptographic signature (HMAC-SHA256) and record the `transactionId` with a unique database constraint. If an identical webhook arrives twice, the system returns HTTP 200 OK immediately without re-executing booking mutations.
* **Checkout-Date Payout Enforcement (BR-03):** Payouts are tagged to execute automatically on the scheduled **checkout date** (in property-local time), never on check-in date. If an active dispute exists, the payout state transitions to `ON_HOLD` [BR-04].

---

## 29. EXTERNAL INTEGRATION STANDARDS

Third-party integrations (Razorpay, MSG91, Google Maps, Resend) must be isolated behind robust, fault-tolerant service adapters.

### 29.1 Adapter Isolation Pattern
* Never call external SDKs or APIs directly from controllers or core business services.
* Wrap all third-party interactions inside dedicated adapter services:
  * `RazorpayPaymentAdapterService`
  * `Msg91SmsAdapterService`
  * `GoogleMapsAdapterService`
  * `ResendEmailAdapterService`
* If a provider changes their API or is replaced, only the adapter service is updated; core business logic remains untouched.

### 29.2 Network Timeouts & Exponential Backoff Retries
* All outbound HTTP requests MUST configure a strict timeout (maximum **5,000ms to 10,000ms**). Never allow an outbound request to hang indefinitely.
* Asynchronous jobs contacting external APIs MUST implement **exponential backoff retries** (e.g., Retry 1: 5s, Retry 2: 15s, Retry 3: 45s) before routing failures to the Dead Letter Queue (DLQ).

---

## 30. CONFIGURATION AND ENVIRONMENT MANAGEMENT

Configuration settings must be strictly isolated from code, validated at startup, and protected against accidental exposure.

### 30.1 Environment Variable Validation at Startup
Applications MUST validate their environment variables during bootstrap using a strict Zod or Joi schema. If any mandatory secret or URL is missing, the application process MUST terminate immediately with a clear error:
```typescript
// GOOD: Startup validation fails immediately if critical configuration is missing
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  RAZORPAY_KEY_ID: z.string().min(1),
  RAZORPAY_KEY_SECRET: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

export const env = envSchema.parse(process.env);
```

### 30.2 Client vs. Server Environment Variable Isolation
* In Next.js, only variables explicitly prefixed with `NEXT_PUBLIC_` are bundled into client-side JavaScript.
* **NEVER prefix secrets, private keys, database connection strings, or payout credentials with `NEXT_PUBLIC_`**.

---

## 31. ACCESSIBILITY AND FRONTEND QUALITY

Accessibility is a non-negotiable engineering standard that must be woven into the fabric of frontend code.

### 31.1 Accessible Markup & Semantic HTML
* **Form Inputs:** Every interactive input MUST possess a programmatic label associated via `htmlFor` and `id`.
* **Keyboard Navigability:** All interactive components MUST be fully navigable and operable via standard keyboard interactions (`Tab`, `Enter`, `Space`, `Escape`, arrow keys).
* **Visible Focus Indicators:** Do NOT suppress focus outlines without providing high-contrast replacements: `focus-visible:ring-2 focus-visible:ring-offset-2`.
* **Color-Independent Meaning:** Never communicate error, warning, or success states using color alone. Provide accompanying icons or explicit text.

---

## 32. BUILD, LINT AND QUALITY CHECKS

Before declaring any development task complete or submitting a pull request, the developer or AI agent MUST run and verify the following commands locally:

| Verification Phase | Command | Success Criteria |
| :--- | :--- | :--- |
| **Type Check** | `pnpm type-check` | Zero TypeScript errors across all monorepo apps and packages. |
| **Code Linting** | `pnpm lint` | Zero ESLint warnings or errors (with automated fixing via `--fix`). |
| **Format Verification** | `pnpm format:check` | All files adhere strictly to Prettier formatting rules. |
| **Unit & Integration Tests**| `pnpm test` | 100% of unit and integration test suites pass successfully. |
| **Production Build** | `pnpm build` | Successful Next.js and NestJS compilation with zero build errors. |
| **Dependency Security Audit**| `pnpm audit --audit-level=high` | Zero critical or high vulnerability advisories detected. |

* **Honest Reporting Mandate:** Never claim that a build, lint, or test check passed if it was not actually executed in the development shell. If a check cannot be run due to missing environment keys, document the omission explicitly.

---

## 33. DOCUMENTATION AND MAINTAINABILITY

Documentation is code that explains the system to humans. It must be clear, concise, and updated alongside the features it describes.

### 33.1 Public Interface Documentation (TSDoc)
Exported utilities, shared contract types, and domain calculation functions MUST include concise TSDoc annotations describing parameters and return values:
```typescript
/**
 * Calculates the net payout due to a host for a completed stay.
 *
 * @param grossTariffInPaise - The total accommodation subtotal plus cleaning fee.
 * @param commissionPercentage - Platform take-rate percentage (default 10%).
 * @param hasVerifiedPan - Whether host has provided a verified Indian PAN.
 * @returns Object containing net payout, commission fee, GST, and Section 194-O TDS in Paise.
 */
export function calculateHostNetPayout(
  grossTariffInPaise: number,
  commissionPercentage: number,
  hasVerifiedPan: boolean
): HostPayoutBreakdown {}
```

### 33.2 Architecture Decision Records (ADRs)
Significant architectural pivots (such as adopting Prisma, selecting Cloudflare R2, or introducing a new third-party adapter) MUST be recorded as a lightweight markdown **Architecture Decision Record (ADR)** in `docs/adr/` documenting the context, alternatives considered, and rationale.

---

## 34. FINAL CODE REVIEW CHECKLIST

Before marking any task complete or merging a pull request, verify and check all 25 items:

- [ ] **Checklist 01:** Read and understood the existing code before making modifications.
- [ ] **Checklist 02:** Kept changes strictly limited to the requested feature scope (no unrelated refactoring).
- [ ] **Checklist 03:** Followed all naming conventions (descriptive verbs for functions, nouns for variables, proper casing).
- [ ] **Checklist 04:** Maintained the file-size policy (preferred 100–300 lines; split files exceeding 500 lines).
- [ ] **Checklist 05:** Enforced single responsibility across components, services, and functions.
- [ ] **Checklist 06:** Eliminated duplicate business logic (enforced Single Source of Truth).
- [ ] **Checklist 07:** Strictly avoided `any` types; utilized `unknown` with type narrowing where necessary.
- [ ] **Checklist 08:** Validated all incoming request payloads using DTOs and schema validators.
- [ ] **Checklist 09:** Avoided empty catch blocks; handled and logged all caught exceptions properly.
- [ ] **Checklist 10:** Enforced backend permission and authorization checks (never trusted client claims).
- [ ] **Checklist 11:** Wrapped multi-table mutations in atomic, serializable database transactions.
- [ ] **Checklist 12:** Modeled all financial values as integer Indian Paise (zero floating-point money math).
- [ ] **Checklist 13:** Enforced the 15-minute inventory lock and payment webhook idempotency guards.
- [ ] **Checklist 14:** Verified that checkout-date payout rules [BR-03] and dispute holds [BR-04] are honored.
- [ ] **Checklist 15:** Maintained API contract consistency and standardized response/error envelopes.
- [ ] **Checklist 16:** Prevented N+1 database queries using Prisma's relational `include` and `select`.
- [ ] **Checklist 17:** Avoided synchronous I/O operations in request handlers (zero `readFileSync`).
- [ ] **Checklist 18:** Avoided adding unnecessary or unvetted third-party npm dependencies.
- [ ] **Checklist 19:** Omitted obvious, redundant code comments (commented strictly the WHY, not the WHAT).
- [ ] **Checklist 20:** Removed all temporary debugging statements (`console.log`, `debugger`).
- [ ] **Checklist 21:** Cleaned up all scratch files, temporary test fixtures, and one-off scripts.
- [ ] **Checklist 22:** Verified that existing unit and integration tests remain intact and passing.
- [ ] **Checklist 23:** Executed `pnpm type-check`, `pnpm lint`, and `pnpm test` with 100% success.
- [ ] **Checklist 24:** Confirmed zero secret keys, tokens, or private credentials are in code or git.
- [ ] **Checklist 25:** Inspected the final `git diff` line-by-line, verifying clean, surgical changes.

---

## 35. FINAL ENGINEERING PRINCIPLES

All software development on Experience Stays is guided by these fifteen core maxims:

1. **Clean Code over Rushed Code:** A fast, dirty solution will cost 10x more time to debug and maintain later.
2. **Readability over Unnecessary Cleverness:** Simple, clear code is the hallmark of a senior engineer.
3. **Modularity over Giant Monoliths:** Small, focused files isolate failures and accelerate team collaboration.
4. **Simplicity over Overengineering:** Build for today's verified requirement, not tomorrow's speculative hallucination.
5. **Reusability over Duplication:** Centralize core calculations into a Single Source of Truth.
6. **Type Safety over Unsafe Shortcuts:** Treat the TypeScript compiler as your strictest, most valuable ally.
7. **Security over Convenience:** Never trade user safety, data privacy, or financial integrity for faster delivery.
8. **Correctness over Speed of Implementation:** In a financial booking marketplace, accuracy is non-negotiable.
9. **Measured Performance over Guesswork:** Profile and benchmark before adding caching or optimization complexity.
10. **Automated Tests over Assumptions:** If a critical business calculation is not covered by a test, assume it is broken.
11. **Clear Naming over Cryptic Abbreviations:** Words are cheap; debugging time is expensive.
12. **Permanent Maintainability over Temporary Fixes:** Fix the root cause, not the superficial symptom.
13. **Team Consistency over Personal Preferences:** Write code that blends seamlessly into the project's established conventions.
14. **Focused Scope over Unrelated Refactoring:** Keep pull requests surgical and easy to review.
15. **Honest Reporting over False Completion Claims:** Real engineering integrity means reporting edge cases, unknowns, and test failures openly.

---

## 36. OPERATIONAL GOVERNANCE & RULEBOOK ENFORCEMENT

This document represents the official, binding engineering law of the Experience Stays project:

1. **Automated CI/CD Quality Gates:** GitHub Actions pipelines will automatically reject pull requests failing `pnpm lint`, `pnpm type-check`, or failing unit/integration tests.
2. **Pre-Commit Enforcement:** Husky and `lint-staged` hooks run ESLint, Prettier, and Gitleaks checks on every commit, blocking substandard code before it leaves the local environment.
3. **AI Coding Agent Mandate:** AI coding agents (Antigravity, Cursor, Windsurf) MUST parse and obey every rule in this specification. Any generated code violating file size limits, naming standards, type safety, or security rules will be flagged and rejected in code review.
