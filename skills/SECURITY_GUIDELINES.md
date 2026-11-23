# EXPERIENCE STAYS — APPLICATION & INFRASTRUCTURE SECURITY GUIDELINES

**Document Name:** Comprehensive Security Guidelines & Production Hardening Specification  
**File Identifier:** SECURITY_GUIDELINES.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Roles:** AI Coding Agents, Full-Stack Engineers, Backend Developers, DevOps/SecOps Engineers, Database Administrators, Security Auditors  
**Document Status:** MANDATORY OPERATIONAL RULEBOOK — STRICTLY ENFORCEABLE  
**Author Baseline:** Security Architect, DevSecOps Lead, Application Security Specialist, Marketplace Risk & Compliance Expert (7+ Years Production Experience)  

---

## TABLE OF CONTENTS

1. [Core Security Principles](#1-core-security-principles)
2. [Authentication Security](#2-authentication-security)
3. [Authorization & Role-Based Access Control (RBAC)](#3-authorization--role-based-access-control-rbac)
4. [Database Security](#4-database-security)
5. [API Security](#5-api-security)
6. [Input Validation & Data Sanitization](#6-input-validation--data-sanitization)
7. [Web Application Security](#7-web-application-security)
8. [File Upload Security](#8-file-upload-security)
9. [Payment & Financial Security](#9-payment--financial-security)
10. [Sensitive Data & Privacy Protection](#10-sensitive-data--privacy-protection)
11. [Secrets & Environment Management](#11-secrets--environment-management)
12. [Third-Party Integration Security](#12-third-party-integration-security)
13. [Booking & Marketplace Security](#13-booking--marketplace-security)
14. [Admin Panel Security](#14-admin-panel-security)
15. [Logging & Security Monitoring](#15-logging--security-monitoring)
16. [Error Handling & Information Disclosure](#16-error-handling--information-disclosure)
17. [Dependency & Package Security](#17-dependency--package-security)
18. [Infrastructure & Deployment Security](#18-infrastructure--deployment-security)
19. [Security Testing & Auditing](#19-security-testing--auditing)
20. [AI Agent Specific Security Rules](#20-ai-agent-specific-security-rules)
21. [Security Checklist – Before Every Release](#21-security-checklist--before-every-release)
22. [Additional Marketplace-Specific Security Requirements](#22-additional-marketplace-specific-security-requirements)
23. [Security Implementation Standards](#23-security-implementation-standards)
24. [Security Incident & Vulnerability Handling](#24-security-incident--vulnerability-handling)
25. [Security Documentation Standards](#25-security-documentation-standards)
26. [Operational Governance & Rulebook Enforcement](#26-operational-governance--rulebook-enforcement)

---

## 1. CORE SECURITY PRINCIPLES

Experience Stays is a high-value marketplace handling consumer identity documentation, payment authorizations, physical property addresses, and owner financial disbursements. Security is not an afterthought; it is an active engineering requirement enforced at every layer of the software lifecycle.

### 1.1 Non-Negotiable Security Tenets
1. **Security by Design (Shift-Left Security):** Every feature, database query, API contract, and UI component MUST be evaluated for security implications prior to code implementation.
2. **Zero-Trust Network Architecture:** Never trust user inputs, network boundaries, external API responses, uploaded files, or third-party webhooks. Every request must be authenticated, authorized, and validated on the backend.
3. **Defense-in-Depth:** Security must never rely on a single defensive barrier. If an edge WAF is bypassed, the application rate limiter must intercept the attack; if the rate limiter fails, backend DTO validation must neutralize the payload; if validation fails, database-level constraints must prevent corruption.
4. **Default-Deny Policy:** Access to any resource, endpoint, database column, or operational action MUST be denied by default unless an explicit, positive permission rule permits it.
5. **No Convenience Shortcuts:** Security controls MUST NEVER be disabled, weakened, or bypassed for development convenience, faster testing, or superficial UI aesthetics.
6. **Invariance of Security Across Business Verticals:** The architectural security standards established for Vertical 1 (Short-Stay Marketplace) MUST remain fully binding and uncompromised as the platform expands into Vertical 2 (OTA / Channel Manager) and Vertical 3 (Long-Term Rentals).

---

## 2. AUTHENTICATION SECURITY

Authentication establishes and verifies the identity of users accessing the Experience Stays platform across web and mobile surfaces.

### 2.1 Password Hashing & Storage
* **Argon2id Mandatory Standard:** For all password authentication, the platform MUST use the **Argon2id** algorithm (winner of the Password Hashing Competition) via the `argon2` package:
  * Memory cost: 64 MB (`m=65536`)
  * Time cost: 3 iterations (`t=3`)
  * Parallelism: 1 thread (`p=1`)
* **Absolute Prohibition of Weak Algorithms:** Legacy or vulnerable algorithms (MD5, SHA-1, plain SHA-256, DES, raw bcrypt with low salt rounds) are **STRICTLY PROHIBITED**.
* **Zero Plaintext Storage:** Passwords MUST NEVER be stored, transmitted, cached, or logged in plaintext under any circumstances.

### 2.2 OTP & Mobile Verification Security (MSG91 Integration)
* **Cryptographic Generation:** One-Time Passwords (OTPs) MUST be exactly 6 numeric digits generated using a cryptographically secure pseudo-random number generator (CSPRNG via Node.js `crypto.randomInt(100000, 999999)`).
* **Time-to-Live (TTL):** Exactly **120 seconds (2 minutes)**. Expired tokens must be immediately rejected and purged.
* **Maximum Verification Attempts:** Exactly **3 failed attempts per OTP**. Upon the 3rd failed submission, the OTP is permanently invalidated in Redis/Postgres.
* **Resend Cooldown & Throttling:**
  * Mandatory **60-second cooldown** between successive OTP resend requests.
  * Maximum **5 OTP dispatch requests per phone number per rolling hour**.
  * Maximum **20 OTP dispatch requests per IP address per rolling hour**.
* **Zero Plaintext Storage in Database:** When OTPs are generated and validated internally, the plaintext code is **NEVER stored in the database**. The system stores an HMAC-SHA256 hash salted with an environment secret, or delegates verification entirely to MSG91's secure SendOTP API token exchange.
* **Single-Use Invalidation:** Upon successful verification, the OTP token MUST be instantly invalidated in the database/cache, preventing replay attacks.

### 2.3 Token Lifecycle, Session Fixation & Rotation
* **Dual-Token Architecture:**
  * **Short-Lived Access Token (JWT):** Signed with asymmetric RS256 or HMAC-SHA256 (256-bit key). Lifespan: strictly **15 minutes**. Contains User ID, active role scope, and session family ID. Contains zero sensitive PII.
  * **Long-Lived Refresh Token:** Cryptographically random 256-bit hexadecimal string stored as an Argon2id hash in PostgreSQL. Lifespan: **7 days** (rolling up to max 30 days).
* **Storage Standard:** Refresh tokens MUST be transmitted strictly inside **HttpOnly, SameSite=Strict, Secure** cookies. Refresh tokens MUST NEVER be stored in browser `localStorage` or `sessionStorage` where they are vulnerable to Cross-Site Scripting (XSS) extraction.
* **Refresh Token Rotation & Automatic Revocation (Family Tracking):**
  * Every refresh operation invalidates the current refresh token and issues a new cryptographic token pair.
  * If an already-invalidated refresh token is presented to the auth endpoint (indicating token theft), the backend MUST immediately trigger **Automatic Account Revocation**, invalidating all active sessions across that user's entire token family.
* **Session Fixation Prevention:** Upon successful login, role elevation, or password reset, the existing session identifier MUST be destroyed and a fresh cryptographic token issued.

### 2.4 Anti-Enumeration & Error Messaging
* Authentication endpoints (Login, Register, Forgot Password, Send OTP) MUST NOT reveal whether an account exists.
* **Standardized Generic Messaging:**
  * *On failed login:* `"Invalid mobile number, email, or password."` (Never `"User not found"` or `"Incorrect password for user@example.com"`).
  * *On password reset:* `"If an account exists with that email, a secure reset link has been dispatched."`

---

## 3. AUTHORIZATION & ROLE-BASED ACCESS CONTROL (RBAC)

Authentication verifies who a user is; Authorization dictates what they are permitted to do. The system enforces zero-trust, object-level access boundaries.

### 3.1 The Principle of Backend Authority
* **Hiding UI is NOT Security:** Conditionally hiding a button, tab, or menu on the Next.js frontend provides zero security. Every single API endpoint, controller action, and database query MUST independently verify authorization on the NestJS backend.
* **Never Trust Frontend Claims:** The backend MUST NEVER accept role or permission assertions passed in HTTP headers, request bodies, or query strings (e.g., `body.role = 'ADMIN'` or `headers['x-is-host'] = true`). Roles MUST be extracted exclusively from the verified cryptographic JWT session.

### 3.2 Role Access Boundaries & Inviolable Scopes
Experience Stays enforces four primary roles:

```
+--------------------------------------------------------------------------------------------------+
|                                    ROLE PERMISSION BOUNDARIES                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. GUEST:                                                                                      |
|   - Scope: Own profile, own bookings, own reviews, public listing discovery                      |
|   - Hard Restriction: ZERO access to host management, unassigned chats, or admin consoles        |
|                                                                                                  |
|   2. HOST (LISTING OWNER):                                                                       |
|   - Scope: Owned properties, owned unit calendars, incoming booking requests, own earnings       |
|   - Hard Restriction: ZERO access to other hosts' properties, bank accounts, or system settings   |
|                                                                                                  |
|   3. CO-HOST (DELEGATED MANAGER):                                                                |
|   - Scope: Strictly assigned properties with explicit permission flags granted by Host           |
|   - CRITICAL GUARDRAIL: ZERO access to Host bank details, payouts, PAN, GSTIN, or title deeds    |
|   - Hard Restriction: Cannot delete properties, transfer ownership, or invite other co-hosts     |
|                                                                                                  |
|   4. SUPER ADMIN:                                                                                |
|   - Scope: Global platform governance, verification queues, dispute arbitration, audit logs      |
|   - Guardrail: Dual-authorization (Maker-Checker) mandatory for financial releases > ₹25,000      |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 3.3 Insecure Direct Object References (IDOR) & Object-Level Authorization
* **Every sensitive query MUST validate ownership:** Having the role of `HOST` does not grant access to all host records. The query MUST verify that the requested entity belongs to the authenticated user:
  ```typescript
  // SECURE: Object-level ownership validation
  const booking = await this.prisma.booking.findFirst({
    where: {
      id: bookingId,
      OR: [
        { guestId: authenticatedUser.id },
        { listing: { hostId: authenticatedUser.id } },
        { listing: { coHosts: { some: { userId: authenticatedUser.id } } } },
      ],
    },
  });
  if (!booking) {
    throw new NotFoundException('Booking not found or access denied');
  }

  // INSECURE (IDOR Vulnerability): Directly querying by ID alone!
  const booking = await this.prisma.booking.findUnique({ where: { id: bookingId } });
  ```
* **Return 404 on Unauthorized Access:** When a user attempts to access an ID belonging to another user, the API SHOULD return `404 Not Found` rather than `403 Forbidden` to prevent resource enumeration attacks.

---

## 4. DATABASE SECURITY

The persistence layer stores transactional ledgers, reservation schedules, and confidential guest/host records. It must be protected from injection, unauthorized modification, and infrastructure exposure.

### 4.1 SQL Injection Prevention
* **100% Parameterized Queries via Prisma:** All database access MUST flow through Prisma ORM's compiled parameterized query engine.
* **Raw SQL Ban on String Concatenation:** If complex PostGIS queries require `$queryRaw`, developers MUST use tagged template literals (`Prisma.sql`). Manual string interpolation or concatenation within raw SQL is an **instant critical security failure**:
  ```typescript
  // SECURE: Prisma tagged template automatically parameterizes inputs
  const stays = await this.prisma.$queryRaw`
    SELECT id, title FROM properties 
    WHERE ST_DWithin(location, ST_SetSRID(ST_Point(\${lng}, \${lat}), 4326), \${radiusInMeters})
  `;

  // INSECURE (SQL Injection Vulnerability): String concatenation!
  const stays = await this.prisma.$queryRawUnsafe(
    "SELECT id, title FROM properties WHERE city = '" + userCity + "'"
  );
  ```

### 4.2 Database Infrastructure Hardening & Least Privilege
* **No Public Exposure:** The PostgreSQL database port (5432) MUST NEVER be bound to public IP interfaces (`0.0.0.0`). It MUST bind strictly to `127.0.0.1` or an internal, non-routable Docker container network.
* **Least-Privilege Database Role:** The application connects using a dedicated database role (`expstays_app`) with permissions restricted strictly to `SELECT`, `INSERT`, `UPDATE`, `DELETE` on application tables. The application user MUST NOT possess `SUPERUSER` or schema `DROP` permissions.
* **Encrypted Backups:** Database dumps (`pg_dump`) MUST be encrypted using **AES-256-CBC** via OpenSSL before transmission to off-site object storage.

---

## 5. API SECURITY

APIs are the public gateway to the Experience Stays marketplace. They must be defended against automated scraping, injection, resource exhaustion, and unauthorized data leakage.

### 5.1 Request Validation & Mass-Assignment Protection
* **Global DTO Whitelisting:** The NestJS `ValidationPipe` MUST be configured globally with strict parameter whitelisting:
  ```typescript
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // Strips unvetted properties not in DTO
      forbidNonWhitelisted: true,   // Throws 400 Bad Request if rogue fields sent
      transform: true,              // Automatically coerces types safely
      stopAtFirstError: false,
    })
  );
  ```
* **Mass Assignment Defense:** Users MUST NEVER be able to inject privileged fields (e.g., submitting `{ "role": "SUPER_ADMIN", "isVerified": true, "payoutBalance": 9999999 }`). Only fields explicitly defined in the action DTO are processed.

### 5.2 Rate Limiting & Resource Consumption Guards
* **Global & Endpoint Throttling (@nestjs/throttler + Redis):**
  * *Standard Authenticated APIs:* 100 requests per rolling minute per IP/user.
  * *Search & Listing Discovery:* 60 requests per rolling minute per IP.
  * *Authentication & Login Endpoints:* 5 requests per rolling minute per IP.
  * *OTP Request Endpoints:* 1 request per 60 seconds per phone number (max 5/hr).
  * *Payment Checkout Intent:* 10 requests per rolling minute per user.
* **Pagination Hard Limits:** Any list endpoint (search, reservations, reviews) MUST enforce a hard maximum limit: `Math.min(requestedLimit, 100)`. Unbounded queries (`SELECT * FROM bookings`) are **STRICTLY PROHIBITED**.
* **Payload Size Constraints:**
  * Standard JSON requests: Capped at **1 MB** (`express.json({ limit: '1mb' })`).
  * Multipart file uploads: Capped at **10 MB** per image, and **25 MB** total per batch.

### 5.3 Cross-Origin Resource Sharing (CORS) & HTTP Verbs
* **Strict CORS Whitelist:** Wildcard CORS (`Access-Control-Allow-Origin: *`) is **STRICTLY PROHIBITED** on authenticated APIs. CORS is locked strictly to approved platform origins:
  * `https://experiencestays.in`
  * `https://*.experiencestays.in`
  * `http://localhost:3000` (Development environment strictly)
* **Disable Unused HTTP Verbs:** Inbound `TRACE`, `TRACK`, `CONNECT`, and unconfigured `PATCH` methods are blocked at Nginx.

---

## 6. INPUT VALIDATION & DATA SANITIZATION

All external inputs—whether from web browsers, mobile clients, external webhooks, or third-party APIs—are fundamentally untrusted.

### 6.1 Backend Validation as the Final Authority
* **Frontend Validation is for UX Only:** Client-side form validation (React Hook Form + Zod) improves user experience by providing immediate feedback. It has **zero security value**.
* **Backend Validation is Mandatory:** 100% of inputs MUST be validated independently on the server before reaching domain services or database layers.

### 6.2 Allowlist Validation vs. Blocklists
* **Always Use Allowlists:** Validate against explicit allowable characters, regex patterns, enumerations, or value ranges. Never rely on blacklists trying to catch known "bad" words.
* **Format & Type Validation Rules:**
  * *User / Listing IDs:* Validated strictly as UUIDv4 (`@IsUUID('4')`).
  * *Phone Numbers:* Validated against E.164 international format (`+91XXXXXXXXXX`).
  * *Email Addresses:* Validated using RFC 5322 regex standards with a 254-character length limit.
  * *Currency Amounts:* Validated strictly as positive integers in Paise (`@IsInt() @Min(1)`).
  * *Date Ranges:* Validated strictly as ISO 8601 strings; check-out date must be strictly after check-in date.

### 6.3 Content Sanitization & Script Neutralization
* User-provided text strings (property titles, descriptions, guest reviews, chat messages) MUST be sanitized to neutralize malicious HTML, script tags, and event handlers.
* When storing or rendering rich text descriptions, sanitize using **DOMPurify** with a strict tag allowlist (`<b>`, `<i>`, `<ul>`, `<li>`, `<p>`). Strip all `<script>`, `<iframe>`, `<object>`, and inline `onload/onerror` attributes.

---

## 7. WEB APPLICATION SECURITY

Web interfaces must be fortified against common browser-side exploits, session hijacking, and cross-site scripting.

### 7.1 Cross-Site Scripting (XSS) Defense
* **React Auto-Escaping:** React escapes all values embedded in JSX by default. Never bypass this mechanism.
* **Prohibition of `dangerouslySetInnerHTML`:** Using `dangerouslySetInnerHTML` is strictly prohibited unless rendering pre-sanitized markdown that has passed through DOMPurify, and requires a documented security review.

### 7.2 Cross-Site Request Forgery (CSRF) Defense
* Primary API authentication uses the `Authorization: Bearer <JWT>` header, which modern browsers never transmit automatically in cross-origin requests, providing natural CSRF immunity.
* All authentication and session cookies MUST configure:
  * `HttpOnly = true` (Inaccessible to browser scripts)
  * `Secure = true` (Transmitted strictly over encrypted HTTPS)
  * `SameSite = Strict` (Never sent in third-party cross-site requests)

### 7.3 Clickjacking & Frame Embedding Protection
* Nginx and Helmet MUST transmit the **X-Frame-Options: DENY** header.
* Content Security Policy (CSP) enforces `frame-ancestors 'none'`, preventing the Experience Stays application from being embedded inside malicious iframes.

### 7.4 Content Security Policy (CSP) Specification
The production reverse proxy (Nginx) and Next.js headers enforce a strict Content Security Policy:
```
Content-Security-Policy: 
  default-src 'self';
  script-src 'self' https://maps.googleapis.com https://checkout.razorpay.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: blob: https://*.cloudflare.com https://maps.gstatic.com;
  connect-src 'self' https://api.experiencestays.in https://maps.googleapis.com https://lumberjack.razorpay.com;
  frame-src 'self' https://api.razorpay.com;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
```

### 7.5 Open Redirect Prevention
* The application MUST NOT accept arbitrary external URLs in redirect parameters (e.g., `/login?returnUrl=https://evil-phishing.com`).
* Redirect parameters MUST be validated against an internal whitelist of relative platform paths (starting with `/` and not `//`).

---

## 8. FILE UPLOAD SECURITY

Experience Stays processes high-resolution property photographs, virtual tour videos, and highly sensitive host verification documents (PAN cards, Aadhaar cards, title deeds, electricity bills).

### 8.1 The Five-Step Upload Verification Pipeline
Every uploaded file MUST pass through five consecutive security verification gates:

```
+--------------------------------------------------------------------------------------------------+
|                                    FILE UPLOAD SECURITY PIPELINE                                 |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   GATE 1: EXTENSION ALLOWLIST CHECK                                                              |
|   - Strictly permitted extensions: .jpg, .jpeg, .png, .webp (Photos); .pdf (Documents)           |
|   - Executable extensions (.exe, .sh, .php, .js, .svg, .html) REJECTED IMMEDIATELY               |
|                                                                                                  |
|   GATE 2: MIME TYPE INSPECTION                                                                   |
|   - Inspect Content-Type header against whitelist: image/jpeg, image/png, application/pdf        |
|                                                                                                  |
|   GATE 3: MAGIC BYTES / FILE SIGNATURE INSPECTION                                                |
|   - Deep binary inspection via 'file-type' library to verify genuine file signature              |
|   - (e.g., JPEG starts with FF D8 FF; PNG starts with 89 50 4E 47)                               |
|   - Prevents renamed PHP scripts or HTML polyglots from masquerading as images                   |
|                                                                                                  |
|   GATE 4: FILE SIZE & RESOURCE LIMITS                                                            |
|   - Property Images: Max 10 MB per file | Verification Documents: Max 5 MB per file              |
|   - Max batch limit: 20 files per upload request                                                 |
|                                                                                                  |
|   GATE 5: MALWARE SCANNING & ASYNCHRONOUS QUARANTINE                                             |
|   - Files scanned via containerized ClamAV daemon or VirusTotal API prior to public activation   |
+--------------------------------------------------------------------------------------------------+
```

### 8.2 Safe Filename Generation & Path Traversal Prevention
* **Never Use User-Supplied Filenames:** The original client filename MUST NEVER be used on the filesystem or object store. A malicious filename such as `../../etc/cron.d/malware.jpg` can execute path traversal attacks.
* **Cryptographic Renaming:** The server generates a random UUIDv4 filename with an explicit sanitized extension:
  `const safeFilename = crypto.randomUUID() + '.' + verifiedExtension;`

### 8.3 Two-Tier Storage Isolation Standard
* **Tier 1 — Public Property Media (Cloudflare R2 Public Bucket):**
  * Property photos and videos are stored in public R2 buckets served via Cloudflare CDN.
  * Image processing (Sharp) strips all EXIF metadata (GPS coordinates, camera serial numbers) to protect host privacy.
* **Tier 2 — Confidential Verification Documents (Cloudflare R2 / S3 Private Bucket):**
  * Identity proofs (PAN, Aadhaar), property deeds, and utility bills MUST be stored in a **STRICTLY PRIVATE BUCKET**.
  * Public access is blocked at the bucket level.
  * Access is permitted strictly via **time-limited, cryptographically signed URLs (15-minute TTL)** issued on-demand to authorized Super Admin specialists.

---

## 9. PAYMENT & FINANCIAL SECURITY

Experience Stays is a commercial marketplace facilitating consumer payments, platform commissions, and host payouts. Financial operations demand the highest degree of cryptographic integrity and regulatory rigor.

### 9.1 PCI DSS SAQ A Compliance & Zero Card Storage
* **Zero Cardholder Data Storage:** The platform **NEVER stores, processes, or transmits raw credit/debit card numbers, CVVs, or cardholder PINs** in the application database or on Hostinger VPS servers.
* **PCI DSS SAQ A Standard:** All card collection is offloaded strictly to **Razorpay's PCI DSS Level 1 certified hosted fields or redirect checkout SDKs**.
* **Zero Simulated Payments in Production:** Implementing fake payment confirmations, bypassed test cards, or simulated webhook calls in production is a **critical violation**.

### 9.2 Authoritative Server-Side Pricing & Quote Invariance
* **Zero Client Trust in Pricing (BR-21):** The client application (web/mobile) MUST NEVER calculate, submit, or dictate the final payable amount. The authoritative price quote is generated, locked, and verified strictly on the NestJS backend.
* **15-Minute Authoritative Price Lock:** Upon initiating checkout, the server binds the quote (Nightly rates × nights + Cleaning fee + GST lines - Discounts) for exactly 15 minutes. The payment intent transmitted to Razorpay is bound to this exact server-calculated amount.

### 9.3 Cryptographic Webhook Verification & Idempotency
* **HMAC-SHA256 Signature Verification:** Inbound payment webhooks from Razorpay MUST be cryptographically verified using the webhook secret:
  ```typescript
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawRequestBodyString)
    .digest('hex');

  if (expectedSignature !== receivedSignatureHeader) {
    this.logger.warn('Unauthorized payment webhook signature mismatch', { ip: req.ip });
    throw new UnauthorizedException('Invalid webhook signature');
  }
  ```
* **Atomic Idempotency Guard (Duplicate Prevention):**
  * Network timeouts frequently cause payment gateways to retry webhooks 3 to 5 times.
  * The backend records the unique `gateway_transaction_id` in an `idempotency_keys` table within a database transaction.
  * If a webhook with an identical transaction ID arrives, the database intercepts the duplicate, returning HTTP `200 OK` immediately without re-executing booking confirmations, ledger entries, or notifications.

### 9.4 Payout Lifecycle & Payout Hold Security
* **Checkout-Date Payout Initiation (BR-03):** Host payouts are held securely in the licensed payment aggregator's **RBI Nodal/Escrow Account** and initiate automatically on the scheduled **checkout date** (in property-local time), never on check-in date.
* **Mandatory Payout Holds on Exceptions (BR-04):** The automated settlement engine halts a scheduled payout immediately (`status: ON_HOLD`) if:
  1. An open guest dispute or damage claim exists.
  2. The host's KYC, PAN, or Penny-Drop bank verification is incomplete or flagged.
  3. A chargeback notice has been received from the banking network.
* **Dual-Authorization for High-Value Overrides (BR-17):** Any manual administrative payout release or discretionary guest refund exceeding **₹25,000** mandates **Maker-Checker dual approval** (Support Specialist initiator + Finance Lead countersignature).

---

## 10. SENSITIVE DATA & PRIVACY PROTECTION

Experience Stays is committed to safeguarding personal identifiable information (PII) in strict compliance with the **Digital Personal Data Protection (DPDP) Act, 2023 (India)**.

### 10.1 Data Minimization & Purpose Limitation
* **Collect Only What is Necessary:** The platform collects only attributes strictly necessary for booking fulfillment, identity verification, or tax reporting.
* **Purpose Limitation (BR-23):** Personal data collected for KYC, police verification, or immigration Form C compliance CANNOT be repurposed for marketing, behavioral ad tracking, or shared with unauthorized third parties.

### 10.2 Encryption at Rest and in Transit
* **Encryption in Transit:** All external traffic is encrypted using modern **TLS 1.3** and **TLS 1.2** with forward secrecy. Insecure ciphers (SSLv3, TLS 1.0, TLS 1.1) are permanently disabled.
* **Encryption at Rest:**
  * Hostinger NVMe storage utilizes Linux full disk encryption (LUKS).
  * Highly sensitive database fields—specifically Host **PAN Numbers** and **Bank Account Numbers**—MUST be encrypted at the column level using **AES-256-GCM** via PostgreSQL `pgcrypto` or application-level cryptographic envelopes.
  * Verification documents are stored in private Cloudflare R2 / S3 buckets with Server-Side Encryption (**AES-256 / SSE-S3**).

### 10.3 Property Location & Contact Privacy (BR-35)
* **Pre-Booking Address Masking:** Prior to a confirmed and paid booking, public listing endpoints and maps MUST NEVER reveal the exact physical street address, building number, or precise GPS pinpoint coordinates. The system displays only the general neighborhood and an approximate circular zone (500m radius).
* **Release Only Upon Confirmation:** The exact street address, entry instructions, and caretaker contact numbers are unlocked strictly **after verified payment confirmation**.
* **Pre-Booking Chat Masking (BR-26):** In-app messaging scans for and automatically masks phone numbers, email addresses, and external URLs prior to booking confirmation to protect user safety and prevent marketplace disintermediation.

### 10.4 Statutory 7-Year Data Retention Override (BR-34)
* While guests possess the **Right to Erasure** under the DPDP Act 2023, statutory Indian tax laws (Section 44AA of the Income Tax Act and Section 52 of the CGST Act) mandate that financial ledgers, tax invoices, and transaction records MUST be retained for **7 full financial years**.
* Deletion requests scrub profile marketing data and personal contact information, but anonymize and preserve the underlying financial ledger entries for statutory auditability.

---

## 11. SECRETS & ENVIRONMENT MANAGEMENT

Hardcoded credentials represent one of the most critical vulnerabilities in software systems. Experience Stays enforces absolute secret isolation.

### 11.1 Zero Hardcoded Secrets Standard
* Passwords, private keys, API tokens, database connection strings, and webhook secrets MUST NEVER appear in source code files, comments, test fixtures, or Git commit history.
* **Pre-Commit Enforcement via Gitleaks:** The local development repository enforces a Husky pre-commit hook running **Gitleaks** to detect and block secret patterns before commits are created.

### 11.2 Environment Variable Validation & Isolation
* **Startup Schema Validation:** Applications MUST validate environment variables at startup using a strict Zod schema (`@nestjs/config`). If critical variables are missing or malformed, the process terminates immediately.
* **Client vs. Server Secret Isolation:**
  * In Next.js, only variables prefixed with `NEXT_PUBLIC_` are bundled into browser-accessible JavaScript.
  * **NEVER prefix backend secrets with `NEXT_PUBLIC_`**:
    * ❌ `NEXT_PUBLIC_RAZORPAY_KEY_SECRET` (Critical Security Disaster!)
    * ❌ `NEXT_PUBLIC_DATABASE_URL` (Critical Security Disaster!)
    * ✅ `RAZORPAY_KEY_SECRET` (Stored securely on backend server only)
    * ✅ `NEXT_PUBLIC_MAPS_BROWSER_KEY` (Client key with HTTP referrer restrictions)
* **Secret Rotation & Immediate Revocation:** If any production credential or API key is accidentally committed or exposed, it MUST be revoked and rotated within **1 hour**, followed by an immediate security incident audit.

---

## 12. THIRD-PARTY INTEGRATION SECURITY

External service providers represent extended attack surfaces. Third-party interactions must be fortified with strict credential scoping, timeout boundaries, and defensive validation.

### 12.1 Google Maps Platform API Key Restrictions
To prevent unauthorized quota consumption and billing abuse:
* **Client-Side Key:** Restricted strictly to **Maps JavaScript API** and **Places API (New)**, protected by an **HTTP Referrer restriction** locked to `https://experiencestays.in/*` and `https://*.experiencestays.in/*`.
* **Server-Side Key:** Restricted strictly to **Geocoding API** and **Places API**, protected by an **IP Address restriction** locked strictly to the Hostinger VPS static IP. Kept strictly on the backend.

### 12.2 Telecom & SMS Security (MSG91 & TRAI DLT Compliance)
* All outbound SMS traffic must adhere to Indian TRAI DLT regulations using pre-registered Principal Entity IDs, approved Headers (`EXSTAY`), and verified message templates.
* OTP dispatch is protected by IP and phone rate limits to prevent SMS toll-fraud and carrier spamming.

### 12.3 Transactional Email Authentication (Resend)
Outbound emails from `experiencestays.in` enforce 100% cryptographic authentication to prevent spoofing and phishing:
* **SPF:** `v=spf1 include:resend.com ~all`
* **DKIM:** 2048-bit asymmetric cryptographic signatures published in DNS.
* **DMARC:** Enforcement policy (`p=reject` or `p=quarantine`) instructing recipient mail servers to discard unauthorized emails failing authentication.

### 12.4 Resilient Outbound HTTP Execution
* Outbound requests to external APIs MUST configure a strict **5,000ms to 10,000ms timeout**.
* Asynchronous jobs MUST implement **exponential backoff retries** (e.g., 3 retries over 45 seconds) before routing to a Dead Letter Queue (DLQ), preventing unhandled promise hangs.

---

## 13. BOOKING & MARKETPLACE SECURITY

Experience Stays operates an Airbnb-style marketplace where transactions, calendar dates, reviews, and messaging must be defended against commercial abuse, double-booking race conditions, and collusion.

### 13.1 Marketplace Integrity Safeguards
* **Self-Booking Prohibition:** The backend MUST strictly verify that the guest ID does NOT match the listing owner's host ID or any associated co-host ID (`if (listing.hostId === authenticatedGuestId) throw new BadRequestException('Hosts cannot book their own property');`).
* **Double-Booking Prevention via Atomic Locking:**
  * When a guest proceeds to payment, the system applies a **15-minute temporary inventory lock (BR-14)** in Redis/PostgreSQL.
  * If a secondary guest attempts to check out for overlapping dates on exclusive inventory, the database transaction rejects the second lock request, returning an informational notice.
  * Confirmed bookings create permanent, non-overlapping calendar blocks protected by unique database constraints (`EXCLUDE USING gist`).

### 13.2 Review System & Anti-Manipulation Controls
* **Verified Stay Prerequisite (BR-29):** Reviews can be authored ONLY by guests and hosts associated with a booking in status `COMPLETED`. Inquiries, cancelled bookings, and no-shows have zero review rights.
* **14-Day Double-Blind Review Window (BR-09):** To eliminate retaliatory bias, neither party can read the other's submitted review until both have submitted, or until the strict 14-calendar-day window closes.
* **Single Public Host Response (BR-31):** Hosts are permitted exactly one public, permanent response to a guest review. Endless rebuttal threads are strictly disabled.

---

## 14. ADMIN PANEL SECURITY

The Super Admin console possesses global governance, dispute arbitration, and financial override capabilities. It represents the highest-value target for attackers and requires extraordinary security hardening.

### 14.1 Administrative Multi-Factor Authentication (MFA)
* **Mandatory TOTP MFA:** Super Admin and Finance staff accounts MUST authenticate using Time-based One-Time Passwords (RFC 6238 via `otplib`) in addition to strong passwords.
* **Zero MFA Bypass in Production:** The backend MUST enforce an `MfaEnforcedGuard` blocking all administrative routes if an admin session lacks verified TOTP authentication.

### 14.2 Maker-Checker Dual-Authorization Protocol (BR-17)
To prevent internal fraud, embezzlement, or accidental catastrophic financial transfers:
* Any administrative action that issues a discretionary guest refund or releases an on-hold payout exceeding **₹25,000** mandates **Dual Authorization**:
  1. *Initiation (Maker):* Support Specialist drafts the refund/payout with business justification.
  2. *Verification & Execution (Checker):* Finance Operations Lead reviews attached evidence and cryptographically countersigns the action.
  3. Single-signature execution of high-value overrides is strictly blocked at the API level.

### 14.3 Controlled User Impersonation Standards
If customer support impersonation is ever implemented for troubleshooting:
* It MUST require explicit, documented administrative approval.
* It MUST be strictly time-limited (maximum **15 minutes** session TTL).
* It MUST be immutably logged with the admin's actor ID, target user ID, IP address, and ticket reference.
* **Inviolable Shield:** Impersonated sessions are **STRICTLY PROHIBITED** from viewing host bank accounts, editing payout credentials, or changing passwords.

---

## 15. LOGGING & SECURITY MONITORING

Comprehensive, tamper-resistant logging provides the digital paper trail required to investigate security breaches, resolve dispute claims, and satisfy Indian statutory compliance mandates.

### 15.1 CERT-In 180-Day Log Retention Mandate
* Under statutory cyber regulations issued by the Indian Computer Emergency Response Team (CERT-In Direction No. 20(3)/2022-CERT-In), Experience Stays is legally mandated to **securely retain all system, application, and security audit logs within Indian jurisdiction for a rolling minimum of 180 consecutive days**.
* Daily log files (`combined-%DATE%.log`, `error-%DATE%.log`) are rotated, gzipped, and archived to dedicated encrypted backup storage.

### 15.2 Mandatory Security Events Logged
The system MUST record structured log entries for:
1. Failed authentication attempts (login failures, invalid OTP attempts, token rejections).
2. Rate-limiting threshold violations and IP block events.
3. Access control rejections (HTTP 401 Unauthorized and HTTP 403 Forbidden).
4. All administrative mutations (listing approvals, suspensions, fee overrides, role changes).
5. All payment gateway webhook deliveries, signature validations, and payout dispatches.
6. Co-host invitations, permission updates, and access revocations.

### 15.3 Zero PII in Logs Policy
* Logs MUST NEVER contain: Passwords, raw OTPs, JWT access tokens, credit card details, host bank account numbers, or Indian PAN/Aadhaar numbers.
* Automated regex sanitization filters intercept log payloads before writing to disk.

---

## 16. ERROR HANDLING & INFORMATION DISCLOSURE

Verbose error messages are a primary source of architectural reconnaissance for malicious actors.

### 16.1 Zero Production Stack Traces
* In production (`NODE_ENV=production`), the global exception filter MUST intercept all unhandled exceptions and return a clean, generic error response:
  ```json
  {
    "success": false,
    "error": {
      "code": "INTERNAL_SERVER_ERROR",
      "message": "An unexpected error occurred. Please contact support with the correlation ID.",
      "details": []
    },
    "timestamp": "2026-11-23T14:50:00.000Z",
    "correlationId": "8f1a2b3c-4d5e-6f7a-8b9c-0d1e2f3a4b5c"
  }
  ```
* Detailed error messages, database query text, Prisma errors, and stack traces MUST be written strictly to protected internal Winston logs, indexed by the unique `correlationId`.

---

## 17. DEPENDENCY & PACKAGE SECURITY

Modern applications rely heavily on open-source packages. Third-party packages must be continuously audited for known Common Vulnerabilities and Exposures (CVEs).

### 17.1 Automated Vulnerability Scanning
* **CI/CD Security Gate:** GitHub Actions workflows MUST execute `pnpm audit --audit-level=high` on every pull request. Builds containing critical or high-severity vulnerabilities are automatically failed.
* **Continuous Monitoring via Dependabot / Snyk:** Automated daily dependency scanning alerts the security team of newly disclosed CVEs. Critical patches MUST be evaluated and applied within **48 hours**.

### 17.2 Container Image Scanning via Trivy
* Base Docker container images (`node:20-alpine`, `postgres:16-alpine`) MUST be scanned during CI/CD using **Trivy** to detect OS-level vulnerabilities before deployment to the Hostinger VPS.

---

## 18. INFRASTRUCTURE & DEPLOYMENT SECURITY

The production environment is hosted on a high-performance **Hostinger Linux KVM VPS** running Ubuntu 24.04 LTS. Infrastructure must be hardened against direct network probing, brute-force intrusions, and unauthorized port access.

### 18.1 Hostinger VPS Hardening Baseline
* **UFW Firewall Policy (Strict Ingress Lockdown):**
  * Default policy: `ufw default deny incoming`, `ufw default allow outgoing`.
  * Open ports strictly limited to:
    * Port 22: SSH (Restricted to key-based authentication)
    * Port 80: HTTP (Auto-redirected to HTTPS by Nginx)
    * Port 443: HTTPS (Encrypted application traffic)
  * All database (5432) and cache (6379) ports are strictly blocked from external public access.
* **Fail2ban Intrusion Prevention:**
  * Active jail configured on SSH and Nginx auth logs.
  * More than **5 failed authentication attempts within 10 minutes** automatically injects an iptables drop rule banning the offending IP for **24 hours**.
* **SSH Key-Only Authentication:**
  * `PasswordAuthentication no`
  * `PermitRootLogin no`
  * Access permitted strictly via 4096-bit RSA or Ed25519 cryptographic public keys.
* **Cloudflare Origin Cloaking:**
  * Nginx is configured to validate the `CF-Connecting-IP` header and reject any direct HTTP/HTTPS connections originating from outside Cloudflare's published IP ranges, ensuring malicious traffic cannot bypass the edge WAF by probing the VPS IP directly.

### 18.2 Deployment Isolation & Rollback Procedures
* **Docker Compose Container Isolation:** Next.js, NestJS, PostgreSQL 16, Redis 7, and Nginx execute inside isolated containers connected via private Docker bridge networks, preventing host system privilege escalation.
* **Zero-Downtime Rollback:** The deployment pipeline maintains the previous working container image tag. If a new deployment fails health checks (`/health` endpoint returns non-200), the deployment script automatically reverts to the previous image tag within **60 seconds**.

---

## 19. SECURITY TESTING & AUDITING

Security testing must be automated within the CI/CD pipeline and reinforced by periodic manual penetration testing.

### 19.1 Continuous Automated Security Testing (DevSecOps)
* **Static Application Security Testing (SAST):** **Semgrep** scans all TypeScript source code on pull requests, detecting OWASP Top 10 anti-patterns, hardcoded secrets, and unsafe type coercions.
* **Dynamic Application Security Testing (DAST):** **OWASP ZAP** executes automated baseline vulnerability scans against the staging environment, probing for missing security headers, cookie flags, and reflected XSS.

### 19.2 High-Risk Scenario Test Suites
Automated test suites MUST specifically validate:
1. **Double-Booking Concurrency Race Tests:** 50 simultaneous checkout requests hitting an exclusive unit; exactly 1 reservation confirms, 49 fail with zero state corruption.
2. **IDOR Traversal Tests:** Authenticated Guest A attempting to fetch Guest B's reservation receipt; system strictly returns HTTP 404.
3. **Co-Host Privilege Escalation Tests:** Co-Host session attempting to call `/api/v1/host/properties/{id}/payout-profile`; system strictly returns HTTP 403.
4. **Payment Webhook Spoofing Tests:** Submitting payment webhooks with forged signatures; system strictly returns HTTP 401.

---

## 20. AI AGENT SPECIFIC SECURITY RULES

Autonomous coding agents (Antigravity, Cursor, Windsurf) operating in this repository MUST comply with the following mandatory security rules:

```
+--------------------------------------------------------------------------------------------------+
|                                    AI AGENT SECURITY DIRECTIVES                                  |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. NEVER BYPASS SECURITY CHECKS:                                                               |
|   - An AI agent MUST NEVER disable guards, comment out authentication checks, or bypass DTO      |
|     validation to make a test pass or a feature work quickly.                                    |
|                                                                                                  |
|   2. ZERO FAKE IMPLEMENTATIONS:                                                                 |
|   - Never implement fake authentication, simulated payment captures, or bypassed webhook checks |
|     as real production code. All financial and security logic must be genuine.                  |
|                                                                                                  |
|   3. NO SECRETS IN CODE OR FIXTURES:                                                             |
|   - Never write real or placeholder API keys, passwords, or tokens into source files or tests.   |
|                                                                                                  |
|   4. SURGICAL MODIFICATIONS ONLY:                                                                |
|   - Never rewrite an entire security service to edit one method. Keep changes targeted.         |
|                                                                                                  |
|   5. VERIFICATION BEFORE DECLARING COMPLETION:                                                   |
|   - The agent MUST execute type checks and tests before declaring security tasks complete.       |
|   - Never claim a security feature is implemented if it is only partially written.               |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 21. SECURITY CHECKLIST – BEFORE EVERY RELEASE

Before deploying any release to production, the engineering team and AI agents MUST verify and check all 25 items:

- [ ] **Checklist 01:** Authentication is functioning properly across web and mobile surfaces.
- [ ] **Checklist 02:** Backend authorization checks and RBAC guards are enforced on every route.
- [ ] **Checklist 03:** IDOR object-level ownership validation has been tested on sensitive entities.
- [ ] **Checklist 04:** Backend DTO validation with strict whitelisting is active on all endpoints.
- [ ] **Checklist 05:** 100% of database queries execute via Prisma parameterized queries (zero SQL injection).
- [ ] **Checklist 06:** XSS protections, React auto-escaping, and strict CSP headers are active.
- [ ] **Checklist 07:** CSRF protections and HttpOnly, Secure, SameSite=Strict cookies are verified.
- [ ] **Checklist 08:** Sensitive PII is masked in all API responses and application logs.
- [ ] **Checklist 09:** Zero secrets, private keys, or passwords exist in Git commit history.
- [ ] **Checklist 10:** Global and endpoint rate limiting is active via Redis throttlers.
- [ ] **Checklist 11:** File upload security (extension whitelist, magic bytes, ClamAV) is verified.
- [ ] **Checklist 12:** Payment webhook HMAC-SHA256 signature verification is strictly enforced.
- [ ] **Checklist 13:** Payment and webhook idempotency guards prevent duplicate transactions.
- [ ] **Checklist 14:** Checkout-date payout execution [BR-03] and dispute holds [BR-04] are verified.
- [ ] **Checklist 15:** Admin routes require verified TOTP Multi-Factor Authentication (MFA).
- [ ] **Checklist 16:** Maker-Checker dual authorization is enforced for refunds/payouts > ₹25,000.
- [ ] **Checklist 17:** Security headers (HSTS, X-Frame-Options: DENY, X-Content-Type-Options) are verified.
- [ ] **Checklist 18:** Dependency vulnerabilities have been scanned with zero critical/high CVEs.
- [ ] **Checklist 19:** All security and regression test suites pass with 100% success.
- [ ] **Checklist 20:** Double-booking prevention and 15-minute inventory locks have been concurrency-tested.
- [ ] **Checklist 21:** Exact property addresses are masked prior to booking confirmation [BR-35].
- [ ] **Checklist 22:** Third-party credentials (Maps, MSG91, Resend) are restricted by referrer and IP.
- [ ] **Checklist 23:** Structured Winston logging complies with the CERT-In 180-day retention mandate.
- [ ] **Checklist 24:** Daily database backups are encrypted with AES-256 and stored off-site.
- [ ] **Checklist 25:** Production debug mode is disabled (`NODE_ENV=production`) with zero stack traces leaked.

---

## 22. ADDITIONAL MARKETPLACE-SPECIFIC SECURITY REQUIREMENTS

Accommodation and experiential marketplaces face unique fraud vectors, social engineering, and trust challenges that extend beyond traditional web security.

### 22.1 Host Trust & Title Deed Verification
* **Mandatory Right-to-List Verification (BR-07):** A host listing CANNOT transition to `ACTIVE` status without verified proof of ownership or operating authority (Property Title Deed, Electricity Utility Bill, or Notarized Master Lease Agreement).
* **Penny-Drop Bank Verification (BR-20):** Payouts are enabled strictly after an automated ₹1.00 penny-drop API call confirms that the registered bank account beneficiary name matches the host's verified PAN name with high confidence.

### 22.2 Anti-Disintermediation & Contact Masking (BR-26)
* **Pre-Booking Contact Masking:** To protect guest safety and prevent off-platform transaction evasion (disintermediation), the in-app chat engine scans for and masks phone numbers, email addresses, external URLs, and social media handles prior to booking confirmation.
* **Release Only Upon Confirmation:** Full contact details and exact property street addresses are unlocked strictly after payment capture.

### 22.3 Bot Mitigation & Scraping Defense
* **UUIDv4 Public Identifiers (Anti-Enumeration):** All public-facing entity identifiers (Listings, Users, Bookings, Reviews) MUST use cryptographically random **UUIDv4** strings. Sequential integer IDs (`id = 1, 2, 3`) are **STRICTLY PROHIBITED** on public endpoints to prevent automated enumeration and competitor scraping.
* **Cloudflare Bot Management:** Edge WAF rules inspect request headers, TLS fingerprints, and IP reputation to block automated scrapers harvesting property listings and pricing data.

### 22.4 Discount & Referral Abuse Mitigation
* Promo codes and referral credits are bound to unique verified user IDs and payment instruments.
* Automated velocity limits prevent multiple promo code redemptions across shared IP addresses or identical device fingerprints.

---

## 23. SECURITY IMPLEMENTATION STANDARDS

The following architectural matrix details the exact security controls implemented across each layer of the Experience Stays technology stack:

| Architectural Layer | Target Asset to Protect | Threat / Vulnerability Prevented | Implementation Mechanism | Verification & Audit Standard |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend (Next.js)** | User Sessions & Tokens | Token theft via Cross-Site Scripting (XSS) | Tokens stored strictly in HttpOnly, SameSite=Strict cookies; React auto-escaping; CSP headers. | Automated DAST scanning via OWASP ZAP; verify zero tokens in localStorage. |
| **Backend (NestJS API)**| Endpoints & Business Logic | Mass assignment, injection, broken object-level authorization (IDOR) | Global ValidationPipe with whitelisting; JwtAuthGuard; RolesGuard; object ownership queries. | Unit & integration tests asserting 401/403/404 on unassigned property access. |
| **Database (PostgreSQL)**| Transactional Data & Ledger | SQL injection, data corruption, concurrent double-booking | Prisma parameterized queries; serializable transactions ($transaction); unique exclusion constraints. | Concurrency stress tests with 50 simultaneous checkout requests hitting 1 unit. |
| **Infrastructure (VPS)** | Operating System & Ports | Port scanning, unauthorized SSH brute force, unauthorized DB access | UFW firewall (22/80/443 only); Fail2ban; SSH key-only auth; DB bound to localhost/Docker network. | External Nmap port scan from outside VPS confirming ports 5432 and 6379 are closed. |
| **Edge (Cloudflare)** | Web Services & DNS | Volumetric Layer 3/4/7 DDoS, automated scrapers, zero-day web attacks | Cloudflare Pro Managed WAF; OWASP Core Ruleset; origin cloaking at Nginx. | WAF security event log inspection; Qualys SSL Labs Grade A+ verification. |
| **Payments (Razorpay)** | Financial Transactions | Price manipulation, duplicate payouts, webhook spoofing | Authoritative server quotes in Paise; HMAC-SHA256 webhook signatures; transaction idempotency keys. | Automated test suite submitting forged webhook payloads asserting immediate 401 rejection. |

---

## 24. SECURITY INCIDENT & VULNERABILITY HANDLING

When a security vulnerability, credential compromise, or active breach is detected, engineering teams and AI agents MUST follow a strict, disciplined response protocol.

### 24.1 The Nine-Step Incident Response Protocol
```
+--------------------------------------------------------------------------------------------------+
|                                    INCIDENT RESPONSE LIFECYCLE                                   |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. IDENTIFY & TRIAGE: Determine severity (P1-Critical, P2-High, P3-Medium, P4-Low).           |
|                                                                                                  |
|   2. CONTAIN & ISOLATE: Revoke compromised tokens, isolate affected VPS container, block IP.      |
|                                                                                                  |
|   3. NON-DESTRUCTIVE INVESTIGATION: Do NOT destroy logs or wipe disks; preserve forensic evidence.|
|                                                                                                  |
|   4. STAKEHOLDER NOTIFICATION: Alert Tech Lead, Security Officer, and Legal Executive Sponsor.   |
|                                                                                                  |
|   5. CREDENTIAL ROTATION: Instantly rotate exposed API keys, database passwords, or JWT secrets. |
|                                                                                                  |
|   6. FORENSIC PRESERVATION: Export relevant Winston and Nginx logs matching incident timeframe.   |
|                                                                                                  |
|   7. REMEDIATE & PATCH: Author surgical code fix; verify fix does not break business workflows.  |
|                                                                                                  |
|   8. REGRESSION VERIFICATION: Run security test suites, integration tests, and penetration probes.|
|                                                                                                  |
|   9. POST-MORTEM & ROOT CAUSE ANALYSIS (RCA): Author formal incident report with preventive steps.|
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 24.2 Statutory CERT-In 6-Hour Reporting Window
* Under Indian cybersecurity regulations (Directions under sub-section (6) of section 70B of the Information Technology Act, 2000), confirmed cybersecurity incidents (such as data breaches, unauthorized database access, or payment gateway compromises) MUST be formally reported to **CERT-In within 6 hours** of confirmation.

---

## 25. SECURITY DOCUMENTATION STANDARDS

Security controls must be documented clearly to ensure long-term auditability and prevent accidental regression during future refactoring.

### 25.1 Security Documentation Rules
* **Document Security Assumptions:** When implementing sensitive features (e.g., co-host permissions or payout holds), explicitly document the security assumptions in the accompanying service file header or PR description.
* **Security Architecture Decision Records (ADRs):** Significant security pivots (such as adopting Argon2id, switching to Cloudflare R2 private buckets, or configuring Maker-Checker workflows) MUST be recorded in `docs/adr/`.
* **Zero False Compliance Claims:** Never claim that the platform is "Fully DPDP Compliant" or "PCI-DSS Certified" in documentation without formal third-party audit verification. State technical controls accurately.

---

## 26. OPERATIONAL GOVERNANCE & RULEBOOK ENFORCEMENT

This document represents the binding security specification for Experience Stays:

1. **Automated CI/CD Branch Protection:** Pull requests failing security static analysis (Semgrep), dependency scanning (Snyk/pnpm audit), or failing unit/integration tests will be automatically blocked by GitHub Actions.
2. **Mandatory Security Code Review:** Any pull request modifying authentication, authorization guards, financial payout logic, or file upload handlers requires an explicit sign-off from a designated Security Reviewer.
3. **AI Coding Agent Mandate:** AI coding agents (Antigravity, Cursor, Windsurf) MUST parse, internalize, and strictly obey every instruction in this rulebook. Any generated code that introduces hardcoded secrets, SQL concatenation, or bypassed authorization will be flagged and rejected immediately.
