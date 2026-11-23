# EXPERIENCE STAYS — TECHNOLOGY STACK SPECIFICATION

**Document Name:** Production Technology Stack & Technical Standards  
**File Identifier:** TECH_STACK.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Market:** India (Primary Launch) with International Architectural Readiness  
**Target Infrastructure:** Hostinger Linux KVM VPS  
**Document Status:** TECHNICAL SPECIFICATION BASELINE — FOR CLIENT & STAKEHOLDER APPROVAL  
**Author Roles:** Principal Technology Consultant, Senior Solutions Researcher, DevSecOps Specialist, Technology Stack Evaluator  

---

## TABLE OF CONTENTS

1. [Document Purpose](#1-document-purpose)
2. [Project Technology Context](#2-project-technology-context)
3. [Confirmed Core Technology Stack](#3-confirmed-core-technology-stack)
4. [Frontend Technologies](#4-frontend-technologies)
5. [Backend Technologies](#5-backend-technologies)
6. [Database and ORM Technologies](#6-database-and-orm-technologies)
7. [Hosting and Server Technologies](#7-hosting-and-server-technologies)
8. [Image, Video and File Storage](#8-image-video-and-file-storage)
9. [Maps and Location Services](#9-maps-and-location-services)
10. [OTP and SMS Services](#10-otp-and-sms-services)
11. [WhatsApp Business Integration](#11-whatsapp-business-integration)
12. [Email Services](#12-email-services)
13. [Payment Gateway and Financial Services](#13-payment-gateway-and-financial-services)
14. [Authentication and Identity Technologies](#14-authentication-and-identity-technologies)
15. [Security Technology Stack](#15-security-technology-stack)
16. [Caching and Background Processing](#16-caching-and-background-processing)
17. [Search and Geolocation Technologies](#17-search-and-geolocation-technologies)
18. [Monitoring, Logging and Error Tracking](#18-monitoring-logging-and-error-tracking)
19. [Development and Code Quality Tools](#19-development-and-code-quality-tools)
20. [Testing Technologies](#20-testing-technologies)
21. [Backup and Disaster Recovery Tools](#21-backup-and-disaster-recovery-tools)
22. [Version and Compatibility Policy](#22-version-and-compatibility-policy)
23. [Technology Alternatives and Decision Matrix](#23-technology-alternatives-and-decision-matrix)
24. [Cost and Commercial Considerations](#24-cost-and-commercial-considerations)
25. [Final Recommended Technology Stack](#25-final-recommended-technology-stack)
26. [Pending Decisions and External Dependencies](#26-pending-decisions-and-external-dependencies)
27. [Official Documentation and References](#27-official-documentation-and-references)

---

## 1. DOCUMENT PURPOSE

This document defines the authoritative, production-grade technology selections, tooling standards, runtime environments, dependencies, and external services for the **Experience Stays** platform.

### 1.1 Scope Boundaries
* **Included in this Document:**
  * Exact technology choices, framework versions, libraries, package selections, and runtime baselines.
  * Rigorous technical evaluations of competing alternatives with transparent trade-off analyses.
  * Comprehensive DevSecOps and security tooling standards (application security, infrastructure hardening, network edge protection, and data encryption).
  * External service provider specifications (SMS, WhatsApp, transactional email, payment gateways, map APIs, media storage, error tracking, and monitoring).
  * Operational tooling standards for local development, CI/CD pipelines, database migrations, backups, and disaster recovery.
  * Commercial cost models, usage-based fee structures, and version lifecycle policies.
* **Explicitly Excluded from this Document (Strict Scope Demarcation):**
  * System architecture, software architecture diagrams, microservices vs. monolithic topology decisions.
  * Database schemas, table definitions, relational cardinality, and Entity-Relationship (ER) diagrams.
  * API endpoint specifications, route paths, request payloads, and response data contracts.
  * Module-level business logic, domain services implementation code, and user journey workflows.
  * UI/UX designs, wireframes, component layouts, design systems, theme color palettes, and typography rules.
  * Infrastructure topology diagrams and network routing schematics.

---

## 2. PROJECT TECHNOLOGY CONTEXT

Experience Stays is a high-volume hospitality, property management, and rental transaction ecosystem. The technical foundation must support the current operational launch while maintaining seamless architectural readiness for future multi-vertical expansions.

### 2.1 Multi-Vertical Technology Considerations
1. **Vertical 1 — Short-Stay Marketplace & Property Management (Active Phase 1 Scope):**
   * *Technical Demand:* High-concurrency property discovery, low-latency spatial search, dynamic calendar locking, instantaneous payment capture, split payouts, automated SMS/WhatsApp communications, and rich high-resolution media delivery.
2. **Vertical 2 — OTA / Channel Manager (Future Phase 2 Scope):**
   * *Technical Demand:* High-throughput asynchronous background job queues, rate-limited outbound HTTP client synchronization, webhook ingestion from external distribution channels (Airbnb, Booking.com, Agoda, MakeMyTrip), and fast in-memory inventory state caching.
3. **Vertical 3 — Long-Term Rental Marketplace (Future Phase 3 Scope):**
   * *Technical Demand:* Mandatory 11-month lease term validation, secure encrypted storage for sensitive tenant KYC documents (salary slips, employment contracts, identity proofs), digital signature workflow integrations, and recurring monthly rent collection.

### 2.2 User Roles & Operational Surfaces
The technology stack must efficiently serve four primary user roles across responsive web and mobile interfaces:
* **Guest:** Mobile-optimized, high-performance property exploration, map browsing, instant checkout, and conversational messaging.
* **Host:** Multi-unit inventory calendar management, pricing configuration, booking request approval, and earnings visibility.
* **Co-Host:** Granularly scoped operational dashboard for day-to-day guest assistance, strictly isolated from financial and banking models.
* **Super Admin:** Global back-office administration, physical and document listing verification, dispute arbitration, financial settlement overrides, and immutable audit logging.

### 2.3 Regional Target & India-Specific Technical Requirements
The primary launch is optimized for the Indian digital ecosystem:
* **Currency:** Native calculation and storage in **Indian Rupee (INR) and Paise** (integer modeling) to prevent floating-point discrepancies.
* **Telecom & Messaging:** Full regulatory adherence to Telecom Regulatory Authority of India (TRAI) Distributed Ledger Technology (DLT) mandates for transactional SMS and OTP delivery.
* **Payments:** Seamless support for Unified Payments Interface (UPI) intent flows, domestic debit/credit cards, NetBanking, and automated marketplace escrow settlements compliant with Reserve Bank of India (RBI) payment aggregator regulations.
* **Data Privacy:** Full technical alignment with the **Digital Personal Data Protection (DPDP) Act, 2023** and statutory CERT-In cybersecurity log retention mandates.

---

## 3. CONFIRMED CORE TECHNOLOGY STACK

The following foundational technologies have been selected by project leadership and form the non-negotiable core around which all supporting libraries and tools are integrated:

| Technology Layer | Selected Technology | Project Status | Justification & Production Suitability |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | **Next.js** | **CONFIRMED** | Industry standard for production React web applications. Delivers server-side rendering (SSR) for high-performance public property discovery and SEO, static generation for marketing pages, and client-side interactivity for authenticated guest/host dashboards. |
| **Frontend Language** | **TypeScript** | **CONFIRMED** | Enforces static type safety across complex booking states, quote calculations, and API interactions, eliminating entire classes of runtime errors. |
| **UI Library** | **React** | **CONFIRMED** | Core component model powering Next.js, backed by the world's largest ecosystem of accessible headless components, form libraries, and mapping tools. |
| **Backend Framework** | **NestJS** | **CONFIRMED** | Enterprise-grade TypeScript server framework built on Node.js. Provides a structured, modular design with out-of-the-box dependency injection, robust decorator-driven validation, first-class OpenAPI (Swagger) integration, and seamless microservice/queue modularity. |
| **Backend Runtime** | **Node.js** | **CONFIRMED** | High-concurrency, asynchronous event-driven JavaScript/TypeScript runtime ideal for I/O-intensive marketplace operations (booking locks, payment callbacks, chat messaging, and background notifications). |
| **Primary Database** | **PostgreSQL** | **CONFIRMED** | World-class open-source relational database management system. Provides strict ACID compliance, robust transaction isolation for concurrency locking, native JSONB support for flexible metadata, and mature geospatial querying extensions via PostGIS. |
| **Hosting Infrastructure**| **Hostinger VPS** | **CONFIRMED** | Cost-effective, scalable Linux KVM virtual private server providing dedicated CPU, RAM, NVMe storage, and complete root-level configuration control. |
| **OTP & SMS Provider** | **MSG91** | **CONFIRMED** | Leading enterprise communications provider in India with native DLT template compliance, robust OTP APIs, fast telecom routing, and integrated WhatsApp business capabilities. |
| **Maps Platform** | **Google Maps Platform**| **CONFIRMED** | Gold standard for geospatial visualization, address autocomplete, place details, and geocoding in the Indian subcontinent. |

---

## 4. FRONTEND TECHNOLOGIES

The frontend application serves both public guest-facing discovery and authenticated operational workspaces (Host, Co-Host, Admin). The supporting frontend libraries must deliver high runtime performance, strict type safety, zero layout shifts, and WCAG 2.1 Level AA accessibility.

### 4.1 Core Framework & Runtime Versions
* **Next.js Version:** **14.2.x LTS (App Router)**  
  * *Version Decision:* Next.js 14.2 is selected as the production baseline. While Next.js 15 is available, version 14.2 offers mature stability, long-term ecosystem compatibility with third-party React component ecosystems, and fully proven App Router performance. Next.js 15 upgrade path will be scheduled during post-launch maintenance.
* **React Version:** **18.3.x LTS** (paired with Next.js 14.2 LTS).
* **TypeScript Version:** **5.4.x+** (configured under strict mode: `"strict": true`, `"noImplicitAny": true`, `"strictNullChecks": true`).

### 4.2 Supporting Frontend Libraries & Tooling

| Functional Category | Selected Library / Tool | Decision Label | Technical Rationale & Role |
| :--- | :--- | :--- | :--- |
| **Form Handling** | **React Hook Form (v7.x)** | **RECOMMENDED** | High-performance, uncontrolled form management minimizing unnecessary component re-renders. Essential for complex multi-step forms such as host listing wizards, guest checkout, and search filter panels. |
| **Schema Validation** | **Zod (v3.x)** | **RECOMMENDED** | TypeScript-first schema declaration and data validation library. Enables end-to-end type inference and seamless integration with React Hook Form via `@hookform/resolvers/zod`. Schemas can be shared across frontend forms and backend API contracts. |
| **Server-State & Data Fetching** | **TanStack Query (React Query v5.x)** | **RECOMMENDED** | Declarative asynchronous state management for authenticated dashboards. Handles automatic background re-fetching, cache invalidation, optimistic UI updates (e.g., instant wishlist heart toggles), and window focus refetching. |
| **Client-Side UI State** | **Zustand (v4.x / v5.x)** | **RECOMMENDED** | Ultra-lightweight (1 KB), unopinionated global state management. Used strictly for ephemeral client state: search filter drawer toggles, active map bounding coordinates, and multi-step modal navigation. Eliminates React Context re-render bottlenecks without Redux boilerplate. |
| **Date & Calendar Utility** | **date-fns (v3.x)** | **RECOMMENDED** | Modular, immutable, lightweight date utility library. Selected over Moment.js (deprecated/bloated) and Day.js for superior tree-shaking and native TypeScript typing. Critical for computing booking durations, check-in cutoffs, and calendar grids. |
| **Calendar UI Components** | **React Day Picker (v8.x / v9.x)** | **RECOMMENDED** | Highly accessible, unstyled calendar primitive for the guest booking widget and date-range pickers. |
| **Host Master Calendar** | **FullCalendar React (v6.x)** | **RECOMMENDED** | Battle-tested, high-performance calendar rendering engine supporting multi-unit resource timelines (Gantt-style views) and month grids for host inventory management. |
| **Maps Integration** | **@googlemaps/js-api-loader (v1.x)** | **RECOMMENDED** | Official Google-supported dynamic script loader. Provides total programmatic control over loading the Maps JavaScript API asynchronously, eliminating render-blocking script tags and enabling type-safe marker clustering. |
| **Headless UI & Accessibility** | **Radix UI Primitives** | **RECOMMENDED** | Unstyled, fully accessible UI components adhering to WAI-ARIA authoring guidelines. Provides accessible foundations for dropdown menus, dialog modals, popovers, tabs, and accessible tooltips. |
| **Icons** | **Lucide React** | **RECOMMENDED** | Lightweight, clean, highly consistent icon library with excellent tree-shaking capabilities, covering all marketplace navigation, amenity, and status indicators. |
| **Image Optimization** | **next/image (Native)** | **CONFIRMED** | Built-in Next.js image component providing automatic WebP/AVIF format conversion, responsive srcset generation, lazy-loading, and blur placeholder generation, preventing Cumulative Layout Shift (CLS). |

---

## 5. BACKEND TECHNOLOGIES

The backend operates as an enterprise API and event-processing service built on NestJS. It manages complex relational transactions, atomic concurrency locks, payment gateway webhooks, external communications, and asynchronous scheduled workflows.

### 5.1 Core Framework & Runtime Versions
* **NestJS Version:** **10.3.x+ LTS**  
  * *Version Decision:* NestJS v10 provides complete modular architectural stability, robust Express HTTP adapter compatibility, seamless integration with `@nestjs/passport`, and mature microservice transport layers.
* **Node.js Runtime:** **20.x LTS (Iron)**  
  * *Version Decision:* Node.js 20 is the designated Active LTS release, providing long-term security maintenance through April 2026, high-performance V8 engine updates, and stable native cryptography primitives.
* **TypeScript Version:** **5.4.x+** (aligned across the entire repository).

### 5.2 Supporting Backend Libraries & Tooling

| Functional Category | Selected Library / Tool | Decision Label | Technical Rationale & Role |
| :--- | :--- | :--- | :--- |
| **Request DTO Validation** | **class-validator (v0.14.x) & class-transformer (v0.5.x)** | **RECOMMENDED** | Native NestJS validation ecosystem. Decorator-based DTO validation enforcing strict whitelist validation (`whitelist: true`, `forbidNonWhitelisted: true`) to strip unvetted parameters and prevent mass-assignment vulnerabilities. |
| **Authentication Middleware** | **@nestjs/passport & passport-jwt** | **RECOMMENDED** | Industry-standard authentication abstractions providing modular strategy guards for JWT bearer token validation, refresh token handling, and role-based route protection. |
| **Password Hashing** | **argon2 (v0.40.x)** | **RECOMMENDED** | Implements the Argon2id algorithm (winner of the Password Hashing Competition). Provides superior resistance against GPU/ASIC brute-force cracking compared to bcrypt. |
| **API Documentation** | **@nestjs/swagger & swagger-ui-express** | **RECOMMENDED** | Automated OpenAPI 3.0 specification generation from TypeScript decorators. Delivers interactive API testing documentation for developer collaboration and QA automation. |
| **Application Logging** | **winston (v3.x) & nest-winston** | **RECOMMENDED** | Highly configurable enterprise logging engine. Supports structured JSON log output, severity level filtering (error, warn, info, debug), daily log file rotation, and automated PII data masking. |
| **HTTP Security Headers** | **helmet (v7.x)** | **RECOMMENDED** | Express security middleware that automatically configures essential HTTP response headers (Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options) to mitigate common web attacks. |
| **CORS Management** | **@nestjs/common (Native CORS)** | **RECOMMENDED** | Native NestJS CORS configuration enforcing strict origin whitelisting, preventing cross-origin API abuse from unapproved client domains. |
| **Rate Limiting** | **@nestjs/throttler (v5.x)** | **RECOMMENDED** | Memory and Redis-backed rate-limiting guard protecting public endpoints (OTP dispatch, login attempts, search queries) from abuse and Denial of Service (DoS) attacks. |
| **Background Processing** | **@nestjs/bullmq (v10.x) & bullmq (v5.x)** | **RECOMMENDED** | Modern, high-performance Redis-backed job queue for background asynchronous execution: email/SMS dispatch, payment webhook processing, checkout-date payout scheduling, and media processing. |
| **Multipart File Uploads** | **multer (v1.4.x) & @types/multer** | **RECOMMENDED** | Standard middleware for handling `multipart/form-data`. Configured with strict in-memory streaming and disk-spooling limits (max file size, allowed MIME types) before uploading to object storage. |
| **External HTTP Client** | **@nestjs/axios & axios (v1.7.x)** | **RECOMMENDED** | Promise-based HTTP client for external service integration (MSG91, Google Maps, Razorpay, Resend). Configured with strict timeouts and exponential backoff retry interceptors. |

---

## 6. DATABASE AND ORM TECHNOLOGIES

The data persistence layer is the critical anchor of the Experience Stays marketplace. It must guarantee absolute financial transaction integrity, atomic concurrency control for calendar availability, and high-performance geospatial queries.

### 6.1 Database Engine: PostgreSQL 16.x LTS
* **Selected Version:** **PostgreSQL 16.x LTS**
* **Project Status:** **CONFIRMED**
* **Technical Justification:**
  * Mature ACID compliance and serializable transaction isolation preventing double-booking race conditions.
  * Modern performance optimizations: improved query parallelism, optimized B-tree index deduplication, and enhanced logical replication.
  * Native `JSONB` data types enabling high-speed indexing and storage of dynamic listing metadata, amenity definitions, and external gateway webhook audit payloads.
  * Rich extension ecosystem supporting advanced spatial indexing (PostGIS) and cryptographic hashing (`pgcrypto`).

### 6.2 ORM Selection: Prisma ORM (Primary Selection)
After an exhaustive comparative evaluation against TypeORM, **Prisma ORM (v5.x / v6.x)** is selected as the primary Object-Relational Mapping framework for Experience Stays.

#### Comparative Evaluation: Prisma vs. TypeORM
| Evaluation Dimension | Prisma ORM (v5.x+) | TypeORM (v0.3.x) | Evaluation Result & Decision Basis |
| :--- | :--- | :--- | :--- |
| **Type Safety & DX** | **Automated Type Generation:** Types are deterministically derived from the single declarative schema. Eliminates manual interface synchronization. | **Manual Decorator Modeling:** Requires duplicate entity and TypeScript definitions; prone to subtle drift between code and database types. | **Prisma Wins decisively:** Guarantees 100% end-to-end type safety across DTOs and repository layers. |
| **Migration Tooling** | **Prisma Migrate:** Deterministic, declarative SQL generation with automated schema diffing and production deployment safeguards (`prisma migrate deploy`). | **TypeORM Migrations:** Semi-automated; frequently generates unstable diffs when complex foreign keys or indexes are modified. | **Prisma Wins:** Rock-solid migration history tracked via cryptographic checksums. |
| **Query Engine Performance** | **Rust-based Query Engine:** Highly optimized query compiler with intelligent relation batching (`include` / `select`), eliminating the N+1 query problem. | **JavaScript-based QueryBuilder:** Flexible, but query syntax can become verbose and unmaintainable for complex nested relations. | **Prisma Wins:** Clean, declarative query API drastically reduces developer error. |
| **Raw SQL & Spatial Capabilities** | **Native Raw Query Support:** Seamless execution of parameterized raw queries via `$queryRaw` for complex PostGIS spatial functions. | **Native QueryBuilder:** Strong native support for complex raw SQL queries and custom extensions. | **Tie:** Both handle PostGIS effectively; Prisma provides type-safe raw querying via `Prisma.sql`. |
| **Community & Maintenance** | **Active Commercial Backing:** Frequent release cycles, extensive documentation, and active enterprise support. | **Community Maintained:** Slower release cadence, unresolved long-standing GitHub issues regarding relation caching and migration stability. | **Prisma Wins:** High reliability for production-grade commercial deployments. |

* **Final ORM Decision:** **Prisma ORM is RECOMMENDED as the sole primary ORM.** TypeORM is **NOT RECOMMENDED** due to higher maintenance overhead and fragile migration diffing.

### 6.3 Supporting Database Tooling & Extensions
* **Spatial Extension — PostGIS (v3.4+):**  
  * *Purpose:* Enables native spatial indexing and geometry types on PostgreSQL.
  * *Use Cases:* Powers geospatial bounding box queries for the map view (`ST_MakeEnvelope`), radius searches from city centers (`ST_DWithin`), and spatial distance calculations (`ST_Distance`) for nearby attractions.
* **Cryptographic Extension — pgcrypto:**  
  * *Purpose:* Provides cryptographic functions natively within PostgreSQL.
  * *Use Cases:* Generation of cryptographically secure UUIDv4 identifiers and server-side encryption/hashing for sensitive administrative records.
* **Connection Pooling — PgBouncer / Prisma Connection Pool:**  
  * *Purpose:* Manages database connection saturation under high concurrency.
  * *Configuration:* Prisma Client connection pooling tuned to the VPS CPU/RAM bounds (`connection_limit = 20-30`). For high-concurrency spikes, a containerized **PgBouncer** instance running in transaction pooling mode can be placed between NestJS and PostgreSQL to manage up to 500 concurrent client connections efficiently.
* **Database Monitoring — pg_stat_statements:**  
  * *Purpose:* Built-in PostgreSQL module tracking query execution statistics.
  * *Role:* Identifies slow queries, missing indexes, and execution plan regressions without third-party agent overhead.

---

## 7. HOSTING AND SERVER TECHNOLOGIES

The production infrastructure is hosted on a high-performance **Hostinger Linux KVM VPS**, engineered for stability, security isolation, and predictable operating costs.

### 7.1 VPS Infrastructure Specifications
* **Hosting Provider:** **Hostinger VPS**
* **Project Status:** **CONFIRMED**
* **Recommended Tier:** **Hostinger KVM 4 or KVM 8**
  * *Compute:* 4 to 8 vCPU Cores
  * *Memory:* 16 GB RAM (allocated: 4 GB PostgreSQL/PostGIS, 2 GB Redis, 4 GB NestJS Backend instances, 4 GB Next.js Frontend instances, 2 GB OS/Nginx/Buffer)
  * *Storage:* 100 to 200 GB NVMe Disk Space (high IOPS for transactional database access)
  * *Network Bandwidth:* 4 to 8 TB Monthly Transfer on a 300 Mbps - 1 Gbps port

### 7.2 Operating System & Runtime Environment
* **Operating System:** **Ubuntu 24.04 LTS (Noble Numbat)** or **Ubuntu 22.04 LTS**
  * *Decision:* **Ubuntu LTS is MANDATORY.** Delivers standard enterprise stability, extensive security package repositories, guaranteed 5-year security maintenance, and standard systemd process control.
* **Node.js Runtime Management:** **Node.js 20.x LTS**, installed via official NodeSource repository or Fast Node Manager (`fnm`).

### 7.3 Process Management: Docker Compose (Primary) vs. PM2 (Alternative)

| Tool | Evaluation & Production Role | Decision Label |
| :--- | :--- | :--- |
| **Docker & Docker Compose** | **Containerized Process & Service Isolation:** Packages Next.js, NestJS, PostgreSQL 16, Redis 7, and Nginx into isolated, reproducible container services. Guarantees 100% development-to-production environment parity, eliminates host system dependency conflicts, simplifies database upgrades, and enables clean one-command rollbacks. | **RECOMMENDED (PRIMARY)** |
| **PM2 Process Manager** | **Bare-Metal Node.js Process Manager:** Advanced production process manager for Node.js applications running directly on the host OS. Features cluster mode (multi-core utilization), zero-downtime reloads (`pm2 reload`), automatic restart on crash, and basic resource monitoring. | **RECOMMENDED (ALTERNATIVE)** |

* **Operational Strategy:** Docker Compose is recommended as the primary production standard. If bare-metal simplicity without container overhead is preferred by the project owner, **PM2** serves as the fully vetted alternative.

### 7.4 Reverse Proxy, Web Server & Edge CDN
* **Nginx (v1.24+):**
  * *Status:* **MANDATORY**
  * *Role:* High-performance reverse proxy and SSL termination gateway. Handles inbound HTTP/HTTPS traffic on ports 80/443, enforces TLS 1.3 security ciphers, terminates SSL, serves static assets with aggressive caching headers, applies gzip and brotli compression, and reverse-proxies requests to Next.js (`localhost:3000`) and NestJS API (`localhost:4000`).
* **Let's Encrypt with Certbot:**
  * *Status:* **MANDATORY**
  * *Role:* Automated issuance and renewal of SSL/TLS certificates. Configured with a bi-weekly systemd timer/cron job executing `certbot renew --quiet` with zero manual intervention.
* **Cloudflare (Edge CDN & DNS):**
  * *Status:* **MANDATORY (Free Tier) / RECOMMENDED (Pro Tier)**
  * *Role:* Authoritative DNS resolution (fast global propagation), reverse-proxy edge CDN (caching static images, JS, CSS at 300+ global edge locations), automated DDoS mitigation, and SSL origin certificate handling.

### 7.5 Server Hardening & Security Controls
* **Firewall — UFW (Uncomplicated Firewall):**
  * *Status:* **MANDATORY**
  * *Policy:* Strict default-deny inbound policy. Only three inbound ports permitted:
    * Port 22 (SSH — restricted or key-only)
    * Port 80 (HTTP — auto-redirected to HTTPS by Nginx)
    * Port 443 (HTTPS — encrypted application traffic)
    * All database (5432) and Redis (6379) ports are strictly blocked from external public access; accessible only via localhost/Docker network.
* **Intrusion Prevention — Fail2ban:**
  * *Status:* **MANDATORY**
  * *Role:* Scans authentication logs for repeated failed login attempts; dynamically injects temporary firewall rules to ban offending IP addresses, mitigating automated SSH brute-force attacks.
* **SSH Hardening:**
  * *Status:* **MANDATORY**
  * *Configuration:* Password authentication permanently disabled (`PasswordAuthentication no`); root login disabled (`PermitRootLogin no`); access permitted strictly via 4096-bit RSA or Ed25519 cryptographic SSH keys.

### 7.6 CI/CD Deployment Automation
* **GitHub Actions:**
  * *Status:* **RECOMMENDED**
  * *Workflow:* Automated CI pipeline on pull requests (linting, type-checking, unit testing). Automated CD pipeline on merge to `main` branch: builds Docker containers, executes database migrations (`prisma migrate deploy`), and deploys updated containers to Hostinger VPS via secure SSH action.

---

## 8. IMAGE, VIDEO AND FILE STORAGE

As an accommodation and experiences marketplace, Experience Stays processes two fundamentally different classes of digital media:
1. **Public High-Resolution Marketing Assets:** Property exterior/interior photographs, virtual tour videos, and host/guest public profile avatars.
2. **Highly Confidential Private Identity & Verification Documents:** Host PAN cards, government identity proofs (Aadhaar, Passport), property title deeds, utility bills, and bank verification statements.

### 8.1 Comparative Storage Evaluation
| Storage Option | Storage Cost (per GB/mo) | Egress / Bandwidth Cost | Dynamic Image Transformations | Security & Access Control | Evaluation Finding & Fit for Experience Stays |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare R2** | **\$0.015 / GB** | **\$0.00 (ZERO Egress Fees)** | Available via Cloudflare Images add-on (\$5/mo) or custom Sharp pipeline. | S3-compatible API, private buckets, presigned URLs. | **WINNER for Primary Storage:** Zero egress fees save thousands of dollars as high-resolution property image viewing scales. |
| **Cloudinary** | Free tier (25 credits); **\$89+/mo** for Plus tier. | High overage fees once monthly transformation and bandwidth credits deplete. | **Industry Gold Standard:** AI cropping, auto-format (AVIF/WebP), auto-quality, watermarking, video transcoding. | Role-based assets, authenticated delivery URLs. | **WINNER for Managed Media Optimization:** Ideal if turnkey dynamic image manipulation is prioritized over raw infrastructure cost. |
| **Amazon S3** | **\$0.023 / GB** | **\$0.09 / GB (High Egress)** | Requires custom AWS Lambda / CloudFront / Sharp pipeline. | Gold standard enterprise IAM, KMS encryption, bucket policies. | **Proven, but expensive:** High bandwidth egress charges make it less cost-effective than Cloudflare R2 for an Indian startup. |

### 8.2 Recommended Two-Tier Media Architecture

```
+--------------------------------------------------------------------------------------------------+
|                                    MEDIA STORAGE ARCHITECTURE                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   TIER 1: PUBLIC PROPERTY MEDIA (Photos, Videos, Avatars)                                        |
|   +------------------------------------------------------------------------------------------+   |
|   | Primary Storage: Cloudflare R2 (Public Bucket via Custom Domain)                          |   |
|   | Delivery & Caching: Cloudflare Global Edge CDN                                           |   |
|   | Transformation: Next.js Image Optimization Engine (powered by Sharp) / Cloudflare Images  |   |
|   | Upload Flow: Direct client-to-R2 upload via pre-signed S3-compatible URLs                |   |
|   | Key Advantage: ZERO Egress Bandwidth Fees under heavy browsing traffic                    |   |
|   +------------------------------------------------------------------------------------------+   |
|                                                                                                  |
|   TIER 2: CONFIDENTIAL VERIFICATION DOCUMENTS (PAN, Aadhaar, Title Deeds, Utility Bills)        |
|   +------------------------------------------------------------------------------------------+   |
|   | Primary Storage: Cloudflare R2 or Amazon S3 (STRICTLY PRIVATE BUCKET)                    |   |
|   | Access Model: ZERO Public URL Access; CDN Proxying Permanently Blocked                   |   |
|   | Encryption: Server-Side Encryption (AES-256 / SSE-S3)                                    |   |
|   | Document Retrieval: Temporary Cryptographic Pre-Signed URLs with 15-Minute TTL           |   |
|   | Target Consumers: Authorized Verification Team & Super Admin Specialists Only             |   |
|   +------------------------------------------------------------------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

1. **Tier 1 — Public Property Media (Cloudflare R2 + Next.js Image Optimization):**
   * *Selection:* **Cloudflare R2** is **RECOMMENDED** as the primary storage repository for property photos and videos.
   * *Optimization & Delivery:* Original high-resolution images are uploaded directly from the client to R2 using pre-signed upload URLs. The Next.js frontend uses its native `next/image` optimization layer (powered by the high-performance **Sharp** C-library) to resize, compress, and convert images into modern **WebP** and **AVIF** formats on the fly, cached at the Cloudflare edge.
   * *Turnkey Alternative:* If the project owner prefers fully outsourced media management without maintaining image resizing on the VPS, **Cloudinary** is **RECOMMENDED AS ALTERNATIVE** for its superior automated responsive breakpoint generation and video transcoding.
2. **Tier 2 — Sensitive Verification & Compliance Documents (Private Encrypted Storage):**
   * *Selection:* Dedicated **Private Cloudflare R2 Bucket** (or Private Amazon S3 Bucket) with public access permanently blocked at the bucket level.
   * *Encryption:* Enforce Server-Side Encryption with AES-256 (`SSE-S3`).
   * *Access Control:* Identity documents are NEVER served via static public URLs. Authorized admin specialists access documents via time-limited, cryptographically signed URLs generated on-demand by NestJS with a strict **15-minute Time-To-Live (TTL)**.

---

## 9. MAPS AND LOCATION SERVICES

Google Maps Platform is the confirmed mapping and spatial intelligence provider for Experience Stays. Because Google Maps charges on a per-request basis, the platform enforces strict API scoping, quota caps, and architectural caching to minimize operational expenditure.

### 9.1 Exact Google Maps APIs Selected & Production Use Cases
Only the following four Google Maps APIs are authorized for enablement:

| Google Maps API | Client Surface | Specific Production Use Case | Billing Model |
| :--- | :--- | :--- | :--- |
| **Maps JavaScript API** | Browser / Web App | Renders interactive property discovery maps, city-level cluster markers, and individual property price markers on the City Results page. | Per 1,000 map loads (Dynamic Maps) |
| **Places API (New)** | Browser & Backend | Address Autocomplete in search bar; Place Details for capturing structured municipal boundaries (City, State, Postal Code) during host listing creation. | Per 1,000 autocomplete requests / session |
| **Geocoding API** | Backend API Only | Converts physical property street addresses into latitude/longitude coordinates during host listing creation; reverse-geocodes map pin drops. | Per 1,000 geocoding requests |
| **Distance Matrix API (Optional)**| Backend API Only | Calculates driving/walking distances from a property to key regional transit hubs (airports, railway stations, tourist attractions). | Per 1,000 elements calculated |

* *APIs Explicitly Excluded:* Navigation SDK, Roads API, Elevation API, and Street View Static API are **NOT RECOMMENDED** as they provide no practical value for short-stay booking and introduce unnecessary cost.

### 9.2 API Security & Key Restriction Policies
To prevent unauthorized API key theft, quota exhaustion, and domain spoofing, the platform mandates two distinct Google Maps API keys:

```
+--------------------------------------------------------------------------------------------------+
|                                  GOOGLE MAPS SECURITY ARCHITECTURE                               |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   KEY 1: CLIENT-SIDE BROWSER API KEY                                                             |
|   - Purpose: Maps JavaScript API rendering & Places Autocomplete widget                         |
|   - Scope Restriction: Strictly limited to [Maps JavaScript API, Places API]                     |
|   - Application Restriction: HTTP Referrer restriction strictly locked to authorized domains:    |
|     * https://experiencestays.in/*                                                               |
|     * https://*.experiencestays.in/*                                                             |
|   - Risk Mitigation: Key cannot be used from Postman, curl, or any unauthorized external website |
|                                                                                                  |
|   KEY 2: SERVER-SIDE BACKEND API KEY                                                             |
|   - Purpose: Geocoding API & Place Details verification during listing onboarding                |
|   - Scope Restriction: Strictly limited to [Geocoding API, Places API (New)]                     |
|   - Application Restriction: IP Address restriction strictly locked to Hostinger VPS static IP   |
|   - Risk Mitigation: Key is stored in backend environment variables and NEVER exposed to client  |
+--------------------------------------------------------------------------------------------------+
```

### 9.3 Cost Optimization & Terms Compliance Standards
1. **Places Autocomplete Session Tokens:**  
   * The client application enforces Google Maps **Session Tokens** (`AutocompleteSessionToken`). A session token groups the autocomplete query keystrokes (e.g., "J", "Jai", "Jaipur") into a single billing event when the user selects a place, reducing Places API costs by up to 70%.
2. **PostgreSQL Coordinate Caching (Terms Compliant):**  
   * Google Maps Platform Terms of Service explicitly permit permanent caching of latitude/longitude coordinates, Place IDs, and formatted addresses when tied to persistent marketplace content (such as a host's property listing). The platform stores these geocoded coordinates permanently in PostgreSQL, executing Geocoding API calls **exactly once** during listing authoring.
3. **Budget Caps & Quota Alerts:**  
   * Hard monthly quota caps configured in Google Cloud Console. Automated budget threshold alerts configured at 50%, 75%, 90%, and 100% of the allocated monthly map budget (e.g., ₹5,000/month threshold).

---

## 10. OTP AND SMS SERVICES

Authentication and transactional alerts in the Indian marketplace rely on mobile phone verification. The platform integrates **MSG91** as the confirmed enterprise communications provider.

### 10.1 Provider Profile & Services Selected
* **Provider:** **MSG91**
* **Project Status:** **CONFIRMED**
* **Selected Services:**
  * **MSG91 SendOTP API:** High-reliability, low-latency automated OTP generation and verification engine. Handles automated SMS carrier retry routing across Indian telecom operators.
  * **Transactional SMS API:** Programmatic dispatch of booking vouchers, security alerts, check-in access guides, and administrative escalations.

### 10.2 Indian Telecom Regulatory Authority (TRAI) DLT Compliance
In strict adherence to Telecom Commercial Communications Customer Preference Regulations (TCCCPR, 2018), all SMS communications must satisfy mandatory Distributed Ledger Technology (DLT) compliance:
1. **Principal Entity (PE) Registration:** Experience Stays must register as an official Principal Entity on a licensed telecom DLT portal (e.g., Jio, Airtel, Vodafone Idea, or Vilpower).
2. **Sender ID / Header Registration:** Pre-approval of an authoritative 6-character alphabetic Sender ID (e.g., `EXPSAY` or `EXSTAY`) under the "Service Implicit / Transactional" category.
3. **Content Template Registration:** Pre-registration of exact message template text with designated variable placeholders (`{#var#}`). Messages that deviate from registered templates are automatically dropped by telecom firewalls.
   * *Sample DLT Template:* `Your Experience Stays verification code is {#var#}. Valid for 2 minutes. Do not share this OTP with anyone. - EXSTAY`

### 10.3 Cryptographic & Operational OTP Security Standards
* **OTP Length & Entropy:** Exactly 6 numeric digits generated using cryptographically secure pseudo-random number generators (CSPRNG).
* **Time-to-Live (TTL):** Exactly **120 seconds (2 minutes)**. Expired codes are immediately rejected.
* **Maximum Verification Attempts:** Exactly **3 failed attempts**. Upon the 3rd consecutive failed attempt, the OTP is invalidated, requiring a fresh request.
* **Resend Cooldown:** Exactly **60 seconds** between consecutive OTP dispatch requests to prevent SMS flooding.
* **Request Throttling:** Strict IP-level and phone-number rate limiting: maximum 5 OTP requests per phone number per hour, and maximum 20 requests per IP address per hour.
* **Inviolable Storage Standard:** The platform **NEVER stores plain-text OTPs** in the database. When verifying OTPs via internal logic, codes are hashed using SHA-256 with a unique salt prior to persistence, or verified directly through MSG91's secure SendOTP token endpoint.

---

## 11. WHATSAPP BUSINESS INTEGRATION

WhatsApp is the dominant communication channel in India. Experience Stays incorporates official WhatsApp Business messaging to deliver high-priority booking confirmations, check-in instructions, and host notifications.

### 11.1 Integration Model Evaluation
| Option | Evaluation & Architectural Fit | Decision Label |
| :--- | :--- | :--- |
| **MSG91 WhatsApp Integration** | **Unified Vendor Solution:** Leverages MSG91's official WhatsApp Business Solution Provider (BSP) infrastructure. Allows unified billing, shared template management, and combined SMS/WhatsApp fallback routing through a single API client. | **RECOMMENDED (PRIMARY)** |
| **Meta WhatsApp Cloud API Direct** | **Direct Meta Integration:** Directly connects NestJS to Meta's hosted Cloud API. Eliminates intermediate BSP markup fees, but requires separate Meta developer account management, independent webhook endpoints, and dedicated business verification workflows. | **RECOMMENDED (ALTERNATIVE)** |

* **Recommendation:** **MSG91 WhatsApp Integration** is recommended as the primary solution to minimize vendor fragmentation and enable automated SMS fallback if a guest lacks active WhatsApp connectivity.

### 11.2 Regulatory & Operational Governance Standards
* **Zero Unofficial Automation Standard:** The platform strictly prohibits unofficial scraping tools, browser automation scripts (e.g., Puppeteer on WhatsApp Web), or unauthorized third-party bulk dispatchers. All messages flow through Meta-approved Cloud APIs.
* **Meta Business Verification:** The legal operating entity behind Experience Stays must complete official business verification within Meta Business Manager, submitting Certificate of Incorporation and utility records.
* **Template Approval Categories:** WhatsApp enforces strict message categorization:
  * *Authentication Templates:* One-time password verification codes.
  * *Utility Templates:* Transactional receipts, booking confirmations, date change notifications, check-in access guides, and checkout reminders.
  * *Marketing Templates:* Prohibited from core operational transactional queues; strictly isolated to opt-in promotional campaigns.
* **Opt-In & Opt-Out Governance:** Explicit guest consent is captured during registration. Guests can opt out of non-critical WhatsApp notifications via their Profile Settings, triggering an automated fallback to standard email and SMS channels.

---

## 12. EMAIL SERVICES

Transactional email serves as the permanent legal record for guest tax invoices, host financial statements, and account security notices.

### 12.1 Transactional Email Provider Evaluation
| Email Provider | Pricing & Free Tier | Developer Experience (DX) & Tooling | Deliverability & Reputation | Evaluation Finding & Fit |
| :--- | :--- | :--- | :--- | :--- |
| **Resend** | **Free tier (3,000 emails/mo); \$20/mo for 50,000 emails.** | **Exceptional DX:** Native React Email component library integration, modern REST API, real-time webhooks, and intuitive dashboard. | High IP reputation; automated domain warmup; excellent inbox placement. | **WINNER for Primary Selection:** Combines superior developer ergonomics with modern React Email authoring. |
| **Amazon SES** | **\$0.10 per 1,000 emails** (Virtually zero cost). | Minimalist API; requires custom template engines (Handlebars/EJS); complex AWS IAM setup and initial sandbox exit hurdles. | World-class deliverability when paired with dedicated IP and strict bounce management. | **WINNER for Enterprise Scale Alternative:** Selected if monthly email volumes exceed 500,000 messages. |
| **SendGrid (Twilio)**| Free tier (100 emails/day); \$19.95/mo for 50,000 emails. | Legacy API; cumbersome dashboard; aggressive account freezes on new domains during warmup. | Variable IP reputation on shared pools. | **NOT RECOMMENDED:** Higher cost and friction compared to Resend. |
| **MSG91 Email** | Integrated pricing with MSG91 wallet. | Basic transactional dispatch; limited visual template tooling; smaller dedicated email deliverability team. | Moderate deliverability. | **NOT RECOMMENDED as primary:** Best reserved for SMS/WhatsApp. |

* **Final Selection:** **Resend** is **RECOMMENDED as Primary**. **Amazon SES** is designated as the **FUTURE / HIGH-VOLUME ALTERNATIVE**.

### 12.2 DNS Authentication & Anti-Spoofing Protocols
To ensure 99.9% inbox delivery and eliminate phishing/spoofing risks, the sending domain (`experiencestays.in`) enforces:
* **SPF (Sender Policy Framework):** DNS TXT record declaring authorized mail server IP ranges (`v=spf1 include:resend.com ~all`).
* **DKIM (DomainKeys Identified Mail):** 2048-bit asymmetric cryptographic signatures appended to outbound email headers, validated against public keys published in DNS.
* **DMARC (Domain-based Message Authentication):** Strict enforcement policy (`p=reject` or `p=quarantine`) instructing recipient mail servers (Gmail, Outlook) to reject fraudulent emails failing SPF/DKIM checks.
* **Custom Return-Path:** Dedicated CNAME subdomain (`bounces.experiencestays.in`) for precise bounce and complaint tracking.

---

## 13. PAYMENT GATEWAY AND FINANCIAL SERVICES

Experience Stays operates a complex marketplace financial flow requiring secure consumer payment capture in India, automated nodal/escrow splits, platform commission retention, and statutory tax withholding.

### 13.1 Payment Provider Comparative Evaluation
| Evaluation Dimension | Razorpay Ecosystem | Cashfree Payments Ecosystem | Evaluation Finding & Fit |
| :--- | :--- | :--- | :--- |
| **Marketplace Split Payments** | **Razorpay Route:** Automated split settlement engine designed for multi-vendor marketplaces. Divides guest payment between platform commission and host nodal balance. | **Cashfree Easy Split:** Automated marketplace split engine with instant vendor account creation and split rules. | **Tie:** Both provide robust marketplace split capabilities under RBI guidelines. |
| **Host Disbursements & Payouts**| **RazorpayX:** Automated 24/7 bank payouts via IMPS, NEFT, and UPI; direct integration with beneficiary bank validation APIs. | **Cashfree Payouts:** Industry-leading payout engine with high throughput, instant penny-drop validation, and automated queue retries. | **Slight Edge Cashfree** on raw payout infrastructure, but **Razorpay** offers superior unified dashboard ergonomics. |
| **Payment Method Coverage** | Comprehensive: UPI Intent (GPay, PhonePe, Paytm), Domestic/International Cards, 50+ NetBanking banks, EMI. | Comprehensive: UPI, Cards, NetBanking, Pay Later, Wallets. | **Tie:** Both deliver >99% payment coverage in India. |
| **Webhook Reliability** | Highly stable webhook infrastructure with cryptographic HMAC-SHA256 signatures and automated retry policies. | Stable webhook dispatch with digital signatures and comprehensive event payload logs. | **Tie:** Both require server-side idempotency handling. |
| **Onboarding & Approval** | Rigorous KYC review; marketplace Route products require formal underwriting and business volume justification. | Rigorous onboarding; Easy Split requires marketplace contract execution and escrow documentation. | **Critical Dependency:** Both providers require formal marketplace business model approval. |

* **Final Selection:** **Razorpay (Razorpay PG + Razorpay Route + RazorpayX)** is **RECOMMENDED as Primary Payment Gateway**. **Cashfree Payments** is **RECOMMENDED as Qualified Alternate / Secondary Gateway**.

### 13.2 Marketplace Settlement & Regulatory Architecture
* **Inviolable Regulatory Standard:** Experience Stays **DOES NOT independently hold customer funds** in an unregulated proprietary wallet or general corporate current account. All consumer payments flow through a regulated **RBI Nodal / Escrow Account** managed by the licensed payment aggregator (Razorpay / Cashfree) in compliance with RBI Payment Aggregator Guidelines (DPSS.CO.PD.No.1810/02.14.008/2019-20).
* **Checkout-Date Payout Scheduling (BR-03):** When a booking is confirmed, the settlement engine tags the host payout with an automated execution schedule matching the **guest checkout date** (in property-local timezone).
* **Automated Webhook Idempotency Guard:** To prevent duplicate booking confirmations or double-payout disbursements caused by network retries, the backend implements an **Idempotency Layer**:
  * Every incoming payment webhook is validated using the gateway's cryptographic HMAC-SHA256 signature.
  * The unique `gateway_transaction_id` is stored in an atomic transaction table with a unique constraint. If a duplicate webhook arrives, the database intercepts the collision, returning HTTP `200 OK` without re-executing booking mutations.
* **Tax Reporting Integration:** The payment layer exports structured transaction logs mapping Section 194-O TDS withholdings (0.1% / 1%) and Section 9(5) accommodation GST collections to support monthly GSTR-8 tax filings.

---

## 14. AUTHENTICATION AND IDENTITY TECHNOLOGIES

The identity infrastructure enforces zero-trust authentication, robust session management, and least-privilege role boundaries across Guest, Host, Co-Host, and Super Admin personas.

### 14.1 Authentication Technology Stack
* **Password Hashing:** **Argon2id** (via `argon2` Node.js package)
  * *Parameters:* Memory cost: 64 MB (`m=65536`), Time cost: 3 iterations (`t=3`), Parallelism: 1 thread (`p=1`).
  * *Security Justification:* Defeats GPU and ASIC-based rainbow table cracking, far exceeding legacy MD5, SHA-256, and bcrypt algorithms.
* **Token Architecture — Dual-Token Model:**
  * **Short-Lived Access Token:** JSON Web Token (JWT) signed with **RS256** (asymmetric RSA 4096-bit key) or **HS256** (HMAC-SHA256 with 256-bit secret key).
    * *Lifespan:* Strictly **15 minutes**.
    * *Payload:* User ID, active role scope, and session family ID. Contains zero sensitive PII.
  * **Long-Lived Refresh Token:** Cryptographically random 256-bit hexadecimal string stored as an Argon2id hash in PostgreSQL.
    * *Lifespan:* **7 days** (rolling expiration up to max 30 days).
    * *Storage:* Stored strictly in a secure, **HttpOnly, SameSite=Strict, Secure** cookie. Completely inaccessible to client-side JavaScript, eliminating Cross-Site Scripting (XSS) token theft.
* **Refresh Token Rotation & Reuse Detection:**
  * Every refresh operation invalidates the current refresh token and issues a new token pair.
  * If an invalidated refresh token is presented (indicating token theft), the system triggers **Automatic Session Revocation**, immediately invalidating all active sessions across that user's entire account family.

### 14.2 Multi-Factor Authentication (MFA)
* **Standard:** Time-based One-Time Password (TOTP) conforming to **RFC 6238**.
* **Library:** **otplib (v12.x)** paired with **qrcode** for authenticator app enrollment (Google Authenticator, Microsoft Authenticator, Authy).
* **Policy Enforcement:**
  * *Super Admin & Finance Staff:* **MANDATORY MFA**. System prevents access to administrative or financial consoles without verified TOTP submission.
  * *Hosts & Guests:* **OPTIONAL / ENCOURAGED**. Available in user profile settings.

### 14.3 Social Authentication & Identity Verification Readiness
* **Google OAuth 2.0 (Optional / Recommended):** Integrated via official Google API client libraries, enabling one-tap sign-in for guests while maintaining email uniqueness constraints.
* **Indian KYC Verification Gateway Readiness:** Pre-configured REST client architecture ready to connect with authorized identity verification APIs (e.g., Karza, Signzy, or Bureau) for automated **Aadhaar Offline XML / DigiLocker verification** and **PAN validation**.

---

## 15. SECURITY TECHNOLOGY STACK

Security and data protection are paramount. As a marketplace managing personal identity documentation, payment authorizations, physical property addresses, and owner bank accounts, Experience Stays enforces defense-in-depth across the entire technology lifecycle.

### 15.1 Application Security Tooling & Controls
* **OWASP Top 10 & ASVS Level 2 Alignment:** Application architecture and development standards are systematically aligned against the **OWASP Application Security Verification Standard (ASVS) Level 2**.
* **Input Validation & Parameter Sanitization:**
  * *Tools:* **class-validator**, **class-transformer**, and **Zod**.
  * *Standard:* Strict DTO whitelisting enabled globally on NestJS (`whitelist: true`, `forbidNonWhitelisted: true`). Unvetted fields submitted in JSON payloads are automatically stripped or rejected with HTTP 400 Bad Request, preventing mass-assignment and prototype pollution vulnerabilities.
* **SQL Injection & Data Layer Protection:**
  * *Standard:* 100% of database queries execute via **Prisma ORM**'s parameterized query compiler, which automatically escapes input parameters.
  * *Raw Queries:* Any complex PostGIS queries executing via `$queryRaw` are mandated to use tagged template literals (`Prisma.sql`), which strictly parameterize arguments and completely prevent raw SQL string concatenation.
* **Cross-Site Scripting (XSS) & Content Security Policy (CSP):**
  * *Tools:* **Helmet** middleware and **Next.js built-in sanitization**.
  * *Standard:* Strict Content Security Policy (CSP) header enforced via Nginx and Helmet:
    * `default-src 'self'`
    * `script-src 'self' https://maps.googleapis.com https://checkout.razorpay.com`
    * `frame-src 'self' https://api.razorpay.com`
    * `img-src 'self' data: https://*.cloudflare.com https://maps.gstatic.com`
    * `connect-src 'self' https://api.experiencestays.in https://maps.googleapis.com https://lumberjack.razorpay.com`
  * React's JSX automatically escapes all dynamic strings, preventing reflected and stored DOM XSS.
* **Cross-Site Request Forgery (CSRF) Protection:**
  * *Standard:* Primary authentication tokens are transmitted via the `Authorization: Bearer <token>` HTTP header, which is inherently immune to browser CSRF.
  * *Refresh Tokens:* Stored in HttpOnly cookies with **SameSite=Strict** and **Secure** attributes, preventing malicious cross-site cookie transmission.
* **Server-Side Request Forgery (SSRF) Protection:**
  * *Standard:* Any outbound HTTP request generated by the backend (e.g., fetching external webhooks or validating URLs) is routed through an explicit domain whitelist. Direct connections to private network ranges (e.g., `127.0.0.1`, `10.0.0.0/8`, `169.254.169.254`) are strictly blocked at the application and firewall level.
* **Secure HTTP Response Headers (Helmet Configuration):**
  * `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (HSTS enforced for 2 years)
  * `X-Content-Type-Options: nosniff` (Prevents MIME-sniffing exploits)
  * `X-Frame-Options: DENY` (Prevents clickjacking iframe embedding)
  * `Referrer-Policy: strict-origin-when-cross-origin`
  * `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`
* **File Upload Validation & Malware Scanning:**
  * *Standard:* Inbound file uploads are inspected for magic bytes (file signature verification via `file-type`), strictly rejecting renamed executables (.exe, .sh, .bat).
  * *Malware Scanning Tool:* Uploaded documents and images are passed through a containerized **ClamAV (Clam AntiVirus)** daemon or validated asynchronously via the **VirusTotal API** before moving to long-term object storage.
* **Secure Error Handling & Information Leakage Prevention:**
  * *Standard:* Global exception filters on NestJS intercept all runtime errors. In production (`NODE_ENV=production`), detailed database error messages, stack traces, and internal server paths are stripped, returning a sanitized generic error envelope with a unique correlation ID for internal Sentry lookup.

### 15.2 Authentication & Access Security
* **Argon2id Algorithm:** Standard password hashing configured with 64 MB memory and 3 iterations, rendering offline brute-force attacks computationally infeasible.
* **Account Lockout & Brute-Force Throttling:**
  * Configured via **@nestjs/throttler** and Redis counters:
  * Maximum **5 consecutive failed login attempts** triggers a temporary 15-minute account lockout.
  * Automated email alert dispatched to the account owner notifying them of blocked suspicious activity.
* **Administrative Multi-Factor Authentication (MFA):** Mandatory TOTP authentication enforced for all Super Admin, Finance, and Verification staff sessions.

### 15.3 Infrastructure & Server Hardening
* **Automated Security Patching:** Ubuntu `unattended-upgrades` configured to install critical Linux kernel and OpenSSL security patches automatically every 24 hours.
* **Principle of Least Privilege (System Users):** The Node.js applications execute under dedicated, unprivileged system accounts (`node` or `appuser`) with zero sudo privileges and restricted filesystem write permissions.
* **UFW Firewall & Port Isolation:** Public ingress restricted strictly to ports 22, 80, and 443. PostgreSQL (5432) and Redis (6379) bind strictly to `127.0.0.1` or internal Docker bridge networks, making direct external network probing impossible.
* **Fail2ban Intrusion Prevention:** Monitors `/var/log/auth.log` and Nginx error logs; automatically injects iptables firewall rules banning IP addresses exceeding 5 failed SSH authentication attempts for 24 hours.
* **Environment Secret Protection:** Secrets stored in `.env` files with strict filesystem permissions (`chmod 600`, owned by deploy user); NEVER committed to version control (`.gitignore` enforcement verified by CI pre-commit hooks).

### 15.4 Data Security & Encryption Standards
* **Encryption in Transit:** Modern **TLS 1.3** and **TLS 1.2** enforced across all external connections via Nginx and Cloudflare. Legacy, insecure ciphers (SSLv3, TLS 1.0, TLS 1.1) are permanently disabled.
* **Encryption at Rest:**
  * *Filesystem / Database Disk:* Full disk encryption via Linux LUKS (Linux Unified Key Setup) on Hostinger NVMe storage.
  * *Sensitive PII in Database:* Sensitive fields (such as Host PAN and Bank Account numbers) encrypted at the database column level using **AES-256-GCM** via PostgreSQL `pgcrypto` or application-level cryptographic envelopes before persistence.
  * *Verification Document Storage:* AES-256 Server-Side Encryption (`SSE-S3`) enforced on Cloudflare R2 / S3 object storage buckets.

### 15.5 Network and Edge Security: Cloudflare Plan Analysis
To protect the Hostinger VPS from volumetric distributed denial-of-service (DDoS) attacks and malicious web scrapers, Cloudflare is positioned at the network edge:

| Cloudflare Plan | Cost | Included Security Features | Fit for Experience Stays |
| :--- | :--- | :--- | :--- |
| **Cloudflare Free** | **\$0 / month** | * Authoritative Anycast DNS (sub-second propagation)<br>* Global CDN caching static assets at 300+ edge locations<br>* Unmetered Layer 3/4/7 volumetric DDoS protection<br>* Universal SSL/TLS certificate issuance<br>* Up to 3 Page Rules & basic security level toggle | **MANDATORY MINIMUM BASELINE:** Highly suitable for initial staging and pre-launch development. |
| **Cloudflare Pro** | **\$20 / month** (per domain) | * Everything in Free, PLUS:<br>* **Cloudflare Managed WAF (Web Application Firewall):** Automated zero-day protection against OWASP Top 10 vulnerabilities<br>* **OWASP Core Ruleset:** Deep HTTP request body inspection<br>* **Cloudflare Polish / Mirage:** Automated image optimization and WebP compression<br>* **Enhanced Bot Mitigation:** Blocks automated scraper bots and credential stuffers<br>* Faster Edge Cache Purge & 20 Page Rules | **RECOMMENDED FOR PRODUCTION LAUNCH:** At \$20/month (~₹1,700 INR), Cloudflare Pro delivers enterprise-grade WAF and bot mitigation essential for a marketplace. |
| **Cloudflare Business / Enterprise** | \$200 to \$2,000+/mo | Custom WAF rules, PCI DSS certified CDN edge, dedicated 100% uptime SLA, advanced bot management. | **FUTURE:** Unnecessary for Phase 1 launch; can be upgraded seamlessly when marketplace transaction volume warrants it. |

* **Origin Cloaking Standard:** The Hostinger VPS Nginx configuration validates the `CF-Connecting-IP` header and rejects all direct HTTP/HTTPS connections originating from outside Cloudflare's published IP ranges, ensuring malicious traffic cannot bypass the edge WAF by probing the raw VPS IP address directly.

### 15.6 Security Testing & DevSecOps Tooling

```
+--------------------------------------------------------------------------------------------------+
|                                    DEVSECOPS SECURITY PIPELINE                                   |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   STAGE 1: LOCAL DEVELOPER WORKSTATION (Pre-Commit)                                              |
|   - Secret Detection: Gitleaks (Blocks accidental commits of API keys or passwords)              |
|   - Code Formatting & Linting: ESLint + Prettier + TypeScript Strict Compiler                     |
|                                                                                                  |
|   STAGE 2: CONTINUOUS INTEGRATION (GitHub Actions CI)                                            |
|   - SAST (Static Application Security Testing): Semgrep (Scans for OWASP Top 10 anti-patterns)   |
|   - Dependency Vulnerability Scanning: Snyk & Dependabot (Automated CVE detection)               |
|   - License & Package Auditing: pnpm audit --audit-level=high                                    |
|   - Container Vulnerability Scanning: Trivy (Scans Docker base images for OS-level CVEs)         |
|                                                                                                  |
|   STAGE 3: STAGING DYNAMIC SECURITY TESTING (Pre-Release)                                       |
|   - DAST (Dynamic Application Security Testing): OWASP ZAP (Automated penetration scanning)      |
|   - SSL / TLS Cipher Verification: Qualys SSL Labs API (Targeting Grade A+ rating)               |
+--------------------------------------------------------------------------------------------------+
```

### 15.7 Regulatory Compliance & Statutory Cybersecurity Standards
* **Digital Personal Data Protection (DPDP) Act, 2023 (India):**
  * The platform technical architecture enforces **Purpose Limitation** and **Storage Limitation**. Personal data collected for KYC or booking fulfillment cannot be accessed by unauthorized internal services.
  * System provides programmatic hooks for the Data Principal's **Right to Erasure** and **Data Portability**, with automated overrides retaining financial ledgers for the statutory 7-year retention period under Indian tax laws.
* **CERT-In Cybersecurity Directions (No. 20(3)/2022-CERT-In):**
  * Under statutory directions issued by the Indian Computer Emergency Response Team (CERT-In), all digital service intermediaries in India are mandated to:
    1. Synchronize all system and server clocks with authorized National Physical Laboratory (NPL) or NIC Network Time Protocol (NTP) servers.
    2. Maintain and securely retain **system, application, and security audit logs within Indian jurisdiction for a rolling minimum duration of 180 consecutive days**.
    3. Maintain incident response capability to formally report confirmed cybersecurity incidents to CERT-In within the mandatory statutory **6-hour notification window**.
* **Payment Card Industry Data Security Standard (PCI DSS):**
  * By utilizing **Razorpay's hosted checkout and client SDKs**, Experience Stays falls strictly within the scope of **PCI DSS SAQ A (Self-Assessment Questionnaire A)**.
  * Zero cardholder data (Primary Account Numbers, CVVs, Expiration Dates) traverses or is stored on the Hostinger VPS or PostgreSQL database. All card handling is outsourced to Razorpay's Level 1 PCI-DSS certified environment.

---

## 16. CACHING AND BACKGROUND PROCESSING

High-concurrency marketplaces require efficient in-memory data caching and resilient background task processing to prevent database connection exhaustion and guarantee sub-second user responsiveness.

### 16.1 In-Memory Caching: Redis 7.x
* **Selected Technology:** **Redis (v7.x)**
* **Project Status:** **RECOMMENDED**
* **Technical Justification:** Industry-standard in-memory key-value data structure store providing sub-millisecond read/write operations.
* **Core Production Use Cases:**
  * *Ephemeral Rate Limiting:* Fast in-memory storage of IP and user request counters for `@nestjs/throttler` (OTP dispatch limits, login attempt tracking).
  * *Session Blacklisting / Revocation:* Instant invalidation of compromised JWT access tokens and revoked refresh token families.
  * *Search Cache:* Short-lived caching (60 to 120 seconds TTL) of high-frequency destination search results and city-level property count clusters.
  * *Distributed Concurrency Locking:* Temporary 15-minute inventory locks during guest checkout execution to prevent concurrent double-booking.
* **Redis Security Hardening:**
  * Configured with a cryptographically complex 64-character password (`requirepass`).
  * Bound strictly to `127.0.0.1` or the internal Docker container bridge network.
  * Hazardous Redis commands permanently disabled or renamed via `redis.conf`: `FLUSHALL`, `FLUSHDB`, `CONFIG`, `KEYS`.

### 16.2 Background Job Queue: BullMQ (v5.x) & @nestjs/bullmq
* **Selected Technology:** **BullMQ (v5.x)** paired with **@nestjs/bullmq**
* **Project Status:** **RECOMMENDED**
* **Technical Justification:** Modern, TypeScript-first, high-throughput message queue built natively on Redis Streams and Lua scripts. Outperforms legacy Bull with lower memory overhead, parent-child job dependencies, and robust concurrency control.
* **Production Job Queues Managed:**
  * `notification-queue`: Asynchronous dispatch of transactional emails (Resend), SMS notifications (MSG91), and WhatsApp messages.
  * `payment-webhook-queue`: Asynchronous, idempotent processing of complex payment gateway webhooks.
  * `payout-scheduler-queue`: Automated triggering of host payouts on guest checkout dates [BR-03].
  * `media-processing-queue`: Asynchronous image thumbnail generation, virus scanning, and metadata extraction.
  * `calendar-sync-queue`: Future-ready background queue for Phase 2 OTA Channel Manager synchronization.
* **Failure Handling & Dead Letter Queues (DLQ):**
  * Jobs configured with exponential backoff retry policies (e.g., 3 retries with 5s, 15s, 45s intervals).
  * Repeatedly failing jobs automatically routed to a **Dead Letter Queue (DLQ)** with automated error alerts dispatched to Sentry and administrative Slack/email.

---

## 17. SEARCH AND GEOLOCATION TECHNOLOGIES

Property discovery is the primary entry point for guests. The technical stack must support both multilingual full-text keyword search (destinations, property titles, amenities) and high-speed geospatial bounding box queries (interactive map browsing).

### 17.1 Comparative Search Architecture Evaluation
| Technology Option | Resource Footprint (RAM / CPU) | Operational Complexity | Geospatial Capabilities | Text Relevance & Speed | Evaluation Finding & Fit |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL Full-Text Search + PostGIS** | **Native to existing PostgreSQL instance.** Zero additional memory overhead beyond standard database allocation. | **Minimal:** Managed via standard Prisma schema and SQL migrations. Zero external clusters to maintain. | **World-Class (PostGIS):** Native spatial indexing (GiST/R-tree), spatial functions (`ST_DWithin`, `ST_MakeEnvelope`), and sub-millisecond bounding box filtering. | Robust linguistic stemming, dictionary support, and GIN index lookups. Easily handles up to 500,000 listings with sub-50ms latency. | **WINNER FOR PHASE 1:** Provides 100% of required functionality without introducing costly external search infrastructure. |
| **Elasticsearch / OpenSearch** | **Heavy Memory Footprint:** Requires minimum 4 to 8 GB dedicated RAM and dedicated JVM heap tuning. | **High:** Requires dual-write synchronization pipelines, index mapping management, cluster monitoring, and separate backup routines. | Excellent spatial and geospatial capabilities. | Superior fuzzy text searching, autocomplete suggestors, and multi-field scoring. | **NOT RECOMMENDED FOR PHASE 1:** Introducing Elasticsearch on a single Hostinger VPS creates severe RAM contention and operational complexity with zero measurable benefit at initial startup scale. |

* **Final Decision:** **PostgreSQL Full-Text Search combined with PostGIS is RECOMMENDED as the sole search and discovery engine.** Elasticsearch / OpenSearch is designated as **NOT RECOMMENDED for Phase 1; evaluated strictly as a FUTURE consideration for Phase 2/3 enterprise scaling.**

### 17.2 Search Implementation Technology Specifications
1. **Full-Text Keyword Search:**
   * Uses PostgreSQL native `tsvector` and `tsquery` data types.
   * Property titles, descriptions, neighborhoods, and amenities are indexed using a **Generalized Inverted Index (GIN)**.
   * Configured with language-specific text search dictionaries (English and standard multilingual lexicons) supporting word stemming and ranking via `ts_rank`.
2. **Geospatial Map Search (PostGIS):**
   * Property geographic coordinates stored as native PostGIS spatial points: `location geometry(Point, 4326)`.
   * Spatial index created using **Generalized Search Tree (GiST)** indexing on the location column.
   * Map viewport searches execute high-speed bounding-box queries via `ST_MakeEnvelope(min_lng, min_lat, max_lng, max_lat, 4326)`:
     * As the guest pans the map, the API returns matching listings located strictly within the active viewport coordinates in **< 30 milliseconds**.
   * Proximity queries ("Find stays within 10 km of Jaipur City Palace") execute using `ST_DWithin(location, ST_SetSRID(ST_Point(lng, lat), 4326), 10000)`.

---

## 18. MONITORING, LOGGING AND ERROR TRACKING

Operating a high-reliability booking marketplace on a single or clustered VPS requires proactive observability. The monitoring stack must detect runtime exceptions, slow database queries, payment webhook failures, and infrastructure bottlenecks before they impact guest experience.

### 18.1 Real-Time Error Tracking: Sentry
* **Selected Technology:** **Sentry** (Cloud-hosted Developer Tier / Team Tier)
* **Project Status:** **RECOMMENDED**
* **Integration Packages:**
  * Frontend: `@sentry/nextjs` (Captures client-side React rendering crashes, unhandled promise rejections, and Core Web Vitals performance metrics).
  * Backend: `@sentry/node` & `@sentry/profiling-node` (Captures NestJS unhandled controller exceptions, BullMQ background job crashes, and slow database transaction spans).
* **Strict PII Scrubbing Standard:**
  * Sentry SDK configuration enforces strict client-side data scrubbing (`beforeSend` hook):
  * Passwords, authorization headers, credit card fields, OTP codes, host bank accounts, and PAN identifiers are **permanently scrubbed** before payloads leave the application environment.

### 18.2 Application Logging Architecture: Winston & Nest-Winston
* **Selected Technology:** **winston (v3.x)** paired with **nest-winston** and **winston-daily-rotate-file**
* **Project Status:** **RECOMMENDED**
* **Technical Justification:** Provides structured, machine-readable JSON logging compliant with CERT-In 180-day log retention mandates.
* **Log Rotation & Storage Policy:**
  * Application logs are written to dedicated host files with daily rotation:
    * `/var/log/experiencestays/combined-%DATE%.log` (Info, Warn, Error)
    * `/var/log/experiencestays/error-%DATE%.log` (Strictly Error level with stack traces and correlation IDs)
  * Daily log rotation configured with: `maxSize: '20m'`, `maxFiles: '180d'` (satisfying Indian statutory cyber log retention rules).
  * Log files older than 30 days are automatically gzipped and archived to off-site object storage.

### 18.3 Uptime & Infrastructure Monitoring
* **Uptime Monitoring — Uptime Kuma (Self-Hosted) / Better Stack (Cloud):**
  * *Selection:* **Uptime Kuma** is **RECOMMENDED (Self-Hosted on VPS)** for zero-cost operational health checks. **Better Stack** is **RECOMMENDED (Alternative / Cloud)** if external multi-region monitoring is required.
  * *Monitored Endpoints:*
    * Public Web Frontend (`https://experiencestays.in`)
    * Synthetic API Health Endpoint (`https://api.experiencestays.in/health`)
    * Payment Webhook Listener Availability
  * *Alerting Channels:* Instant alerts dispatched via Telegram bot, Discord webhook, or administrative email if an endpoint drops for > 60 seconds.
* **Synthetic Health Checks — @nestjs/terminus:**
  * Implements deep health indicators on the `/health` route:
    * Database Ping: Verifies active PostgreSQL connection pool responsiveness.
    * Redis Ping: Verifies in-memory cache and queue broker connectivity.
    * Storage Health: Verifies available NVMe disk space (> 15% free threshold).
* **Hostinger Native VPS Monitoring:**
  * Hostinger hPanel built-in metrics utilized to track real-time CPU utilization, RAM consumption, NVMe IOPS, and network inbound/outbound bandwidth. Configured with automated email alerts at 85% CPU/RAM saturation.

---

## 19. DEVELOPMENT AND CODE QUALITY TOOLS

To guarantee high code maintainability, minimize regression risks, and enforce uniform engineering standards across distributed development teams, Experience Stays enforces a strict code quality toolchain.

### 19.1 Version Control & Repository Standards
* **Version Control:** **Git** hosted on **GitHub Enterprise / GitHub Cloud**.
* **Branching Model:** Trunk-based development with short-lived feature branches (`feat/GUEST-001-explore-feed`, `fix/PAY-002-webhook-dedup`). Direct commits to the `main` branch are permanently blocked by branch protection rules requiring at least 1 approved pull request review and green CI checks.

### 19.2 Package Management: pnpm (v9.x)
* **Selected Package Manager:** **pnpm**
* **Project Status:** **RECOMMENDED**
* **Technical Justification:**
  * Uses a content-addressable storage model where packages are hard-linked from a global store, saving up to 70% disk space compared to npm/yarn.
  * Enforces strict, non-flat dependency trees, completely preventing "phantom dependencies" where code accidentally imports unlisted transient packages.
  * Blazing fast installation speeds in GitHub Actions CI pipelines.

### 19.3 Static Code Analysis & Formatting Toolchain
| Tool | Version | Role & Configuration Standard |
| :--- | :--- | :--- |
| **TypeScript** | **5.4.x+** | Strict static type analysis (`strict: true`, `noUncheckedIndexedAccess: true`). Eliminates undefined pointer exceptions. |
| **ESLint** | **8.57.x / 9.x** | Static JavaScript/TypeScript linting using the latest Flat Config. Integrates `@typescript-eslint/recommended-type-checked` rules. |
| **Prettier** | **3.2.x+** | Deterministic, opinionated code formatting (single quotes, 2-space indentation, 100-character line width, trailing commas). |
| **Husky** | **9.0.x** | Modern Git hooks management. Automatically triggers pre-commit validation. |
| **lint-staged** | **15.2.x** | Executes Prettier and ESLint strictly against staged Git files during `git commit`, ensuring only compliant code enters the commit history. |
| **commitlint** | **19.0.x** | Enforces the **Conventional Commits** specification (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`). Guarantees clean, automated changelog generation. |
| **Gitleaks** | **8.18.x** | Fast pre-commit and CI scanner that detects hardcoded secrets, private keys, API credentials, and passwords before commits are created. |

### 19.4 Environment Variable Validation
To eliminate production crashes caused by missing or misconfigured environment variables:
* **Frontend:** **@t3-oss/env-nextjs** validates all client and server environment variables against a strict Zod schema at build time. Build fails immediately if required variables (`NEXT_PUBLIC_MAPS_KEY`, `NEXT_PUBLIC_API_URL`) are missing.
* **Backend:** **@nestjs/config** with Joi or Zod validation schema validates all backend variables (`DATABASE_URL`, `REDIS_URL`, `RAZORPAY_KEY_SECRET`, `ARGON_SALT`) during application bootstrap, terminating the process immediately if configurations are invalid.

---

## 20. TESTING TECHNOLOGIES

The testing pyramid is engineered to maximize defect detection while maintaining rapid test execution speeds during continuous integration.

```
+--------------------------------------------------------------------------------------------------+
|                                      TESTING PYRAMID STACK                                       |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   [E2E BROWSER TESTING]                                                                          |
|   - Tool: Playwright (v1.44+)                                                                    |
|   - Scope: Critical User Journeys (Instant Checkout, Request-to-Book, Host Listing Creation)     |
|                                                                                                  |
|   ========================================================================================       |
|                                                                                                  |
|   [INTEGRATION & CONTROLLER TESTING]                                                             |
|   - Tools: Supertest (v6.x) + Vitest / Jest                                                      |
|   - Scope: NestJS REST Controllers, Webhook Signature Verification, Database Transactions        |
|                                                                                                  |
|   ========================================================================================       |
|                                                                                                  |
|   [UNIT & COMPONENT TESTING]                                                                     |
|   - Tools: Vitest (v1.6+) + React Testing Library (@testing-library/react)                       |
|   - Scope: Financial Quote Calculations, Date Math (date-fns), React UI Components               |
+--------------------------------------------------------------------------------------------------+
```

### 20.1 Unit & Component Testing
* **Test Runner:** **Vitest (v1.6.x+)** (or **Jest v29.x**)
  * *Selection:* **Vitest** is **RECOMMENDED** for frontend and shared logic due to native TypeScript/ESM execution, instant hot-reloading, and seamless Vite/Next.js compatibility. **Jest** serves as the standard alternative for backend NestJS testing.
* **Component Testing:** **React Testing Library (@testing-library/react v15.x)**
  * *Philosophy:* Tests components from the end-user's perspective (querying by accessible roles, labels, and text rather than internal component state or implementation details).
* **DOM Mocking:** **jsdom** simulates browser DOM APIs within headless Node.js testing runtimes.

### 20.2 Backend Integration & API Testing
* **API Testing:** **Supertest (v6.3.x)** paired with NestJS Testing Module (`@nestjs/testing`).
* **Scope:** Executes full-stack HTTP requests against in-memory NestJS application instances connected to a containerized PostgreSQL test database. Validates request DTO validations, authentication guard rejections, and database transaction rollbacks.

### 20.3 End-to-End (E2E) Browser Testing: Playwright
* **Selected Technology:** **Playwright (v1.44.x+)**
* **Project Status:** **RECOMMENDED**
* **Technical Justification:** Outperforms Cypress with true multi-tab execution, automatic waiting, native mobile viewport emulation, high-speed Chromium/Firefox/WebKit parallel execution, and headless CI stability.
* **Core Automated E2E Test Suites:**
  * Suite 1: Guest Property Search -> Map View -> PDP -> Checkout -> Instant Booking Confirmation.
  * Suite 2: Host Listing Creation Wizard -> Document Upload -> Admin Verification Approval -> Listing Active.
  * Suite 3: Co-Host Role Boundary Test (Verifying 403 Forbidden when attempting to access host banking/earnings).

---

## 21. BACKUP AND DISASTER RECOVERY TOOLS

A reliable disaster recovery strategy ensures that data corruption, accidental deletion, ransomware, or host hardware failures do not cause permanent data loss.

### 21.1 Comprehensive Backup Strategy Matrix
| Backup Level | Tool / Mechanism | Frequency & Schedule | Encryption Standard | Storage Destination | Retention Policy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL Database** | **pg_dump (Custom Script)** | Daily at 02:00 AM IST (Low-traffic window) | **AES-256-CBC** via OpenSSL with dedicated off-site backup key | Secondary **Cloudflare R2** / **Amazon S3** Private Bucket | 7 Daily, 4 Weekly, 12 Monthly snapshots |
| **Continuous WAL Archiving (Optional)** | **pgBackRest / WAL-G** | Continuous (Real-time WAL streaming) | Server-side AES-256 | Off-site S3-compatible storage | Enables Point-In-Time Recovery (PITR) up to 7 days |
| **VPS System Image** | **Hostinger Automated Snapshots** | Weekly automated / Manual pre-upgrade | Hostinger infrastructure encryption | Hostinger internal snapshot storage | 1 active rolling system image |
| **Media & File Assets** | **Cloudflare R2 Object Versioning** | Continuous object versioning | S3 Server-Side Encryption (SSE-S3) | Distributed across Cloudflare multi-region storage | 30-day version history for deleted/modified assets |
| **Configuration & Secrets** | **Encrypted Git-Crypt / Password Vault** | On every configuration update | GPG / AES-256 | Off-site private repository / 1Password Vault | Perpetual version history |

### 21.2 Automated Database Backup Workflow
1. At 02:00 AM IST daily, a systemd cron service triggers the backup runner script (`/usr/local/bin/backup-db.sh`).
2. Script executes: `pg_dump -Fc experiencestays_prod | gzip > /tmp/db_backup.sql.gz`.
3. Script encrypts archive: `openssl enc -aes-256-cbc -salt -in /tmp/db_backup.sql.gz -out /tmp/db_backup.sql.gz.enc -pass file:/etc/backup.key`.
4. Script uploads encrypted archive to an off-site, cross-region Cloudflare R2 backup bucket using the S3-compatible AWS CLI / Rclone.
5. Automated Slack / email notification confirms successful backup creation and byte size.
6. Temporary local files are securely wiped using `shred`.

### 21.3 Recovery Time Objective (RTO) & Recovery Point Objective (RPO)
* **Recovery Point Objective (RPO):** Maximum **24 hours** using standard daily snapshots; **< 15 minutes** if continuous WAL archiving (pgBackRest) is enabled.
* **Recovery Time Objective (RTO):** Total time to provision a clean replacement VPS, install Docker/Node, restore the encrypted PostgreSQL database dump, and resume live traffic: **< 60 minutes**.
* **Disaster Recovery Drill:** The technical team executes a mandatory semi-annual test restoration on an isolated sandbox VPS to verify backup integrity and test recovery procedures.

---

## 22. VERSION AND COMPATIBILITY POLICY

To prevent runtime failures caused by dependency drift, Experience Stays enforces strict version pinning and structured maintenance cycles.

### 22.1 Major Technology Version & Compatibility Baseline
The following matrix defines the authoritative runtime baseline across all core packages:

| Component | Selected Version | LTS / Support Status | Official Documentation URL | Compatibility & Interoperability Considerations |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js** | **14.2.x LTS** | Active Stable (LTS) | [nextjs.org/docs](https://nextjs.org/docs) | Native compatibility with React 18.3 LTS and Node.js 20 LTS. Fully compatible with App Router architecture. |
| **React** | **18.3.x LTS** | Active Stable (LTS) | [react.dev](https://react.dev) | Required for Next.js 14.2. Provides stable client hydration and server-component stability. |
| **Node.js** | **20.x LTS (Iron)** | Active LTS (Supported through April 2026) | [nodejs.org/en/docs](https://nodejs.org/en/docs) | Mandated across all development workstations, CI runners, and Hostinger VPS production environments. |
| **NestJS** | **10.3.x+ LTS** | Active Stable (v10) | [docs.nestjs.com](https://docs.nestjs.com) | Full native compatibility with TypeScript 5.x and Express HTTP adapter. Seamless integration with `@nestjs/passport`. |
| **TypeScript** | **5.4.x+** | Active Stable | [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) | Aligned across both Next.js frontend and NestJS backend repositories. |
| **PostgreSQL** | **16.x LTS** | Active Stable (Supported through November 2028) | [postgresql.org/docs/16/](https://www.postgresql.org/docs/16/) | Hostinger VPS database engine. Compatible with PostGIS 3.4+ and Prisma ORM 5.x/6.x. |
| **Prisma ORM** | **5.14.x+ / 6.x** | Active Stable | [prisma.io/docs](https://www.prisma.io/docs) | Generates type-safe database client. Full native support for PostgreSQL 16 JSONB and raw PostGIS queries. |
| **Redis** | **7.2.x+ LTS** | Active Stable | [redis.io/docs](https://redis.io/docs/) | In-memory cache and BullMQ broker. Installed via official Redis Ubuntu APT repository or official Docker image. |
| **Nginx** | **1.24.x+ LTS** | Ubuntu 24.04 Stable Mainline | [nginx.org/en/docs/](https://nginx.org/en/docs/) | Handles TLS 1.3 termination, brotli compression, and reverse proxying to Next.js (port 3000) and NestJS (port 4000). |
| **Ubuntu** | **24.04 LTS / 22.04 LTS** | Long Term Support (5-year security patches) | [ubuntu.com/server/docs](https://ubuntu.com/server/docs) | Hostinger VPS operating system baseline. |
| **Docker Engine** | **26.x+ / Compose v2.x**| Active Stable | [docs.docker.com](https://docs.docker.com) | Container runtime engine for VPS deployment. |
| **pnpm** | **9.x+** | Active Stable | [pnpm.io/motivation](https://pnpm.io/motivation) | Unified package manager across monorepo/applications. |

### 22.2 Upgrade & Deprecation Governance Policy
1. **Zero-Alpha/Beta Standard:** Production environments strictly prohibit pre-release packages, experimental flags (`--experimental`), alpha builds (`-alpha`), beta builds (`-beta`), or release candidates (`-rc`). Only General Availability (GA) releases are permitted.
2. **Patch & Minor Updates:** Minor and patch releases (e.g., `v14.2.1` to `v14.2.5`) are reviewed and merged bi-weekly following automated CI regression testing.
3. **Major Version Upgrades:** Major version upgrades (e.g., Next.js 14 to 15, Node.js 20 to 22, PostgreSQL 16 to 17) follow a formal evaluation process:
   * Execution of full end-to-end regression suites in an isolated staging sandbox.
   * Review of breaking API changes and third-party library peer-dependency compatibility.
   * Scheduled deployment during designated off-peak maintenance windows.

---

## 23. TECHNOLOGY ALTERNATIVES AND DECISION MATRIX

To provide complete transparency, the following decision matrices summarize the comparative evaluations conducted across key architectural layers:

### 23.1 Comprehensive Technology Evaluation Register

| Technology Category | Evaluated Alternatives | Final Selected Technology | Decision Label | Primary Reason for Selection / Rejection |
| :--- | :--- | :--- | :--- | :--- |
| **Object & Media Storage** | Cloudflare R2 vs. Cloudinary vs. Amazon S3 | **Cloudflare R2** (with Cloudinary as optional managed optimization) | **RECOMMENDED** | **Cloudflare R2** eliminates bandwidth egress fees entirely (\$0.015/GB storage, \$0 egress). Amazon S3 charges heavy \$0.09/GB egress. Cloudinary is powerful but becomes cost-prohibitive for high-volume video/image storage without enterprise tiers. |
| **Database ORM** | Prisma ORM vs. TypeORM | **Prisma ORM (v5.x / v6.x)** | **RECOMMENDED** | **Prisma** guarantees 100% end-to-end type safety, deterministic declarative schema, and reliable automated migrations. TypeORM has fragile migration diffing and higher manual decorator maintenance. |
| **Payment Gateway** | Razorpay vs. Cashfree Payments | **Razorpay (PG + Route + RazorpayX)** | **RECOMMENDED** | **Razorpay** provides a mature, unified Indian marketplace ecosystem (Razorpay Route for automated split settlements, RazorpayX for checkout-date payouts). Cashfree is an excellent qualified alternative. |
| **SMS & OTP Engine** | MSG91 vs. Twilio vs. Fast2SMS | **MSG91 (SendOTP API)** | **CONFIRMED** | **MSG91** is pre-confirmed, natively supports TRAI DLT compliance in India, and offers competitive domestic per-SMS pricing compared to Twilio's international markup. |
| **WhatsApp Integration** | MSG91 WhatsApp vs. Meta Cloud API Direct | **MSG91 WhatsApp Integration** | **RECOMMENDED** | **MSG91 WhatsApp** unifies SMS, OTP, and WhatsApp into a single vendor account with automated fallback routing, avoiding dual-vendor billing friction. |
| **Transactional Email** | Resend vs. Amazon SES vs. SendGrid | **Resend** (Primary) / **Amazon SES** (High-Volume) | **RECOMMENDED** | **Resend** delivers best-in-class developer ergonomics with React Email component authoring. Amazon SES serves as the high-volume fallback if monthly sends exceed 100,000. SendGrid is rejected due to poor shared IP deliverability. |
| **VPS Process Management** | Docker Compose vs. PM2 | **Docker Compose** (Primary) / **PM2** (Alternative) | **RECOMMENDED** | **Docker Compose** guarantees 100% environment parity, containerized isolation for Redis/Postgres/Apps, and simple host upgrades. PM2 is supported as a lightweight bare-metal alternative. |
| **Search & Geolocation** | PostgreSQL Full-Text + PostGIS vs. Elasticsearch | **PostgreSQL Full-Text + PostGIS** | **RECOMMENDED** | **PostGIS** provides world-class spatial querying natively within the existing database, eliminating the 4–8 GB RAM overhead and cluster complexity of Elasticsearch on a single VPS. |
| **Edge Security & CDN** | Cloudflare Free vs. Cloudflare Pro | **Cloudflare Pro (\$20/mo)** | **RECOMMENDED** | **Cloudflare Pro** provides the Managed Web Application Firewall (WAF), OWASP Core Ruleset, and image optimization (Polish) critical for protecting a transactional marketplace. |
| **Password Hashing** | Argon2id vs. bcrypt vs. PBKDF2 | **Argon2id (argon2 package)** | **RECOMMENDED** | **Argon2id** is the cryptographically superior algorithm, winner of the Password Hashing Competition, with robust memory-hardness defeating GPU brute-force attacks. |

---

## 24. COST AND COMMERCIAL CONSIDERATIONS

The following analysis details the cost structures, billing models, and pricing models across all third-party services and infrastructure components.

### 24.1 Detailed Infrastructure & Service Cost Breakdown

| Service / Tool | Pricing Model & Billing Basis | Base Tier Cost | Estimated Monthly Cost (Launch / MVP) | Estimated Monthly Cost (Early Growth: 10k MAU) | Official Pricing Reference Link |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hostinger VPS** | Fixed Monthly / Annual Subscription | KVM 4: ~₹899 to ₹1,499 / mo<br>KVM 8: ~₹1,999 to ₹2,899 / mo | **₹1,499 / month** (KVM 4, 16 GB RAM) | **₹2,899 / month** (KVM 8, 32 GB RAM) | [hostinger.in/vps-hosting](https://www.hostinger.in/vps-hosting) |
| **Cloudflare Edge** | Fixed Subscription + Add-ons | Free: \$0/mo<br>Pro: \$20/mo per domain | **₹1,700 / month** (\$20 Pro Tier) | **₹1,700 / month** (\$20 Pro Tier) | [cloudflare.com/plans/](https://www.cloudflare.com/plans/) |
| **Cloudflare R2 Storage** | Usage-Based: \$0.015/GB storage; **\$0.00 Egress** | Free Tier: 10 GB storage free; 10M Class B read ops free | **₹0 to ₹250 / month** (< 20 GB media) | **₹800 to ₹1,500 / month** (100–200 GB media) | [cloudflare.com/developer-platform/r2/](https://www.cloudflare.com/developer-platform/r2/) |
| **Google Maps Platform** | Usage-Based per API request: \$200 monthly free credit included | Dynamic Maps: \$7 per 1,000 loads<br>Places Autocomplete: \$2.83 per 1,000 sessions | **₹0 / month** (Within \$200 / ~₹16,500 free monthly credit) | **₹3,000 to ₹8,000 / month** (Net of \$200 monthly credit) | [mapsplatform.google.com/pricing/](https://mapsplatform.google.com/pricing/) |
| **MSG91 (SMS & OTP)** | Usage-Based: Per SMS / OTP in India | SendOTP: ~₹0.18 to ₹0.25 per successful OTP<br>Transactional SMS: ~₹0.15 per SMS | **₹500 to ₹1,200 / month** (~3,000 to 5,000 OTPs/SMS) | **₹3,000 to ₹6,000 / month** (~25,000 to 40,000 OTPs/SMS) | [msg91.com/pricing](https://msg91.com/pricing) |
| **WhatsApp Business (MSG91/Meta)**| Usage-Based: Per conversation window (24h) | Utility Conversation: ~₹0.35 to ₹0.40 per conversation in India | **₹700 to ₹1,500 / month** (~2,000 to 4,000 notifications) | **₹4,000 to ₹8,000 / month** (~15,000 to 20,000 notifications) | [developers.facebook.com/docs/whatsapp/pricing/](https://developers.facebook.com/docs/whatsapp/pricing/) |
| **Resend (Email)** | Fixed Subscription + Usage | Free: 3,000 emails/mo<br>Pro: \$20/mo (50,000 emails/mo) | **₹0 / month** (Free tier < 3,000 sends) | **₹1,700 / month** (Pro Tier, 50,000 sends) | [resend.com/pricing](https://resend.com/pricing) |
| **Razorpay Gateway** | Transactional Take-Rate: Per payment volume | Domestic Cards/UPI/NetBanking: **2.0% + 18% GST**<br>International Cards: **3.0% + GST** | **Usage-based** (Deducted from gross guest transaction volume) | **Usage-based** (Deducted from gross guest transaction volume) | [razorpay.com/pricing/](https://razorpay.com/pricing/) |
| **RazorpayX (Payouts)** | Transactional: Per payout transfer | IMPS/NEFT/UPI transfer: ~₹2 to ₹5 per transaction | **₹100 to ₹300 / month** (< 100 payouts) | **₹1,000 to ₹2,500 / month** (~500 to 1,000 payouts) | [razorpay.com/pricing/](https://razorpay.com/pricing/) |
| **Sentry Error Tracking**| Fixed Subscription + Event Quotas | Developer: \$0 (5k errors/mo)<br>Team: \$26/mo (50k errors/mo) | **₹0 / month** (Developer Free Tier) | **₹2,200 / month** (Team Tier) | [sentry.io/pricing/](https://sentry.io/pricing/) |
| **Total Estimated Operating Infrastructure Cost (Excl. Gateway Take-Rate)** | — | — | **~₹4,399 to ₹6,449 / month** (~$55 to $75 USD) | **~₹19,099 to ₹33,599 / month** (~$230 to $400 USD) | — |

* **Commercial Note:** *Prices above reflect published standard commercial rates as of late 2026 and are subject to regional taxes (18% GST in India), volume discounts, and negotiated payment aggregator rates.*

---

## 25. FINAL RECOMMENDED TECHNOLOGY STACK

The following executive summary consolidates the finalized technology stack across all platform layers:

```
+--------------------------------------------------------------------------------------------------+
|                                  EXPERIENCE STAYS TECHNOLOGY STACK                               |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. CLIENT LAYER (FRONTEND WEB & MOBILE RESPONSIVE):                                            |
|   - Core Framework: Next.js 14.2.x LTS (App Router) + React 18.3.x LTS + TypeScript 5.4+        |
|   - Form Management: React Hook Form (v7.x) + Zod (v3.x) Schema Validation                       |
|   - State & Data: TanStack Query (v5.x) + Zustand (v4/v5)                                         |
|   - Date & Calendar: date-fns (v3.x) + React Day Picker + FullCalendar React (Host Console)      |
|   - UI & Accessibility: Radix UI Primitives + Lucide React + Tailwind CSS                        |
|   - Maps Integration: @googlemaps/js-api-loader                                                  |
|                                                                                                  |
|   2. APPLICATION LAYER (BACKEND API & EVENTS):                                                   |
|   - Framework & Runtime: NestJS 10.3.x+ LTS on Node.js 20.x LTS (Iron) + TypeScript 5.4+          |
|   - Request Validation: class-validator + class-transformer (DTO Whitelisting)                   |
|   - Authentication: Passport.js (@nestjs/passport) + Argon2id (argon2) + Dual JWT Tokens        |
|   - Background Jobs: BullMQ (v5.x) + @nestjs/bullmq (Redis-backed queues)                         |
|   - API Documentation: @nestjs/swagger (OpenAPI 3.0 Auto-Generation)                             |
|   - Structured Logging: Winston (v3.x) + nest-winston (JSON format with PII redaction)           |
|                                                                                                  |
|   3. DATA PERSISTENCE & CACHING:                                                                 |
|   - Primary Database: PostgreSQL 16.x LTS with PostGIS 3.4+ & pgcrypto Extensions                |
|   - ORM & Migrations: Prisma ORM (v5.x / v6.x) with Prisma Migrate                               |
|   - In-Memory Cache & Broker: Redis 7.2.x+ LTS                                                   |
|   - Spatial Intelligence: PostgreSQL PostGIS (Bounding Box & Radius Search)                      |
|                                                                                                  |
|   4. HOSTING & INFRASTRUCTURE:                                                                   |
|   - Hosting Provider: Hostinger Linux KVM VPS (KVM 4 or KVM 8, Ubuntu 24.04 LTS)                |
|   - Process Orchestration: Docker Compose (Primary Standard) / PM2 Cluster Mode (Alternative)    |
|   - Reverse Proxy & Web Server: Nginx 1.24+ (TLS 1.3, Brotli, Rate Limiting)                     |
|   - SSL Certificates: Let's Encrypt (Certbot Automated Renewal)                                  |
|   - Server Hardening: UFW Firewall (Ports 22, 80, 443 only) + Fail2ban + SSH Key Auth            |
|                                                                                                  |
|   5. STORAGE & MEDIA PIPELINE:                                                                   |
|   - Public Property Media: Cloudflare R2 (Zero Egress Object Storage) + Next.js Image / Sharp    |
|   - Confidential Identity Storage: Private Cloudflare R2 / S3 Bucket (15-Min Signed URLs)        |
|                                                                                                  |
|   6. COMMUNICATIONS & PAYMENTS ECOSYSTEM:                                                        |
|   - OTP & Transactional SMS: MSG91 (SendOTP API with TRAI DLT Compliant Templates)                |
|   - Instant Messaging: MSG91 Official WhatsApp Business API                                     |
|   - Transactional Email: Resend (React Email Templates, SPF, DKIM, DMARC Enforced)               |
|   - Payments & Payouts: Razorpay Payment Gateway + Razorpay Route + RazorpayX (Nodal Escrow)     |
|   - Spatial Maps: Google Maps Platform (Maps JS, Places API New, Geocoding API)                  |
|                                                                                                  |
|   7. DEVSECOPS & QUALITY ASSURANCE:                                                              |
|   - Package Manager: pnpm (v9.x)                                                                 |
|   - Code Quality: ESLint + Prettier + TypeScript Strict + Husky + lint-staged + commitlint       |
|   - Testing Stack: Vitest (Unit) + React Testing Library + Supertest (API) + Playwright (E2E)    |
|   - Security Scanners: Gitleaks + Semgrep (SAST) + Snyk/Dependabot + Trivy + OWASP ZAP           |
|   - Observability: Sentry (Client/Server Error Tracking) + Uptime Kuma (Endpoint Monitoring)     |
|   - Disaster Recovery: Automated Encrypted pg_dump Daily to Off-Site Cloudflare R2 Bucket        |
+--------------------------------------------------------------------------------------------------+
```

---

## 26. PENDING DECISIONS AND EXTERNAL DEPENDENCIES

The following decisions require explicit project-owner confirmation, commercial agreements, or regulatory registrations prior to production launch:

| Dependency ID | Category | Item & Dependency | Impact on Development | Approval / Action Owner |
| :--- | :--- | :--- | :--- | :--- |
| **DEP-01** | Telecom Regulatory | **TRAI DLT Entity & Header Registration:** Formal registration of Experience Stays on a telecom DLT portal (Jio/Airtel/Vilpower) to obtain approved Sender ID (e.g., `EXSTAY`) and register SMS/OTP templates. | **BLOCKER FOR SMS:** Without DLT approval, telecom operators in India will drop all transactional OTPs. | Project Owner / Legal Entity |
| **DEP-02** | WhatsApp Regulatory| **Meta Business Verification:** Submission of business incorporation certificates in Meta Business Manager to activate official WhatsApp Cloud APIs. | **BLOCKER FOR WHATSAPP:** Messaging limits restricted to 250 conversations/day until verified. | Project Owner / Operations |
| **DEP-03** | Financial Partner | **Razorpay Route Underwriting:** Submission of marketplace commercial terms, host escrow flows, and refund liability documentation to Razorpay risk team for Route approval. | **BLOCKER FOR SPLIT PAYOUTS:** Essential for automated host checkout-date disbursements. | Project Owner / Finance Lead |
| **DEP-04** | Cloud Infrastructure| **Cloudflare Pro Plan Subscription (\$20/mo):** Procurement of Cloudflare Pro subscription for the primary domain (`experiencestays.in`) to activate Managed WAF rulesets. | **RECOMMENDED SECURITY GATE:** Ensures zero-day web vulnerability protection prior to public launch. | Project Owner / IT Admin |
| **DEP-05** | Google Cloud | **Google Maps Billing & Quota Approval:** Setup of Google Cloud Billing account and setting monthly hard budget caps (e.g., ₹5,000/mo cap). | **OPERATIONAL READINESS:** Protects project against runaway API billing spikes. | Project Owner / Tech Lead |
| **DEP-06** | Media Strategy | **Cloudflare R2 vs. Cloudinary Final Ratification:** Project owner ratification of whether to use Cloudflare R2 + Next.js Sharp (lower cost, zero egress) or Cloudinary (managed AI media transformations). | **STORAGE WORKFLOW SETUP:** Determines client direct-upload configuration. | Project Owner / Tech Lead |

---

## 27. OFFICIAL DOCUMENTATION AND REFERENCES

### 27.1 Core Frameworks & Languages
* **Next.js Official Documentation:** [https://nextjs.org/docs](https://nextjs.org/docs)
* **React Documentation:** [https://react.dev](https://react.dev)
* **NestJS Official Documentation:** [https://docs.nestjs.com](https://docs.nestjs.com)
* **Node.js LTS Documentation:** [https://nodejs.org/en/docs](https://nodejs.org/en/docs)
* **TypeScript Handbook:** [https://www.typescriptlang.org/docs/handbook/](https://www.typescriptlang.org/docs/handbook/)

### 27.2 Database & Persistence
* **PostgreSQL 16 Official Manual:** [https://www.postgresql.org/docs/16/](https://www.postgresql.org/docs/16/)
* **PostGIS Documentation:** [https://postgis.net/documentation/](https://postgis.net/documentation/)
* **Prisma ORM Documentation:** [https://www.prisma.io/docs](https://www.prisma.io/docs)
* **Redis Official Documentation:** [https://redis.io/docs/](https://redis.io/docs/)
* **BullMQ Guide:** [https://docs.bullmq.io/](https://docs.bullmq.io/)

### 27.3 Hosting, Cloud & Edge
* **Hostinger VPS Support & Documentation:** [https://support.hostinger.com/en/collections/1219-vps-hosting](https://support.hostinger.com/en/collections/1219-vps-hosting)
* **Nginx Reverse Proxy Documentation:** [https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/)
* **Cloudflare R2 Documentation:** [https://developers.cloudflare.com/r2/](https://developers.cloudflare.com/r2/)
* **Cloudflare Web Application Firewall (WAF):** [https://developers.cloudflare.com/waf/](https://developers.cloudflare.com/waf/)
* **Let's Encrypt / Certbot Documentation:** [https://certbot.eff.org/](https://certbot.eff.org/)

### 27.4 Communication & Mapping Services
* **Google Maps Platform Documentation:** [https://developers.google.com/maps/documentation](https://developers.google.com/maps/documentation)
* **MSG91 Developer API & DLT Guide:** [https://docs.msg91.com/](https://docs.msg91.com/)
* **Meta WhatsApp Business Platform Cloud API:** [https://developers.facebook.com/docs/whatsapp/cloud-api](https://developers.facebook.com/docs/whatsapp/cloud-api)
* **Resend API Documentation:** [https://resend.com/docs](https://resend.com/docs)
* **React Email Component Documentation:** [https://react.email/docs](https://react.email/docs)

### 27.5 Financial & Payment Gateway Platforms
* **Razorpay Developer Documentation:** [https://razorpay.com/docs/](https://razorpay.com/docs/)
* **Razorpay Route (Marketplace Splits):** [https://razorpay.com/docs/payments/payment-gateway/route/](https://razorpay.com/docs/payments/payment-gateway/route/)
* **RazorpayX Payouts API:** [https://razorpay.com/docs/payouts/](https://razorpay.com/docs/payouts/)
* **Cashfree Payments Developer Documentation:** [https://docs.cashfree.com/](https://docs.cashfree.com/)
* **RBI Payment Aggregator Guidelines:** [https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)

### 27.6 Security, DevSecOps & Regulatory Authorities
* **OWASP Application Security Verification Standard (ASVS):** [https://owasp.org/www-project-application-security-verification-standard/](https://owasp.org/www-project-application-security-verification-standard/)
* **OWASP API Security Top 10:** [https://owasp.org/www-project-api-security/](https://owasp.org/www-project-api-security/)
* **CERT-In Cyber Security Directions (2022):** [https://www.cert-in.org.in/](https://www.cert-in.org.in/)
* **Digital Personal Data Protection Act, 2023 (MeitY):** [https://www.meity.gov.in/content/digital-personal-data-protection-act-2023](https://www.meity.gov.in/content/digital-personal-data-protection-act-2023)
* **Argon2 Password Hashing Specification:** [https://github.com/P-H-C/phc-winner-argon2](https://github.com/P-H-C/phc-winner-argon2)
* **Sentry Error Tracking Documentation:** [https://docs.sentry.io/](https://docs.sentry.io/)
* **Playwright Testing Framework:** [https://playwright.dev/docs/intro](https://playwright.dev/docs/intro)
