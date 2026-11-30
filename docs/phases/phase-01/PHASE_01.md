# EXPERIENCE STAYS — PHASE 01 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 01: Core Database Schema, Security Foundation & Authentication Engine  
**File Identifier:** PHASE_01.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-01/PHASE_01.md`  
**Phase Status:** COMPLETED  
**Implementation Authorization:** AUTHORIZED BY USER  
**Lead System Architect:** Senior Software Architect, Security Architect & Database Engineer  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  
**Target Milestone:** Initial Core Auth & Schema Foundation for Milestone v1.1.1 (04 December 2026)  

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
24. [Verifiable Acceptance Criteria](#24-verifiable-acceptance-criteria)
25. [Quality Assurance & Testing Requirements](#25-quality-assurance--testing-requirements)
26. [Performance & Accessibility Standards](#26-performance--accessibility-standards)
27. [Risk Assessment & Mitigation Strategies](#27-risk-assessment--mitigation-strategies)
28. [Open Questions & Pending Decisions](#28-open-questions--pending-decisions)
29. [Future Horizon & Extensibility Considerations](#29-future-horizon--extensibility-considerations)
30. [Phase Sign-Off & Completion Checklist](#30-phase-sign-off--completion-checklist)

---

## 1. PHASE OVERVIEW

### Executive Summary
Phase 01 delivers the foundational data architecture, cryptographic identity verification engine, and access control layer for **Experience Stays**. Following the successful completion of Phase 00 (monorepo scaffolding and developer toolchain), Phase 01 bridges the gap between raw project shells and functional business applications by provisioning the physical PostgreSQL relational database, establishing multi-role authentication (`Guest`, `Host`, `Super Admin`), and implementing the application review entities required for Host onboarding.

This phase is engineered to support the first deployment milestone: **Version v1.1.1 on 04 December 2026**. By completing the database schema and authentication engine in Phase 01 (Part 1A: 26–28 Nov), the subsequent features of Part 1B (Host Listings, Guest Exploration, and Booking Inquiries) can be built upon a secure, typed, and concurrency-safe backend.

### Core Value Proposition
* **Zero Security Technical Debt:** Implements password hashing with **Argon2id** (memory cost 64 MB, 3 iterations) and dual-token JWT sessions with rotation from Day 1, ensuring compliance with DPDP Act 2023 and OWASP Top 10 standards.
* **Deterministic Role Isolation:** Enforces strict role boundaries (`GUEST`, `HOST`, `SUPER_ADMIN`) at the API and database levels, preventing privilege escalation and horizontal data leakage.
* **Rock-Solid Relational Core:** Normalizes user identity, auth credentials, session lifecycles, and host inquiry records with UUIDv4 primary keys, UTC timestamps, and strict foreign key integrity.

### Target Milestone
* **Phase 1 Part 1A Milestone:** Core Database Schema, Prisma Migrations, and NestJS `AuthModule` with registration, login, token refresh, and role-based route guards.

---

## 2. PHASE OBJECTIVES

1. **Deploy Production Prisma Relational Models:** Author and compile migrations for `User`, `UserRole`, `UserSession`, and `HostApplication` in `packages/database/prisma/schema.prisma`.
2. **Execute Local PostgreSQL Migration:** Successfully execute `prisma migrate dev` against the local PostgreSQL instance, creating all primary keys, indexes, and unique constraints.
3. **Implement Enterprise Authentication Module (`apps/api/src/modules/auth`):** Build NestJS controllers, services, strategies, and DTOs for user registration, credential authentication, session refresh, and logout.
4. **Implement Dual-Token Session Security:** Issue short-lived (15-min) Bearer JWT Access Tokens paired with rotating 7-day Refresh Tokens stored as Argon2id hashes and transmitted via `HttpOnly; SameSite=Strict; Secure` cookies.
5. **Establish Route Protection Infrastructure:** Deploy `JwtAuthGuard` and `@Roles(...)` decorator with `RolesGuard` to secure internal endpoints across all roles.
6. **Zero-Regression & Zero-Type-Error Gate:** Maintain 0 TypeScript compilation errors (`tsc --noEmit`) and 0 lint warnings across both `apps/api` and `apps/web`.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

* **Current State:** The repository contains a clean monorepo scaffold (`apps/web`, `apps/api`, `packages/database`, `packages/types`) with health endpoints, but lacks user identity tables, authentication routes, and access control guards.
* **User Problem:** Users (travelers, villa hosts, and platform administrators) cannot register, log in, or establish authenticated sessions. Host applicants cannot persist their onboarding applications, preventing verification workflows.
* **Commercial Rationale:** In a marketplace handling property access, financial transactions, and user identity, authentication is the cornerstone of trust. Establishing secure, audited authentication from the start ensures that future financial data (Razorpay payouts, Section 194-O TDS) and guest PII are safeguarded from unauthorized access.

---

## 4. EXPECTED OUTCOMES

* **User Experience Outcome:** Consumers can register as Guests or submit Host applications, log in securely with immediate feedback, and maintain persistent, safe sessions without frequent random logouts.
* **Engineering Outcome:** Fully typed, modular NestJS `AuthModule` and `UsersModule` utilizing Prisma Client, with Class-Validator DTO pipes enforcing input cleanliness (`whitelist: true, forbidNonWhitelisted: true`).
* **Security & Reliability Outcome:** Zero plaintext passwords, zero session fixation vectors, and complete isolation of administrative routes behind authenticated cryptographic guards.

---

## 5. REQUIREMENT SUMMARY & DECISION TRANSPARENCY

| Requirement Description | Classification Tag | Source / Decision Authority |
|---|---|---|
| PostgreSQL 16 local database migration | `[CONFIRMED REQUIREMENT]` | `TECH_STACK.md` / User Instruction |
| Argon2id password hashing standard | `[CONFIRMED REQUIREMENT]` | `SECURITY_GUIDELINES.md` Section 2.1 |
| 3 Initial User Roles: GUEST, HOST, SUPER_ADMIN | `[CONFIRMED REQUIREMENT]` | `PRD.md` / User Phase 1 Scope |
| 15-Minute Access Token + 7-Day Refresh Token | `[CONFIRMED REQUIREMENT]` | `SECURITY_GUIDELINES.md` Section 2.3 |
| Refresh Token stored in HttpOnly, SameSite=Strict cookie | `[CONFIRMED REQUIREMENT]` | `SECURITY_GUIDELINES.md` Section 2.3 |
| HostApplication model for pending host reviews | `[CONFIRMED REQUIREMENT]` | User Prompt / Part 1A Scope |
| Standardized Response Envelope `{ success, statusCode, message, data, meta }` | `[CONFIRMED REQUIREMENT]` | `API_Specification.md` Section 9 |
| Local developer mock mode for MSG91 OTP fallback | `[DERIVED REQUIREMENT]` | `SECURITY_GUIDELINES.md` / `TECH_STACK.md` |
| Co-Host delegation full matrix implementation | `[OUT OF SCOPE]` | Deferred to Phase 3 (Multi-Unit Operations) |

---

## 6. USER ROLES & PERMISSION MATRIX

| Endpoint / Operation | Public (Anon) | Guest | Host (Pending) | Host (Approved) | Super Admin |
|---|---|---|---|---|---|
| `POST /api/v1/auth/register` | Permitted | Denied (Auth) | Denied (Auth) | Denied (Auth) | Permitted |
| `POST /api/v1/auth/login` | Permitted | Permitted | Permitted | Permitted | Permitted |
| `POST /api/v1/auth/refresh` | Permitted (Cookie) | Permitted | Permitted | Permitted | Permitted |
| `POST /api/v1/auth/logout` | Denied | Permitted | Permitted | Permitted | Permitted |
| `GET /api/v1/auth/me` | Denied | Permitted (Own) | Permitted (Own) | Permitted (Own) | Permitted (Own) |
| `POST /api/v1/host-applications/submit` | Denied | Permitted | Permitted | Denied (Already Host) | Denied |
| `GET /api/v1/host-applications/admin/queries` | Denied | Denied | Denied | Denied | **Permitted (Admin Only)** |

---

## 7. FEATURE BREAKDOWN

### 1. Database Schema & Migration Foundation (`packages/database`)
* `User`: Stores core identity (email, phone, password hash, status: `ACTIVE`, `SUSPENDED`, `DELETED`).
* `Role`: Pre-seeded role definitions (`GUEST`, `HOST`, `SUPER_ADMIN`).
* `UserRole`: Many-to-many relationship linking users to explicit roles.
* `UserSession`: Tracks active refresh tokens, user agents, IP addresses, expiration dates, and revocation status.
* `HostApplication`: Captures prospective host onboarding submissions, stay types, room counts, location, query notes, and review status (`PENDING_REVIEW`, `APPROVED`, `REJECTED`).

### 2. Backend Authentication Engine (`apps/api/src/modules/auth`)
* **Password Hashing Service:** Encapsulates Argon2id hashing and verification with production tuning parameters.
* **JWT Token Service:** Issues signed access tokens and cryptographically random 256-bit refresh token strings.
* **Authentication Controller:** Exposes RESTful endpoints conforming to `/api/v1/auth/*`.
* **Token Rotation & Revocation Handler:** Automatically invalidates old refresh tokens upon use; revokes token families if reuse is detected.

### 3. Authorization & Security Infrastructure
* **JwtAuthGuard:** NestJS passport guard extracting Bearer tokens from authorization headers and validating cryptographic integrity.
* **RolesGuard & `@Roles(...)` Decorator:** Reflection-based metadata guard verifying active user roles against required endpoint annotations.
* **Current User Param Decorator (`@CurrentUser()`):** Type-safe decorator extracting authenticated user context from request objects.

---

## 8. DETAILED FUNCTIONAL REQUIREMENTS

### FR-01: User Registration
* The system shall allow users to register using `email`, `phone`, `password`, `firstName`, and `lastName`.
* The system shall enforce strong passwords (minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number, and 1 special character).
* The system shall reject duplicate emails and phone numbers with HTTP 409 Conflict.
* The system shall assign the `GUEST` role by default to all newly registered users.

### FR-02: Credential Authentication (Login)
* The system shall accept either `email` or verified `phone` alongside `password`.
* The system shall compare passwords using Argon2id.
* The system shall return generic error messaging (`"Invalid email, mobile number, or password"`) upon failure to prevent account enumeration.
* Upon successful authentication, the system shall return an HTTP 200 response with user profile data, access token, and set the refresh token in an `HttpOnly` cookie.

### FR-03: Session Refresh & Rotation
* The system shall expose `POST /api/v1/auth/refresh`.
* The endpoint shall read the refresh token from the `HttpOnly` cookie.
* The system shall verify the token hash in `UserSession`.
* Upon validation, the system shall invalidate the existing refresh token, generate a fresh token pair, update the database, and issue a replacement cookie.
* If a previously invalidated refresh token is presented, the system shall immediately revoke all active sessions for that user (compromise mitigation).

### FR-04: User Logout
* The system shall expose `POST /api/v1/auth/logout`.
* The system shall mark the current session as revoked in the database and clear the refresh token cookie with an expired `Max-Age=0`.

### FR-05: Host Application Persistence (Entity Scaffolding)
* The system shall provide database tables to record prospective host submissions (`HostApplication`) with full relational linkage to `User`.

---

## 9. COMPLETE USER WORKFLOWS

### Workflow 1: User Self-Registration
1. **Entry Point:** Frontend client submits `POST /api/v1/auth/register` with registration payload.
2. **DTO Validation:** NestJS `ValidationPipe` validates fields, email format, and password complexity.
3. **Uniqueness Check:** Service queries `User` table for existing email or phone.
4. **Password Hashing:** `AuthService` hashes password with Argon2id.
5. **Database Transaction:** Service creates `User` record, assigns `GUEST` role in `UserRole`.
6. **Session Creation:** Service generates Access Token (JWT) and Refresh Token, records `UserSession`.
7. **Response Serialization:** Sets `HttpOnly` cookie with refresh token; returns HTTP 201 with `{ success: true, data: { user, accessToken } }`.

### Workflow 2: User Login
1. **Entry Point:** Client submits `POST /api/v1/auth/login` with email/phone and password.
2. **Lookup:** Service queries user by email/phone.
3. **Verification:** Service verifies password via Argon2id.
4. **Status Guard:** Checks if user status is `ACTIVE`. Rejects if `SUSPENDED` or `DELETED`.
5. **Session Rotation:** Creates fresh `UserSession` entry.
6. **Response:** Sets cookie and returns HTTP 200 with tokens and assigned roles.

---

## 10. UI/UX & DESIGN SYSTEM REQUIREMENTS

*(Note: Phase 01 primary focus is backend & schema; frontend authentication screens will link to these contracts in accordance with `skills/UI_Guid.md`)*
* Form components must maintain minimum 44px mobile touch targets.
* Error states must display inline feedback without shifting form layout.
* Zero external uncoordinated color accents; adhere strictly to Navy (`#17365d`) and Blue (`#2868a8`) brand design tokens.

---

## 11. BUSINESS LOGIC & INVARIANT RULES

* **`[BR-AUTH-01]`**: Plaintext passwords must NEVER be saved in the database or logged in console logs.
* **`[BR-AUTH-02]`**: A user cannot possess duplicate identical roles.
* **`[BR-AUTH-03]`**: Access tokens must expire exactly 15 minutes after issuance.
* **`[BR-AUTH-04]`**: Refresh tokens must expire 7 days after issuance.
* **`[BR-AUTH-05]`**: Refresh token reuse must trigger immediate token family revocation.

---

## 12. DATA & RELATIONAL SCHEMA REQUIREMENTS

### Schema Declaration (`packages/database/prisma/schema.prisma`)

```prisma
enum UserStatus {
  ACTIVE
  SUSPENDED
  DELETED
}

enum ApplicationStatus {
  PENDING_REVIEW
  APPROVED
  REJECTED
}

model User {
  id               String            @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  email            String            @unique @db.VarChar(255)
  phone            String?           @unique @db.VarChar(20)
  passwordHash     String            @map("password_hash") @db.VarChar(255)
  firstName        String            @map("first_name") @db.VarChar(100)
  lastName         String            @map("last_name") @db.VarChar(100)
  avatarUrl        String?           @map("avatar_url") @db.VarChar(500)
  status           UserStatus        @default(ACTIVE)
  isEmailVerified  Boolean           @default(false) @map("is_email_verified")
  isPhoneVerified  Boolean           @default(false) @map("is_phone_verified")
  createdAt        DateTime          @default(now()) @map("created_at") @db.Timestamptz
  updatedAt        DateTime          @updatedAt @map("updated_at") @db.Timestamptz
  deletedAt        DateTime?         @map("deleted_at") @db.Timestamptz

  roles            UserRole[]
  sessions         UserSession[]
  hostApplications HostApplication[]

  @@map("users")
}

model Role {
  id          String     @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  name        String     @unique @db.VarChar(50) // GUEST, HOST, SUPER_ADMIN
  description String?    @db.VarChar(255)
  createdAt   DateTime   @default(now()) @map("created_at") @db.Timestamptz

  users       UserRole[]

  @@map("roles")
}

model UserRole {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId    String   @map("user_id") @db.Uuid
  roleId    String   @map("role_id") @db.Uuid
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role      Role     @relation(fields: [roleId], references: [id], onDelete: Restrict)

  @@unique([userId, roleId])
  @@map("user_roles")
}

model UserSession {
  id               String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId           String    @map("user_id") @db.Uuid
  refreshTokenHash String    @map("refresh_token_hash") @db.VarChar(255)
  userAgent        String?   @map("user_agent") @db.VarChar(500)
  ipAddress        String?   @map("ip_address") @db.VarChar(45)
  isRevoked        Boolean   @default(false) @map("is_revoked")
  expiresAt        DateTime  @map("expires_at") @db.Timestamptz
  createdAt        DateTime  @default(now()) @map("created_at") @db.Timestamptz
  updatedAt        DateTime  @updatedAt @map("updated_at") @db.Timestamptz

  user             User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@map("user_sessions")
}

model HostApplication {
  id              String            @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId          String            @map("user_id") @db.Uuid
  propertyName    String            @map("property_name") @db.VarChar(255)
  stayType        String            @map("stay_type") @db.VarChar(50) // Villa, Apartment, Homestay
  formattedAddress String?           @map("formatted_address") @db.VarChar(500)
  city            String            @db.VarChar(100)
  state           String            @db.VarChar(100)
  postalCode      String?           @map("postal_code") @db.VarChar(20)
  bedroomCount    Int               @map("bedroom_count")
  expectedPrice   BigInt            @map("expected_price_paise") // stored in integer paise
  queryNotes      String?           @map("query_notes") @db.Text
  status          ApplicationStatus @default(PENDING_REVIEW)
  rejectionReason String?           @map("rejection_reason") @db.Text
  reviewedBy      String?           @map("reviewed_by") @db.Uuid
  reviewedAt      DateTime?         @map("reviewed_at") @db.Timestamptz
  createdAt       DateTime          @default(now()) @map("created_at") @db.Timestamptz
  updatedAt       DateTime          @updatedAt @map("updated_at") @db.Timestamptz

  user            User              @relation(fields: [userId], references: [id], onDelete: Restrict)

  @@index([status])
  @@index([userId])
  @@map("host_applications")
}
```

---

## 13. API & BACKEND CONTRACT REQUIREMENTS

All endpoints adhere to the standard envelope format:

### Standard Success Envelope:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation completed successfully",
  "data": {},
  "meta": {
    "timestamp": "2026-11-26T12:00:00.000Z"
  }
}
```

### Endpoints Specification:
1. `POST /api/v1/auth/register` — Register new user account.
2. `POST /api/v1/auth/login` — Authenticate credentials, issue access token & refresh cookie.
3. `POST /api/v1/auth/refresh` — Rotate refresh token & issue new access token.
4. `POST /api/v1/auth/logout` — Revoke active session and clear cookie.
5. `GET /api/v1/auth/me` — Return current authenticated user profile and roles.

---

## 14. THIRD-PARTY INTEGRATIONS & EXTERNAL SERVICES

* **PostgreSQL 16:** Local instance provided by user on default port 5432.
* **MSG91 (SendOTP):** Out-of-scope for immediate Phase 01 Day 1 password login, but identity schema accommodates `isPhoneVerified` for seamless DLT integration in subsequent tasks.

---

## 15. NOTIFICATIONS, COMMUNICATIONS & ALERTS

* User registration triggers internal welcome event.
* Failed login attempts (>5 consecutive) trigger security event log.

---

## 16. SECURITY, PRIVACY & COMPLIANCE REQUIREMENTS

1. **Argon2id Standards:** `argon2.hash(password, { type: argon2.argon2id, memoryCost: 65536, timeCost: 3, parallelism: 1 })`.
2. **Cookie Attributes:** `HttpOnly; SameSite=Strict; Path=/api/v1/auth; Max-Age=604800` (Secure enabled in production).
3. **CORS Enforcement:** Allowed origins restricted to `http://localhost:3000` (local) and production domain.
4. **Header Hardening:** Helmet middleware configured on NestJS instance.

---

## 17. EDGE CASES, FAILURE MODES & RESILIENCE

* **Database Offline:** NestJS health checks report `DATABASE_DISCONNECTED` with HTTP 503 Service Unavailable.
* **Concurrent Token Refresh:** If two simultaneous requests arrive with the same valid refresh token, database row locking (`SELECT FOR UPDATE`) or atomic status transition prevents false revocation.
* **Invalid Payload Types:** Class-Validator DTO intercepts malformed requests before touching database.

---

## 18. VALIDATION RULES

* Email: Must conform to RFC 5322 regex.
* Phone: Must conform to E.164 standard (e.g. `+919876543210`).
* Names: Minimum 2 characters, maximum 100 characters, no dangerous HTML tags.

---

## 19. COMPONENT STATE MATRIX

* N/A for Phase 01 Backend & Schema tasks.

---

## 20. SCOPE DEFINITION

### In-Scope:
* Prisma schema compilation and local PostgreSQL migration.
* Seed script for foundational roles (`GUEST`, `HOST`, `SUPER_ADMIN`).
* NestJS `AuthModule`, `UsersModule`, and Prisma service connection.
* DTOs, interfaces, guards (`JwtAuthGuard`, `RolesGuard`), and strategies (`JwtStrategy`).
* Registration, Login, Refresh, Logout, and Profile endpoints.

---

## 21. OUT-OF-SCOPE ITEMS

* Property listings creation (Phase 1 Part 1B).
* Guest booking inquiry system (Phase 1 Part 1B).
* Razorpay payment gateway integration (Phase 2).
* Co-Host permission delegation matrix (Phase 3).
* Long-term lease agreements (Vertical 3).

---

## 22. DEPENDENCIES, PREREQUISITES & BLOCKERS

* Local PostgreSQL 16 server running and database created (`Experience Stays`).
* Database connection string configured in `.env`.
* Dependencies installed: `argon2`, `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `cookie-parser`.

---

## 23. ARCHITECTURAL IMPLEMENTATION SEQUENCE

```mermaid
flowchart TD
    T1["Task 1: Update packages/database/prisma/schema.prisma"] --> T2["Task 2: Configure Local DB Connection & Execute Migration"]
    T2 --> T3["Task 3: Create Role Seed Script & Populate Roles"]
    T3 --> T4["Task 4: Install Auth Dependencies in apps/api"]
    T4 --> T5["Task 5: Implement AuthService, Password Hash & JWT Strategy"]
    T5 --> T6["Task 6: Implement AuthController & DTO Validation Pipes"]
    T6 --> T7["Task 7: Implement JwtAuthGuard & RolesGuard"]
    T7 --> T8["Task 8: End-to-End API Verification & Automated Tests"]
```

---

## 24. VERIFIABLE ACCEPTANCE CRITERIA

1. `npx prisma migrate dev` creates tables (`users`, `roles`, `user_roles`, `user_sessions`, `host_applications`) in local PostgreSQL without errors.
2. `POST /api/v1/auth/register` successfully inserts a user, hashes password with Argon2id, and returns HTTP 201 with JWT.
3. `POST /api/v1/auth/login` verifies credentials and sets `HttpOnly` refresh cookie.
4. `POST /api/v1/auth/refresh` accepts cookie, rotates token, and returns fresh JWT.
5. `GET /api/v1/auth/me` returns HTTP 401 without token, and HTTP 200 with valid Bearer token.
6. `tsc --noEmit` completes with 0 errors across the entire workspace.

---

## 25. QUALITY ASSURANCE & TESTING REQUIREMENTS

* **Unit Tests:** Password hashing service validation, DTO input boundary checks.
* **Integration Tests:** Database user creation, duplicate constraint violation handling, token rotation flow.

---

## 26. PERFORMANCE & ACCESSIBILITY STANDARDS

* Password hashing latency bounded to ~150–250ms (balanced for security without CPU exhaustion).
* Database queries indexed by UUID primary keys and unique indexes.

---

## 27. RISK ASSESSMENT & MITIGATION STRATEGIES

| Identified Risk | Severity | Mitigation Strategy |
|---|---|---|
| Database name with spaces (`Experience Stays`) in connection URI | Medium | Ensure proper URL-encoding (`Experience%20Stays`) or use standard snake_case database identifier. |
| Token theft via XSS | High | Refresh tokens stored strictly in `HttpOnly` cookies inaccessible to JavaScript. |
| Insecure default admin | Critical | Super Admin role assigned strictly via manual seed or authorized database operation, never through public registration. |

---

## 28. OPEN QUESTIONS & PENDING DECISIONS

1. **Database Name Exact String:** Confirm whether local database is named `Experience Stays` or `experience_stays` so `.env` connection string matches exactly.
2. **Cookie Domain in Production:** Confirm VPS domain for cross-subdomain cookie sharing when deploying.

---

## 29. FUTURE HORIZON & EXTENSIBILITY CONSIDERATIONS

* The `User` model is structured to seamlessly support future OTP verification without breaking existing password credentials.
* The `HostApplication` entity directly feeds into the upcoming Super Admin Review portal in Phase 1 Part 1A Day 2.

---

## 30. PHASE SIGN-OFF & COMPLETION CHECKLIST

- [ ] Complete Phase 01 Document reviewed and approved.
- [ ] Local PostgreSQL database connected.
- [ ] Schema migrated and verified in pgAdmin.
- [ ] `AuthModule` implemented and verified via automated test calls.
- [ ] Daily changelog entry updated in `docs/changelogs/26-11-2026.md`.
