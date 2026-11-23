# EXPERIENCE STAYS — BACKEND REST API ARCHITECTURE & SPECIFICATION

**Document Name:** Comprehensive Backend REST API Specification & Contract Reference  
**File Identifier:** API_Specification.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Roles:** Backend Engineers (NestJS), Frontend Engineers (Next.js), QA Engineers, DevOps Engineers, AI Coding Agents (Antigravity, Cursor, Windsurf)  
**Document Status:** MANDATORY OPERATIONAL BLUEPRINT & CONTRACT REFERENCE — STRICTLY ENFORCEABLE  
**Author Baseline:** Senior Backend Architect, API Architect, NestJS Specialist & Technical Documentation Engineer (8+ Years Production Experience)  
**Implementation Status Disclosure:** The project is currently in the technical specification and architectural definition phase. No backend controllers, DTOs, or routes are currently instantiated in code. All endpoints documented herein represent the authoritative **`[PROPOSED]`** API design and contracts to be implemented in accordance with [PRD.md](file:///d:/experiencestays/PRD.md), [TECH_STACK.md](file:///d:/experiencestays/TECH_STACK.md), [Database_Schema.md](file:///d:/experiencestays/Database_Schema.md), [SECURITY_GUIDELINES.md](file:///d:/experiencestays/SECURITY_GUIDELINES.md), and [Testing_Guidelines.md](file:///d:/experiencestays/Testing_Guidelines.md).

---

## TABLE OF CONTENTS

1. [API Overview](#1-api-overview)
2. [API Design Principles](#2-api-design-principles)
3. [API Naming Conventions](#3-api-naming-conventions)
4. [HTTP Methods & Their Usage](#4-http-methods--their-usage)
5. [API Versioning](#5-api-versioning)
6. [Authentication & Authorization](#6-authentication--authorization)
7. [API Endpoint Documentation Standard](#7-api-endpoint-documentation-standard)
8. [Request Structure & Validation](#8-request-structure--validation)
9. [Standard API Response Structure](#9-standard-api-response-structure)
10. [HTTP Status Codes](#10-http-status-codes)
11. [API Pagination, Filtering & Sorting](#11-api-pagination-filtering--sorting)
12. [API Rate Limiting](#12-api-rate-limiting)
13. [API Security Standards](#13-api-security-standards)
14. [API Module-wise Organization](#14-api-module-wise-organization)
15. [Authentication API Specifications](#15-authentication-api-specifications)
16. [Booking API Specifications](#16-booking-api-specifications)
17. [Payment API Specifications](#17-payment-api-specifications)
18. [Webhook Specifications](#18-webhook-specifications)
19. [File & Media API Specifications](#19-file--media-api-specifications)
20. [API Business Logic & Workflow Rules](#20-api-business-logic--workflow-rules)
21. [API Error Handling](#21-api-error-handling)
22. [API Performance Guidelines](#22-api-performance-guidelines)
23. [API Testing Requirements](#23-api-testing-requirements)
24. [API Documentation & Change Management](#24-api-documentation--change-management)
25. [AI Agent Specific API Rules](#25-ai-agent-specific-api-rules)
26. [API Endpoint Inventory](#26-api-endpoint-inventory)
27. [Recommended API Documentation Template](#27-recommended-api-documentation-template)
28. [Additional Experience Stays-Specific API Modules](#28-additional-experience-stays-specific-api-modules)
    * [Section A: Explore & Discovery APIs](#section-a-explore--discovery-apis)
    * [Section B: Property Management APIs](#section-b-property-management-apis)
    * [Section C: Wishlist APIs](#section-c-wishlist-apis)
    * [Section D: Trips & Map APIs](#section-d-trips--map-apis)
    * [Section E: Messaging & Booking Request APIs](#section-e-messaging--booking-request-apis)
    * [Section F: Profile & Account APIs](#section-f-profile--account-apis)
    * [Section G: Host & Co-host APIs](#section-g-host--co-host-apis)
    * [Section H: Super Admin APIs](#section-h-super-admin-apis)
    * [Section I: Notification APIs](#section-i-notification-apis)

---

## 1. API OVERVIEW

The Experience Stays backend provides a high-availability, low-latency, stateless REST API engineered with the **NestJS** application framework (Node.js/TypeScript). It exposes structured JSON endpoints consumed by the Next.js frontend web application, future mobile client applications, and authenticated external third-party webhook dispatchers.

### 1.1 Architectural Baseline & Protocols
* **Architectural Style:** Resource-oriented RESTful API architecture following Richardson Maturity Model Level 2/3 conventions.
* **Underlying Protocol:** Strict HTTPS (TLS 1.3 in production) over TCP/IP. Unencrypted HTTP traffic is permanently redirected to HTTPS at the Nginx edge gateway with HTTP Strict Transport Security (`HSTS`).
* **Data Interchange Format:** `application/json` (UTF-8) for all standard request payloads and response bodies. Multipart file submissions (`multipart/form-data`) are restricted strictly to media upload endpoints.
* **Runtime Framework:** NestJS 10.x running on Node.js 20+ LTS, structured in modular domain boundaries (`AuthModule`, `PropertiesModule`, `BookingsModule`, `PaymentsModule`, `UsersModule`).
* **API Documentation Framework:** OpenAPI 3.0 specification auto-generated via `@nestjs/swagger` accessible via `/api/docs` in non-production environments.

### 1.2 Base URLs by Environment

| Environment | Base URL Context | Purpose & Accessibility |
|---|---|---|
| **Local Development** | `http://localhost:3000/api/v1` | Local developer containers & mock runs |
| **Testing / CI** | `http://127.0.0.1:4000/api/v1` | Headless automated integration test harnesses |
| **Staging** | `https://staging-api.experiencestays.com/api/v1` | Pre-production UAT, vendor sandboxes |
| **Production** | `https://api.experiencestays.com/api/v1` | Live consumer marketplace traffic |

---

## 2. API DESIGN PRINCIPLES

1. **Stateless Operations:** Every API request must carry all the identity and authentication context necessary to execute. The backend maintains zero in-memory session affinity, enabling horizontal scaling across worker processes.
2. **Deterministic Contract Envelopes:** Every response returned by the API adheres to an unyielding standard envelope (`{ success, message, data, meta }` or `{ success, message, error }`).
3. **Strict Separation of Concerns:** Controllers handle strictly HTTP deserialization, routing, rate limiting, and guard execution. Domain business rules, calculations, and data transactions reside strictly inside injectable NestJS Services.
4. **Authoritative Server-Side Validation:** Client-submitted pricing figures, discount totals, commission calculations, and role flags are **never trusted**. All financial amounts and business permissions are derived and verified server-side.
5. **Idempotent State-Changing Mutations:** Payment processing, reservation creations, and refund requests enforce distributed idempotency keys (`Idempotency-Key` header) to absorb client retry bursts and duplicate network submissions safely.
6. **Zero Breaking Changes:** Existing API contracts must not be mutated without following the formal API deprecation and versioning lifecycle.

---

## 3. API NAMING CONVENTIONS

Experience Stays enforces a predictable, resource-oriented URI taxonomy:
* **Format:** Lowercase alphanumeric characters; multi-word resource segments use kebab-case (e.g. `/property-categories`, `/co-host-invitations`).
* **Plural Resource Nouns:** URIs represent resource collections in plural form (e.g. `/properties`, `/bookings`, `/users`, `/wishlists`).
* **Resource Identification:** Entity identifiers are passed as path parameters following the resource noun: `/properties/:propertyId`. All entity identifiers are formatted as RFC 4122 standard UUIDs.
* **Hierarchical Nesting:** Sub-resources are nested only when a strict parent-child ownership relationship exists (e.g. `/properties/:propertyId/images`, `/properties/:propertyId/reviews`, `/conversations/:conversationId/messages`).
* **Verbs in URLs Prohibited:** HTTP methods define the action; URIs never contain action verbs (e.g., use `POST /bookings` instead of `/createBooking`; use `DELETE /properties/:id` instead of `/deleteProperty`). Specialized state transitions utilize resource-level sub-actions (e.g., `POST /bookings/:id/cancel`).

---

## 4. HTTP METHODS & THEIR USAGE

| HTTP Method | Operation Category | Idempotency | Safe (Read-Only) | Experience Stays Usage Pattern |
|---|---|---|---|---|
| **GET** | Resource Retrieval | YES | YES | Fetching listings, user profiles, booking summaries, availability blocks. Modifies zero state. |
| **POST** | Resource Creation / Action | NO (Without Key) | NO | Creating bookings, submitting OTPs, processing payments, authoring reviews. Requires idempotency header on financial operations. |
| **PUT** | Complete Replacement | YES | NO | Overwriting entire profile preferences or whole property configuration records. |
| **PATCH** | Partial Mutation | NO / Contextual | NO | Updating property status, toggling notification flags, modifying specific listing fields. |
| **DELETE** | Resource Deactivation | YES | NO | Removing wishlist items, revoking co-host grants, initiating account soft-deletion. |

---

## 5. API VERSIONING

Experience Stays adopts **URI Path Versioning** (`/api/v1/...`) to provide transparent contract lifecycle governance.

### 5.1 Versioning Rules & Breaking Changes
* **Current Operational Version:** `v1` (`/api/v1/`).
* **Definition of Breaking Change:**
  * Modifying existing field names or data types in request DTOs or response payloads.
  * Removing existing endpoints, query parameters, or response attributes.
  * Introducing mandatory headers or request body fields.
  * Changing HTTP status code mappings on existing error states.
* **Additive Non-Breaking Changes (Permitted in Current Version):**
  * Adding new optional fields to request bodies.
  * Adding new attributes to response `data` payloads.
  * Introducing entirely new standalone endpoints.
* **Deprecation Policy:** When an endpoint or contract is designated for deprecation:
  1. The response includes an HTTP `Sunset` header (`Sunset: Wed, 11 Nov 2027 00:00:00 GMT`) and a `Deprecation: true` header.
  2. A minimum **6-month migration window** is enforced prior to physical endpoint retirement.

---

## 6. AUTHENTICATION & AUTHORIZATION

API security relies on a dual-token JWT model paired with NestJS Guards implementing strict Role-Based and Object-Level Access Control.

### 6.1 Authentication Mechanism
* **Public Endpoints:** Open to unauthenticated clients (e.g. `GET /api/v1/properties`, `GET /api/v1/explore/recently-viewed`, `POST /api/v1/auth/login`).
* **Protected Endpoints:** Require an RFC 6750 Bearer token passed in the `Authorization` header (`Authorization: Bearer <JWT>`).
* **Token Lifecycles:**
  * **Access Token:** Short-lived (15 minutes). Signed with RS256 / HS256 containing `{ sub: userId, roles: [...] }`. Verified in-memory on every request.
  * **Refresh Token:** Long-lived (7 days). Stored in an `HttpOnly; SameSite=Strict; Secure` cookie. Subject to single-use token family rotation backed by the `user_sessions` database table.

### 6.2 Role & Permission Boundary Matrix

| User Role | Base Platform Access | Prohibited Operations (HTTP 403 Forbidden) |
|---|---|---|
| **Guest** | Search stays, manage personal wishlists, book properties, chat with hosts, review completed stays | Modifying listings, managing host calendars, viewing other users' private bookings, accessing admin audit logs |
| **Host** | Create & edit owned listings, set nightly pricing, block availability, view earnings, invite co-hosts | Accessing other hosts' properties, editing platform commission rates, viewing guest payment card tokens |
| **Co-Host** | Execute specific capabilities delegated by the host for an assigned property (e.g. `CAN_MANAGE_PHOTOS`, `CAN_MESSAGE_GUESTS`) | **Hardcoded Prohibition:** Viewing host bank account numbers, viewing host PAN/GSTIN, or initiating payout withdrawals |
| **Super Admin** | Platform-wide listing moderation, KYC approvals, user suspension, fee configuration, financial audit oversight | Executing high-value payouts (> ₹25,000) without secondary admin dual-authorization |

### 6.3 Object-Level Authorization & IDOR Defense
Every controller handling parameterized routes (e.g. `/properties/:propertyId`, `/bookings/:bookingId`) executes a NestJS Ownership Guard verifying that the authenticated user (`req.user.id`) either:
1. Matches the `host_id` of the property or `guest_user_id` of the booking.
2. Holds an active `property_cohosts` assignment with the required permission code.
3. Possesses verified `SUPER_ADMIN` privileges.
Attempts to access unauthorized foreign entity IDs return HTTP `403 Forbidden` (or HTTP `404 Not Found` to prevent entity enumeration).

---

## 7. API ENDPOINT DOCUMENTATION STANDARD

To ensure absolute consistency across frontend and backend implementations, all documented endpoints adhere to an unyielding 9-point contract template:
1. **Endpoint Identity:** HTTP Verb, Versioned Route, Functional Module, and Implementation Status (`[PROPOSED]`).
2. **Access & Guards:** Authentication requirement, allowed roles, granular co-host permission codes, and ownership requirements.
3. **Request Specification:** Path parameters, query parameters, custom headers (`Idempotency-Key`, pagination tokens), and raw JSON request body schema.
4. **Validation Rules:** Mandatory fields, optional attributes, data types, string length bounds, numeric limits, and regex constraints.
5. **Response Contracts:** Concrete JSON examples for HTTP 200/201 Success payloads and expected HTTP 4xx/5xx Error envelopes.
6. **Business Logic & Invariants:** Specific business rules, state machine transitions, and concurrency safeguards enforced during processing.
7. **Database Dependencies:** Target relational tables and foreign keys as defined in [Database_Schema.md](file:///d:/experiencestays/Database_Schema.md).
8. **Security & Rate Limits:** Applicable throttle limits, data masking policies, and sensitive field redaction rules.
9. **Test Scenario Coverage:** Positive happy paths, negative boundary conditions, and edge-case testing expectations.

---

## 8. REQUEST STRUCTURE & VALIDATION

### 8.1 Input Sanitization & NestJS ValidationPipe
All inbound HTTP requests are parsed through a global NestJS `ValidationPipe` configured with zero-trust parameters:

```typescript
// Global ValidationPipe configuration standard
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,              // Strips un-whitelisted properties automatically
    forbidNonWhitelisted: true,  // Rejects requests with unexpected fields (HTTP 400)
    transform: true,              // Auto-transforms payloads to DTO instances
    transformOptions: {
      enableImplicitConversion: true
    }
  })
);
```

### 8.2 Standard Field Formats
* **Identifier References:** Must be valid RFC 4122 UUID strings (e.g., `11111111-1111-1111-1111-111111111111`). Validated via `@IsUUID()`.
* **Dates (Calendar Days):** Strict ISO 8601 calendar date `YYYY-MM-DD` (e.g., `2026-12-10`). Validated via `@IsISO8601({ strict: true })`.
* **Timestamps:** Strict ISO 8601 UTC string with timezone offset (e.g., `2026-11-23T15:30:00.000Z`).
* **Phone Numbers:** Strict international E.164 standard (e.g., `+919876543210`). Validated via `@IsPhoneNumber('IN')` or regex `^\+[1-9]\d{1,14}$`.
* **Monetary Values:** Represented in integer minor units (Indian Paise: 1 INR = 100 paise) typed as `integer` or stringified BigInt to prevent floating-point loss. A nightly price of ₹5,500.00 is submitted as `550000`.

---

## 9. STANDARD API RESPONSE STRUCTURE

All API responses are wrapped in a deterministic envelope generated by a global NestJS `TransformInterceptor` and `HttpExceptionFilter`.

### 9.1 Standard Success Response Envelope
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Resource retrieved successfully",
  "data": {},
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 20,
      "totalItems": 142,
      "totalPages": 8,
      "hasNextPage": true,
      "hasPreviousPage": false
    },
    "timestamp": "2026-11-23T15:30:00.000Z"
  }
}
```

### 9.2 Standard Error Response Envelope
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed on submitted payload",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "checkOutDate",
        "issue": "checkOutDate must be after checkInDate"
      },
      {
        "field": "adultsCount",
        "issue": "adultsCount must be at least 1"
      }
    ]
  },
  "timestamp": "2026-11-23T15:30:00.000Z",
  "path": "/api/v1/bookings"
}
```

---

## 10. HTTP STATUS CODES

The API utilizes standard RFC 7231 HTTP status codes to communicate execution outcomes unambiguously:

| Code | Status Text | Usage in Experience Stays REST API |
|---|---|---|
| **200** | OK | Successful `GET` queries, `PATCH` updates, or standard resource operations. |
| **201** | Created | Successful `POST` creations (e.g., new booking, listing created, review submitted). |
| **204** | No Content | Successful `DELETE` operations returning an empty payload. |
| **400** | Bad Request | DTO validation failure, chronological date inversion, invalid input syntax. |
| **401** | Unauthorized | Missing, expired, or cryptographically invalid JWT access token. |
| **403** | Forbidden | Valid token, but user lacks role, co-host grant, or ownership authority (IDOR defense). |
| **404** | Not Found | Requested entity UUID does not exist or has been soft-deleted. |
| **409** | Conflict | State conflict: overlapping reservation dates, double booking attempt, duplicate key. |
| **422** | Unprocessable Entity | Semantically invalid payload (e.g., booking duration exceeds 30 nights). |
| **429** | Too Many Requests | Rate limit threshold exceeded. Client must pause based on `Retry-After` header. |
| **500** | Internal Server Error | Unhandled server exception. Raw database/system errors are masked; internal trace logged. |
| **503** | Service Unavailable | External vendor outage (e.g. Razorpay or MSG91 downtime) or maintenance mode. |

---

## 11. API PAGINATION, FILTERING & SORTING

### 11.1 Pagination Strategy
* **Cursor-Based Pagination (Mandatory for High-Volume Feeds):** Used for infinite-scroll explore pages, message threads, and review listings to guarantee stable performance without large `OFFSET` penalties.
  * Query parameters: `?cursor=<uuid>&limit=20`
* **Page-Based Pagination (Permitted for Admin Grids):**
  * Query parameters: `?page=1&limit=20` (Default `limit=20`; maximum permitted `limit=100`).

### 11.2 Filtering Conventions
Filter parameters are passed as flat, URL-encoded query parameters:
* Geographic: `?city=jaipur&neighbourhood=c-scheme`
* Date Availability: `?checkIn=2026-12-10&checkOut=2026-12-15`
* Price Band (in Paise): `?minPrice=200000&maxPrice=800000` (₹2,000 to ₹8,000)
* Capacity: `?guests=4&bedrooms=2&beds=2`
* Amenities: `?amenities=wifi,pool,parking` (comma-separated string parsed to string array)

### 11.3 Sorting Conventions
Sorting is declared via `sort` query parameter using standard `<field>_<direction>` format:
* `?sort=price_asc` / `?sort=price_desc`
* `?sort=rating_desc` (Highest rated first)
* `?sort=created_desc` (Newest first)

---

## 12. API RATE LIMITING

Rate limiting is enforced at the NestJS layer via `@nestjs/throttler` backed by an in-memory Redis cluster. Limits apply dynamically based on client IP for unauthenticated routes and `userId` for authenticated routes.

### 12.1 Proposed Tiered Throttle Schedule `[PROPOSED]`

| Endpoint Tier / Path | Request Window | Permitted Requests | Exceeded Action |
|---|---|---|---|
| **Public Explore / Search** | 60 seconds | 120 requests | HTTP 429 with `Retry-After: 60` |
| **Authentication (`/auth/login`, `/register`)** | 60 seconds | 5 requests | HTTP 429 with 5-minute progressive lockout |
| **OTP Dispatch (`/auth/otp/send`)** | 60 seconds | 1 request (hard cooldown) | HTTP 429 with exact remaining cooldown seconds |
| **OTP Verification (`/auth/otp/verify`)** | 60 seconds | 3 requests (max attempts) | Permanent invalidation of target OTP on 3rd failure |
| **Booking Creation (`POST /bookings`)** | 60 seconds | 30 requests | HTTP 429 rate limit exception |
| **Media File Uploads (`/media/upload`)** | 60 seconds | 10 uploads | HTTP 429 file ingestion block |

---

## 13. API SECURITY STANDARDS

All API endpoints strictly comply with the policies set forth in [SECURITY_GUIDELINES.md](file:///d:/experiencestays/SECURITY_GUIDELINES.md):
1. **Helmet Security Headers:** Every API response includes `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
2. **CORS Whitelisting:** Cross-Origin Resource Sharing is strictly locked to approved consumer domains (`https://experiencestays.com`, `https://admin.experiencestays.com`). Wildcard `*` origins are strictly prohibited.
3. **Webhook HMAC-SHA256 Verification:** External incoming webhooks from Razorpay and MSG91 must carry valid cryptographic HMAC signatures in request headers (`x-razorpay-signature`). Tampered payloads are rejected with HTTP 401.
4. **Zero PII in Responses:** Passwords, password hashes, plain OTPs, full PAN numbers, bank CVVs, and credit card numbers are stripped from API outputs via class-transformer `@Exclude()` decorators.

---

## 14. API MODULE-WISE ORGANIZATION

The Experience Stays REST API is organized into 16 decoupled functional modules matching backend domain boundaries:

| Module Identifier | URI Prefix | Core Functional Responsibilities |
|---|---|---|
| **AuthModule** | `/api/v1/auth` | User registration, login, OTP verification, JWT session renewal |
| **UsersModule** | `/api/v1/users` | Profile retrieval, user preferences, account settings, soft-deletion |
| **PropertiesModule** | `/api/v1/properties` | Listing discovery, details, host CRUD, amenities, house rules |
| **SearchModule** | `/api/v1/search` | Multi-attribute listing search, full-text search, map viewport bounding box |
| **AvailabilityModule** | `/api/v1/availability` | Daily calendar blocks, seasonal pricing overrides, minimum stay checks |
| **BookingsModule** | `/api/v1/bookings` | Availability verification, quote calculation, reservation lifecycle |
| **PaymentsModule** | `/api/v1/payments` | Razorpay order creation, payment verification, transaction ledgers |
| **RefundsModule** | `/api/v1/refunds` | Cancellation refunds, host service defaults, dispute settlements |
| **ReviewsModule** | `/api/v1/reviews` | Verified stay evaluations, category ratings, host review responses |
| **MessagingModule** | `/api/v1/conversations` | Context-bound chat threads, booking requests, contact info redaction |
| **NotificationsModule** | `/api/v1/notifications` | In-app notification feeds, unread counters, delivery preference toggles |
| **WishlistsModule** | `/api/v1/wishlists` | Curated property collections, save/remove actions, duplicate prevention |
| **HostDashboardModule** | `/api/v1/host` | Host metrics, upcoming reservations, earnings summaries, payout logs |
| **CoHostModule** | `/api/v1/co-hosts` | Co-host invitations, granular permission delegation, access revocation |
| **AdminModule** | `/api/v1/admin` | Listing verification, user moderation, dispute resolution, audit logs |
| **MediaModule** | `/api/v1/media` | Pre-signed URL generation, image uploads, binary magic-byte inspection |
`;

---

## 15. AUTHENTICATION API SPECIFICATIONS

The Authentication module governs identity creation, multi-factor OTP verification, session token issuance, and credential rotation.

### 15.1 Endpoint: User Registration `[PROPOSED]`
* **Endpoint:** `POST /api/v1/auth/register`
* **Purpose:** Registers a new user account with phone, email, name, and password.
* **Access Control:** Public. Unauthenticated.
* **Request Headers:** `Content-Type: application/json`

#### Request Body
```json
{
  "phone": "+919876543210",
  "email": "priya.sharma@example.com",
  "password": "SecurePassword#2026",
  "firstName": "Priya",
  "lastName": "Sharma",
  "preferredLanguage": "en"
}
```

#### Validation Rules
* `phone`: Required. E.164 international format. Must be unique in `users` table.
* `email`: Optional. Valid normalized lowercase email format. Must be unique if provided.
* `password`: Required. Min 8 characters, at least 1 uppercase, 1 lowercase, 1 digit, 1 special character.
* `firstName`: Required. Min 2, max 50 characters.
* `lastName`: Required. Min 2, max 50 characters.

#### Success Response (`HTTP 201 Created`)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully. Please verify your phone number via OTP.",
  "data": {
    "userId": "11111111-1111-1111-1111-111111111111",
    "phone": "+919876543210",
    "email": "priya.sharma@example.com",
    "isPhoneVerified": false,
    "status": "PENDING_VERIFICATION"
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

#### Error Responses
* `400 Bad Request`: Validation failure on phone/password regex.
* `409 Conflict`: Phone number or email is already registered.

---

### 15.2 Endpoint: Request OTP `[PROPOSED]`
* **Endpoint:** `POST /api/v1/auth/otp/send`
* **Purpose:** Generates a CSPRNG 6-digit OTP and dispatches it via MSG91 SMS gateway.
* **Access Control:** Public. Unauthenticated.
* **Rate Limits:** Maximum 1 request per 60 seconds per phone number; maximum 5 per rolling hour.

#### Request Body
```json
{
  "phone": "+919876543210",
  "purpose": "LOGIN"
}
```

#### Validation Rules
* `phone`: Required. E.164 international phone number.
* `purpose`: Required. Enum: `LOGIN`, `REGISTER`, `PASSWORD_RESET`, `PAYOUT_UPDATE`.

#### Success Response (`HTTP 200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "OTP dispatched successfully",
  "data": {
    "phone": "+919876543210",
    "expiresInSeconds": 120,
    "cooldownSeconds": 60
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

#### Error Responses
* `429 Too Many Requests`: 60-second cooldown active or hourly throttle breached (`"Please wait 42 seconds before requesting another OTP"`).

---

### 15.3 Endpoint: Verify OTP & Issue Tokens `[PROPOSED]`
* **Endpoint:** `POST /api/v1/auth/otp/verify`
* **Purpose:** Verifies submitted 6-digit code. On success, issues JWT Access Token in JSON and sets Refresh Token in `HttpOnly; SameSite=Strict; Secure` cookie.
* **Access Control:** Public.

#### Request Body
```json
{
  "phone": "+919876543210",
  "otp": "482915",
  "purpose": "LOGIN"
}
```

#### Success Response (`HTTP 200 OK`)
* **Response Headers:** `Set-Cookie: refresh_token=<JWT>; Path=/api/v1/auth; HttpOnly; SameSite=Strict; Secure; Max-Age=604800`
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Authentication successful",
  "data": {
    "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 900,
    "user": {
      "id": "11111111-1111-1111-1111-111111111111",
      "phone": "+919876543210",
      "firstName": "Priya",
      "lastName": "Sharma",
      "roles": ["GUEST", "HOST"]
    }
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

#### Error Responses
* `400 Bad Request`: OTP expired or invalid code submitted (`attemptsRemaining: 2`).
* `403 Forbidden`: 3 failed attempts reached; OTP permanently invalidated.

---

### 15.4 Endpoint: Token Refresh `[PROPOSED]`
* **Endpoint:** `POST /api/v1/auth/refresh`
* **Purpose:** Rotates refresh token and issues a fresh 15-minute access token.
* **Access Control:** Public (reads refresh token from cookie).
* **Security Rule:** Single-use rotation. If a previously used refresh token is presented, all active sessions for that user are immediately revoked (reuse detection).

---

## 16. BOOKING API SPECIFICATIONS

The Booking module coordinates availability verification, authoritative price quotation, reservation lifecycle state transitions, and double-booking elimination.

### 16.1 Endpoint: Calculate Authoritative Price Quote `[PROPOSED]`
* **Endpoint:** `POST /api/v1/bookings/quote`
* **Purpose:** Computes the definitive, server-side financial breakdown for prospective dates, guest counts, and options prior to reservation creation.
* **Access Control:** Public / Guest.
* **Idempotency:** Safe query (does not persist state).

#### Request Body
```json
{
  "propertyId": "22222222-2222-2222-2222-222222222222",
  "checkInDate": "2026-12-10",
  "checkOutDate": "2026-12-14",
  "adultsCount": 2,
  "childrenCount": 1,
  "infantsCount": 0,
  "petsCount": 0
}
```

#### Validation Rules
* `propertyId`: Required. Valid UUID of an active, published property.
* `checkInDate`: Required. Must be today or future date (`>= CURRENT_DATE`).
* `checkOutDate`: Required. Must be strictly after `checkInDate`. Duration bounded between 1 and 30 nights.
* Total guests (`adultsCount + childrenCount`): Must not exceed `property.maxGuests`.

#### Success Response (`HTTP 200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Authoritative price quote calculated successfully",
  "data": {
    "propertyId": "22222222-2222-2222-2222-222222222222",
    "checkInDate": "2026-12-10",
    "checkOutDate": "2026-12-14",
    "totalNights": 4,
    "pricingBreakdown": {
      "nightlyBaseRatePaise": 600000,
      "totalNightlyAmountPaise": 2400000,
      "cleaningFeePaise": 100000,
      "extraGuestFeePaise": 0,
      "platformServiceFeePaise": 250000,
      "taxGstPaise": 45000,
      "grossTotalAmountPaise": 2795000,
      "currency": "INR"
    },
    "cancellationPolicy": {
      "policyType": "FLEXIBLE",
      "fullRefundCutoff": "2026-12-09T14:00:00.000Z",
      "description": "Full refund up to 24 hours prior to check-in"
    }
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

#### Error Responses
* `400 Bad Request`: Date chronology inversion or stay duration exceeds 30 nights.
* `409 Conflict`: One or more requested dates are already reserved or host-blocked.

---

### 16.2 Endpoint: Create Booking `[PROPOSED]`
* **Endpoint:** `POST /api/v1/bookings`
* **Purpose:** Creates a reservation contract in `PENDING_PAYMENT` status, generates an immutable `booking_price_snapshots` record, and acquires a calendar hold.
* **Access Control:** Authenticated `GUEST`.
* **Request Headers:**
  * `Authorization: Bearer <JWT>`
  * `Idempotency-Key: <UUID>` (Mandatory)

#### Request Body
```json
{
  "propertyId": "22222222-2222-2222-2222-222222222222",
  "checkInDate": "2026-12-10",
  "checkOutDate": "2026-12-14",
  "adultsCount": 2,
  "childrenCount": 1,
  "infantsCount": 0,
  "petsCount": 0,
  "specialRequests": "Early luggage drop-off if possible"
}
```

#### Success Response (`HTTP 201 Created`)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Booking created successfully. Please complete payment within 15 minutes.",
  "data": {
    "bookingId": "33333333-3333-3333-3333-333333333333",
    "bookingReference": "EXP-2026-8921",
    "status": "PENDING_PAYMENT",
    "paymentStatus": "UNPAID",
    "grossTotalAmountPaise": 2795000,
    "paymentDeadline": "2026-11-23T15:45:00.000Z",
    "property": {
      "id": "22222222-2222-2222-2222-222222222222",
      "title": "Luxury Heritage Haveli",
      "coverImageUrl": "https://cdn.experiencestays.com/img1.webp"
    }
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

#### Concurrency & Business Rules
* **Kernel Exclusion Enforcement:** The PostgreSQL `excl_booking_no_overlap` constraint prevents overlapping bookings.
* **Payment Expiration Window:** If payment capture is not completed within 15 minutes, the booking transitions to `EXPIRED` and the calendar hold is released.

---

### 16.3 Endpoint: Cancel Booking `[PROPOSED]`
* **Endpoint:** `POST /api/v1/bookings/:bookingId/cancel`
* **Purpose:** Cancels a confirmed or pending booking, calculates refund eligibility based on the snapshotted cancellation policy, and releases the calendar dates.
* **Access Control:** Authenticated `GUEST` (owning user) or property `HOST`.

---

## 17. PAYMENT API SPECIFICATIONS

The Payment module interfaces with the certified payment gateway (Razorpay), verifies payment signatures, records transaction ledgers, and manages escrow disbursements.

### 17.1 Endpoint: Create Payment Order `[PROPOSED]`
* **Endpoint:** `POST /api/v1/payments/create-order`
* **Purpose:** Instantiates a Razorpay payment order (`order_xxx`) for a booking in `PENDING_PAYMENT` status.
* **Access Control:** Authenticated `GUEST` (booking owner).

#### Request Body
```json
{
  "bookingId": "33333333-3333-3333-3333-333333333333"
}
```

#### Success Response (`HTTP 201 Created`)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Payment order generated",
  "data": {
    "paymentId": "44444444-4444-4444-4444-444444444444",
    "gatewayOrderId": "order_NX8129Akd102",
    "amountPaise": 2795000,
    "currency": "INR",
    "razorpayKeyId": "rzp_test_public_key_abc"
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

---

## 18. WEBHOOK SPECIFICATIONS

External webhook handlers ingest asynchronous callbacks from third-party partners. All webhook endpoints enforce HMAC signature verification and database idempotency logging.

### 18.1 Endpoint: Razorpay Payment Webhook `[PROPOSED]`
* **Endpoint:** `POST /api/v1/webhooks/razorpay`
* **Purpose:** Handles server-to-server transaction notifications (`payment.captured`, `payment.failed`, `refund.processed`).
* **Authentication:** Cryptographic HMAC-SHA256 signature passed in `X-Razorpay-Signature` header.

#### Processing Logic & Invariants
1. **Raw Body Verification:** Compares computed HMAC of raw request body against `X-Razorpay-Signature` using the shared secret. If invalid, returns HTTP `401 Unauthorized`.
2. **Idempotency Guard:** Checks `payment_webhook_events` table for `event_id`. If previously processed, responds `HTTP 200 { "received": true, "duplicate": true }` and halts processing.
3. **Atomic Booking Transition:** On `payment.captured`, atomically updates `payments.status = 'CAPTURED'` and `bookings.status = 'CONFIRMED'`, and schedules host payout for the guest check-out date (`scheduled_payout_date = check_out_date`).
4. **Response:** Must respond with `HTTP 200 OK` within 5 seconds to satisfy gateway SLA.

---

### 18.2 Endpoint: MSG91 SMS Delivery Webhook `[PROPOSED]`
* **Endpoint:** `POST /api/v1/webhooks/msg91`
* **Purpose:** Captures delivery receipts for OTP and transactional SMS notifications.
`;

---

## 19. FILE & MEDIA API SPECIFICATIONS

The Media module governs secure uploads, image re-encoding, access authorization, and pre-signed storage delivery to Cloudflare R2 / AWS S3 buckets.

### 19.1 Endpoint: Request Pre-Signed Upload URL `[PROPOSED]`
* **Endpoint:** `POST /api/v1/media/upload-url`
* **Purpose:** Generates a short-lived (15-minute) pre-signed PUT URL permitting the client to upload binary image files directly to private object storage without loading the NestJS server.
* **Access Control:** Authenticated `HOST`, `CO_HOST` (with `CAN_MANAGE_PHOTOS`), or `GUEST`.

#### Request Body
```json
{
  "fileName": "living-room.jpg",
  "mimeType": "image/jpeg",
  "fileSizeBytes": 3450000,
  "mediaType": "PROPERTY_IMAGE",
  "entityId": "22222222-2222-2222-2222-222222222222"
}
```

#### Validation Rules
* `mimeType`: Enum strictly restricted to `image/jpeg`, `image/png`, `image/webp`.
* `fileSizeBytes`: Maximum 10MB (`10485760` bytes). Exceeding values rejected with HTTP 400.
* `mediaType`: Enum: `PROPERTY_IMAGE`, `USER_AVATAR`, `SERVICE_IMAGE`.

#### Success Response (`HTTP 200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Pre-signed upload URL generated",
  "data": {
    "uploadUrl": "https://r2.experiencestays.com/uploads/raw/22222222/abc123.jpg?X-Amz-Signature=...",
    "publicAssetUrl": "https://cdn.experiencestays.com/properties/22222222/abc123.webp",
    "expiresInSeconds": 900
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

---

## 20. API BUSINESS LOGIC & WORKFLOW RULES

The REST API enforces non-negotiable operational business invariants across domain boundaries:

### 20.1 Core Marketplace Business Invariants
1. **Rule BR-01 (Duration Hard Cap):** Short-stay bookings cannot exceed **30 consecutive nights**. Requests with `totalNights > 30` are rejected immediately (`HTTP 422 Unprocessable Entity`).
2. **Rule BR-02 (Server Authoritative Pricing):** Nightly rates, discounts, cleaning fees, extra guest charges, 10% platform fees, and 18% GST are derived exclusively by the backend service. Client-supplied price totals are stripped and discarded.
3. **Rule BR-03 (Checkout-Date Host Disbursements):** All host payout disbursements are scheduled for release on the guest's checkout date (`scheduled_payout_date = check_out_date`).
4. **Rule BR-04 (Dispute Escrow Freezes):** If an active dispute, cancellation investigation, or property damage claim is logged prior to payout execution, the payout record status is automatically transitioned to `ON_HOLD`.
5. **Rule BR-17 (Maker-Checker Authorization):** Administrative manual refunds or manual payout disbursements exceeding **₹25,000** require two independent Super Admin approvals.
6. **Rule BR-26 (Pre-Booking Contact Redaction):** Inbound message content on pre-booking inquiry threads is scanned via regular expressions; telephone numbers, email addresses, and external web URLs are replaced with `[REDACTED]` prior to storage.
7. **Rule BR-35 (Pre-Booking Address Masking):** For prospective guests viewing a property prior to confirmed booking, the exact `street_address` and exact GPS coordinates are masked; only the neighbourhood and city are returned. Exact coordinates are unlocked in API payloads only after booking confirmation.

---

## 21. API ERROR HANDLING

A unified global NestJS `HttpExceptionFilter` intercepts all thrown exceptions and formats them into the standard error envelope. Internal database error traces and stack traces are suppressed in non-development environments.

### 21.1 Standard Error Code Catalog

| Error Code | HTTP Status | Description & Context |
|---|---|---|
| `VALIDATION_ERROR` | 400 | DTO validation failure (e.g. invalid phone number format, missing required field). |
| `INVALID_CREDENTIALS` | 401 | Incorrect password or unverified phone number submitted on login. |
| `TOKEN_EXPIRED` | 401 | JWT access token has expired (client should trigger `/auth/refresh`). |
| `INSUFFICIENT_PERMISSIONS` | 403 | User role lacks permission or Co-Host capability flag is missing. |
| `IDOR_ACCESS_DENIED` | 403 | User attempted to read/modify an entity they do not own. |
| `RESOURCE_NOT_FOUND` | 404 | Target entity UUID does not exist or has been soft-deleted. |
| `DATES_UNAVAILABLE` | 409 | Requested calendar dates conflict with an existing reservation or host block. |
| `CONCURRENT_MUTATION` | 409 | Conflicting update detected; client should retry with refreshed state. |
| `EXCEEDED_MAX_DURATION` | 422 | Requested booking duration exceeds statutory 30-night short-stay cap. |
| `RATE_LIMIT_EXCEEDED` | 429 | Throttler limit breached; client must pause based on `Retry-After` header. |
| `GATEWAY_ERROR` | 502 / 503 | Downstream vendor timeout (Razorpay / MSG91). Client should retry with idempotency key. |
| `INTERNAL_ERROR` | 500 | Unhandled server exception. Internal reference ID logged for diagnostic tracking. |

---

## 22. API PERFORMANCE GUIDELINES

1. **Connection Pooling via PgBouncer:** All NestJS database connections are routed through PgBouncer in transaction pooling mode, enabling thousands of client requests to share a managed pool of PostgreSQL backend workers.
2. **N+1 Prevention:** Controllers retrieving nested relations (e.g. properties with photos and amenities) MUST execute explicit Prisma `include` blocks or batch queries via DataLoader to eliminate sequential N+1 database roundtrips.
3. **Cursor-Based Infinite Feeds:** Large collections utilize cursor pagination (`WHERE id < :cursor_id ORDER BY id DESC LIMIT :limit`), completely avoiding costly SQL `OFFSET` scans.
4. **Selective Column Serialization:** High-volume explore endpoints use Prisma `select` projections to fetch only card-level attributes (title, slug, base price, cover image, rating), omitting lengthy property descriptions.

---

## 23. API TESTING REQUIREMENTS

API quality and contract compliance are validated through automated suites adhering strictly to [Testing_Guidelines.md](file:///d:/experiencestays/Testing_Guidelines.md):
* **DTO & Validation Testing:** Supertest test cases verifying that un-whitelisted fields are rejected with HTTP 400 and invalid date formats trigger validation errors.
* **Security & Guard Testing:** Automated test suites verifying that unauthorized access returns HTTP 401 and attempting to modify another user's property returns HTTP 403 (IDOR defense).
* **Concurrency Race Testing:** Parallel API stress tests verifying that simultaneous booking attempts on identical dates allow only one HTTP 201 creation while returning HTTP 409 to competing requests.

---

## 24. API DOCUMENTATION & CHANGE MANAGEMENT

1. **OpenAPI / Swagger Generation:** NestJS decorators (`@ApiTags()`, `@ApiOperation()`, `@ApiResponse()`) decorate every controller method, automatically generating an OpenAPI 3.0 specification file.
2. **Contract Synchronization:** Whenever a DTO, endpoint URL, or response contract is modified, the developer or AI agent MUST update this `API_Specification.md` document in the same commit.
3. **Formal Deprecation Workflow:** Deprecated routes carry the `@Deprecated()` Swagger annotation and emit HTTP `Sunset` response headers during the 6-month migration grace period.
`;

---

## 25. AI AGENT SPECIFIC API RULES

Autonomous AI coding agents (Antigravity, Cursor, Windsurf) working on the Experience Stays codebase are bound by the following mandatory operational directives:

### 25.1 The 20 Mandatory Directives for AI Agents
1. **Inspect Before Authoring:** Inspect existing controller routes, DTOs, and decorators before creating or altering any API endpoint.
2. **Never Break Contracts:** Never modify an established request or response schema without formal approval and a documented migration strategy.
3. **No Unauthenticated State Mutations:** Never create an unauthenticated route that modifies database state, user accounts, or financial records.
4. **Authoritative Server Calculations:** Never trust frontend-supplied booking totals, platform fees, or discount amounts. All calculations must be computed server-side.
5. **Enforce Co-Host Prohibitions:** Never generate an endpoint or query that exposes host banking credentials, PAN, or payout ledgers to Co-Hosts.
6. **Mandatory DTO Validation:** Every controller method accepting a body or query must declare a typed DTO decorated with `class-validator` rules.
7. **Strict Whitelisting:** Ensure `ValidationPipe` retains `whitelist: true` and `forbidNonWhitelisted: true`.
8. **Object-Level Authorization (IDOR):** Always verify that the authenticated user owns the resource or has an active Co-Host grant before mutating it.
9. **Zero Plaintext Secrets:** Passwords must be hashed via Argon2id; OTPs must be hashed via HMAC-SHA256; PAN/bank numbers must be encrypted via AES-256-GCM.
10. **Integer Currency Rule:** All monetary fields in DTOs and responses must be integer minor units (Paise in `BIGINT` or `integer`). Never use floating-point types.
11. **Idempotency on Financial Operations:** Enforce `Idempotency-Key` headers on booking creations, payment orders, and refunds.
12. **Double-Booking Prevention:** Always rely on PostgreSQL exclusion constraints and atomic database transactions during reservation creation.
13. **Standard Error Envelopes:** Never return raw strings or custom error schemas. Always utilize NestJS exception filters matching the standard error envelope.
14. **No Stack Traces in Production:** Never expose database query errors or stack traces to API clients.
15. **Consistent Versioning:** Prefix all endpoints with `/api/v1/`.
16. **Cursor Pagination by Default:** Implement cursor-based pagination for high-volume list endpoints.
17. **Webhook Signature Verification:** Always verify HMAC-SHA256 signatures on inbound third-party webhooks before parsing payloads.
18. **Synchronize Documentation:** Whenever an endpoint is created or modified, update this `API_Specification.md` document in the same turn.
19. **Run API Tests:** Run unit and Supertest API tests and verify exit codes before claiming success.
20. **Never Fabricate Success:** Never claim an endpoint is functional or tested without executing actual verification tests.

### 25.2 AI Agent Change Protocol
* **Pre-Change Verification:** Inspect existing controller routes, DTOs, and guard implementations. Cross-reference requirements in [PRD.md](file:///d:/experiencestays/PRD.md) and [Database_Schema.md](file:///d:/experiencestays/Database_Schema.md).
* **Post-Change Verification:** Execute Supertest integration tests verifying positive responses (200/201), negative validations (400), unauthorized rejections (401/403), and boundary cases. Confirm zero TypeScript compiler errors (`tsc --noEmit`).

---

## 26. API ENDPOINT INVENTORY

The central endpoint inventory defines all proposed REST endpoints for the Experience Stays platform. All endpoints are currently categorized as **`[PROPOSED]`** pending implementation:

| HTTP Method | Route Path | Functional Module | Access Level | Status | Primary Operational Purpose |
|---|---|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Authentication | Public | `[PROPOSED]` | Register new user account with phone/email/password |
| `POST` | `/api/v1/auth/login` | Authentication | Public | `[PROPOSED]` | Authenticate with credentials or password |
| `POST` | `/api/v1/auth/otp/send` | Authentication | Public | `[PROPOSED]` | Dispatch CSPRNG 6-digit OTP via MSG91 gateway |
| `POST` | `/api/v1/auth/otp/verify` | Authentication | Public | `[PROPOSED]` | Verify OTP, issue access token & set refresh cookie |
| `POST` | `/api/v1/auth/refresh` | Authentication | Public (Cookie) | `[PROPOSED]` | Rotate refresh token and issue fresh 15-min JWT |
| `POST` | `/api/v1/auth/logout` | Authentication | Authenticated | `[PROPOSED]` | Revoke current refresh token and clear cookie |
| `GET` | `/api/v1/users/me` | Users | Authenticated | `[PROPOSED]` | Retrieve authenticated user profile & active roles |
| `PATCH` | `/api/v1/users/me` | Users | Authenticated | `[PROPOSED]` | Update legal name, bio, preferred language |
| `DELETE` | `/api/v1/users/me` | Users | Authenticated | `[PROPOSED]` | Initiate user account soft-deletion (DPDP Act) |
| `GET` | `/api/v1/explore/recently-viewed` | Explore & Discovery | Public / Guest | `[PROPOSED]` | Fetch last 50 viewed listings for authenticated user |
| `GET` | `/api/v1/explore/curated` | Explore & Discovery | Public | `[PROPOSED]` | Fetch editorial homepage showcase carousels |
| `GET` | `/api/v1/search/properties` | Search & Discovery | Public | `[PROPOSED]` | Multi-attribute search (dates, city, guests, price) |
| `GET` | `/api/v1/search/map-viewport` | Search & Discovery | Public | `[PROPOSED]` | Retrieve listing price markers within map bounding box |
| `GET` | `/api/v1/properties` | Properties | Public | `[PROPOSED]` | Paginated catalog of published short-stay properties |
| `GET` | `/api/v1/properties/:slug` | Properties | Public | `[PROPOSED]` | Detailed property listing with photos and amenities |
| `POST` | `/api/v1/properties` | Properties | Host | `[PROPOSED]` | Create new accommodation listing in draft status |
| `PUT` | `/api/v1/properties/:id` | Properties | Host / Co-Host | `[PROPOSED]` | Full update of property configuration & house rules |
| `PATCH` | `/api/v1/properties/:id/status`| Properties | Host / Admin | `[PROPOSED]` | Transition property status (e.g. DRAFT to PUBLISHED) |
| `GET` | `/api/v1/properties/:id/availability`| Availability | Public | `[PROPOSED]` | Fetch calendar availability blocks & reserved dates |
| `POST` | `/api/v1/properties/:id/availability/block`| Availability | Host / Co-Host | `[PROPOSED]` | Host-block specific calendar dates for maintenance |
| `POST` | `/api/v1/properties/:id/pricing-rules`| Availability | Host / Co-Host | `[PROPOSED]` | Add custom seasonal or holiday nightly price override |
| `POST` | `/api/v1/bookings/quote` | Bookings | Public / Guest | `[PROPOSED]` | Calculate authoritative server-side price breakdown |
| `POST` | `/api/v1/bookings` | Bookings | Guest | `[PROPOSED]` | Create booking reservation with idempotency key |
| `GET` | `/api/v1/bookings/:id` | Bookings | Guest / Host | `[PROPOSED]` | Retrieve reservation details & payment status |
| `GET` | `/api/v1/bookings/my-trips` | Bookings | Guest | `[PROPOSED]` | List authenticated user trips (upcoming/past) |
| `POST` | `/api/v1/bookings/:id/cancel`| Bookings | Guest / Host | `[PROPOSED]` | Cancel reservation and trigger policy refund quote |
| `POST` | `/api/v1/payments/create-order`| Payments | Guest | `[PROPOSED]` | Generate Razorpay payment order for pending booking |
| `GET` | `/api/v1/payments/:id` | Payments | Guest / Host | `[PROPOSED]` | Fetch payment authorization status & ledger info |
| `POST` | `/api/v1/refunds` | Payments | Admin | `[PROPOSED]` | Process manual cancellation or dispute refund |
| `POST` | `/api/v1/webhooks/razorpay` | Webhooks | External (HMAC) | `[PROPOSED]` | Ingest Razorpay server-to-server transaction webhooks |
| `POST` | `/api/v1/webhooks/msg91` | Webhooks | External (HMAC) | `[PROPOSED]` | Ingest MSG91 SMS delivery status receipts |
| `POST` | `/api/v1/media/upload-url` | Media | Authenticated | `[PROPOSED]` | Generate short-lived pre-signed S3/R2 upload URL |
| `GET` | `/api/v1/wishlists` | Wishlists | Guest | `[PROPOSED]` | List authenticated guest wishlists |
| `POST` | `/api/v1/wishlists` | Wishlists | Guest | `[PROPOSED]` | Create a new named wishlist collection |
| `POST` | `/api/v1/wishlists/:id/items`| Wishlists | Guest | `[PROPOSED]` | Add property to wishlist (idempotent) |
| `DELETE`| `/api/v1/wishlists/:id/items/:propertyId`| Wishlists | Guest | `[PROPOSED]` | Remove property from wishlist |
| `GET` | `/api/v1/reviews/property/:propertyId`| Reviews | Public | `[PROPOSED]` | List verified reviews & aggregate rating breakdown |
| `POST` | `/api/v1/reviews` | Reviews | Guest | `[PROPOSED]` | Author review for a completed stay (within 14 days) |
| `POST` | `/api/v1/reviews/:id/response`| Reviews | Host | `[PROPOSED]` | Author official public host response to a review |
| `GET` | `/api/v1/conversations` | Messaging | Authenticated | `[PROPOSED]` | List active conversation threads for current user |
| `GET` | `/api/v1/conversations/:id/messages`| Messaging | Participant | `[PROPOSED]` | Paginated message feed for a conversation thread |
| `POST` | `/api/v1/conversations/:id/messages`| Messaging | Participant | `[PROPOSED]` | Send message with automated contact redaction |
| `POST` | `/api/v1/co-hosts/invite` | Co-Host | Host | `[PROPOSED]` | Send co-host invitation email/phone with permissions |
| `PATCH`| `/api/v1/co-hosts/:cohostId/permissions`| Co-Host | Host | `[PROPOSED]` | Update granular property permission grants |
| `DELETE`| `/api/v1/co-hosts/:cohostId` | Co-Host | Host | `[PROPOSED]` | Revoke co-host access to a specific property |
| `GET` | `/api/v1/admin/verifications`| Admin | Super Admin | `[PROPOSED]` | List properties pending physical/document verification |
| `POST` | `/api/v1/admin/verifications/:id/approve`| Admin | Super Admin | `[PROPOSED]` | Approve property listing and assign ranking badge |
| `POST` | `/api/v1/admin/users/:id/ban` | Admin | Super Admin | `[PROPOSED]` | Suspend/ban user account and invalidate all sessions |

---

## 27. RECOMMENDED API DOCUMENTATION TEMPLATE

For every new endpoint introduced to the codebase, developers and AI agents must document it using the following markdown specification standard:

```markdown
### Endpoint Name: [Verb] /api/v1/[resource] `[STATUS]`

#### 1. Description & Identity
* **Endpoint:** `HTTP_METHOD /api/v1/path`
* **Module:** ModuleName
* **Purpose:** Concise description of the operational capability.
* **Status:** `[PROPOSED]` | `[IMPLEMENTED]` | `[DEPRECATED]`

#### 2. Access Control & Authorization
* **Authentication:** Required (Bearer JWT) | Public
* **Allowed Roles:** `GUEST`, `HOST`, `CO_HOST`, `SUPER_ADMIN`
* **Required Co-Host Permission:** E.g. `CAN_MANAGE_CALENDAR` (if applicable)
* **Ownership Checks:** Verified against entity ownership record.

#### 3. Request Definition
* **Headers:** `Content-Type: application/json`, `Idempotency-Key` (if mutating)
* **Path Parameters:** `:id (UUID)`
* **Query Parameters:** `?page=1&limit=20`
* **Body Schema:**
\`\`\`json
{
  "field": "value"
}
\`\`\`

#### 4. Validation Rules
* Exact Class-Validator constraints, types, bounds, and enums.

#### 5. Response Contracts
* `HTTP 200 / 201 Success` payload.
* `HTTP 4xx / 5xx Error` payload.

#### 6. Business Invariants & Database Dependencies
* State transitions, concurrency locks, and related tables.
```
`;

---

## 28. ADDITIONAL EXPERIENCE STAYS-SPECIFIC API MODULES

The following section details the concrete REST endpoint specifications across specialized domain modules.

---

### Section A: Explore & Discovery APIs

#### Endpoint: Fetch Explore Showcase Feeds `[PROPOSED]`
* **Endpoint:** `GET /api/v1/explore/feeds`
* **Purpose:** Returns aggregated discovery carousels for the Guest Explore home screen (e.g. Recently Viewed, Nearby Homes, Popular Homes in Jodhpur, Homes in Jaipur, Guest Favourites, Available This Weekend).
* **Access Control:** Public. Unauthenticated clients receive global curated lists; authenticated clients receive personalized feeds based on `recently_viewed_items`.
* **Query Parameters:** `?city=jaipur&limit=10`
* **Success Response (`HTTP 200 OK`):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Explore feeds retrieved",
  "data": {
    "recentlyViewed": [],
    "guestFavourites": [
      {
        "id": "22222222-2222-2222-2222-222222222222",
        "title": "Luxury Heritage Haveli",
        "city": "Jaipur",
        "rankingTier": "GOLD",
        "isGuestFavourite": true,
        "basePricePaise": 600000,
        "ratingOverall": 4.96,
        "totalReviewsCount": 84,
        "coverImageUrl": "https://cdn.experiencestays.com/img1.webp"
      }
    ],
    "homesInJaipur": [],
    "experientialServices": []
  },
  "meta": { "timestamp": "2026-11-23T15:30:00.000Z" }
}
```

---

### Section B: Property Management APIs

#### Endpoint: Create Property Listing `[PROPOSED]`
* **Endpoint:** `POST /api/v1/properties`
* **Purpose:** Instantiates a new accommodation listing in `DRAFT` status under the authenticated host's profile.
* **Access Control:** Authenticated `HOST`.
* **Request Body:**
```json
{
  "categoryId": "55555555-5555-5555-5555-555555555555",
  "propertyTypeId": "66666666-6666-6666-6666-666666666666",
  "title": "The Glass Villa at Candolim",
  "description": "Stunning private architectural pool villa 400m from Candolim Beach.",
  "basePricePaise": 1500000,
  "maxGuests": 6,
  "bedroomsCount": 3,
  "bedsCount": 3,
  "bathroomsCount": 3.5,
  "cancellationPolicyId": "77777777-7777-7777-7777-777777777777"
}
```
* **Success Response (`HTTP 201 Created`):** Returns the created property object with generated slug and `status: "DRAFT"`.

---

### Section C: Wishlist APIs

#### Endpoint: Add Property to Wishlist `[PROPOSED]`
* **Endpoint:** `POST /api/v1/wishlists/:wishlistId/items`
* **Purpose:** Appends a property to a user wishlist collection. Idempotent: repeated submissions return HTTP 200 without duplicate items.
* **Access Control:** Authenticated `GUEST` (wishlist owner).
* **Request Body:**
```json
{
  "propertyId": "22222222-2222-2222-2222-222222222222"
}
```

---

### Section D: Trips & Map APIs

#### Endpoint: Search Properties by Map Viewport `[PROPOSED]`
* **Endpoint:** `GET /api/v1/search/map-viewport`
* **Purpose:** Retrieves price markers and coordinate centroids for all published properties falling within a map bounding box.
* **Access Control:** Public.
* **Query Parameters:** `?minLat=26.85&maxLat=26.98&minLng=75.72&maxLng=75.89`
* **Success Response (`HTTP 200 OK`):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Viewport markers retrieved",
  "data": [
    {
      "propertyId": "22222222-2222-2222-2222-222222222222",
      "latitude": 26.9124,
      "longitude": 75.7873,
      "basePricePaise": 600000,
      "ratingOverall": 4.96,
      "title": "Luxury Heritage Haveli"
    }
  ],
  "meta": { "count": 1 }
}
```

---

### Section E: Messaging & Booking Request APIs

#### Endpoint: Send Message in Conversation `[PROPOSED]`
* **Endpoint:** `POST /api/v1/conversations/:conversationId/messages`
* **Purpose:** Posts a message to an existing conversation thread. Automatically scans and redacts contact phone numbers and emails on pre-booking threads [BR-26].
* **Access Control:** Authenticated participant (Guest, Host, or Co-Host with `CAN_MESSAGE_GUESTS`).
* **Request Body:**
```json
{
  "content": "Hi, is early check-in available at 12:00 PM on the 10th?"
}
```

---

### Section F: Profile & Account APIs

#### Endpoint: Retrieve Authenticated Profile `[PROPOSED]`
* **Endpoint:** `GET /api/v1/users/me`
* **Purpose:** Returns profile details, verified phone/email statuses, and granted platform roles for the session user.
* **Access Control:** Authenticated.

---

### Section G: Host & Co-host APIs

#### Endpoint: Invite Co-Host `[PROPOSED]`
* **Endpoint:** `POST /api/v1/co-hosts/invite`
* **Purpose:** Dispatches an invitation to a prospective co-host with explicit permission capability codes.
* **Access Control:** Authenticated `HOST` (property owner).
* **Request Body:**
```json
{
  "propertyId": "22222222-2222-2222-2222-222222222222",
  "inviteeEmail": "rahul.cohost@example.com",
  "permissions": [
    "CAN_VIEW_PROPERTY",
    "CAN_MANAGE_PHOTOS",
    "CAN_MANAGE_CALENDAR",
    "CAN_MESSAGE_GUESTS"
  ]
}
```
* **Security Invariant:** Any attempt to grant payout or banking permissions will be rejected by the backend with HTTP `400 Bad Request`.

---

### Section H: Super Admin APIs

#### Endpoint: Listing Physical & Legal Verification `[PROPOSED]`
* **Endpoint:** `POST /api/v1/admin/verifications/:id/approve`
* **Purpose:** Formally marks a property verified following document and physical audits, assigning its quality tier (`NORMAL`, `SILVER`, `GOLD`).
* **Access Control:** Authenticated `SUPER_ADMIN`.
* **Audit Trail:** Automatically records an immutable entry in `admin_audit_logs`.

---

### Section I: Notification APIs

#### Endpoint: List User Notifications `[PROPOSED]`
* **Endpoint:** `GET /api/v1/notifications`
* **Purpose:** Returns paginated in-app alerts (booking confirmations, message pings, payout alerts).
* **Access Control:** Authenticated user.
* **Query Parameters:** `?unreadOnly=true&limit=20`

---

## 29. DOCUMENT GOVERNANCE & ARCHITECTURAL SIGN-OFF

This API specification represents the definitive architectural blueprint for all backend services, mobile clients, and web frontend integrations for **Experience Stays**.

* **Author:** Senior Backend Architect & NestJS Specialist  
* **Enforcement Level:** Mandatory & Strictly Binding on All Engineering Workspaces  
* **Approved Specification Version:** 1.0.0-PROPOSED (Aligns with PRD.md & Database_Schema.md)
`;
