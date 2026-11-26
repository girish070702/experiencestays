# EXPERIENCE STAYS — PHASE-WISE SCOPE & PHASE 1 DETAILED DELIVERABLES

**Document Name:** Experience Stays Phase-Wise Scope & Phase 1 Deliverable Specification  
**File Identifier:** docs/forclient/Experience_Stays_Phase_1_Scope.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Milestone:** Initial App Deployment (Version v1.1.1) on 04 December 2026  
**Target Audience:** Client Leadership, Project Managers, Full-Stack Engineers, QA Leads  
**Prepared On:** 26 November 2026  
**Final Handover Target:** 26 January 2027  

---

## 1. EXECUTIVE SUMMARY: "KIS PHASE ME KITNA KAAM"

In response to the client's direct requirement for clear phase-wise demarcation, this document specifies the exact functional deliverables for each phase of the **Experience Stays** platform, with an exhaustive deep-dive into **Phase 1 (26 November – 04 December 2026)**.

### Master Phase Summary Table

| Phase | Duration & Dates | Core Features & Deliverables | Milestone Output |
|---|---|---|---|
| **Phase 1 (Active Scope)** | **26 Nov – 04 Dec 2026**<br>(~8 working days) | • Authentication & Security Core (3 Roles: Guest, Host, Admin)<br>• Database Schema & Backend API setup for initial app deployment<br>• Host Onboarding Form & Query Application System<br>• Super Admin Review, Approval & Rejection Workflow<br>• Host Profile Dashboard with authenticated login<br>• Host Initial Property Listing creation (Title, photos, price)<br>• Guest Profile creation & Initial Property browsing<br>• Guest Booking Inquiry / Reservation Request to Host | **Version v1.1.1 Live Deployment**<br>(04 Dec 2026)<br>Google Play Store Bundle Submission |
| **Phase 2** | **05 Dec – 22 Dec 2026**<br>(~18–20 days) | • Guest Full Discovery (Dynamic search, Google Maps, rich filters)<br>• Live Availability Calendar & server-side quote engine<br>• Razorpay Payment Gateway integration (UPI, cards, NetBanking)<br>• Guest "My Trips" dashboard & verified booking confirmation tickets<br>• Guest Cancellation & refund policy calculation matrix | **Guest Marketplace Live**<br>Complete Guest Checkout Journey |
| **Phase 3** | **23 Dec 2026 – 10 Jan 2027**<br>(~20 days) | • Host Master Calendar (FullCalendar multi-unit blackout & dynamic pricing)<br>• Granular Co-Host delegation with 100% financial data isolation<br>• Super Admin Listing Verification, Disputes & Commission Controls<br>• Host Payout Ledger with Section 194-O TDS & GST reporting | **Management Suite Live**<br>Multi-Unit Inventory Operations |
| **Phase 4** | **11 Jan – 26 Jan 2027**<br>(~15 days) | • End-to-end regression testing across Guest, Host, Co-Host & Admin<br>• Concurrency race-condition testing & payment webhook idempotency<br>• Production deployment documentation & access transfer<br>• Client Handover on 26 Jan 2027 (Refinements through 01 Feb 2027) | **Final Client Handover**<br>Production Sign-off & Maintenance |

---

## 2. PHASE 1 DETAILED BREAKDOWN (26 NOV – 04 DEC 2026)

Phase 1 focuses on establishing the core architecture, the Host acquisition and verification funnel, and enabling the first end-to-end property discovery and booking inquiry loop between Guests and Hosts.

### Part 1A: Core Foundation & Host Onboarding (26, 27, 28 November 2026)

#### 1. Authentication & Security Engine
* **Multi-Role Identity Setup:** 3 foundational roles configured in the database and API:
  - `Guest` (Traveler searching and inquiring about stays).
  - `Host` (Property owner/manager listing accommodation).
  - `Super Admin` (Platform operator reviewing hosts and listings).
* **Secure Authentication:**
  - Phone / OTP verification (MSG91 DLT SendOTP integration with local developer fallback).
  - Email & password authentication with **Argon2id** password hashing.
  - Dual-token session security: 15-minute Bearer JWT Access Token + 7-day Rotating Refresh Token.

#### 2. Database Schema & Backend Architecture
* **PostgreSQL 16 & Prisma ORM:** Production schema deployed for initial mobile and web deployment.
* **NestJS 10.3 REST API:** Global prefix `/api/v1`, standardized response envelopes (`{ success, statusCode, message, data, meta }`), and global Class-Validator DTO pipes.
* **Extensions Active:** `pgcrypto` for UUID generation and `btree_gist` for future calendar concurrency.

#### 3. Host Onboarding Form & Inquiry Application System
* Prospective hosts visit `/become-a-host` and complete the structured application:
  - Host contact details (Full Name, Phone, Email, City).
  - Property preliminary information (Property Name, Stay Type: Villa / Apartment / Homestay).
  - Location address, total bedroom count, expected pricing range.
  - Custom onboarding query notes.
* Submission transitions to `PENDING_REVIEW` status in the database.

