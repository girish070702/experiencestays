# EXPERIENCE STAYS — RELATIONAL DATABASE ARCHITECTURE & SCHEMA SPECIFICATION

**Document Name:** Comprehensive Database Schema Blueprint & Data Architecture Specification  
**File Identifier:** Database_Schema.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Database Engine:** PostgreSQL 16.x (Relational Engine)  
**ORM / Data Access Layer:** Prisma ORM 5.x / Native PostgreSQL Extensions  
**Target Roles:** Database Architects, Backend Engineers, Full-Stack Developers, DevSecOps Engineers, AI Coding Agents (Antigravity, Cursor, Windsurf)  
**Document Status:** MANDATORY OPERATIONAL BLUEPRINT — STRICTLY ENFORCEABLE  
**Author Baseline:** Senior Database Architect & PostgreSQL Database Design Specialist (8+ Years Production Experience)

---

## TABLE OF CONTENTS

1. [Project Context](#1-project-context)
2. [Database Overview](#2-database-overview)
3. [Database Design Principles](#3-database-design-principles)
4. [Complete Entity Relationship Diagram (ERD)](#4-complete-entity-relationship-diagram-erd)
5. [Complete Table Structure and Definitions](#5-complete-table-structure-and-definitions)
6. [User Management and Role System](#6-user-management-and-role-system)
7. [Host and Co-Host Management](#7-host-and-co-host-management)
8. [Property Management Module](#8-property-management-module)
9. [Location and Geographical Data](#9-location-and-geographical-data)
10. [Property Services and Experiences](#10-property-services-and-experiences)
11. [Property Discovery and Explore Module](#11-property-discovery-and-explore-module)
12. [Wishlist Management](#12-wishlist-management)
13. [Booking Management](#13-booking-management)
14. [Availability and Pricing Management](#14-availability-and-pricing-management)
15. [Payment, Refund and Financial Records](#15-payment-refund-and-financial-records)
16. [Reviews and Ratings](#16-reviews-and-ratings)
17. [Messaging and Booking Request System](#17-messaging-and-booking-request-system)
18. [Notification Management](#18-notification-management)
19. [Guest Trips and Map Discovery](#19-guest-trips-and-map-discovery)
20. [Search and Filter Support](#20-search-and-filter-support)
21. [Super Admin Management](#21-super-admin-management)
22. [Audit Logging and Activity Tracking](#22-audit-logging-and-activity-tracking)
23. [Primary Keys, Foreign Keys and Constraints](#23-primary-keys-foreign-keys-and-constraints)
24. [Data Types and Storage Rules](#24-data-types-and-storage-rules)
25. [Indexing and Query Optimization](#25-indexing-and-query-optimization)
26. [Normalization and Data Integrity](#26-normalization-and-data-integrity)
27. [Timestamps, Soft Delete and Data Lifecycle](#27-timestamps-soft-delete-and-data-lifecycle)
28. [Transactions and Concurrency](#28-transactions-and-concurrency)
29. [Database Security](#29-database-security)
30. [Migration Management](#30-migration-management)
31. [Seed Data and Test Data](#31-seed-data-and-test-data)
32. [Performance and Scalability](#32-performance-and-scalability)
33. [Backup and Recovery](#33-backup-and-recovery)
34. [Table Inventory](#34-table-inventory)
35. [Future Marketplace Expansion](#35-future-marketplace-expansion)
36. [Table-Wise Business Rules](#36-table-wise-business-rules)
37. [Database Change Management](#37-database-change-management)
38. [AI Agent Specific Database Rules](#38-ai-agent-specific-database-rules)
39. [Database Quality Assurance Checklist](#39-database-quality-assurance-checklist)
40. [Document Structure and Quality](#40-document-structure-and-quality)

---

## 1. PROJECT CONTEXT

### 1.1 Product Ecosystem
Experience Stays is a high-reliability, multi-role accommodation, hospitality, and experiential service platform. While the ecosystem's commercial roadmap envisions three interconnected verticals:
1. **Vertical 1 — Short-Stay Marketplace & Property Management System (PMS):** An Airbnb-style peer-to-peer and boutique hospitality marketplace enabling guests to discover, evaluate, and reserve verified short-term accommodations (apartments, villas, boutique homestays, rooms). Hosts list, price, and operate properties with granular delegation to Co-Hosts, backed by Super Admin platform governance.
2. **Vertical 2 — OTA / Channel Manager (Future Horizon):** Centralized multi-channel rate and inventory distribution synchronization with global Online Travel Agencies (Airbnb, Booking.com, Agoda, MakeMyTrip).
3. **Vertical 3 — Long-Term Rental Marketplace (Future Horizon):** A structured residential rental marketplace focused on multi-month residential leases with a mandatory statutory minimum rental period of 11 months.

### 1.2 Active Implementation Boundary
**STRICT SCOPE DIRECTIVE:** Only **Vertical 1 (Short-Stay Marketplace & PMS)** is within the active implementation boundary of this database specification. 

The data architecture defined in this document is rigorously structured to support:
* Four foundational user personas: **Guest**, **Host**, **Co-Host**, and **Super Admin**.
* End-to-end reservation lifecycles, real-time availability blocking, and server-side integer pricing calculation.
* Granular property management, dynamic multi-attribute categorization, high-resolution media galleries, and verified amenity mappings.
* Dedicated local service and experiential listings (e.g., photography, local culinary guides, guided excursions).
* Indian Rupee (INR) financial settlements handled in integer Paise via Razorpay (PCI-DSS compliant escrow model, platform commission deductions, and scheduled host disbursements).
* Request-oriented conversational messaging with automated contact redaction and booking context binding.
* Rigorous auditing, compliance with the Digital Personal Data Protection (DPDP) Act 2023, and CERT-In logging requirements.

Future verticals (OTA sync and 11-month long-term rentals) are explicitly planned for in the database design (through polymorphic identifiers, decoupled pricing engines, and modular relational models), but **no speculative tables, redundant columns, or dead code** are introduced into the current production schema.

---

## 2. DATABASE OVERVIEW

### 2.1 Database Engine & Runtime
* **Primary Relational Engine:** PostgreSQL 16.x Enterprise Grade Relational Database Management System.
* **Storage Engine:** Standard PostgreSQL write-ahead logging (WAL) with multi-version concurrency control (MVCC).
* **Connection Pooling:** PgBouncer 1.22+ running in transaction pooling mode (`pool_mode = transaction`) placed between NestJS backend services and PostgreSQL instances.
* **Data Access Layer:** Prisma ORM 5.x utilized for type-safe query generation, migration compilation, and runtime relational schema mapping, complemented by native PostgreSQL extensions for spatial indexing and concurrency primitives.

### 2.2 PostgreSQL Extensions
The Experience Stays database enables the following verified, high-performance PostgreSQL extensions:
1. `pgcrypto` / `uuid-ossp`: Provides cryptographic primitives, SHA-256/HMAC hashing, and UUIDv4 / UUIDv7 random identifier generation.
2. `btree_gist`: Enables Generalized Search Tree (GiST) indexing over scalar data types, allowing composite exclusion constraints (`EXCLUDE USING gist`) to eliminate double-booking race conditions at the database kernel level.
3. `earthdistance` & `cube` (or PostGIS): Implements lightweight, hyper-fast spherical earth distance calculations for location-based property discovery, map viewport filtering, and geo-proximity sorting without the compute overhead of heavyweight GIS stacks.
4. `pg_trgm`: Provides trigram matching and Generalized Inverted Index (GIN) support for fast, typo-tolerant full-text search across property titles, descriptions, and city names.

### 2.3 Naming Conventions
A strict, deterministic naming standard is enforced across all database artifacts:
* **Tables:** Lowercase snake_case, pluralized nouns representing the collection of entities (e.g., `users`, `properties`, `bookings`, `booking_guests`).
* **Columns:** Lowercase snake_case, descriptive and singular (e.g., `first_name`, `check_in_date`, `total_amount_paise`).
* **Primary Keys:** Every table features a single-column primary key named exactly `id` typed as `UUID` with default CSPRNG generation (`gen_random_uuid()`).
* **Foreign Keys:** Named after the singular target entity followed by `_id` (e.g., `user_id`, `property_id`, `booking_id`).
* **Boolean Flags:** Prefixed with a state verb such as `is_`, `has_`, or `can_` (e.g., `is_active`, `is_verified`, `has_parking`, `can_manage_pricing`).
* **Timestamps:** Suffixed with `_at` and stored in UTC as `TIMESTAMPTZ` (e.g., `created_at`, `updated_at`, `deleted_at`, `verified_at`).
* **Dates:** Suffixed with `_date` and stored as PostgreSQL native `DATE` without timezone (e.g., `check_in_date`, `check_out_date`).
* **Monetary Values:** Suffixed with `_paise` or `_amount_paise` and typed as `BIGINT` to represent integer subunits of Indian Rupees (₹1.00 = 100 paise), avoiding floating-point inaccuracies.
* **Constraints:** Explicitly named using predictable prefixes:
  * Primary Keys: `pk_<table_name>`
  * Foreign Keys: `fk_<source_table>_<target_table>_<column>`
  * Unique Constraints: `uq_<table_name>_<columns>`
  * Check Constraints: `chk_<table_name>_<rule>`
  * Exclusion Constraints: `excl_<table_name>_<rule>`
  * Indexes: `idx_<table_name>_<columns>` (or `idx_<table_name>_<column>_partial` for filtered indexes).

### 2.4 Schema Organization
The database employs PostgreSQL relational schemas to cleanly separate application domain tables, system operational partitions, and extension namespaces:
* `public`: Core application relational tables (users, properties, bookings, messaging, reviews, payments).
* `audit`: Immutable, append-only security logs, administrative action traces, and financial transaction journal partitions.
* `extensions`: Dedicated namespace isolating PostgreSQL system extensions (`btree_gist`, `pg_trgm`, `earthdistance`).

### 2.5 Migration & Environment Separation
* **Environment Isolation:** Complete logical and physical database separation between `development`, `staging`, and `production`. Production databases reside on isolated virtual private networks with access restricted to application worker nodes and bastion hosts.
* **Prisma Migration Workflow:** All schema mutations are declared in Prisma schema definitions, validated against local shadow databases, and generated as sequential, repeatable SQL migration files (`prisma/migrations/*`). Direct, untracked production DDL operations are strictly prohibited.

---

## 3. DATABASE DESIGN PRINCIPLES

### 3.1 Normalization Standards (1NF through 3NF)
1. **First Normal Form (1NF):** Every table cell contains strictly atomic, scalar values. Repeating groups and delimited multi-value strings (e.g., comma-separated amenity lists or semicolon-delimited image URLs) are strictly forbidden; dedicated child tables and junction entities are employed.
2. **Second Normal Form (2NF):** All non-key attributes are fully functionally dependent on the entire primary key. Composite primary keys are avoided in favor of surrogate UUIDs with composite unique candidate constraints.
3. **Third Normal Form (3NF):** Non-key attributes depend strictly and directly on the primary key, eliminating transitive dependencies. For example, city state names are normalized into a geographical hierarchy rather than duplicated across individual property address rows.

### 3.2 Pragmatic Denormalization & Immutability Rules
Denormalization is permitted **only** when explicitly justified by one of the following architectural imperatives:
* **Historical Financial Snapshots:** When a reservation is finalized, the booking record must preserve an immutable, point-in-time snapshot of the nightly base rate, calculated cleaning fee, platform service fee, GST amount, and cancellation policy terms. Modifying a host's base property price or platform tax rate must never retroactively alter historical accounting ledgers.
* **High-Throughput Aggregates:** Aggregate review ratings (`rating_overall`, `total_reviews_count`) are cached on the property record via atomic trigger/application transactional updates to eliminate compute-heavy table scans during real-time map discovery.
* **Strict Constraint Against JSONB Abuse:** JSONB is strictly restricted to semi-structured third-party webhook payloads, raw integration metadata, and extensible user notification preferences. Core business entities, relational mappings, pricing schedules, and permission flags must **never** be encapsulated into JSONB blobs.

### 3.3 Referential Integrity & Cascade Control
Referential integrity is guaranteed at the database kernel level through explicit foreign key constraints. 
* **Prohibition of Blind Cascades:** `ON DELETE CASCADE` is strictly forbidden on core operational and financial tables (bookings, payments, payouts, properties, reviews). Deleting a user must never wipe their reservation history or financial audit trails.
* **Soft Deletion & Restrictive Integrity:** Deletion of primary entities is managed through soft-deletion timestamps (`deleted_at`), while foreign keys on child transactional tables enforce `ON DELETE RESTRICT` to prevent accidental orphaned records or data loss.

---

## 4. COMPLETE ENTITY RELATIONSHIP DIAGRAM (ERD)

The relational architecture is segmented into five cohesive, high-cohesion logical domains to provide a clear, unambiguous visualization of relationships, foreign keys, and cardinalities.

### 4.1 Domain 1: Identity, Authentication & Role-Based Access Control (RBAC)

```mermaid
erDiagram
    users ||--o| user_profiles : "has profile"
    users ||--o{ user_roles : "assigned"
    roles ||--o{ user_roles : "granted to"
    roles ||--o{ role_permissions : "contains"
    permissions ||--o{ role_permissions : "included in"
    users ||--o{ user_sessions : "maintains"
    users ||--o{ otp_verifications : "verifies with"
    users ||--o{ user_activity_logs : "generates"

    users {
        uuid id PK
        varchar phone UK
        varchar email UK
        varchar password_hash
        varchar status
        boolean is_phone_verified
        boolean is_email_verified
        timestamptz last_login_at
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    user_profiles {
        uuid id PK
        uuid user_id FK, UK
        varchar first_name
        varchar last_name
        varchar avatar_url
        varchar bio
        varchar gender
        date date_of_birth
        varchar preferred_language
        varchar emergency_contact_phone
        timestamptz created_at
        timestamptz updated_at
    }

    roles {
        uuid id PK
        varchar name UK
        varchar description
        boolean is_system_role
        timestamptz created_at
    }

    permissions {
        uuid id PK
        varchar code UK
        varchar module
        varchar description
        timestamptz created_at
    }

    role_permissions {
        uuid id PK
        uuid role_id FK
        uuid permission_id FK
        timestamptz created_at
    }

    user_roles {
        uuid id PK
        uuid user_id FK
        uuid role_id FK
        timestamptz granted_at
        uuid granted_by FK
    }

    user_sessions {
        uuid id PK
        uuid user_id FK
        varchar refresh_token_hash
        varchar ip_address
        varchar user_agent
        timestamptz expires_at
        boolean is_revoked
        timestamptz created_at
    }

    otp_verifications {
        uuid id PK
        varchar phone
        varchar purpose
        varchar otp_hash
        integer attempts_count
        boolean is_consumed
        timestamptz expires_at
        timestamptz created_at
    }

    user_activity_logs {
        uuid id PK
        uuid user_id FK
        varchar event_type
        varchar ip_address
        varchar user_agent
        jsonb metadata
        timestamptz created_at
    }
```

### 4.2 Domain 2: Host Management, Co-Hosting & Property Inventory

```mermaid
erDiagram
    users ||--o| host_profiles : "registers as"
    host_profiles ||--o{ properties : "owns"
    properties ||--o{ property_images : "showcases"
    properties ||--o| property_details : "configured with"
    properties ||--o| property_addresses : "located at"
    property_categories ||--o{ properties : "classifies"
    property_types ||--o{ properties : "defines structure"
    properties ||--o{ property_amenity_assignments : "features"
    amenities ||--o{ property_amenity_assignments : "mapped to"
    properties ||--o{ property_rules : "enforces"
    property_cancellation_policies ||--o{ properties : "applies"
    properties ||--o{ property_cohosts : "delegated to"
    users ||--o{ property_cohosts : "acts as cohost"
    property_cohosts ||--o{ cohost_permissions : "granted"
    properties ||--o{ cohost_invitations : "invites cohost"

    host_profiles {
        uuid id PK
        uuid user_id FK, UK
        varchar pan_encrypted
        varchar pan_mask
        varchar gst_number
        varchar bank_account_number_encrypted
        varchar bank_ifsc_code
        varchar account_holder_name
        varchar payout_status
        boolean is_identity_verified
        numeric total_earnings_paise
        timestamptz created_at
        timestamptz updated_at
    }

    properties {
        uuid id PK
        uuid host_id FK
        uuid category_id FK
        uuid property_type_id FK
        uuid cancellation_policy_id FK
        varchar title
        varchar slug UK
        text description
        varchar status
        varchar ranking_tier
        boolean is_guest_favourite
        bigint base_price_paise
        integer max_guests
        integer bedrooms_count
        integer beds_count
        numeric bathrooms_count
        numeric rating_overall
        integer total_reviews_count
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    property_details {
        uuid id PK
        uuid property_id FK, UK
        time check_in_start_time
        time check_in_end_time
        time check_out_time
        integer min_nights
        integer max_nights
        boolean instant_bookable
        bigint weekend_price_paise
        bigint extra_guest_charge_paise
        bigint cleaning_fee_paise
        timestamptz created_at
        timestamptz updated_at
    }

    property_images {
        uuid id PK
        uuid property_id FK
        varchar image_url
        varchar thumbnail_url
        integer display_order
        varchar caption
        boolean is_cover
        timestamptz created_at
    }

    property_cohosts {
        uuid id PK
        uuid property_id FK
        uuid cohost_user_id FK
        varchar status
        timestamptz assigned_at
        timestamptz revoked_at
    }

    cohost_permissions {
        uuid id PK
        uuid property_cohost_id FK
        varchar permission_code
        timestamptz created_at
    }

    cohost_invitations {
        uuid id PK
        uuid property_id FK
        uuid invited_by_user_id FK
        varchar invitee_email
        varchar invitee_phone
        varchar invitation_token UK
        varchar status
        timestamptz expires_at
        timestamptz created_at
    }
```

### 4.3 Domain 3: Geographical Hierarchy & Spatial Relational Mapping

```mermaid
erDiagram
    countries ||--o{ states : "subdivided into"
    states ||--o{ cities : "contains"
    cities ||--o{ neighbourhoods : "encompasses"
    cities ||--o{ property_addresses : "situated in"
    neighbourhoods ||--o{ property_addresses : "localizes"
    properties ||--o| property_addresses : "physically located"

    countries {
        uuid id PK
        varchar iso_code_2 UK
        varchar iso_code_3 UK
        varchar name UK
        varchar phone_code
        varchar currency_code
        timestamptz created_at
    }

    states {
        uuid id PK
        uuid country_id FK
        varchar state_code
        varchar name
        timestamptz created_at
    }

    cities {
        uuid id PK
        uuid state_id FK
        varchar name
        varchar slug UK
        double_precision latitude
        double_precision longitude
        boolean is_featured
        timestamptz created_at
    }

    neighbourhoods {
        uuid id PK
        uuid city_id FK
        varchar name
        varchar slug
        double_precision latitude
        double_precision longitude
        timestamptz created_at
    }

    property_addresses {
        uuid id PK
        uuid property_id FK, UK
        uuid city_id FK
        uuid neighbourhood_id FK
        varchar street_address
        varchar apartment_suite
        varchar postal_code
        double_precision latitude
        double_precision longitude
        varchar map_place_id
        timestamptz created_at
        timestamptz updated_at
    }
```

### 4.4 Domain 4: Reservations, Pricing Engine, Calendar & Concurrency Locks

```mermaid
erDiagram
    properties ||--o{ bookings : "reserved under"
    users ||--o{ bookings : "booked by"
    bookings ||--o| booking_price_snapshots : "fixed financial quote"
    bookings ||--o{ booking_guests : "registered occupants"
    bookings ||--o{ booking_status_history : "tracks transitions"
    properties ||--o{ property_availability_blocks : "governs calendar"
    properties ||--o{ property_pricing_rules : "overrides base price"

    bookings {
        uuid id PK
        varchar booking_reference UK
        uuid property_id FK
        uuid guest_user_id FK
        date check_in_date
        date check_out_date
        integer total_nights
        integer total_guests
        varchar status
        varchar payment_status
        varchar cancellation_reason
        timestamptz confirmed_at
        timestamptz cancelled_at
        timestamptz created_at
        timestamptz updated_at
    }

    booking_price_snapshots {
        uuid id PK
        uuid booking_id FK, UK
        bigint nightly_base_rate_paise
        bigint total_nightly_amount_paise
        bigint cleaning_fee_paise
        bigint extra_guest_fee_paise
        bigint platform_service_fee_paise
        bigint tax_gst_paise
        bigint gross_total_amount_paise
        bigint host_payout_amount_paise
        jsonb cancellation_policy_terms
        timestamptz created_at
    }

    booking_guests {
        uuid id PK
        uuid booking_id FK
        varchar full_name
        integer age
        varchar guest_type
        timestamptz created_at
    }

    booking_status_history {
        uuid id PK
        uuid booking_id FK
        varchar from_status
        varchar to_status
        varchar change_reason
        uuid changed_by_user_id FK
        timestamptz created_at
    }

    property_availability_blocks {
        uuid id PK
        uuid property_id FK
        date block_date
        varchar block_type
        uuid booking_id FK
        varchar notes
        timestamptz created_at
    }

    property_pricing_rules {
        uuid id PK
        uuid property_id FK
        date start_date
        date end_date
        bigint price_per_night_paise
        varchar rule_type
        varchar label
        timestamptz created_at
    }
```

### 4.5 Domain 5: Financial Ledgers, Payments, Escrow & Disbursements

```mermaid
erDiagram
    bookings ||--o{ payments : "funded by"
    payments ||--o{ payment_attempts : "attempted via"
    payments ||--o{ refunds : "reversed via"
    bookings ||--o| host_payouts : "disburses to host"
    host_profiles ||--o{ host_payouts : "receives"
    payments ||--o{ financial_transactions_ledger : "recorded in"
    refunds ||--o{ financial_transactions_ledger : "recorded in"
    host_payouts ||--o{ financial_transactions_ledger : "recorded in"

    payments {
        uuid id PK
        uuid booking_id FK
        varchar payment_reference UK
        varchar gateway_order_id UK
        varchar gateway_payment_id
        bigint amount_paise
        varchar currency
        varchar status
        varchar payment_method
        timestamptz authorized_at
        timestamptz captured_at
        timestamptz failed_at
        timestamptz created_at
    }

    payment_attempts {
        uuid id PK
        uuid payment_id FK
        varchar gateway_attempt_reference
        varchar payment_mode
        varchar error_code
        varchar error_description
        timestamptz created_at
    }

    refunds {
        uuid id PK
        uuid payment_id FK
        varchar refund_reference UK
        varchar gateway_refund_id
        bigint amount_paise
        varchar reason
        varchar status
        uuid approved_by_user_id FK
        timestamptz initiated_at
        timestamptz processed_at
        timestamptz created_at
    }

    host_payouts {
        uuid id PK
        uuid booking_id FK, UK
        uuid host_profile_id FK
        varchar payout_reference UK
        varchar gateway_transfer_id
        bigint gross_amount_paise
        bigint commission_deducted_paise
        bigint net_payout_amount_paise
        varchar status
        date scheduled_payout_date
        timestamptz processed_at
        timestamptz created_at
    }

    financial_transactions_ledger {
        uuid id PK
        varchar transaction_reference UK
        uuid booking_id FK
        varchar entry_type
        bigint credit_amount_paise
        bigint debit_amount_paise
        varchar balance_account
        text narration
        timestamptz created_at
    }
```

### 4.6 Domain 6: Experiential Services, Discovery, Wishlists, Messaging & Reviews

```mermaid
erDiagram
    users ||--o{ wishlists : "creates"
    wishlists ||--o{ wishlist_items : "contains"
    properties ||--o{ wishlist_items : "saved as"
    properties ||--o{ reviews : "evaluated in"
    bookings ||--o| reviews : "verified against"
    users ||--o{ reviews : "authored by"
    reviews ||--o| review_responses : "replied to"
    users ||--o{ conversations : "participates in"
    conversations ||--o{ messages : "contains"
    users ||--o{ notifications : "receives"
    service_categories ||--o{ services : "classifies"
    users ||--o{ services : "offered by"

    wishlists {
        uuid id PK
        uuid user_id FK
        varchar title
        varchar privacy_status
        timestamptz created_at
        timestamptz updated_at
    }

    wishlist_items {
        uuid id PK
        uuid wishlist_id FK
        uuid property_id FK
        timestamptz added_at
    }

    reviews {
        uuid id PK
        uuid booking_id FK, UK
        uuid property_id FK
        uuid guest_user_id FK
        integer rating_overall
        integer rating_cleanliness
        integer rating_accuracy
        integer rating_communication
        integer rating_location
        integer rating_value
        text comment
        varchar status
        timestamptz created_at
        timestamptz updated_at
    }

    review_responses {
        uuid id PK
        uuid review_id FK, UK
        uuid host_user_id FK
        text response_text
        timestamptz created_at
    }

    conversations {
        uuid id PK
        uuid property_id FK
        uuid booking_id FK
        uuid guest_user_id FK
        uuid host_user_id FK
        varchar channel_type
        timestamptz last_message_at
        timestamptz created_at
    }

    messages {
        uuid id PK
        uuid conversation_id FK
        uuid sender_user_id FK
        text content
        boolean is_read
        boolean is_redacted
        timestamptz read_at
        timestamptz created_at
    }

    notifications {
        uuid id PK
        uuid user_id FK
        varchar title
        text message
        varchar event_type
        boolean is_read
        jsonb metadata
        timestamptz created_at
    }

    services {
        uuid id PK
        uuid provider_user_id FK
        uuid service_category_id FK
        varchar title
        varchar slug UK
        text description
        bigint price_paise
        varchar price_unit
        varchar status
        timestamptz created_at
        timestamptz updated_at
    }
```

---

## 5. COMPLETE TABLE STRUCTURE AND DEFINITIONS

Every relational table specified in this document adheres to an exhaustive production schema specification standard. Each table documentation block includes:
* **Module & Purpose:** Contextual business justification and system responsibilities.
* **Column Definitions:** Precise PostgreSQL 16 data types, nullability, default expressions, and foreign key targets.
* **Constraints:** Primary keys, candidate unique keys, relational check constraints (`CHECK`), and exclusion constraints (`EXCLUDE`).
* **Indexing Strategy:** Explicit B-Tree, GIN, and GiST indexes with query access rationale.
* **Referential Behavior:** Formal `ON DELETE` and `ON UPDATE` cascading actions.
* **Sensitive Data Classification:** Data classification tags (`PUBLIC`, `INTERNAL`, `CONFIDENTIAL`, `RESTRICTED_PII`, `FINANCIAL_LEDGER`) aligned with the DPDP Act 2023 and security guidelines.
* **Business Rules:** Mandatory invariants enforced by the database kernel or application service layer.

---

## 6. USER MANAGEMENT AND ROLE SYSTEM

The Experience Stays user management architecture supports a unified identity model. A single user entity can navigate between Guest and Host modes without managing disjointed accounts, while Super Admins operate under separate, cryptographically secured administrative privileges.

### 6.1 Table: `users`
* **Module:** User Management & Identity
* **Purpose:** Core authentication entity representing individual registered human accounts across all platform roles.
* **Sensitive Data Classification:** `RESTRICTED_PII` (phone, email, password hash).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Foreign Key / Target | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Immutable unique account identifier |
| `phone` | `VARCHAR(20)` | NO | None | Unique | E.164 formatted international phone number |
| `email` | `VARCHAR(255)` | YES | None | Unique | Normalized lowercase email address |
| `password_hash` | `VARCHAR(255)` | YES | None | None | Argon2id cryptographic password hash |
| `status` | `VARCHAR(30)` | NO | `'ACTIVE'` | None | Account status: `ACTIVE`, `SUSPENDED`, `BANNED`, `PENDING_VERIFICATION` |
| `is_phone_verified` | `BOOLEAN` | NO | `FALSE` | None | True when mobile ownership verified via OTP |
| `is_email_verified` | `BOOLEAN` | NO | `FALSE` | None | True when email verified via link/token |
| `failed_login_attempts` | `INTEGER` | NO | `0` | None | Sequential failed login attempts for lockout |
| `lockout_until` | `TIMESTAMPTZ` | YES | None | None | Account lock expiration timestamp |
| `last_login_at` | `TIMESTAMPTZ` | YES | None | None | Timestamp of last successful authentication |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | None | Account creation timestamp in UTC |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | None | Last mutation timestamp in UTC |
| `deleted_at` | `TIMESTAMPTZ` | YES | None | None | Soft-deletion timestamp for DPDP compliance |

* **Constraints & Indexes:**
  * Primary Key: `pk_users PRIMARY KEY (id)`
  * Unique: `uq_users_phone UNIQUE (phone)`
  * Unique: `uq_users_email UNIQUE (email)`
  * Check: `chk_users_status CHECK (status IN ('ACTIVE', 'SUSPENDED', 'BANNED', 'PENDING_VERIFICATION'))`
  * Check: `chk_users_phone_format CHECK (phone ~ '^\\\\+[1-9]\\\\d{1,14}$')`
  * Index: `idx_users_status_active` on `users(status)` WHERE `deleted_at IS NULL`
* **Referential Behavior:** Referenced by sessions, roles, profiles with `ON DELETE RESTRICT`.
* **Business Rules:** Soft-deleted users retain phone/email uniqueness hash reservations to prevent account hijacking; status transition to `BANNED` instantly invalidates all active sessions.

---

### 6.2 Table: `user_profiles`
* **Module:** User Management & Profile
* **Purpose:** Public and personal metadata associated with a user identity.
* **Sensitive Data Classification:** `CONFIDENTIAL` / `PII`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Foreign Key / Target | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique profile record identifier |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` | Owning user account |
| `first_name` | `VARCHAR(100)` | NO | None | None | Legal or display first name |
| `last_name` | `VARCHAR(100)` | NO | None | None | Legal or display last name |
| `avatar_url` | `VARCHAR(1024)` | YES | None | None | Secure CDN URL to hosted profile image |
| `bio` | `TEXT` | YES | None | None | Public self-description/introduction |
| `gender` | `VARCHAR(20)` | YES | None | None | `MALE`, `FEMALE`, `NON_BINARY`, `PREFER_NOT_TO_SAY` |
| `date_of_birth` | `DATE` | YES | None | None | Date of birth (must be 18+ for hosting/booking) |
| `preferred_language` | `VARCHAR(10)` | NO | `'en'` | None | ISO 639-1 language code |
| `emergency_contact_phone` | `VARCHAR(20)` | YES | None | None | Optional emergency telephone contact |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | None | UTC record creation |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | None | UTC record mutation |

* **Constraints & Indexes:**
  * Primary Key: `pk_user_profiles PRIMARY KEY (id)`
  * Unique: `uq_user_profiles_user_id UNIQUE (user_id)`
  * Check: `chk_user_profiles_gender CHECK (gender IN ('MALE', 'FEMALE', 'NON_BINARY', 'PREFER_NOT_TO_SAY'))`
  * Foreign Key: `fk_user_profiles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE`
  * Index: `idx_user_profiles_user_id` on `user_profiles(user_id)`

---

### 6.3 Tables: `roles`, `permissions`, `role_permissions`, `user_roles`
* **Module:** Role-Based Access Control (RBAC)
* **Purpose:** Scalable, granular role and permission assignment engine preventing hardcoded privilege checks.

#### Table: `roles`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK |
| `name` | `VARCHAR(50)` | NO | None | Unique role name: `GUEST`, `HOST`, `CO_HOST`, `SUPER_ADMIN` |
| `description` | `VARCHAR(255)` | YES | None | Human-readable role definition |
| `is_system_role` | `BOOLEAN` | NO | `TRUE` | Immutable system role flag |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |

* Constraints: `pk_roles PRIMARY KEY (id)`, `uq_roles_name UNIQUE (name)`.

#### Table: `permissions`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK |
| `code` | `VARCHAR(100)` | NO | None | Unique dot-notation code (e.g., `property.create`, `booking.refund`) |
| `module` | `VARCHAR(50)` | NO | None | Functional boundary (e.g., `PROPERTY`, `FINANCIAL`) |
| `description` | `VARCHAR(255)` | YES | None | Scope explanation |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |

* Constraints: `pk_permissions PRIMARY KEY (id)`, `uq_permissions_code UNIQUE (code)`.

#### Table: `role_permissions` (Junction Table)
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Target |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK |
| `role_id` | `UUID` | NO | None | FK -> `roles(id)` ON DELETE CASCADE |
| `permission_id` | `UUID` | NO | None | FK -> `permissions(id)` ON DELETE CASCADE |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Assignment timestamp |

* Constraints: `pk_role_permissions PRIMARY KEY (id)`, `uq_role_permissions_role_perm UNIQUE (role_id, permission_id)`.

#### Table: `user_roles` (Junction Table)
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Target |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE CASCADE |
| `role_id` | `UUID` | NO | None | FK -> `roles(id)` ON DELETE RESTRICT |
| `granted_by` | `UUID` | YES | None | FK -> `users(id)` (Admin who assigned role) |
| `granted_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Assignment timestamp |

* Constraints: `pk_user_roles PRIMARY KEY (id)`, `uq_user_roles_user_role UNIQUE (user_id, role_id)`.
* Index: `idx_user_roles_lookup` on `user_roles(user_id, role_id)`.

---

### 6.4 Table: `user_sessions`
* **Module:** Authentication & Session Lifecycle
* **Purpose:** Stateful tracking and invalidation of refresh tokens, facilitating concurrent device management and instant revocation upon security events.
* **Sensitive Data Classification:** `CONFIDENTIAL` (hashed token, IP address).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK session identifier |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE CASCADE |
| `refresh_token_hash`| `VARCHAR(255)` | NO | None | SHA-256 hash of rotating refresh token |
| `ip_address` | `VARCHAR(45)` | YES | None | IPv4 or IPv6 client address |
| `user_agent` | `VARCHAR(512)` | YES | None | Browser/device client fingerprint |
| `device_name` | `VARCHAR(100)` | YES | None | Optional friendly client label |
| `expires_at` | `TIMESTAMPTZ` | NO | None | Expiration boundary (7 days standard) |
| `is_revoked` | `BOOLEAN` | NO | `FALSE` | Set to true on logout or token rotation breach |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Session instantiation in UTC |

* Constraints: `pk_user_sessions PRIMARY KEY (id)`, `uq_user_sessions_token_hash UNIQUE (refresh_token_hash)`.
* Index: `idx_user_sessions_user_active` on `user_sessions(user_id)` WHERE `is_revoked = FALSE`.

---

### 6.5 Table: `otp_verifications`
* **Module:** Authentication & MFA
* **Purpose:** Short-lived cryptographic tracking of SMS One-Time Passwords dispatched via MSG91 for login, phone verification, and high-risk operations.
* **Sensitive Data Classification:** `RESTRICTED_PII` (phone, hashed OTP).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK record identifier |
| `phone` | `VARCHAR(20)` | NO | None | Target E.164 phone number |
| `purpose` | `VARCHAR(50)` | NO | None | `LOGIN`, `REGISTER`, `PASSWORD_RESET`, `PAYOUT_UPDATE` |
| `otp_hash` | `VARCHAR(255)` | NO | None | HMAC-SHA256 salted hash of 6-digit OTP |
| `attempts_count` | `INTEGER` | NO | `0` | Failed submission counter (max 3 allowed) |
| `is_consumed` | `BOOLEAN` | NO | `FALSE` | Set to true upon successful validation |
| `expires_at` | `TIMESTAMPTZ` | NO | None | Strict 120-second TTL timestamp |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Dispatch timestamp |

* Constraints: `pk_otp_verifications PRIMARY KEY (id)`, `chk_otp_attempts CHECK (attempts_count <= 3)`.
* Index: `idx_otp_phone_purpose` on `otp_verifications(phone, purpose)` WHERE `is_consumed = FALSE`.

---

## 7. HOST AND CO-HOST MANAGEMENT

This module coordinates property ownership, onboarding verification, and delegated property co-hosting permissions. Hosts can delegate day-to-day operations to Co-Hosts with fine-grained access rules while preserving total isolation over sensitive payout credentials.

### 7.1 Table: `host_profiles`
* **Module:** Host Management
* **Purpose:** Verified onboarding metadata, tax compliance records, and banking credentials for property owners.
* **Sensitive Data Classification:** `RESTRICTED_PII` (encrypted PAN, bank account, IFSC).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK host profile identifier |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE CASCADE (Unique) |
| `pan_encrypted` | `VARCHAR(512)` | YES | None | AES-256-GCM encrypted PAN for tax compliance |
| `pan_mask` | `VARCHAR(15)` | YES | None | Masked PAN display (e.g., `XXXXXX123F`) |
| `gst_number` | `VARCHAR(20)` | YES | None | Validated Indian GSTIN (if registered) |
| `bank_account_number_encrypted` | `VARCHAR(512)` | YES | None | AES-256-GCM encrypted bank account number |
| `bank_ifsc_code` | `VARCHAR(15)` | YES | None | Bank branch IFSC code |
| `account_holder_name` | `VARCHAR(150)` | YES | None | Legal name registered with bank |
| `payout_status` | `VARCHAR(30)` | NO | `'UNVERIFIED'` | `UNVERIFIED`, `VERIFIED`, `SUSPENDED`, `REJECTED` |
| `is_identity_verified`| `BOOLEAN` | NO | `FALSE` | Government ID verification status |
| `total_earnings_paise`| `BIGINT` | NO | `0` | Cumulative historic earnings in Paise |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Profile creation in UTC |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last profile update in UTC |

* Constraints: `pk_host_profiles PRIMARY KEY (id)`, `uq_host_profiles_user_id UNIQUE (user_id)`.

---

### 7.2 Table: `property_cohosts`
* **Module:** Co-Host Management
* **Purpose:** Represents the active operational association between a secondary user (Co-Host) and a specific property.
* **Sensitive Data Classification:** `INTERNAL`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK cohost assignment identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `cohost_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `status` | `VARCHAR(30)` | NO | `'ACTIVE'` | `ACTIVE`, `SUSPENDED`, `REVOKED` |
| `assigned_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Assignment timestamp |
| `revoked_at` | `TIMESTAMPTZ` | YES | None | Revocation timestamp |

* Constraints: `pk_property_cohosts PRIMARY KEY (id)`, `uq_property_cohosts_prop_user UNIQUE (property_id, cohost_user_id)`.
* Index: `idx_property_cohosts_lookup` on `property_cohosts(property_id, cohost_user_id)` WHERE `status = 'ACTIVE'`.

---

### 7.3 Table: `cohost_permissions`
* **Module:** Co-Host Management
* **Purpose:** Fine-grained, property-specific capabilities delegated by the property owner to a designated Co-Host.
* **Sensitive Data Classification:** `INTERNAL`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK permission grant identifier |
| `property_cohost_id` | `UUID` | NO | None | FK -> `property_cohosts(id)` ON DELETE CASCADE |
| `permission_code` | `VARCHAR(50)` | NO | None | Enumerated permission capability |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |

* **Standard Permission Codes:**
  * `CAN_VIEW_PROPERTY`: Read-only access to property configuration.
  * `CAN_EDIT_PROPERTY`: Update description, house rules, and amenities.
  * `CAN_MANAGE_PHOTOS`: Upload, reorder, and delete listing media.
  * `CAN_MANAGE_CALENDAR`: Block dates and adjust nightly pricing.
  * `CAN_MANAGE_BOOKINGS`: Accept/decline reservations and coordinate check-in.
  * `CAN_MESSAGE_GUESTS`: Send/receive chat messages with reserved guests.
* **Hardcoded Architectural Boundary:** Permission codes for viewing/modifying host bank details, legal PAN records, or initiating payouts DO NOT EXIST. Co-Hosts are structurally prohibited from accessing financial payout systems.
* Constraints: `pk_cohost_permissions PRIMARY KEY (id)`, `uq_cohost_permissions_entry UNIQUE (property_cohost_id, permission_code)`.

---

### 7.4 Table: `cohost_invitations`
* **Module:** Co-Host Management
* **Purpose:** Tracks outbound invitations sent by hosts to prospective co-hosts before acceptance.
* **Sensitive Data Classification:** `CONFIDENTIAL`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK invitation identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `invited_by_user_id` | `UUID` | NO | None | FK -> `users(id)` (Host user initiating invitation) |
| `invitee_email` | `VARCHAR(255)` | YES | None | Email of invited individual |
| `invitee_phone` | `VARCHAR(20)` | YES | None | E.164 phone of invited individual |
| `invitation_token` | `VARCHAR(128)` | NO | None | Cryptographic unique acceptance token |
| `status` | `VARCHAR(30)` | NO | `'PENDING'` | `PENDING`, `ACCEPTED`, `DECLINED`, `EXPIRED` |
| `expires_at` | `TIMESTAMPTZ` | NO | None | 72-hour invitation expiration boundary |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |

* Constraints: `pk_cohost_invitations PRIMARY KEY (id)`, `uq_cohost_invitations_token UNIQUE (invitation_token)`.

---

## 8. PROPERTY MANAGEMENT MODULE

The property management module is the core inventory foundation for short-stay accommodation discovery and reservation. It handles structural configurations, categorized amenities, high-resolution media galleries, and dynamic quality tiers.

### 8.1 Table: `properties`
* **Module:** Property Inventory
* **Purpose:** Core accommodation entity defining title, host ownership, pricing baselines, capacity, and platform quality tiers.
* **Sensitive Data Classification:** `PUBLIC` (once published).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Target / Notes |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK property identifier |
| `host_id` | `UUID` | NO | None | FK -> `host_profiles(id)` ON DELETE RESTRICT |
| `category_id` | `UUID` | NO | None | FK -> `property_categories(id)` ON DELETE RESTRICT |
| `property_type_id`| `UUID` | NO | None | FK -> `property_types(id)` ON DELETE RESTRICT |
| `cancellation_policy_id` | `UUID` | NO | None | FK -> `property_cancellation_policies(id)` |
| `title` | `VARCHAR(150)` | NO | None | Human-readable listing headline |
| `slug` | `VARCHAR(180)` | NO | None | URL-safe slug with unique suffix |
| `description` | `TEXT` | NO | None | Comprehensive property overview |
| `status` | `VARCHAR(30)` | NO | `'DRAFT'` | `DRAFT`, `UNDER_REVIEW`, `PUBLISHED`, `PAUSED`, `BANNED` |
| `ranking_tier` | `VARCHAR(20)` | NO | `'NORMAL'` | Quality ranking: `NORMAL`, `SILVER`, `GOLD` |
| `is_guest_favourite` | `BOOLEAN` | NO | `FALSE` | Auto-calculated badge based on rating thresholds |
| `base_price_paise` | `BIGINT` | NO | None | Default nightly rate in integer Paise |
| `max_guests` | `INTEGER` | NO | `1` | Maximum permitted human occupancy |
| `bedrooms_count` | `INTEGER` | NO | `1` | Number of dedicated bedrooms |
| `beds_count` | `INTEGER` | NO | `1` | Total number of physical beds |
| `bathrooms_count` | `NUMERIC(3,1)`| NO | `1.0` | Bathrooms count (supports half-baths e.g. 1.5) |
| `rating_overall` | `NUMERIC(3,2)`| NO | `0.00` | Denormalized running average rating (0.00 - 5.00) |
| `total_reviews_count`| `INTEGER` | NO | `0` | Denormalized count of published verified reviews |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last mutation timestamp |
| `deleted_at` | `TIMESTAMPTZ` | YES | None | Soft-deletion timestamp |

* **Constraints & Indexes:**
  * Primary Key: `pk_properties PRIMARY KEY (id)`
  * Unique: `uq_properties_slug UNIQUE (slug)`
  * Check: `chk_properties_status CHECK (status IN ('DRAFT', 'UNDER_REVIEW', 'PUBLISHED', 'PAUSED', 'BANNED'))`
  * Check: `chk_properties_ranking CHECK (ranking_tier IN ('NORMAL', 'SILVER', 'GOLD'))`
  * Check: `chk_properties_price CHECK (base_price_paise > 0)`
  * Check: `chk_properties_capacity CHECK (max_guests >= 1 AND bedrooms_count >= 0 AND beds_count >= 1)`
  * Index: `idx_properties_status_explore` on `properties(status, ranking_tier, rating_overall DESC)` WHERE `status = 'PUBLISHED' AND deleted_at IS NULL`
  * Index: `idx_properties_host` on `properties(host_id)` WHERE `deleted_at IS NULL`
  * Index: `idx_properties_slug` on `properties(slug)`

---

### 8.2 Table: `property_details`
* **Module:** Property Inventory
* **Purpose:** Operational scheduling rules, check-in windows, and secondary fee specifications.
* **Sensitive Data Classification:** `PUBLIC`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK details identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE (Unique) |
| `check_in_start_time` | `TIME` | NO | `'14:00:00'` | Earliest check-in hour |
| `check_in_end_time` | `TIME` | YES | `'22:00:00'` | Latest check-in cutoff |
| `check_out_time` | `TIME` | NO | `'11:00:00'` | Check-out deadline |
| `min_nights` | `INTEGER` | NO | `1` | Minimum stay restriction (Standard: 1 to 30) |
| `max_nights` | `INTEGER` | NO | `30` | Maximum short-stay duration (Hard cap: 30 nights) |
| `instant_bookable` | `BOOLEAN` | NO | `TRUE` | Allows instant confirmation without manual host approval |
| `weekend_price_paise` | `BIGINT` | YES | None | Override rate for Friday/Saturday nights |
| `extra_guest_charge_paise`| `BIGINT` | NO | `0` | Fee per guest per night exceeding base threshold |
| `cleaning_fee_paise` | `BIGINT` | NO | `0` | One-off cleaning fee applied per reservation |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record mutation |

* Constraints: `pk_property_details PRIMARY KEY (id)`, `uq_property_details_prop UNIQUE (property_id)`, `chk_property_nights CHECK (min_nights >= 1 AND max_nights <= 30 AND min_nights <= max_nights)`.

---

### 8.3 Table: `property_images`
* **Module:** Media Management
* **Purpose:** Ordered, high-resolution media assets associated with property listings.
* **Sensitive Data Classification:** `PUBLIC`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK image identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `image_url` | `VARCHAR(1024)` | NO | None | Cloudflare R2 / S3 CDN asset URL |
| `thumbnail_url` | `VARCHAR(1024)` | YES | None | Optimized compressed thumbnail URL |
| `display_order` | `INTEGER` | NO | `0` | Zero-indexed gallery presentation sort order |
| `caption` | `VARCHAR(255)` | YES | None | Descriptive image caption / accessibility text |
| `is_cover` | `BOOLEAN` | NO | `FALSE` | Primary card cover image flag |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Image upload timestamp |

* Constraints: `pk_property_images PRIMARY KEY (id)`.
* Index: `idx_property_images_display` on `property_images(property_id, display_order ASC)`.

---

### 8.4 Tables: `property_categories`, `property_types`, `amenities`, `property_amenity_assignments`, `property_rules`
* **Module:** Property Catalog & Metadata

#### Table: `property_categories`
Master catalog classifying property stay themes (e.g., `Villas`, `Apartments`, `Farmhouses`, `Heritage Homes`, `Beachfront`).
| Column Name | Type | Nullable | Default | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK |
| `name` | `VARCHAR(100)` | NO | None | Display category name (Unique) |
| `slug` | `VARCHAR(120)` | NO | None | Unique URL slug |
| `icon_url` | `VARCHAR(1024)` | YES | None | Vector icon asset URL |
| `display_order` | `INTEGER` | NO | `0` | UI tab sort order |
| `is_active` | `BOOLEAN` | NO | `TRUE` | Category visibility status |

#### Table: `amenities` & `property_amenity_assignments`
Normalized master catalog of amenities (e.g., `WiFi`, `Air Conditioning`, `Private Pool`, `Kitchen`, `EV Charger`) and junction mapping.
* `amenities` Table: `id (UUID, PK)`, `name (VARCHAR(100), UK)`, `category (VARCHAR(50))`, `icon_name (VARCHAR(100))`, `is_highlighted (BOOLEAN)`.
* `property_amenity_assignments` Table:
  * `id (UUID, PK)`
  * `property_id (UUID, FK -> properties(id) ON DELETE CASCADE)`
  * `amenity_id (UUID, FK -> amenities(id) ON DELETE RESTRICT)`
  * Unique constraint: `uq_prop_amenity UNIQUE (property_id, amenity_id)`.

#### Table: `property_rules`
Defines house rules and restrictions (e.g., `Pets Allowed`, `Smoking Permitted`, `Parties Allowed`, `Quiet Hours`).
* Columns: `id (UUID, PK)`, `property_id (UUID, FK -> properties(id) ON DELETE CASCADE)`, `rule_text (VARCHAR(255))`, `is_permitted (BOOLEAN)`, `additional_notes (TEXT)`.

#### Table: `property_cancellation_policies`
Standardized cancellation policy tiers.
| Column Name | Type | Nullable | Description |
|---|---|---|---|
| `id` | `UUID` | NO | PK |
| `name` | `VARCHAR(50)` | NO | `FLEXIBLE`, `MODERATE`, `STRICT`, `NON_REFUNDABLE` |
| `description` | `TEXT` | NO | Plain English policy terms displayed to guests |
| `full_refund_window_hours` | `INTEGER` | NO | Cutoff hours before check-in for 100% refund (e.g. 24, 120) |
| `partial_refund_percentage` | `INTEGER` | NO | Percentage refunded if cancelled between windows |
| `is_active` | `BOOLEAN` | NO | Master availability |

---

## 9. LOCATION AND GEOGRAPHICAL DATA

Experience Stays is a location-centric marketplace requiring precision geo-spatial queries, distance calculations, and tiered administrative boundary aggregation. The database design adopts a normalized four-tier geographical hierarchy (`countries` -> `states` -> `cities` -> `neighbourhoods`) connected to exact physical property coordinates.

### 9.1 Table: `countries`, `states`, `cities`, `neighbourhoods`
* **Module:** Geographical Hierarchy

#### Table: `countries`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK country identifier |
| `iso_code_2` | `VARCHAR(2)` | NO | None | ISO 3166-1 alpha-2 code (e.g., `IN`, `US`) |
| `iso_code_3` | `VARCHAR(3)` | NO | None | ISO 3166-1 alpha-3 code (e.g., `IND`, `USA`) |
| `name` | `VARCHAR(100)` | NO | None | Formal sovereign state name |
| `phone_code` | `VARCHAR(10)` | NO | None | International telephone dialing code (`+91`) |
| `currency_code`| `VARCHAR(3)` | NO | `'INR'` | Official currency standard |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* Constraints: `pk_countries PRIMARY KEY (id)`, `uq_countries_iso2 UNIQUE (iso_code_2)`, `uq_countries_name UNIQUE (name)`.

#### Table: `states`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK state identifier |
| `country_id` | `UUID` | NO | None | FK -> `countries(id)` ON DELETE RESTRICT |
| `state_code` | `VARCHAR(10)` | NO | None | ISO 3166-2 sub-entity code (e.g., `RJ`, `MH`, `GA`) |
| `name` | `VARCHAR(100)` | NO | None | State / province name (e.g., Rajasthan, Goa) |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* Constraints: `pk_states PRIMARY KEY (id)`, `uq_states_country_code UNIQUE (country_id, state_code)`.

#### Table: `cities`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK city identifier |
| `state_id` | `UUID` | NO | None | FK -> `states(id)` ON DELETE RESTRICT |
| `name` | `VARCHAR(100)` | NO | None | City name (e.g., Jaipur, Udaipur, Jodhpur, Mumbai) |
| `slug` | `VARCHAR(120)` | NO | None | URL slug (e.g., `jaipur`, `north-goa`) |
| `latitude` | `DOUBLE PRECISION`| NO | None | WGS84 centroid latitude |
| `longitude` | `DOUBLE PRECISION`| NO | None | WGS84 centroid longitude |
| `is_featured` | `BOOLEAN` | NO | `FALSE` | Flags city for featured homepage explore pills |
| `display_order`| `INTEGER` | NO | `0` | Sort priority on explore screens |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* Constraints: `pk_cities PRIMARY KEY (id)`, `uq_cities_slug UNIQUE (slug)`.
* Index: `idx_cities_featured` on `cities(is_featured, display_order ASC)`.

#### Table: `neighbourhoods`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK neighbourhood identifier |
| `city_id` | `UUID` | NO | None | FK -> `cities(id)` ON DELETE RESTRICT |
| `name` | `VARCHAR(100)` | NO | None | Locality name (e.g., `C-Scheme`, `Anjuna`, `Bandra West`) |
| `slug` | `VARCHAR(120)` | NO | None | URL slug |
| `latitude` | `DOUBLE PRECISION`| YES | None | Locality centroid latitude |
| `longitude` | `DOUBLE PRECISION`| YES | None | Locality centroid longitude |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* Constraints: `pk_neighbourhoods PRIMARY KEY (id)`, `uq_neighbourhoods_city_slug UNIQUE (city_id, slug)`.

---

### 9.2 Table: `property_addresses`
* **Module:** Property Location
* **Purpose:** Exact physical address and coordinate mapping for properties.
* **Sensitive Data Classification:** `CONFIDENTIAL` (exact street address and coordinates are masked to prospective guests prior to confirmed booking).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK address identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE (Unique) |
| `city_id` | `UUID` | NO | None | FK -> `cities(id)` ON DELETE RESTRICT |
| `neighbourhood_id` | `UUID` | YES | None | FK -> `neighbourhoods(id)` ON DELETE SET NULL |
| `street_address` | `VARCHAR(255)` | NO | None | Physical street, building, house number |
| `apartment_suite` | `VARCHAR(100)` | YES | None | Unit / apartment / flat number |
| `postal_code` | `VARCHAR(20)` | NO | None | Indian PIN Code / Postal code |
| `latitude` | `DOUBLE PRECISION`| NO | None | WGS84 precise property latitude |
| `longitude` | `DOUBLE PRECISION`| NO | None | WGS84 precise property longitude |
| `map_place_id` | `VARCHAR(255)` | YES | None | Google Maps Place ID reference |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record mutation |

* **Spatial Indexing & Proximity Queries:**
  * Primary Key: `pk_property_addresses PRIMARY KEY (id)`
  * Unique: `uq_property_addresses_property UNIQUE (property_id)`
  * Composite Spatial Index: `idx_prop_address_coords` on `property_addresses(latitude, longitude)`
  * Earthdistance GiST Index: `CREATE INDEX idx_prop_address_earth ON property_addresses USING gist (ll_to_earth(latitude, longitude));`
* **Bounding Box & Radius Search Pattern:**
  * Radial search leverages PostgreSQL `earthdistance` extension:
    ```sql
    SELECT p.id, p.title, p.base_price_paise, pa.latitude, pa.longitude
    FROM properties p
    JOIN property_addresses pa ON pa.property_id = p.id
    WHERE earth_box(ll_to_earth(:target_lat, :target_lng), :radius_meters) @> ll_to_earth(pa.latitude, pa.longitude)
      AND earth_distance(ll_to_earth(:target_lat, :target_lng), ll_to_earth(pa.latitude, pa.longitude)) <= :radius_meters
      AND p.status = 'PUBLISHED' AND p.deleted_at IS NULL;
    ```

---

## 10. PROPERTY SERVICES AND EXPERIENCES

Experience Stays is a dual-offering marketplace that complements physical property accommodations with localized experiential services (e.g., professional holiday photography, personal culinary chefs, local heritage tours, yoga/fitness coaching).

### 10.1 Architectural Decision: Separate Dedicated Service Entity vs Polymorphic Listing
* **Architectural Evaluation:** While properties and experiential services share high-level attributes (titles, images, pricing, reviews), their transactional models diverge significantly:
  * Stays require overnight calendar range booking (`check_in_date` to `check_out_date`), room capacity rules, bed breakdowns, and physical address masking.
  * Services require slot-based or hourly scheduling, duration metrics (`duration_minutes`), service location types (`AT_PROPERTY`, `AT_PROVIDER_STUDIO`, `OUTDOORS`), and per-person or per-session rate definitions.
* **Architecture Decision:** **Dedicated Normalized Tables.** Forcing services and properties into a monolithic polymorphic table introduces nullable attribute bloat and complicated integrity constraints. Dedicated tables maintain clean typing, decoupled booking lifecycles, and isolated review metrics.

### 10.2 Table: `service_categories`, `services`, `service_images`, `service_availability`, `service_bookings`
* **Module:** Experiential Services

#### Table: `service_categories`
Master list of service sectors: `Photography`, `Culinary & Chef`, `Tours & Excursions`, `Wellness & Yoga`, `Transport`.
* Columns: `id (UUID, PK)`, `name (VARCHAR(100), UK)`, `slug (VARCHAR(120), UK)`, `icon_name (VARCHAR(100))`, `is_active (BOOLEAN)`.

#### Table: `services`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK service identifier |
| `provider_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `category_id` | `UUID` | NO | None | FK -> `service_categories(id)` ON DELETE RESTRICT |
| `city_id` | `UUID` | NO | None | FK -> `cities(id)` ON DELETE RESTRICT |
| `title` | `VARCHAR(150)` | NO | None | Service headline |
| `slug` | `VARCHAR(180)` | NO | None | Unique URL slug |
| `description` | `TEXT` | NO | None | Full description of experience |
| `duration_minutes` | `INTEGER` | NO | `60` | Standard session duration |
| `max_participants` | `INTEGER` | NO | `1` | Maximum group size |
| `price_paise` | `BIGINT` | NO | None | Base price in integer Paise |
| `price_type` | `VARCHAR(30)` | NO | `'PER_PERSON'` | `PER_PERSON`, `PER_SESSION`, `PER_HOUR` |
| `service_location_type`| `VARCHAR(30)` | NO | `'AT_PROPERTY'` | `AT_PROPERTY`, `AT_STUDIO`, `OUTDOORS` |
| `status` | `VARCHAR(30)` | NO | `'DRAFT'` | `DRAFT`, `PUBLISHED`, `PAUSED`, `ARCHIVED` |
| `rating_overall` | `NUMERIC(3,2)`| NO | `0.00` | Aggregate rating |
| `total_reviews_count`| `INTEGER` | NO | `0` | Review counter |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last mutation |

* Constraints: `pk_services PRIMARY KEY (id)`, `uq_services_slug UNIQUE (slug)`.

---

## 11. PROPERTY DISCOVERY AND EXPLORE MODULE

The Guest Explore interface renders dynamic, personalized discovery carousels (e.g., `Recently Viewed`, `Homes in Jaipur`, `Popular Homes in Jodhpur`, `Guest Favourite Homes`, `Available This Weekend`).

### 11.1 Reusable Architecture vs Table Proliferation
**Anti-Pattern Avoidance:** Creating dedicated database tables for every explore section (e.g. `homes_in_jaipur_table`) is strictly prohibited. The explore engine is backed by indexed property attributes and two generic, scalable discovery tables:
1. Dynamic queries on the core `properties` table filtered by `city_id`, `ranking_tier`, or `is_guest_favourite`.
2. Normalized `recently_viewed_items` capturing real-time guest browsing history.
3. Configurable `curated_collections` and `curated_collection_items` managed by Super Admins.

### 11.2 Table: `recently_viewed_items`
* **Module:** Discovery & Personalization
* **Purpose:** Stores the last 50 property/service views per guest to power the `Recently Viewed` explore carousel.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK history identifier |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE CASCADE |
| `property_id` | `UUID` | YES | None | FK -> `properties(id)` ON DELETE CASCADE |
| `service_id` | `UUID` | YES | None | FK -> `services(id)` ON DELETE CASCADE |
| `viewed_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Viewing timestamp |

* Constraints: `pk_recently_viewed PRIMARY KEY (id)`, `chk_viewed_target CHECK ((property_id IS NOT NULL AND service_id IS NULL) OR (property_id IS NULL AND service_id IS NOT NULL))`.
* Index: `idx_recently_viewed_user` on `recently_viewed_items(user_id, viewed_at DESC)`.

### 11.3 Table: `curated_collections` & `curated_collection_items`
* **Module:** Discovery & Merchandising
* Master table for editorial explore sections (e.g. "Royal Palaces of Rajasthan", "Weekend Escapes from Mumbai").
* `curated_collections`: `id (UUID, PK)`, `title (VARCHAR(150))`, `slug (VARCHAR(180), UK)`, `subtitle (VARCHAR(255))`, `display_order (INTEGER)`, `is_active (BOOLEAN)`.
* `curated_collection_items`: `id (UUID, PK)`, `collection_id (UUID, FK)`, `property_id (UUID, FK)`, `display_order (INTEGER)`. Unique on `(collection_id, property_id)`.

---

## 12. WISHLIST MANAGEMENT

Guests can curate custom wishlists (e.g., "Goa Vacation 2027", "Dream Mountain Cabins") to organize prospective stays.

### 12.1 Table: `wishlists` & `wishlist_items`
* **Module:** Wishlist Management

#### Table: `wishlists`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK wishlist identifier |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE CASCADE |
| `name` | `VARCHAR(100)` | NO | None | User-defined wishlist title |
| `privacy_status` | `VARCHAR(20)` | NO | `'PRIVATE'` | `PRIVATE`, `PUBLIC` |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last mutation |

* Constraints: `pk_wishlists PRIMARY KEY (id)`, `uq_wishlists_user_name UNIQUE (user_id, name)`.
* Index: `idx_wishlists_user` on `wishlists(user_id)`.

#### Table: `wishlist_items`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK item identifier |
| `wishlist_id` | `UUID` | NO | None | FK -> `wishlists(id)` ON DELETE CASCADE |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `notes` | `VARCHAR(255)` | YES | None | Optional private notes by guest |
| `added_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Insertion timestamp |

* Constraints: `pk_wishlist_items PRIMARY KEY (id)`, `uq_wishlist_items_unique UNIQUE (wishlist_id, property_id)`.
* Index: `idx_wishlist_items_lookup` on `wishlist_items(wishlist_id, property_id)`.

---

## 13. BOOKING MANAGEMENT

The booking engine is the core transactional domain of Experience Stays. It coordinates the lifecycle transitions from date selection and price quotation to instant authorization and check-out, with absolute protection against race conditions and double bookings.

### 13.1 Table: `bookings`
* **Module:** Booking & Reservations
* **Purpose:** Primary contract entity binding a guest to a property for a specific date window.
* **Sensitive Data Classification:** `CONFIDENTIAL` / `FINANCIAL_LEDGER`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK booking identifier |
| `booking_reference` | `VARCHAR(20)` | NO | None | Unique human-readable code (e.g., `EXP-2026-8921`) |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE RESTRICT |
| `guest_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `check_in_date` | `DATE` | NO | None | Reservation arrival date |
| `check_out_date` | `DATE` | NO | None | Reservation departure date |
| `stay_daterange` | `DATERANGE` | NO | None | Generated date range `[check_in_date, check_out_date)` |
| `total_nights` | `INTEGER` | NO | None | Duration in nights |
| `adults_count` | `INTEGER` | NO | `1` | Adult occupants count (18+) |
| `children_count`| `INTEGER` | NO | `0` | Children occupants count (2-12) |
| `infants_count` | `INTEGER` | NO | `0` | Infant occupants count (<2) |
| `pets_count` | `INTEGER` | NO | `0` | Registered pets count |
| `total_guests` | `INTEGER` | NO | None | Computed sum of adults and children |
| `status` | `VARCHAR(30)` | NO | `'PENDING_PAYMENT'`| State machine enum |
| `payment_status` | `VARCHAR(30)` | NO | `'UNPAID'` | `UNPAID`, `PAID`, `REFUNDED`, `PARTIALLY_REFUNDED` |
| `special_requests`| `TEXT` | YES | None | Guest special instructions to host |
| `cancellation_reason`| `VARCHAR(255)`| YES | None | Reason captured if cancelled |
| `confirmed_at` | `TIMESTAMPTZ` | YES | None | Timestamp of payment capture / confirmation |
| `cancelled_at` | `TIMESTAMPTZ` | YES | None | Timestamp of cancellation |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Booking instantiation |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last mutation |

* **Booking Status State Machine:**
  `PENDING_PAYMENT` -> `CONFIRMED` -> `CHECKED_IN` -> `COMPLETED`
  (Or alternatively: `PENDING_PAYMENT` -> `EXPIRED` / `CANCELLED`; `CONFIRMED` -> `CANCELLED`).
* **Constraints:**
  * Primary Key: `pk_bookings PRIMARY KEY (id)`
  * Unique: `uq_bookings_reference UNIQUE (booking_reference)`
  * Check: `chk_booking_dates CHECK (check_in_date < check_out_date)`
  * Check: `chk_booking_stay_range CHECK (stay_daterange = daterange(check_in_date, check_out_date, '[)'))`
  * Check: `chk_booking_nights CHECK (total_nights = (check_out_date - check_in_date) AND total_nights >= 1 AND total_nights <= 30)`
  * Check: `chk_booking_guests CHECK (adults_count >= 1 AND total_guests = adults_count + children_count)`
  * Check: `chk_booking_status CHECK (status IN ('PENDING_PAYMENT', 'CONFIRMED', 'CHECKED_IN', 'COMPLETED', 'CANCELLED', 'EXPIRED', 'DECLINED'))`

### 13.2 Double-Booking Elimination: Kernel-Level Exclusion Constraints
To prevent concurrent race conditions from producing double bookings, PostgreSQL's native `btree_gist` extension is deployed to enforce an exclusion constraint across confirmed reservations.

```sql
-- Extension activation
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- Exclusion constraint preventing overlapping confirmed reservations on the same property
ALTER TABLE bookings
ADD CONSTRAINT excl_booking_no_overlap
EXCLUDE USING gist (
    property_id WITH =,
    stay_daterange WITH &&
)
WHERE (status IN ('CONFIRMED', 'CHECKED_IN'));
```

* **Trade-Off Analysis:**
  * *Alternative Evaluated:* Application-level `SELECT ... FOR UPDATE` queries alone.
  * *Risk Identified:* Application-level locking fails if multiple microservices or administrative batch operations bypass the application locking service, or during distributed split-brain scenarios.
  * *Chosen Architecture:* **Two-Tier Protection.** Application layer acquires a short-lived Redis lock for instant UI feedback, while the PostgreSQL kernel-level `EXCLUDE USING gist` constraint acts as the definitive, un-bypassable guarantee of zero overlapping reservations.

---

### 13.3 Table: `booking_price_snapshots`
* **Module:** Financial Audit & Accounting
* **Purpose:** Immutable financial snapshot capturing the authoritative breakdown of charges at the instant of booking confirmation.
* **Sensitive Data Classification:** `FINANCIAL_LEDGER`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK snapshot identifier |
| `booking_id` | `UUID` | NO | None | FK -> `bookings(id)` ON DELETE RESTRICT (Unique) |
| `nightly_base_rate_paise`| `BIGINT` | NO | None | Base nightly rate applied |
| `total_nightly_amount_paise`|`BIGINT`| NO | None | Sum of nightly accommodation charges |
| `cleaning_fee_paise` | `BIGINT` | NO | `0` | Property cleaning charge |
| `extra_guest_fee_paise`| `BIGINT` | NO | `0` | Cumulative extra occupant charges |
| `platform_service_fee_paise`|`BIGINT`| NO | None | Experience Stays platform fee (10% standard) |
| `tax_gst_paise` | `BIGINT` | NO | None | Indian Goods and Services Tax (GST) |
| `gross_total_amount_paise`|`BIGINT`| NO | None | Total amount charged to guest |
| `host_payout_amount_paise`|`BIGINT`| NO | None | Net payable to host (Gross - Platform Fee - TDS) |
| `cancellation_policy_terms`|`JSONB` | NO | None | Snapshot of cancellation rules at booking time |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Quote snapshot timestamp |

* Constraints: `pk_booking_price_snapshots PRIMARY KEY (id)`, `uq_booking_price_snap UNIQUE (booking_id)`, `chk_gross_sum CHECK (gross_total_amount_paise = total_nightly_amount_paise + cleaning_fee_paise + extra_guest_fee_paise + platform_service_fee_paise + tax_gst_paise)`.

---

### 13.4 Table: `booking_guests` & `booking_status_history`
* **Module:** Booking Governance & Occupant Registry
* `booking_guests`: Tracks registered occupants for police verification and hotel register compliance:
  * `id (UUID, PK)`, `booking_id (UUID, FK -> bookings(id))`, `full_name (VARCHAR(150))`, `age (INTEGER)`, `guest_type (VARCHAR(20): ADULT, CHILD, INFANT)`.
* `booking_status_history`: Immutable audit log tracking state transitions:
  * `id (UUID, PK)`, `booking_id (UUID, FK -> bookings(id))`, `from_status (VARCHAR(30))`, `to_status (VARCHAR(30))`, `change_reason (VARCHAR(255))`, `changed_by_user_id (UUID, FK -> users(id))`, `created_at (TIMESTAMPTZ)`.

---

## 14. AVAILABILITY AND PRICING MANAGEMENT

This module allows property owners to manage their reservation calendar, block dates for maintenance/personal use, and apply seasonal or weekend pricing overrides.

### 14.1 Table: `property_availability_blocks`
* **Module:** Calendar & Availability
* **Purpose:** Discrete daily calendar records indicating whether a date is reserved, host-blocked, or available.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK block identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `block_date` | `DATE` | NO | None | Specific calendar date |
| `block_type` | `VARCHAR(30)` | NO | None | `HOST_BLOCKED`, `RESERVED_BOOKING`, `MAINTENANCE` |
| `booking_id` | `UUID` | YES | None | FK -> `bookings(id)` ON DELETE SET NULL |
| `notes` | `VARCHAR(255)` | YES | None | Host private note (e.g. "Family wedding") |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* Constraints: `pk_property_availability_blocks PRIMARY KEY (id)`, `uq_prop_avail_date UNIQUE (property_id, block_date)`.
* Index: `idx_avail_blocks_range` on `property_availability_blocks(property_id, block_date)`.

### 14.2 Table: `property_pricing_rules`
* **Module:** Dynamic Pricing Engine
* **Purpose:** Custom pricing rules overriding default property base rates for holidays, high-demand festivals, or seasonal periods.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK pricing rule identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `start_date` | `DATE` | NO | None | Commencing date of price override |
| `end_date` | `DATE` | NO | None | Concluding date of price override |
| `price_per_night_paise`|`BIGINT` | NO | None | Custom nightly price in integer Paise |
| `rule_type` | `VARCHAR(30)` | NO | `'SEASONAL'` | `SEASONAL`, `FESTIVAL`, `WEEKEND_OVERRIDE`, `DISCOUNT` |
| `label` | `VARCHAR(100)` | YES | None | Descriptive label (e.g., "Diwali Holiday Week") |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Rule creation |

* Constraints: `pk_property_pricing_rules PRIMARY KEY (id)`, `chk_pricing_rule_dates CHECK (start_date <= end_date)`, `chk_pricing_rule_price CHECK (price_per_night_paise > 0)`.
* Index: `idx_pricing_rules_date` on `property_pricing_rules(property_id, start_date, end_date)`.

---

## 15. PAYMENT, REFUND AND FINANCIAL RECORDS

The financial schema manages payments, dispute refunds, host earnings, escrow holds, and disbursements. All monetary columns are strictly typed as `BIGINT` representing integer Paise (1 INR = 100 paise), completely precluding floating-point rounding errors. Sensitive cardholder numbers and CVVs are never stored; transactions reference certified gateway tokens (Razorpay).

### 15.1 Table: `payments`
* **Module:** Financial Accounting
* **Purpose:** Primary record of payment authorizations and captures initiated by guests for bookings or services.
* **Sensitive Data Classification:** `FINANCIAL_LEDGER` / `CONFIDENTIAL`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK payment identifier |
| `booking_id` | `UUID` | NO | None | FK -> `bookings(id)` ON DELETE RESTRICT |
| `payment_reference` | `VARCHAR(50)` | NO | None | Unique internal accounting code (e.g. `PAY-2026-9912`) |
| `gateway_name` | `VARCHAR(30)` | NO | `'RAZORPAY'` | Payment gateway provider |
| `gateway_order_id` | `VARCHAR(100)` | NO | None | Razorpay Order ID (`order_xxx`) |
| `gateway_payment_id`| `VARCHAR(100)` | YES | None | Razorpay Payment ID (`pay_xxx`) |
| `amount_paise` | `BIGINT` | NO | None | Authorized transaction amount in integer Paise |
| `currency` | `VARCHAR(3)` | NO | `'INR'` | Standard 3-letter currency code |
| `status` | `VARCHAR(30)` | NO | `'CREATED'` | `CREATED`, `AUTHORIZED`, `CAPTURED`, `FAILED`, `REFUNDED` |
| `payment_method` | `VARCHAR(50)` | YES | None | Payment instrument: `UPI`, `CARD`, `NETBANKING` |
| `authorized_at` | `TIMESTAMPTZ` | YES | None | Gateway authorization timestamp |
| `captured_at` | `TIMESTAMPTZ` | YES | None | Fund settlement/capture timestamp |
| `failed_at` | `TIMESTAMPTZ` | YES | None | Gateway rejection timestamp |
| `failure_reason` | `VARCHAR(255)` | YES | None | Standardized failure description |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Payment instantiation |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last mutation |

* **Constraints & Indexes:**
  * Primary Key: `pk_payments PRIMARY KEY (id)`
  * Unique: `uq_payments_reference UNIQUE (payment_reference)`
  * Unique: `uq_payments_order UNIQUE (gateway_order_id)`
  * Check: `chk_payment_amount CHECK (amount_paise > 0)`
  * Check: `chk_payment_status CHECK (status IN ('CREATED', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED'))`
  * Index: `idx_payments_booking` on `payments(booking_id)`
  * Index: `idx_payments_gateway_id` on `payments(gateway_payment_id)` WHERE `gateway_payment_id IS NOT NULL`

---

### 15.2 Table: `refunds`
* **Module:** Financial Accounting & Reversals
* **Purpose:** Audit record of financial disbursements reversed back to guests due to eligible cancellations or host service defaults.
* **Sensitive Data Classification:** `FINANCIAL_LEDGER`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK refund identifier |
| `payment_id` | `UUID` | NO | None | FK -> `payments(id)` ON DELETE RESTRICT |
| `refund_reference` | `VARCHAR(50)` | NO | None | Unique internal refund reference |
| `gateway_refund_id` | `VARCHAR(100)` | YES | None | Razorpay Refund ID (`rfnd_xxx`) |
| `amount_paise` | `BIGINT` | NO | None | Refunded value in integer Paise |
| `reason` | `VARCHAR(100)` | NO | None | `GUEST_CANCELLATION`, `HOST_CANCELLATION`, `DISPUTE_SETTLEMENT` |
| `status` | `VARCHAR(30)` | NO | `'PENDING'` | `PENDING`, `PROCESSED`, `FAILED` |
| `approved_by_user_id`|`UUID` | YES | None | FK -> `users(id)` (Admin approval for manual refunds) |
| `processed_at` | `TIMESTAMPTZ` | YES | None | Gateway processing confirmation timestamp |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Refund request creation |

* Constraints: `pk_refunds PRIMARY KEY (id)`, `uq_refunds_reference UNIQUE (refund_reference)`, `chk_refund_amount CHECK (amount_paise > 0)`.

---

### 15.3 Table: `host_payouts`
* **Module:** Escrow & Host Settlements
* **Purpose:** Scheduled and processed bank transfers disbursing net accommodation earnings to hosts on guest check-out day.
* **Sensitive Data Classification:** `FINANCIAL_LEDGER`.

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK payout identifier |
| `booking_id` | `UUID` | NO | None | FK -> `bookings(id)` ON DELETE RESTRICT (Unique) |
| `host_profile_id` | `UUID` | NO | None | FK -> `host_profiles(id)` ON DELETE RESTRICT |
| `payout_reference` | `VARCHAR(50)` | NO | None | Unique accounting payout code |
| `gateway_transfer_id`| `VARCHAR(100)` | YES | None | Razorpay Route / RazorpayX Transfer ID |
| `gross_amount_paise` | `BIGINT` | NO | None | Total host accommodation entitlement |
| `commission_deducted_paise`|`BIGINT`| NO | None | Platform commission (10% standard) |
| `tax_tds_deducted_paise`|`BIGINT` | NO | `0` | Statutory Indian TDS deduction (Sec 194-O) |
| `net_payout_amount_paise`|`BIGINT` | NO | None | Net funds transferred to host bank account |
| `status` | `VARCHAR(30)` | NO | `'SCHEDULED'` | `SCHEDULED`, `IN_TRANSIT`, `COMPLETED`, `ON_HOLD`, `FAILED` |
| `scheduled_payout_date`|`DATE` | NO | None | Payout release date (Scheduled for check-out date) |
| `processed_at` | `TIMESTAMPTZ` | YES | None | Fund transfer completion timestamp |
| `failure_reason` | `VARCHAR(255)` | YES | None | Bank / gateway rejection message |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* **Constraints & Business Rules:**
  * Primary Key: `pk_host_payouts PRIMARY KEY (id)`
  * Unique: `uq_host_payouts_booking UNIQUE (booking_id)`
  * Check: `chk_payout_sums CHECK (net_payout_amount_paise = gross_amount_paise - commission_deducted_paise - tax_tds_deducted_paise)`
  * **Business Rule [BR-04]:** If an active guest dispute or property damage claim is logged prior to payout, `status` is locked to `ON_HOLD`.

---

### 15.4 Tables: `financial_transactions_ledger`, `payment_webhook_events`, `idempotency_keys`
* **Module:** Financial Audit & Replay Protection

#### Table: `financial_transactions_ledger`
Immutable, double-entry audit journal recording all money movements across the platform.
* `id (UUID, PK)`, `transaction_reference (VARCHAR(50), UK)`, `booking_id (UUID, FK)`, `entry_type (VARCHAR(50): GUEST_PAYMENT, PLATFORM_COMMISSION, HOST_PAYOUT, REFUND_ISSUED, TDS_WITHHOLDING)`, `debit_amount_paise (BIGINT)`, `credit_amount_paise (BIGINT)`, `balance_account (VARCHAR(50))`, `narration (TEXT)`, `created_at (TIMESTAMPTZ)`.

#### Table: `payment_webhook_events`
Idempotent webhook ledger verifying Razorpay events against replay attacks.
* `id (UUID, PK)`, `event_id (VARCHAR(100), UK)`, `gateway_name (VARCHAR(30))`, `event_type (VARCHAR(100))`, `payload (JSONB)`, `is_processed (BOOLEAN)`, `processed_at (TIMESTAMPTZ)`, `created_at (TIMESTAMPTZ)`.

#### Table: `idempotency_keys`
Distributed idempotency store ensuring API requests (e.g. create booking, charge payment) are processed exactly once.
* `id (UUID, PK)`, `key (VARCHAR(128), UK)`, `user_id (UUID, FK)`, `request_path (VARCHAR(255))`, `response_code (INTEGER)`, `response_body (JSONB)`, `expires_at (TIMESTAMPTZ)`, `created_at (TIMESTAMPTZ)`.

---

## 16. REVIEWS AND RATINGS

Experience Stays employs a verified-stay review model. Guests may submit a review only after completing a reservation, and property hosts may author an official response.

### 16.1 Table: `reviews`
* **Module:** Social Proof & Reviews
* **Purpose:** Verified guest feedback evaluating completed accommodation stays.
* **Sensitive Data Classification:** `PUBLIC` (post-moderation).

| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK review identifier |
| `booking_id` | `UUID` | NO | None | FK -> `bookings(id)` ON DELETE RESTRICT (Unique) |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `guest_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `rating_overall` | `INTEGER` | NO | None | Overall stay evaluation (1 to 5 stars) |
| `rating_cleanliness`| `INTEGER` | NO | None | Cleanliness evaluation (1 to 5 stars) |
| `rating_accuracy` | `INTEGER` | NO | None | Listing description accuracy (1 to 5 stars) |
| `rating_communication`|`INTEGER`| NO | None | Host communication evaluation (1 to 5 stars) |
| `rating_location` | `INTEGER` | NO | None | Neighbourhood/location evaluation (1 to 5 stars) |
| `rating_value` | `INTEGER` | NO | None | Price-to-quality value evaluation (1 to 5 stars) |
| `comment` | `TEXT` | NO | None | Detailed textual review feedback |
| `status` | `VARCHAR(30)` | NO | `'PUBLISHED'` | `PUBLISHED`, `FLAGGED`, `HIDDEN_MODERATED` |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Review submission timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Last mutation timestamp |

* **Constraints & Business Rules:**
  * Primary Key: `pk_reviews PRIMARY KEY (id)`
  * Unique: `uq_reviews_booking UNIQUE (booking_id)`
  * Check: `chk_reviews_ratings CHECK (rating_overall BETWEEN 1 AND 5 AND rating_cleanliness BETWEEN 1 AND 5 AND rating_accuracy BETWEEN 1 AND 5 AND rating_communication BETWEEN 1 AND 5 AND rating_location BETWEEN 1 AND 5 AND rating_value BETWEEN 1 AND 5)`
  * **Verified Stay Verification:** Review submission is permitted **only** when the associated booking has transitioned to `COMPLETED` status and current timestamp is within 14 days of `check_out_date`.
  * Index: `idx_reviews_property` on `reviews(property_id, rating_overall DESC)` WHERE `status = 'PUBLISHED'`.

### 16.2 Table: `review_responses`
* **Module:** Social Proof & Reviews
* **Purpose:** Public host response to a published guest review.
* Columns: `id (UUID, PK)`, `review_id (UUID, FK -> reviews(id) ON DELETE CASCADE, UK)`, `host_user_id (UUID, FK -> users(id))`, `response_text (TEXT)`, `created_at (TIMESTAMPTZ)`.

---

## 17. MESSAGING AND BOOKING REQUEST SYSTEM

The platform's messaging system is structured around property enquiries, reservation support, and booking requests. It is not an arbitrary social chat tool; conversations are explicitly bound to property listings and booking workflows.

### 17.1 Table: `conversations` & `conversation_participants`
* **Module:** Communications Engine

#### Table: `conversations`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK conversation identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `booking_id` | `UUID` | YES | None | FK -> `bookings(id)` ON DELETE SET NULL |
| `guest_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `host_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `channel_type` | `VARCHAR(30)` | NO | `'PRE_BOOKING_ENQUIRY'`| `PRE_BOOKING_ENQUIRY`, `ACTIVE_RESERVATION`, `POST_STAY` |
| `last_message_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Timestamp of most recent message |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Thread creation |

* Constraints: `pk_conversations PRIMARY KEY (id)`, `uq_conversation_thread UNIQUE (property_id, guest_user_id, host_user_id, channel_type)`.
* Index: `idx_conversations_user_guest` on `conversations(guest_user_id, last_message_at DESC)`.
* Index: `idx_conversations_user_host` on `conversations(host_user_id, last_message_at DESC)`.

---

### 17.2 Table: `messages` & `message_attachments`
* **Module:** Communications Engine
* **Purpose:** Individual serialized conversational entries.

#### Table: `messages`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK message identifier |
| `conversation_id` | `UUID` | NO | None | FK -> `conversations(id)` ON DELETE CASCADE |
| `sender_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `content` | `TEXT` | NO | None | Sanitized message body |
| `is_read` | `BOOLEAN` | NO | `FALSE` | Recipient read status |
| `is_redacted` | `BOOLEAN` | NO | `FALSE` | Set to true if phone/email regex matched and masked |
| `read_at` | `TIMESTAMPTZ` | YES | None | Recipient read confirmation timestamp |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Message dispatch timestamp |

* Constraints: `pk_messages PRIMARY KEY (id)`.
* Index: `idx_messages_thread` on `messages(conversation_id, created_at ASC)`.

---

### 17.3 Table: `booking_requests`
* **Module:** Structured Enquiries & Requests
* **Purpose:** Handles formal pre-booking enquiries, early check-in requests, and host custom quotes.
* Columns: `id (UUID, PK)`, `conversation_id (UUID, FK)`, `property_id (UUID, FK)`, `requester_user_id (UUID, FK)`, `request_type (VARCHAR(50): DATES_ENQUIRY, EARLY_CHECKIN, DISCOUNT_OFFER, SPECIAL_AMENITY)`, `status (VARCHAR(30): PENDING, ACCEPTED, DECLINED, EXPIRED)`, `proposed_check_in (DATE)`, `proposed_check_out (DATE)`, `proposed_price_paise (BIGINT)`, `expires_at (TIMESTAMPTZ)`, `created_at (TIMESTAMPTZ)`.

---

## 18. NOTIFICATION MANAGEMENT

The notification module delivers multi-channel transactional notifications (in-app alerts, push notifications, SMS, WhatsApp) while maintaining loose coupling from external delivery vendors.

### 18.1 Table: `notifications` & `notification_preferences`
* **Module:** Notifications & Alerts

#### Table: `notifications`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK notification identifier |
| `user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE CASCADE |
| `title` | `VARCHAR(150)` | NO | None | Notification title headline |
| `message` | `TEXT` | NO | None | Notification body text |
| `event_type` | `VARCHAR(50)` | NO | None | `BOOKING_CONFIRMED`, `MESSAGE_RECEIVED`, `PAYOUT_PROCESSED`, `COHOST_INVITE` |
| `is_read` | `BOOLEAN` | NO | `FALSE` | In-app notification read state |
| `action_url` | `VARCHAR(255)` | YES | None | Deep-link for mobile app / web navigation |
| `metadata` | `JSONB` | YES | None | Contextual identifiers (e.g. `{"booking_id": "..."}`) |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Delivery timestamp |

* Constraints: `pk_notifications PRIMARY KEY (id)`.
* Index: `idx_notifications_user_unread` on `notifications(user_id, created_at DESC)` WHERE `is_read = FALSE`.

#### Table: `notification_preferences`
User-configured notification switches: `user_id (UUID, FK, UK)`, `email_bookings (BOOL, TRUE)`, `email_marketing (BOOL, FALSE)`, `sms_alerts (BOOL, TRUE)`, `whatsapp_updates (BOOL, TRUE)`, `push_messages (BOOL, TRUE)`.

---

## 19. GUEST TRIPS AND MAP DISCOVERY

### 19.1 Architectural Decision: Dedicated Table vs Virtual Query Projection
* **Architectural Evaluation:** Guests frequently view their "Trips" tab, categorized into *Upcoming*, *Completed*, and *Cancelled* stays.
* **Architecture Decision:** **Virtual Projection (View) Over Bookings.** A distinct `trips` table would duplicate all reservation dates, guest counts, and property references. A clean, optimized relational view (`v_guest_trips`) or application service query over `bookings JOIN properties JOIN property_addresses` eliminates data duplication while delivering high read performance via composite indexing on `bookings(guest_user_id, check_in_date)`.

### 19.2 Map Viewport Querying Strategy
Interactive map exploration submits bounding-box coordinates (`min_lat`, `max_lat`, `min_lng`, `max_lng`) to retrieve price markers.
* **Optimized Viewport Query Pattern:**
```sql
SELECT 
    p.id, 
    p.title, 
    p.base_price_paise, 
    p.rating_overall, 
    pa.latitude, 
    pa.longitude
FROM properties p
JOIN property_addresses pa ON pa.property_id = p.id
WHERE pa.latitude BETWEEN :min_lat AND :max_lat
  AND pa.longitude BETWEEN :min_lng AND :max_lng
  AND p.status = 'PUBLISHED'
  AND p.deleted_at IS NULL
LIMIT 100;
```
Supported by the composite index `idx_prop_address_coords ON property_addresses(latitude, longitude)`.

---

## 20. SEARCH AND FILTER SUPPORT

To deliver sub-50ms search response times across complex multi-attribute queries (location, dates, capacity, amenities, price bands, standout ratings), the database combines B-Tree composite indexing with PostgreSQL Full-Text Search.

### 20.1 Text Search: Trigram & tsvector GIN Indexing
A generated `tsvector` column on `properties` facilitates linguistic and typo-tolerant search across property titles, descriptions, and city names:

```sql
-- Add search vector column
ALTER TABLE properties
ADD COLUMN search_vector tsvector
GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'B')
) STORED;

-- Create GIN index for high-speed full-text queries
CREATE INDEX idx_properties_search_vector ON properties USING gin (search_vector);
```

### 20.2 Amenity & Attribute Filtering Strategy
Complex filtering (e.g. "Properties in North Goa with Private Pool, WiFi, and Parking under ₹10,000") is executed via relational set intersection across `property_amenity_assignments`:

```sql
SELECT p.id, p.title, p.base_price_paise
FROM properties p
JOIN property_addresses pa ON pa.property_id = p.id
JOIN cities c ON c.id = pa.city_id
WHERE c.slug = 'north-goa'
  AND p.base_price_paise <= 1000000 -- 10,000 INR in Paise
  AND p.max_guests >= 4
  AND p.status = 'PUBLISHED'
  AND p.deleted_at IS NULL
  AND p.id IN (
      SELECT property_id 
      FROM property_amenity_assignments paa
      JOIN amenities a ON a.id = paa.amenity_id
      WHERE a.name IN ('Private Pool', 'WiFi', 'Free Parking')
      GROUP BY property_id
      HAVING count(DISTINCT a.id) = 3
  );
```

---

## 21. SUPER ADMIN MANAGEMENT

Super Admin management entities govern operational oversight, platform integrity, risk management, and regulatory compliance. Administrative actions are segregated into dedicated tables with immutable audit trails.

### 21.1 Tables: `property_verifications`, `user_moderation_actions`, `platform_system_settings`
* **Module:** Super Admin Governance

#### Table: `property_verifications`
Tracks physical and documentation audits conducted by platform admins before listings transition to `PUBLISHED` or receive `SILVER` / `GOLD` ranking badges.
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK verification identifier |
| `property_id` | `UUID` | NO | None | FK -> `properties(id)` ON DELETE CASCADE |
| `admin_user_id` | `UUID` | NO | None | FK -> `users(id)` (Admin conducting review) |
| `verification_type`|`VARCHAR(50)` | NO | None | `DOCUMENT_CHECK`, `PHYSICAL_INSPECTION`, `VIDEO_VERIFICATION` |
| `status` | `VARCHAR(30)` | NO | `'PENDING'` | `PENDING`, `APPROVED`, `REJECTED`, `AMENDMENTS_REQUIRED` |
| `assigned_ranking` |`VARCHAR(20)` | YES | None | Assigned badge: `NORMAL`, `SILVER`, `GOLD` |
| `notes` | `TEXT` | YES | None | Administrative feedback or rejection rationale |
| `verified_at` | `TIMESTAMPTZ` | YES | None | Approval timestamp |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Record creation |

* Constraints: `pk_property_verifications PRIMARY KEY (id)`.

#### Table: `user_moderation_actions`
Records formal administrative interventions (suspensions, KYC rejections, fraud blocks, unbans).
* Columns: `id (UUID, PK)`, `target_user_id (UUID, FK -> users(id))`, `admin_user_id (UUID, FK -> users(id))`, `action_type (VARCHAR(50): SUSPEND, BAN, UNBAN, FLAG_FRAUD, FORCE_PASSWORD_RESET)`, `reason (TEXT)`, `expires_at (TIMESTAMPTZ)`, `created_at (TIMESTAMPTZ)`.

#### Table: `platform_system_settings`
Key-value store for global platform operational parameters.
* Columns: `id (UUID, PK)`, `key (VARCHAR(100), UK)`, `value (JSONB)`, `description (VARCHAR(255))`, `updated_by_user_id (UUID, FK)`, `updated_at (TIMESTAMPTZ)`.
* Examples: `platform_commission_rate` (0.10), `otp_ttl_seconds` (120), `max_advance_booking_days` (365).

---

## 22. AUDIT LOGGING AND ACTIVITY TRACKING

To comply with the Indian Information Technology Act, CERT-In directions, and DPDP Act 2023, the platform logs administrative, security, and financial events in immutable, append-only tables.

### 22.1 Table: `admin_audit_logs` & `security_events_log`
* **Module:** Compliance & Auditing

#### Table: `admin_audit_logs`
| Column Name | PostgreSQL Data Type | Nullable | Default Value | Description |
|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK log identifier |
| `admin_user_id` | `UUID` | NO | None | FK -> `users(id)` ON DELETE RESTRICT |
| `action` | `VARCHAR(100)` | NO | None | Executed operation (e.g. `USER_BANNED`, `PAYOUT_OVERRIDE`) |
| `entity_type` | `VARCHAR(50)` | NO | None | Target entity (e.g., `USER`, `PROPERTY`, `PAYMENT`) |
| `entity_id` | `UUID` | NO | None | Target entity UUID |
| `diff_snapshot` | `JSONB` | YES | None | Pre- and post-mutation state changes (`before`, `after`) |
| `ip_address` | `VARCHAR(45)` | NO | None | Originating IP address of admin |
| `user_agent` | `VARCHAR(512)` | YES | None | Admin browser user-agent |
| `created_at` | `TIMESTAMPTZ` | NO | `CURRENT_TIMESTAMP` | Immutable event timestamp |

* Constraints: `pk_admin_audit_logs PRIMARY KEY (id)`.
* **Zero PII/Secret Invariant:** `diff_snapshot` MUST NOT record plaintext passwords, OTPs, full PANs, or credit card numbers. Sensitive values must be replaced by `[REDACTED]`.
* Index: `idx_admin_audit_target` on `admin_audit_logs(entity_type, entity_id, created_at DESC)`.

#### Table: `security_events_log`
Captures security-relevant incidents: `AUTH_FAILURE`, `RATE_LIMIT_EXCEEDED`, `IDOR_VIOLATION_ATTEMPT`, `SQLI_PATTERN_DETECTED`.
* Columns: `id (UUID, PK)`, `event_type (VARCHAR(50))`, `severity (VARCHAR(20): LOW, MEDIUM, HIGH, CRITICAL)`, `ip_address (VARCHAR(45))`, `user_id (UUID, FK, YES)`, `details (JSONB)`, `created_at (TIMESTAMPTZ)`.
* Retention: Guaranteed 180-day retention to satisfy mandatory CERT-In reporting rules.

---

## 23. PRIMARY KEYS, FOREIGN KEYS AND CONSTRAINTS

### 23.1 Primary Key Architecture: UUIDv7 vs UUIDv4
* **Standard:** All tables utilize **UUID** primary keys with default random generation (`gen_random_uuid()`).
* **Performance Rationale:** Random UUIDv4 values can induce B-tree index fragmentation at massive write scales. Experience Stays implements time-ordered **UUIDv7** (or sequential UUIDs) via PostgreSQL extensions for high-insertion tables (`bookings`, `messages`, `audit_logs`), ensuring monotonic index clustering and optimal cache utilization.

### 23.2 Foreign Key Cascading Strategy
* **`ON DELETE RESTRICT` (Default for Business Integrity):** Applied to all foundational entities. A user cannot be hard-deleted if they have associated bookings, reviews, or financial transactions.
* **`ON DELETE CASCADE` (Strictly for Child Extensions):** Permitted only on tightly-coupled parent-child ownership structures:
  * Deleting a `property` cascades to `property_images`, `property_details`, `property_rules`, and `property_amenity_assignments`.
  * Deleting a `wishlist` cascades to `wishlist_items`.
  * Deleting a `conversation` cascades to `messages`.
* **`ON DELETE SET NULL` (Context Preservation):** Applied where child records must survive parent detachment:
  * Deleting an optional co-host or assigning admin nullifies foreign keys while preserving the target record.

---

## 24. DATA TYPES AND STORAGE RULES

### 24.1 Precise PostgreSQL Type Selection
| Domain | Permitted Type | Strictly Forbidden | Rationale |
|---|---|---|---|
| Monetary Values | `BIGINT` (integer Paise) | `FLOAT`, `REAL`, `DOUBLE PRECISION` | IEEE-754 floating point numbers cause fractional rounding errors in accounting |
| Primary Keys | `UUID` | `SERIAL`, `BIGSERIAL`, `INT` | Sequential integers are vulnerable to enumeration and IDOR attacks |
| Timestamps | `TIMESTAMPTZ` (UTC) | `TIMESTAMP` (without timezone) | Timestamps without timezone produce ambiguous offsets across daylight saving/zones |
| Calendar Dates | `DATE` | `VARCHAR`, `INTEGER` | Enforces ISO 8601 validity and enables native PostgreSQL date arithmetic |
| Ratings | `NUMERIC(3,2)` | `FLOAT` | Enforces exact precision for averages (e.g. 4.85) |
| Short Identifiers | `VARCHAR(n)` | `CHAR(n)` | Fixed-width `CHAR` creates wasteful trailing whitespace padding |
| Textual Content | `TEXT` | `VARCHAR(255)` for long text | Unbounded, efficient storage for variable long content |

### 24.2 JSONB Storage Guardrails
* **Permitted Use Cases:** Unstructured gateway webhook payloads (`payment_webhook_events.payload`), user notification toggles (`notification_preferences`), and audit diffs (`admin_audit_logs.diff_snapshot`).
* **Prohibited Use Cases:** Primary business entities, booking dates, pricing figures, co-host permissions, and amenity lists MUST NEVER be stored in JSONB.

---

## 25. INDEXING AND QUERY OPTIMIZATION

### 25.1 Index Inventory & Index Types
1. **B-Tree Indexes:** Deployed on all foreign keys, unique constraint columns, and sorting predicates (`created_at DESC`, `last_message_at DESC`).
2. **Partial Indexes:** Used to index only active or unconsumed rows, dramatically shrinking index sizes:
   * `CREATE INDEX idx_users_active ON users(id) WHERE deleted_at IS NULL;`
   * `CREATE INDEX idx_notifications_unread ON notifications(user_id) WHERE is_read = FALSE;`
   * `CREATE INDEX idx_properties_published ON properties(id) WHERE status = 'PUBLISHED' AND deleted_at IS NULL;`
3. **Composite B-Tree Indexes:** Column order is optimized for equality checks followed by range filters:
   * `CREATE INDEX idx_bookings_prop_dates ON bookings(property_id, check_in_date, check_out_date);`
4. **GiST Indexes (Spatial & Exclusion):**
   * Double-booking exclusion: `EXCLUDE USING gist (property_id WITH =, stay_daterange WITH &&)`
   * Coordinate earthdistance: `CREATE INDEX idx_prop_earth ON property_addresses USING gist (ll_to_earth(latitude, longitude));`
5. **GIN Indexes (Full-Text Search):**
   * Property title & description search: `CREATE INDEX idx_prop_fts ON properties USING gin (search_vector);`

---

## 26. NORMALIZATION AND DATA INTEGRITY

### 26.1 Normalization Audit (1NF to 3NF)
* All entities satisfy 3NF. No transitive dependencies exist in core operational tables.
* Amenity mappings are fully normalized through `amenities` and `property_amenity_assignments` rather than comma-separated lists or JSON arrays.
* Geographical entities are cleanly tiered (`countries` -> `states` -> `cities` -> `neighbourhoods`), preventing duplicated text strings across property records.

### 26.2 Justified Denormalizations
* `properties.rating_overall` and `properties.total_reviews_count`: Stored directly on `properties` to allow immediate sorting and filtering on the Explore and Search pages without invoking multi-million row table joins on `reviews`. Updated atomically via database triggers or transaction service hooks upon review publication.

---

## 27. TIMESTAMPS, SOFT DELETE AND DATA LIFECYCLE

### 27.1 Standard Auditing Columns
All core domain tables contain:
* `created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP`
* `updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP` (maintained via automated database triggers `BEFORE UPDATE`).

### 27.2 Soft Deletion Policy
* **Entities Subject to Soft Deletion (`deleted_at`):** `users`, `properties`, `services`.
* **Entities Never Deleted (Permanent Historical Records):** `bookings`, `booking_price_snapshots`, `payments`, `refunds`, `host_payouts`, `financial_transactions_ledger`, `admin_audit_logs`. Under the Companies Act and Indian tax regulations, financial ledger records must be preserved for a minimum of 7 years.
* **Privacy Erasure (DPDP Act 2023):** When a user exercises their right to data erasure, the `users` row is marked with `deleted_at`, and personal identifiers (`phone`, `email`, `first_name`, `last_name`, `avatar_url`) are overwritten with cryptographic anonymized tokens, while financial and booking entries retain their immutable historical numeric references.

---

## 28. TRANSACTIONS AND CONCURRENCY

### 28.1 Transaction Boundaries & Isolation Levels
* **Standard Queries:** Default PostgreSQL `READ COMMITTED` isolation level with MVCC.
* **Booking & Financial Mutations:** Executed strictly within atomic transactions (`BEGIN ... COMMIT`).
* **Isolation Level for Reservation Processing:** `REPEATABLE READ` or `SERIALIZABLE` utilized during quote confirmation to eliminate non-repeatable reads and phantom rows.

### 28.2 Race Condition & Deadlock Prevention
1. **Explicit Row-Level Locking:** During manual booking acceptances or calendar block updates:
   ```sql
   SELECT id, status, base_price_paise 
   FROM properties 
   WHERE id = :property_id 
   FOR UPDATE;
   ```
2. **Deterministic Lock Ordering:** To eliminate database deadlocks, batch operations modifying multiple entities always acquire row locks in deterministic ascending order of primary key UUID (`ORDER BY id ASC`).
3. **Idempotency Verification:** Financial mutations verify the `idempotency_keys` table prior to executing payment captures or refunds.

---

## 29. DATABASE SECURITY

Experience Stays implements a defense-in-depth security perimeter around the PostgreSQL relational database, adhering strictly to the standards documented in [SECURITY_GUIDELINES.md](file:///d:/experiencestays/SECURITY_GUIDELINES.md).

### 29.1 Role & Access Separation: Least Privilege
* **Application Runtime Role (`exp_app_user`):** Granted strictly DML permissions (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) on application tables. Has zero DDL privileges (`CREATE`, `ALTER`, `DROP`, `TRUNCATE` are denied).
* **Migration Role (`exp_migration_user`):** Used exclusively by CI/CD deployment pipelines to execute Prisma migrations. Isolated from runtime application containers.
* **Superuser / DBA Access:** Direct connection via `postgres` superuser is prohibited over public networks. Access is permitted only through SSH bastion tunnels with MFA and public-key authentication.

### 29.2 Column-Level Encryption & PII Protection
* **In-Flight Encryption:** Mandatory TLS 1.3 encryption for all client-to-database connections (`sslmode=require`).
* **At-Rest Storage Encryption:** Underlying Hostinger VPS storage volume encrypted using LUKS/dm-crypt (AES-256-XTS).
* **Column-Level Application Encryption (AES-256-GCM):** Highly sensitive host tax records and banking details (`host_profiles.pan_encrypted`, `host_profiles.bank_account_number_encrypted`) are encrypted by the NestJS application layer using an isolated KMS key prior to database insertion. The database engine never holds raw plaintext banking numbers.

---

## 30. MIGRATION MANAGEMENT

Schema evolutions are managed as code through Prisma ORM migrations, ensuring deterministic, reproducible deployments across environments.

### 30.1 Migration Standards & Workflow
1. **Immutable Migration History:** Every schema mutation generates a versioned SQL file inside `prisma/migrations/<timestamp>_<migration_name>/migration.sql`.
2. **Expand-and-Contract (Zero-Downtime):** Breaking changes (column renames, column deletions, type changes) MUST be executed across multiple phased releases:
   * *Phase 1 (Expand):* Add new column as nullable; dual-write in application code.
   * *Phase 2 (Migrate):* Backfill historical data in batch background scripts.
   * *Phase 3 (Switch):* Direct application reads to the new column.
   * *Phase 4 (Contract):* Deprecate and drop the old column in a subsequent release.
3. **Prohibition of Direct DDL:** Running untracked `ALTER TABLE` or `DROP TABLE` commands directly in production is strictly prohibited.

---

## 31. SEED DATA AND TEST DATA

### 31.1 Master Reference Data (Production Seed)
The following tables are pre-populated during initial deployment with authoritative reference records:
* `roles`: `GUEST`, `HOST`, `CO_HOST`, `SUPER_ADMIN`.
* `permissions`: Granular functional capability codes.
* `role_permissions`: Default system permission mappings.
* `property_categories`: `Villas`, `Apartments`, `Homestays`, `Cottages`, `Farmhouses`, `Boutique Stays`.
* `property_types`: `Entire Home`, `Private Room`, `Shared Room`.
* `amenities`: Standard master catalog (WiFi, Kitchen, Air Conditioning, Washing Machine, Private Pool, Free Parking, Dedicated Workspace, TV, EV Charger).
* `countries`, `states`, `cities`: Official Indian geographical registry (Rajasthan: Jaipur, Jodhpur, Udaipur; Goa: North Goa, South Goa; Maharashtra: Mumbai, Pune; Delhi NCR: Noida, Gurgaon; Uttarakhand: Rishikesh).

### 31.2 Test Data Isolation
* Dummy, mocking, or testing data MUST NEVER be inserted into the production database. Test suites run against ephemeral Docker-based PostgreSQL test instances seeded by isolated factory scripts (`prisma/seed.test.ts`).

---

## 32. PERFORMANCE AND SCALABILITY

### 32.1 Connection Pooling Architecture
* **PgBouncer Integration:** NestJS applications connect to PostgreSQL via PgBouncer running in **transaction pooling** mode. This eliminates the CPU overhead of spawning backend PostgreSQL processes and permits 5,000+ client connections to share a pool of 50 physical database worker connections.
* **Prepared Statement Handling:** Since transaction pooling closes connections between transactions, Prisma is configured with prepared statement workarounds (`pgbouncer=true` in connection URI).

### 32.2 Pagination Standards
* **Cursor-Based Pagination (Mandatory for Infinite Feeds):** High-volume feeds (Messages, Explore Properties, Review Lists) utilize cursor-based pagination (`WHERE id < :cursor_id ORDER BY id DESC LIMIT 20`), avoiding the high latency of large `OFFSET` scans.
* **Offset Pagination:** Permitted only for low-volume administrative data tables.

### 32.3 Table Partitioning Strategy (Growth Preparedness)
Tables projected to exceed 50 million rows (`financial_transactions_ledger`, `admin_audit_logs`, `user_activity_logs`) are designed for native PostgreSQL range partitioning by year-month (`PARTITION BY RANGE (created_at)`).

---

## 33. BACKUP AND RECOVERY

### 33.1 Backup Policies & RTO/RPO
* **Recovery Point Objective (RPO):** Maximum 1 hour of data loss.
* **Recovery Time Objective (RTO):** Maximum 2 hours to full restoration of service.
* **Automated Daily Logical Backups:** Full `pg_dump` executed nightly at 02:00 UTC, encrypted via AES-256, and synchronized to remote offsite object storage (Cloudflare R2).
* **Continuous WAL Archiving:** Write-Ahead Logs (WAL) continuously streamed off-server to facilitate Point-in-Time Recovery (PITR) to any arbitrary second within the last 7 days.
* **Monthly Restoration Drills:** Backups are restored into an isolated staging environment on the 1st of every month to verify checksum integrity and validate restoration scripts.

---

## 34. TABLE INVENTORY

The complete relational schema for Experience Stays comprises 42 primary tables organized across 16 functional modules:

| Table Name | Module | Primary Key | Description |
|---|---|---|---|
| `users` | User Identity | UUID | Core human user accounts & authentication |
| `user_profiles` | User Management | UUID | Personal profile metadata & contact details |
| `roles` | RBAC | UUID | System roles (Guest, Host, Co-Host, Admin) |
| `permissions` | RBAC | UUID | Granular system capabilities |
| `role_permissions` | RBAC | UUID | Junction mapping roles to permissions |
| `user_roles` | RBAC | UUID | Junction mapping users to assigned roles |
| `user_sessions` | Authentication | UUID | Refresh tokens & active device sessions |
| `otp_verifications` | Authentication | UUID | SMS OTP tracking & rate limits |
| `user_activity_logs` | Audit & Security | UUID | User authentication & security activity |
| `host_profiles` | Host Management | UUID | Owner onboarding, PAN & bank credentials |
| `property_cohosts` | Co-Host Management | UUID | Association between property & co-host |
| `cohost_permissions` | Co-Host Management | UUID | Granular property-specific co-host grants |
| `cohost_invitations` | Co-Host Management | UUID | Host invitations to prospective co-hosts |
| `properties` | Property Inventory | UUID | Core accommodation listings & status |
| `property_details` | Property Inventory | UUID | Check-in rules, min/max nights, fees |
| `property_images` | Media Management | UUID | Ordered high-res property photo gallery |
| `property_categories` | Catalog Master | UUID | Listing theme categories (Villas, etc.) |
| `property_types` | Catalog Master | UUID | Structure types (Entire Home, Room) |
| `amenities` | Catalog Master | UUID | Master catalog of amenities |
| `property_amenity_assignments`| Catalog Master | UUID | Junction mapping properties to amenities |
| `property_rules` | Property Inventory | UUID | House rules and guest restrictions |
| `property_cancellation_policies`| Policy Master | UUID | Cancellation policy tiers & refund rules |
| `countries` | Geography | UUID | Sovereign states registry |
| `states` | Geography | UUID | Sub-national state/province registry |
| `cities` | Geography | UUID | Urban hubs & explore destinations |
| `neighbourhoods` | Geography | UUID | Local sub-districts & neighborhoods |
| `property_addresses` | Geography | UUID | Exact coordinates & street addresses |
| `service_categories` | Services | UUID | Categories for experiential services |
| `services` | Services | UUID | Experiential service listings |
| `recently_viewed_items` | Discovery | UUID | Personal guest browsing history |
| `curated_collections` | Discovery | UUID | Editorial explore showcase carousels |
| `curated_collection_items` | Discovery | UUID | Items assigned to curated collections |
| `wishlists` | Wishlists | UUID | User-curated property collections |
| `wishlist_items` | Wishlists | UUID | Properties saved to wishlists |
| `bookings` | Booking Engine | UUID | Core accommodation reservation contracts |
| `booking_price_snapshots` | Financial Audit | UUID | Authoritative point-in-time quote breakdown |
| `booking_guests` | Booking Engine | UUID | Registered occupants per booking |
| `booking_status_history` | Booking Engine | UUID | State transition audit log |
| `property_availability_blocks`| Calendar | UUID | Blocked and reserved calendar dates |
| `property_pricing_rules` | Dynamic Pricing | UUID | Custom seasonal & holiday nightly rates |
| `payments` | Payments | UUID | Guest financial charges & gateway orders |
| `payment_attempts` | Payments | UUID | Transaction attempt telemetry |
| `refunds` | Payments | UUID | Reversals and guest refund records |
| `host_payouts` | Payouts | UUID | Check-out date host bank disbursements |
| `financial_transactions_ledger`| Accounting | UUID | Double-entry financial audit journal |
| `payment_webhook_events` | Payments | UUID | Idempotent webhook event journal |
| `idempotency_keys` | API Integrity | UUID | Replay attack & duplicate prevention |
| `reviews` | Reviews | UUID | Verified stay ratings and reviews |
| `review_responses` | Reviews | UUID | Public host responses to reviews |
| `conversations` | Messaging | UUID | Property & booking conversation threads |
| `messages` | Messaging | UUID | Chat messages with contact redaction |
| `booking_requests` | Messaging | UUID | Formal pre-booking date/price requests |
| `notifications` | Notifications | UUID | Multi-channel user notifications |
| `notification_preferences` | Notifications | UUID | Notification channel subscription toggles |
| `property_verifications` | Admin Moderation | UUID | Admin physical & legal verification logs |
| `user_moderation_actions` | Admin Moderation | UUID | Administrative user suspensions & bans |
| `platform_system_settings` | Administration | UUID | Global system parameters & settings |
| `admin_audit_logs` | Compliance | UUID | Immutable administrative action trace |
| `security_events_log` | Security | UUID | 180-day security event monitoring log |

---

## 35. FUTURE MARKETPLACE EXPANSION

While the current schema strictly implements Vertical 1 (Short-Stay Marketplace & PMS), its relational structure provides seamless architectural hooks for future ecosystem expansion without breaking existing contracts.

### 35.1 Vertical 2: OTA / Channel Manager Extensibility
* **Future Inventory Mapping:** A future `channel_manager_mappings` table can bind `properties.id` to remote channel identifiers (`airbnb_listing_id`, `booking_com_hotel_id`).
* **External Reservation Ingestion:** The `bookings` table already incorporates `booking_reference` and can accept an optional `channel_source` column (defaulting to `EXPERIENCE_STAYS`, expandable to `AIRBNB`, `BOOKING_COM`).
* **Two-Way Rate & Availability Sync:** The existing `property_availability_blocks` table can absorb external blocked dates flagged as `channel_source = 'AIRBNB'`.

### 35.2 Vertical 3: Long-Term Rental Marketplace Extensibility
* **Lease Contract Model:** The mandatory statutory minimum of 11 months for long-term rentals can be accommodated by introducing a dedicated `rental_agreements` module without altering short-stay `bookings`.
* **Monthly Recurring Billing:** The `payments` and `financial_transactions_ledger` tables natively support recurring monthly debit entries linked to long-term tenancy contracts.
* **Security Deposit Escrow:** Host profile banking and payout ledgers already accommodate escrow hold states (`host_payouts.status = 'ON_HOLD'`), allowing long-term security deposit handling.

---

## 36. TABLE-WISE BUSINESS RULES

### 36.1 Bookings Module
* **Rule BR-B01 (Date Chronology):** `check_in_date` must be strictly earlier than `check_out_date`.
* **Rule BR-B02 (Duration Bounds):** Stay duration must be between 1 night and 30 nights.
* **Rule BR-B03 (Exclusion Guarantee):** Confirmed reservations cannot overlap on the same property (`excl_booking_no_overlap` constraint).
* **Rule BR-B04 (Price Immutability):** Once confirmed, a booking's financial values reside permanently in `booking_price_snapshots` and are never altered by subsequent changes to property base rates.

### 36.2 Payments & Escrow Module
* **Rule BR-P01 (Authoritative Quotation):** Payment amounts are calculated strictly server-side; client-submitted price totals are rejected.
* **Rule BR-P02 (Integer Currency):** All amounts are recorded as integer Paise in `BIGINT`.
* **Rule BR-P03 (Payout Release Date):** Host payouts are scheduled for release on the guest's **check-out date** (`scheduled_payout_date = check_out_date`).
* **Rule BR-P04 (Dispute Escrow Hold):** Any active guest dispute or property damage claim logged prior to payout execution automatically locks the payout status to `ON_HOLD`.

### 36.3 Host & Co-Host Module
* **Rule BR-H01 (Financial Isolation):** Co-hosts can never be granted permissions to view host bank accounts, PAN credentials, or payout disbursement histories.
* **Rule BR-H02 (Immediate Revocation):** Revoking a co-host assignment instantly invalidates their capability to accept bookings or message guests for that property.

### 36.4 Reviews Module
* **Rule BR-R01 (Verified Stay Prerequisite):** Reviews can be submitted only for bookings in `COMPLETED` status.
* **Rule BR-R02 (Review Window Limit):** Reviews must be submitted within 14 days of check-out; after 14 days, the review window permanently closes.

---

## 37. DATABASE CHANGE MANAGEMENT

1. **Schema Inspection First:** Prior to creating or modifying any database entity, developers and AI agents must inspect the existing schema and verify foreign key dependencies.
2. **Deterministic Migrations:** All schema changes must be codified into Prisma migrations and tested against a shadow database before submission.
3. **No Breaking Modifications:** Renaming columns, dropping tables, or tightening constraints on populated tables must follow the phased expand-and-contract pattern.
4. **Documentation Synchronization:** Any modification to table columns, indexes, or constraints must immediately be reflected in this `Database_Schema.md` file.

---

## 38. AI AGENT SPECIFIC DATABASE RULES

These 20 mandatory rules govern all autonomous AI coding agents (Antigravity, Cursor, Windsurf) working on Experience Stays:

1. **Mandatory Schema Reading:** You MUST read `Database_Schema.md` before generating any SQL queries, Prisma models, or backend repository methods.
2. **Zero Duplicate Tables:** NEVER recreate existing tables, schemas, or junction mappings.
3. **Zero Floating-Point Currency:** NEVER use `FLOAT`, `REAL`, or `DOUBLE PRECISION` for monetary amounts. Always use `BIGINT` representing integer Paise.
4. **Zero Plaintext Passwords or OTPs:** Passwords must use Argon2id; OTPs must be salted and hashed via HMAC-SHA256.
5. **No Direct Production DDL:** NEVER run raw `DROP TABLE`, `ALTER TABLE`, or `TRUNCATE` outside of verified Prisma migration scripts.
6. **Preserve Historical Accounting:** NEVER delete or mutate records in `booking_price_snapshots`, `payments`, `refunds`, or `financial_transactions_ledger`.
7. **Respect Co-Host Security Boundaries:** NEVER generate API routes or queries that expose host banking credentials, PAN, or payouts to Co-Hosts.
8. **Double-Booking Protection:** Always respect the `EXCLUDE USING gist` constraint and wrap booking reservations in atomic database transactions.
9. **No Speculative Future Tables:** DO NOT generate speculative tables for Channel Manager (OTA) or Long-Term Rentals in the current implementation scope.
10. **Enforce Soft Deletion:** When implementing user, property, or service deletion, always update `deleted_at` rather than executing `DELETE FROM`.
11. **Strict Foreign Key Cascades:** Do not add `CASCADE DELETE` to bookings, payments, or properties. Use `RESTRICT`.
12. **Parameterized Queries Only:** Never interpolate strings into raw SQL queries; always use Prisma parameterized queries or Prisma Client types.
13. **Mandatory UTC Timestamps:** Store all timestamps as `TIMESTAMPTZ` in UTC.
14. **Check Constraints Everywhere:** Always declare database-level `CHECK` constraints for status enums, ratings ranges (1-5), and date chronology.
15. **Query Optimization:** Include proper index hints and verify query plans (`EXPLAIN ANALYZE`) for complex multi-attribute explore queries.
16. **No JSONB Relational Anti-Patterns:** Do not collapse normalized relationships (amenities, permissions, pricing schedules) into JSONB blobs.
17. **Cursor Pagination by Default:** Always use cursor-based pagination for high-volume list endpoints.
18. **Idempotency Enforcement:** Ensure payment processing and reservation requests verify idempotency keys.
19. **Sync Schema Documentation:** Whenever a migration is created or modified, update this `Database_Schema.md` document in the same commit.
20. **Stop and Clarify on Ambiguity:** When a database relational ambiguity arises, pause and ask for human clarification rather than making unverified assumptions.

---

## 39. DATABASE QUALITY ASSURANCE CHECKLIST

- [x] All 42 current-scope tables fully documented with purpose and module.
- [x] Primary keys defined as UUID with `gen_random_uuid()` across all tables.
- [x] Foreign keys explicitly mapped with target tables and referential delete behaviors.
- [x] Double-booking prevention enforced via PostgreSQL kernel `btree_gist` exclusion constraints.
- [x] Monetary values strictly typed as integer Paise in `BIGINT`.
- [x] Sensitive host financial credentials (PAN, bank accounts) encrypted via AES-256-GCM.
- [x] Co-host permissions granularly scoped with hardcoded exclusion from financial data.
- [x] Normalized 4-tier geographical hierarchy (countries -> states -> cities -> neighbourhoods).
- [x] Spatial indexing implemented using coordinates and `earthdistance` GiST indexes.
- [x] Dedicated experiential services module designed without polymorphic table sprawl.
- [x] Reusable explore and discovery architecture implemented via indexed attributes and curated collections.
- [x] Historical booking pricing immutably preserved in `booking_price_snapshots`.
- [x] Multi-attribute property search supported via `tsvector` GIN and composite B-tree indexes.
- [x] Escrow payout schedule enforced for release on guest check-out date.
- [x] 180-day security event logging guaranteed for CERT-In compliance.
- [x] Zero-downtime expand-and-contract migration strategy documented.
- [x] Comprehensive table inventory matches all documented entities.
- [x] Clear architectural boundaries maintained between current short-stay scope and future verticals.

---

## 40. DOCUMENT STRUCTURE AND QUALITY

This document represents the definitive, production-grade database architecture and relational schema specification for **Experience Stays**. It establishes complete structural, integrity, security, and performance standards for all engineering contributors and AI coding agents.

**Document Authority:** Senior Database Architect & PostgreSQL Database Design Specialist  
**Enforcement Level:** Mandatory & Strictly Enforceable Across All Workspaces