#### 4. Super Admin Review, Approval & Rejection Engine
* Super Admin accesses the administrative review portal (`/admin/host-applications`).
* Admin views complete applicant profiles and property queries.
* **Approval Flow:** Admin clicks "Approve Host" ➔ Host role is activated ➔ Host receives onboarding approval confirmation.
* **Rejection Flow:** Admin clicks "Reject" with mandatory reason notes ➔ Application status updated to `REJECTED`.

#### 5. Host Profile & Operational Dashboard
* Approved Hosts log in to their dedicated portal (`/host/dashboard`).
* Hosts can view account status, manage personal profiles, and access listing tools.

---

### Part 1B: Property Listing, Guest Experience & Booking Inquiry (30 Nov, 02, 03, 04 December 2026)

#### 1. Host Initial Property Listing Creation
* Approved Hosts can create initial-level listings on their dashboard:
  - Basic Details: Property Title, Subtitle, Category (Private Villa, Serviced Apartment, Heritage Homestay).
  - Room & Guest Capacity: Max guests, bedroom count, bathroom count.
  - Location: Address, City, State, Pin Code.
  - Basic Amenities: Wi-Fi, Air Conditioning, Power Backup, Private Pool, Kitchen, Parking.
  - Photos: Multi-image upload and gallery display.
  - Pricing: Base nightly price in Indian Rupees (stored as integer Paise in `BIGINT`).
  - Status Toggle: `DRAFT` or `PUBLISHED`.

#### 2. Guest Profile Creation & Account Management
* Guests can sign up, log in, and manage their profile (Name, Avatar, Phone, Email).

#### 3. Guest Property Discovery & Detail View
* Guests can browse all initial-level properties published by approved hosts on the public feed.
* **Property Detail Page:**
  - High-resolution photo gallery.
  - Room specifications and verified host badge.
  - List of available amenities.
  - Transparent nightly pricing display.

#### 4. Initial-Level Booking Inquiry System
* Guest selects check-in date, check-out date, and guest count.
* Guest submits a structured **Booking Inquiry / Reservation Request** directly to the host.
* Host dashboard immediately displays the incoming booking inquiry with guest parameters, requested dates, and contact capability.

---

### Milestone: Initial App Deployment (Version v1.1.1) on 04 December 2026

* **Cloud Deployment:** Frontend and Backend deployed to the live staging/production VPS environment.
* **Android / Google Play Build:** App bundle (`.aab` / `.apk`) compiled and prepared for Google Play Developer Console upload.
* **Demonstrated User Journey on 04 Dec:**
  1. *Host applies via Onboarding Form.*
  2. *Super Admin reviews and approves Host.*
  3. *Host logs in and publishes a Villa listing.*
  4. *Guest creates profile and discovers the Villa.*
  5. *Guest sends a Booking Inquiry to the Host.*
  6. *Host receives inquiry in dashboard!*

---

## 3. PLAY STORE SUBMISSION & REVIEW POLICY TIMELINE

To ensure clear client expectations regarding Google Play Store availability:

```
[04 Dec 2026: v1.1.1 Deployed]
       │
       ▼
[05 Dec – 18 Dec 2026: Closed Testing & Policy Compliance (14 Days)]
       │
       ▼
[18 Dec – 21 Dec 2026: Google Play Store Review (~3 to 7 Days)]
       │
       ▼
[~ 21–22 Dec 2026: Target Live Public Availability on Play Store]
```

* **Important Note:** On **04 December 2026**, the app is fully functional and deployed live on server for client testing and Google Play upload. Google's statutory review and policy compliance testing typically takes **~14–18 days** before open public listing on the store.

---

## 4. CLIENT ACTION ITEMS & PREREQUISITES

To ensure zero delays in the 04 December 2026 deployment:
1. **Google Play Console Access:** Provide Administrator or Release Manager access to the client Google Play Developer Account by **02 December 2026**.
2. **Brand Assets:** Provide high-resolution official App Icon (512x512 PNG), Splash Screen logo, and store listing copy by **01 December 2026**.
3. **Host Onboarding Questions:** Confirm any specialized custom fields for the Host inquiry form by **27 November 2026**.
4. **Onboarding Review Sign-off:** Review Part 1A Host Onboarding on **28 November 2026** to clear path for Part 1B property listings.

---

## 5. CRITICAL PROJECT CONDITION & RESOURCE DEPENDENCY (IMPORTANT NOTE)

> ### ⚠️ MANDATORY PREREQUISITE FOR TIMELINE ADHERENCE
> **Ye stated delivery timeline (Phase 1 Deployment: 04 December 2026 & Final Handover: 26 January 2027) tabhi successfully achieve ho payega jab pura development time sirf aur sirf Experience Stays project ko hi milega.**

1. **Single Dedicated Developer:** Currently, iss project ke development ke liye sirf **1 single developer (Girish Goswami)** dedicated hai. Ek hi developer simultaneously 2 ya 3 alag-alag projects run nahi kar sakta.
2. **No Context Switching / Outside Interruptions:** Agar development cycle ke dauraan Experience Stays ke alawa other projects ke updates, bug fixes, ya new feature requests aate rahe aur developer ka time divide hua, toh **Experience Stays ka timeline aage extend (postpone) ho sakta hai**.
3. **Timeline Guarantee Condition:** Phase 1 ka **04 December 2026 (v1.1.1 Deployment)** milestone 100% committed hai provided developer ka focus exclusively Experience Stays par uninterrupted rahe.

