# EXPERIENCE STAYS — PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Document Name:** Comprehensive Product Requirements Document for Experience Stays  
**File Identifier:** PRD.md  
**Product Version:** 1.0.0 (Phase 1 Baseline & Multi-Vertical Vision)  
**Document Status:** DRAFT FOR CLIENT APPROVAL  
**Domain:** Hospitality, Short-Stay Marketplace, Property Management, Channel Management & Long-Term Rentals  
**Target Market:** India (Primary Launch) with Global Architectural Readiness  
**Target Currency:** Indian Rupee (INR / ₹) with Paise-level Integer Ledger Modeling  

---

## TABLE OF CONTENTS

1. [Document Control and Version History](#1-document-control-and-version-history)
2. [Executive Summary](#2-executive-summary)
3. [Product Vision](#3-product-vision)
4. [Business Model and Three Vertical Overview](#4-business-model-and-three-vertical-overview)
5. [Current Scope and Out of Scope](#5-current-scope-and-out-of-scope)
6. [Product Goals and Success Metrics](#6-product-goals-and-success-metrics)
7. [Target Users and Personas](#7-target-users-and-personas)
8. [Roles and Permission Boundaries](#8-roles-and-permission-boundaries)
9. [Guest App Requirements](#9-guest-app-requirements)
10. [Host Panel Requirements](#10-host-panel-requirements)
11. [Co-Host Panel Requirements](#11-co-host-panel-requirements)
12. [Super Admin and Operations Requirements](#12-super-admin-and-operations-requirements)
13. [Experiences and Services Marketplace](#13-experiences-and-services-marketplace)
14. [End-to-End User Workflows](#14-end-to-end-user-workflows)
15. [Booking and Reservation Lifecycle](#15-booking-and-reservation-lifecycle)
16. [Search, Explore, Maps and Filters](#16-search-explore-maps-and-filters)
17. [Pricing, Fees, Taxes and Financial Rules](#17-pricing-fees-taxes-and-financial-rules)
18. [Payments, Refunds and Payouts](#18-payments-refunds-and-payouts)
19. [Cancellation, Changes and Disputes](#19-cancellation-changes-and-disputes)
20. [Owner Subscription and Entitlements](#20-owner-subscription-and-entitlements)
21. [Reviews, Ratings and Trust Signals](#21-reviews-ratings-and-trust-signals)
22. [Messaging and Notifications](#22-messaging-and-notifications)
23. [Trust, Safety, Privacy and Compliance](#23-trust-safety-privacy-and-compliance)
24. [Business Domain and Entity Inventory](#24-business-domain-and-entity-inventory)
25. [Business Rules Catalogue](#25-business-rules-catalogue)
26. [Functional Requirements Catalogue](#26-functional-requirements-catalogue)
27. [Non-Functional Requirements](#27-non-functional-requirements)
28. [Edge Cases and Failure Scenarios](#28-edge-cases-and-failure-scenarios)
29. [Acceptance Criteria and QA Scenarios](#29-acceptance-criteria-and-qa-scenarios)
30. [Admin, Support and Finance Operations](#30-admin-support-and-finance-operations)
31. [Phase 1 Development Scope](#31-phase-1-development-scope)
32. [Phase 2 — OTA / Channel Manager Future Scope](#32-phase-2--ota--channel-manager-future-scope)
33. [Phase 3 — Long-Term Rental Future Scope](#33-phase-3--long-term-rental-future-scope)
34. [Shared Capabilities and Expansion Strategy](#34-shared-capabilities-and-expansion-strategy)
35. [Open Questions and Decision Register](#35-open-questions-and-decision-register)
36. [Dependencies, Risks and Launch Gates](#36-dependencies-risks-and-launch-gates)
37. [Glossary](#37-glossary)
38. [Research Methodology and References](#38-research-methodology-and-references)

---

## 1. DOCUMENT CONTROL AND VERSION HISTORY

### 1.1 Document Identification
* **Document Title:** Product Requirements Document — Experience Stays Hospitality Ecosystem
* **Document Owner:** Principal Product Management & Business Architecture Team
* **Target Audience:** Engineering Leads, Software Developers, Quality Assurance Engineers, Business Analysts, Legal & Tax Advisors, Operations Leads, and Executive Stakeholders.
* **Review Cycle:** Bi-weekly during Phase 1 specification; milestone-driven upon feature releases.

### 1.2 Version History
| Version | Date | Primary Author | Status | Summary of Major Changes |
| :--- | :--- | :--- | :--- | :--- |
| **v0.1.0** | 2026-10-15 | Senior Product Manager | ARCHIVED | Initial conceptual discovery and benchmark mapping against Airbnb ecosystem. |
| **v0.5.0** | 2026-11-02 | Principal Business Analyst | ARCHIVED | Integration of client core requirements (10% commission, checkout-date payout, 11-month lease). |
| **v0.9.0** | 2026-11-18 | Marketplace Domain Specialist | ARCHIVED | Expansion of Indian regulatory compliance (DPDP, GST, TDS Section 194-O) and Co-host RBAC. |
| **v1.0.0** | 2026-11-23 | Principal PM & Documentation Team | CURRENT | Complete, authoritative, developer-ready specification across all 38 sections. Explicit phase demarcation established between Phase 1 (Short-Stay Marketplace) and Future Phases (OTA & Long-Term Rentals). |

### 1.3 Document Approval Register
| Stakeholder Role | Function / Representation | Approval Status | Sign-off Date |
| :--- | :--- | :--- | :--- |
| **Client Executive Sponsor** | Strategic Product Direction & Commercials | APPROVED DIRECTION | Pending Final Sign-off |
| **Head of Product** | Functional Scope, User Journeys, Acceptance | APPROVED BASELINE | 2026-11-23 |
| **Lead Technical Architect** | Technical Feasibility & Non-Functional Alignment | PENDING ARCHITECTURE REVIEW | To be scheduled |
| **Finance & Tax Counsel** | Commission Base, GST/TDS Treatment, Payout Escrow | PENDING LEGAL/TAX OPINION | In Review |
| **Legal & Privacy Officer** | DPDP Act 2023, Guest Consent, Tenancy Compliance | PENDING LEGAL VALIDATION | In Review |

### 1.4 Terminology & Decision Conventions
Throughout this document, every requirement, rule, and business concept is assigned a definitive status tag:
* **[APPROVED]**: Finalized business rule confirmed by client leadership and product stakeholders. Must be implemented as specified.
* **[APPROVED DIRECTION]**: Strategic direction confirmed, while specific operational or technical sub-parameters remain subject to validation.
* **[PROPOSED]**: Professional product recommendation designed to close operational gaps; pending client formal ratification.
* **[PENDING]**: Explicitly open business question or legal/tax item requiring input from authorized subject matter experts before code completion.
* **[FUTURE]**: Architectural vision or capability belonging strictly to Phase 2 (OTA/Channel Manager) or Phase 3 (Long-Term Rentals). Strictly out-of-scope for Phase 1 development.

---

## 2. EXECUTIVE SUMMARY

Experience Stays is conceived as an integrated hospitality, accommodation, property management, and travel-services ecosystem tailored specifically for the rapidly growing Indian market while adhering to global marketplace engineering standards.

The product addresses three systemic deficiencies in the current accommodation landscape:
1. **The Short-Stay Dilemma in India:** Existing global platforms frequently impose high take-rates (15–20% combined fees), enforce rigid check-in date payout schedules that create operational friction, and lack localized trust vectors (such as strict Indian identity verification, domestic tax withholding compliance, and dedicated regional experiences).
2. **Channel Fragmentation for Property Owners:** Independent villa owners, boutique homestay hosts, and multi-unit operators struggle to synchronize availability, rates, and bookings across disconnected Online Travel Agencies (OTAs) like MakeMyTrip, Agoda, Booking.com, and Airbnb, leading to costly double-bookings.
3. **The Friction of Long-Term Rentals:** The residential leasing sector remains plagued by offline paperwork, opaque brokerage, arbitrary security deposit disputes, and informal leases failing to meet the legal standards of the Model Tenancy Act (specifically the standard 11-month lease threshold).

To resolve these challenges without succumbing to scope bloat, the product lifecycle is strategically structured into three distinct verticals:
* **Vertical 1 (Phase 1 — Current Scope):** Short-Stay Marketplace & Property Management System. A consumer-grade discovery and booking platform coupled with an operations-grade host and co-host management suite, governed by the Experience Stays Super Admin.
* **Vertical 2 (Phase 2 — Future Scope):** OTA / Channel Manager for multi-channel two-way rate and inventory distribution.
* **Vertical 3 (Phase 3 — Future Scope):** Long-Term Rental Marketplace governed by a mandatory 11-month minimum tenancy rule.

**Critical Phase 1 Commercial & Operational Guardrails:**
* **Commission Rate:** 10% platform commission on total booking amount [APPROVED DIRECTION; taxable base pending confirmation].
* **Payout Schedule:** Host payouts are systematically held in trust and automatically **initiated on the guest checkout date** [APPROVED], ensuring stay fulfillment and mitigating guest dispute exposure.
* **Financial Integrity:** Transparent, immutable line-item calculation showing "Guest Paid" and "You Earn" with dedicated ledgering for GST, Section 194-O TDS withholding, and platform fees.
* **Trust & Governance:** Double-blind 14-day review model, rigorous role-based access control (RBAC) for delegated co-hosts, and an enterprise Super Admin back-office with dual-authorization financial safety controls.

---

## 3. PRODUCT VISION

### 3.1 Long-Term Product North Star
The long-term vision of Experience Stays is to become India's definitive, unified property-tech and hospitality operating system. Whether a traveler seeks an exclusive private villa for a weekend getaway in Jaipur, a corporate nomad requires a premium serviced apartment in Gurugram, a boutique hotelier needs to distribute rooms across global travel channels, or a family requires an 11-month residential lease in Bengaluru, Experience Stays delivers an intuitive, secure, and compliant digital experience.

### 3.2 Airbnb Ecosystem Benchmarking & Indian Localization
To establish an industry-leading user experience, Experience Stays systematically benchmarks best-in-class product patterns from Airbnb while introducing essential architectural adaptations for the Indian market:

| Benchmark Dimension | Airbnb Product Pattern | Experience Stays Architectural Adaptation | Rationale & Commercial Advantage |
| :--- | :--- | :--- | :--- |
| **Discovery Paradigm** | Dynamic feed, categorical browsing, instant map-pins across broad geographies. | **Hierarchical Discovery:** City-level marker/cluster initially -> City Landing Page -> Expanded local map with individual property price markers. | Optimizes data consumption, prevents map pin clutter in dense Indian metropolitan zones, and aligns with city-first travel intent. |
| **Host Payout Timing** | Payout initiated ~24 hours after guest scheduled check-in. | **Checkout-Date Payout Initiation:** Automated initiation strictly on property-local checkout date [APPROVED]. | Protects guest funds against early cancellations, mid-stay property defects, and safety violations; complies with domestic merchant escrow expectations. |
| **Taxation & Withholding** | Varies by jurisdiction; IRS 1099/DAC7 models. | **Indian Tax Architecture:** Integrated Section 194-O TDS (0.1% / 1%), Section 9(5) e-commerce GST operator liability, and GST on commission. | Guarantees compliance with Indian tax authorities, preventing tax notices for both the platform and individual property owners. |
| **Identity Verification** | Government ID upload + biometric selfie matching. | **India-Centric Trust Framework:** Aadhaar Offline XML / DigiLocker verification, PAN verification for hosts, and foreign guest Form C support. | Mitigates local tenant fraud, satisfies municipal guest register mandates, and accelerates legitimate host onboarding. |
| **Team Management** | Airbnb Co-Host Network & permission sets. | **Granular Property-Scoped RBAC:** Multi-level co-hosting with strict separation of financial credentials and property ownership rights. | Enables professional property managers to run daily operations without gaining visibility into the owner's private bank accounts or tax records. |
| **Ancillary Offerings** | Airbnb Experiences (curated activities). | **Integrated Services Marketplace:** Discovery of local tours, verified photographers, makeup artists, and event services alongside stays. | Taps into India's destination wedding, pre-wedding shoot, and celebration travel economy. |

---

## 4. BUSINESS MODEL AND THREE VERTICAL OVERVIEW

The Experience Stays architecture defines clear domain boundaries across three distinct commercial verticals. While sharing common underlying services (identity, authentication, messaging, notifications, and ledgering), each vertical operates under independent business logic.

```
+--------------------------------------------------------------------------------------------------+
|                                    EXPERIENCE STAYS ECOSYSTEM                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | VERTICAL 1: SHORT-STAY MARKETPLACE & PROPERTY MANAGEMENT SYSTEM (PHASE 1 - ACTIVE SCOPE) |   |
|   | - Duration: 1 to 30 nights (Short-Term Stays)                                            |   |
|   | - Commercial Model: 10% Platform Commission [APPROVED DIRECTION] + Host Subscriptions    |   |
|   | - Payout Trigger: Automated initiation on Checkout Date [APPROVED]                      |   |
|   | - Surfaces: Guest Mobile/Web App, Host Portal, Co-Host Portal, Super Admin Back-Office   |   |
|   +------------------------------------------------------------------------------------------+   |
|                                                                                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | VERTICAL 2: OTA / CHANNEL MANAGER (PHASE 2 - FUTURE SCOPE)                               |   |
|   | - Function: Two-way inventory, rate, and reservation sync with external OTAs             |   |
|   | - Channels: Airbnb, Booking.com, Agoda, MakeMyTrip (Subject to API access & contracts)   |   |
|   | - Commercial Model: Monthly SaaS subscription per channel/unit [FUTURE]                  |   |
|   +------------------------------------------------------------------------------------------+   |
|                                                                                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | VERTICAL 3: LONG-TERM RENTAL MARKETPLACE (PHASE 3 - FUTURE SCOPE)                        |   |
|   | - Duration: Strict minimum of 11 Months [APPROVED]                                       |   |
|   | - Commercial Model: Landlord listing fee / Tenant lease facilitation fee [PENDING]      |   |
|   | - Capabilities: Tenant screening, digital lease agreements, monthly rent collection     |   |
|   +------------------------------------------------------------------------------------------+   |
|                                                                                                  |
|   ========================================================================================       |
|                               SHARED ENTERPRISE PLATFORM CAPABILITIES                            |
|   Identity (Auth/KYC) | Messaging | Notifications | Ledger & Financial Auditing | Security/DPDP  |
|   ========================================================================================       |
+--------------------------------------------------------------------------------------------------+
```

### 4.1 Vertical 1: Short-Stay Marketplace & Property Management System (Active Scope)
* **Domain Purpose:** Facilitates frictionless discovery, booking, and end-to-end management of verified short-term accommodations (villas, apartments, homestays, cottages, boutique resort rooms).
* **Booking Paradigm:** Supports both **Instant Booking** (immediate payment and confirmation) and **Request to Book** (host has a 24-hour SLA to review guest profile and accept/decline).
* **Financial Model:**
  * **Commission:** Platform retains a 10% fee on the booking total [APPROVED DIRECTION].
  * **Taxation:** Withholding of Section 194-O Income Tax TDS and assessment of GST on commission fees.
  * **Host Subscriptions:** Tiered monthly/annual listing subscriptions and extra-property add-on packs to list active properties on the marketplace [APPROVED CONFIGURABILITY].
* **Operational Cycle:** Guest books -> Funds held securely in escrow -> Check-in verified -> Payout triggered automatically on Checkout Date -> Two-way double-blind reviews.

### 4.2 Vertical 2: OTA / Channel Manager (Future Scope — Phase 2)
* **Domain Purpose:** Centralized distribution engine enabling property owners to syndicate their inventory across multiple Online Travel Agencies (OTAs) from a single master calendar.
* **Target Channels:** Airbnb, Booking.com, Agoda, MakeMyTrip, and Expedia.
* **Sync Primitives:**
  * Two-way availability synchronization (closing dates across all channels upon a booking).
  * Centralized dynamic rate push (updating nightly prices across connected OTAs).
  * Reservation ingestion (pulling external bookings into the unified host calendar).
* **Strategic Caveat:** API access to major OTAs is subject to formal partnership agreements, security audits, and minimum inventory thresholds. Basic iCal synchronization will serve as the transitional fallback where direct REST/XML APIs are unavailable.

### 4.3 Vertical 3: Long-Term Rental Marketplace (Future Scope — Phase 3)
* **Domain Purpose:** Digital residential leasing platform connecting prospective tenants with verified landlords for extended residential leases.
* **Inviolable Business Rule (BR-08):** **Mandatory 11-Month Minimum Term [APPROVED].** The platform will strictly prohibit rental inquiries or agreements with a lease duration under 11 months, reflecting standard Indian residential lease practice and distinguishing it legally and operationally from short-term hospitality.
* **Capabilities:** Tenant identity verification, background screening, digital 11-month lease generation, biometric/Aadhaar e-Sign, security deposit escrow handling, and recurring monthly rent invoicing.

---

## 5. CURRENT SCOPE AND OUT OF SCOPE

### 5.1 In-Scope for Current Phase (Phase 1 Baseline)
The active development phase is restricted exclusively to Vertical 1 (Short-Stay Marketplace & PMS) and its foundational administration:
1. **Guest Application (Responsive Web & Native-Ready Interfaces):**
   * Feed discovery, categorical browsing, dynamic horizontal carousels.
   * Search, multi-criteria filtering, city-level cluster map transitioning to property-level price marker map.
   * Property Detail Page (PDP), photo gallery, transparent pricing display, amenity audit.
   * Reservation funnel: Instant Booking and Request-to-Book workflows.
   * Server-validated checkout, payment gateway integration, instant booking vouchers.
   * Wishlists and saved collections with cross-device synchronization.
   * Trips hub: Upcoming, Current, Past, and Cancelled reservation management.
   * Contextual messaging and structured stay request system (discounts, early check-in, late checkout).
   * User profile, privacy controls, identity verification submission.
2. **Host Operations Portal:**
   * Host onboarding, KYC verification submission, bank account registration.
   * Multi-level property hierarchy (Owner -> Property -> Floor -> Unit -> Listing).
   * Inventory calendar management, manual date blocking, pricing rules.
   * Dynamic rate configuration (base rate, weekend rates, seasonal overrides, extra guest/pet charges).
   * Booking request management (accept, decline, pre-approve).
   * Check-in/check-out operational management.
   * Host finance dashboard: "Guest Paid" vs "You Earn" transparent breakdown.
   * Co-host invitation and granular permission assignment.
   * Subscription plan purchase and quota tracking.
3. **Co-Host Delegated Portal:**
   * Role-based delegated access for property management tasks.
   * Property-scoped action execution (messaging, calendar blocks, check-in assistance).
   * Strict security boundaries (zero visibility into host banking, payouts, or ownership titles).
4. **Super Admin & Operations Back-Office:**
   * Central platform dashboard (GMV, active listings, dispute queues, payout volumes).
   * User lifecycle and staff RBAC management.
   * Listing verification and moderation engine (document inspection, approval/rejection).
   * Booking and dispute resolution management.
   * Financial administration: Payout release queue, payout holds, dual-authorization refunds.
   * System taxonomy configuration (amenities, categories, subscription packages).
   * Immutable audit logging of all administrative and financial overrides.
5. **Services & Local Experiences (Core Framework):**
   * Provider onboarding and service listing discovery within the Explore feed.

### 5.2 Out of Scope for Phase 1 (Strictly Prohibited from Current Development)
The following capabilities are explicitly deferred to future phases:
* **OTA Channel Management:** No external API connectors, no iCal import/export engine, no multi-channel rate parity distribution.
* **Long-Term Residential Leases:** No 11-month lease authoring, no landlord-tenant legal workflows, no recurring rent collection.
* **Hardware Integrations:** No direct integration with physical smart locks, IoT energy sensors, or on-premise PBX systems.
* **Flights & Inter-City Transit:** No airline, bus, or rail booking aggregation.
* **Closed-Loop Platform Wallet:** The platform will not operate an unregulated proprietary stored-value wallet. All transactions flow through licensed RBI-regulated payment aggregators.

---

## 6. PRODUCT GOALS AND SUCCESS METRICS

### 6.1 Primary Business Objectives
1. **Launch Velocity:** Deliver a production-grade, bug-free short-stay marketplace in the Indian market within the designated development timeframe.
2. **Operational Trust:** Achieve near-zero inventory discrepancies and maintain 100% financial reconciliation between guest charges, platform commissions, tax withholding, and host disbursements.
3. **Ecosystem Scalability:** Establish a modular domain architecture that allows seamless activation of the Channel Manager (Phase 2) and Long-Term Rentals (Phase 3) without refactoring the core platform.

### 6.2 Key Performance Indicators (KPIs) & OKRs
| Metric Category | Key Performance Indicator (KPI) | Target Benchmark (Year 1) | Measurement Frequency |
| :--- | :--- | :--- | :--- |
| **Marketplace Liquidity** | Search-to-Booking Conversion Rate | >= 2.8% on mobile and web | Weekly |
| **Host Quality & Supply** | Verified Active Listings on Platform | >= 2,500 across 12 launch cities | Monthly |
| **Financial Reliability** | Payout Initiation Accuracy on Checkout Date | 99.95% initiated without manual intervention | Daily batch audit |
| **Financial Reconciliation** | Ledger Discrepancy (Paise-level variance) | Exactly ₹0.00 variance | Continuous reconciliation |
| **Operational Efficiency** | Average Host Response Time for Inquiries | < 60 minutes for top-tier hosts | Weekly |
| **Trust & Safety** | Booking Dispute Escalation Rate | < 0.8% of total completed reservations | Monthly |
| **User Satisfaction** | Net Promoter Score (NPS) — Guest / Host | Guest NPS >= 65; Host NPS >= 60 | Quarterly |
| **Platform Integrity** | Double-Booking Incident Rate | Exactly 0.00% for exclusive inventory | Real-time monitoring |

---

## 7. TARGET USERS AND PERSONAS

To ensure user-centric product workflows, Experience Stays defines six distinct target personas representing primary and internal operational actors.

### 7.1 Guest Personas
* **Persona A: Rohan & Priya (Weekend Leisure Seekers)**
  * **Demographics:** Age 28 & 30, Urban IT Professionals, based in Gurugram, India.
  * **Behavioral Traits:** Frequent spontaneous weekend travelers (Delhi NCR to Jaipur, Rishikesh, or Udaipur). Tech-savvy, heavy smartphone users.
  * **Needs & Pain Points:** Need transparent pricing without surprise checkout fees. Require accurate property photos, reliable Wi-Fi, private parking, and clear self-check-in instructions. Frustrated by hosts who cancel last minute or listings that misrepresent villa exclusivity.
* **Persona B: Sunita Mehra (Multi-Generational Family Organizer)**
  * **Demographics:** Age 48, Homemaker & Family Lead, Mumbai, India.
  * **Behavioral Traits:** Plans bi-annual family vacations (8–12 guests, including elderly parents and children) to Goa or Himachal Pradesh.
  * **Needs & Pain Points:** Prioritizes entire-villa privacy, verified hygiene standards, child-safe spaces, pet-friendly grounds, and a fully equipped kitchen. Demands flexible cancellation policies and direct, responsive communication with the host.

### 7.2 Host Personas
* **Persona C: Vikram Singhania (Independent Villa Owner)**
  * **Demographics:** Age 52, Real Estate Investor & Homestay Owner, Alibaug / Lonavala.
  * **Behavioral Traits:** Owns two luxury 4-bedroom holiday villas. Operates a demanding primary business; treats homestays as a premium yield asset.
  * **Needs & Pain Points:** Wants reliable, high-intent guests who respect property rules. Demands prompt, automated payouts on the day of checkout without manual payment chasing. Needs to delegate daily operational duties (guest greeting, cleaning coordination) to a trusted local manager without exposing personal tax or bank credentials.
* **Persona D: Ananya Sen (Boutique Multi-Unit Property Operator)**
  * **Demographics:** Age 36, Hospitality Entrepreneur, North Goa.
  * **Behavioral Traits:** Manages a cluster of 8 independent heritage cottages under a unified property brand.
  * **Needs & Pain Points:** Requires centralized multi-unit calendar management, seasonal surge pricing rules, and transparent platform commission tracking. Eager for future OTA synchronization to eliminate manual cross-platform calendar blocking.

### 7.3 Co-Host Persona
* **Persona E: Rahul Deshmukh (Professional Local Co-Host & Operations Manager)**
  * **Demographics:** Age 31, Hospitality Professional, Lonavala, India.
  * **Behavioral Traits:** Manages day-to-day guest operations for 6 absentee villa owners across the region.
  * **Needs & Pain Points:** Needs a dedicated, mobile-optimized operational portal. Must be able to adjust check-in/out times, message guests, coordinate housekeepers, and block maintenance dates without having access to the property owners' financial statements, PAN details, or bank accounts.

### 7.4 Internal Operations Persona
* **Persona F: Neha Sharma (Experience Stays Trust & Safety Specialist)**
  * **Demographics:** Age 27, Senior Trust & Safety Analyst, Experience Stays Operations Hub.
  * **Behavioral Traits:** Investigates listing fraud, reviews identity submissions, arbitrates guest-host damage disputes, and monitors high-value refund queues.
  * **Needs & Pain Points:** Requires unified administrative visibility into booking timelines, audit logs, raw communication transcripts, and dual-authorization mechanisms for releasing held funds.

---

## 8. ROLES AND PERMISSION BOUNDARIES

Experience Stays implements a strict, enterprise-grade Role-Based Access Control (RBAC) model. The system enforces zero-trust permission boundaries across external customers and internal staff.

```
+--------------------------------------------------------------------------------------------------+
|                                    ROLE HIERARCHY & BOUNDARIES                                   |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   +--------------------------+                         +-------------------------------------+   |
|   |        GUEST APP         |                         |             HOST PORTAL             |   |
|   | - Discover & Search      |                         | - Property Hierarchy Owner          |   |
|   | - Book & Pay             |                         | - Master Calendar & Pricing         |   |
|   | - Message Host           |                         | - Bank Account & KYC Authority      |   |
|   | - Review Stays           |                         | - Delegate Co-Hosts                 |   |
|   +--------------------------+                         +-------------------------------------+   |
|                                                                           |                      |
|                                                                           v (Delegated Scope)    |
|                                                        +-------------------------------------+   |
|                                                        |            CO-HOST PORTAL           |   |
|                                                        | - Property-Scoped Access Only       |   |
|                                                        | - Guest Operations & Messaging      |   |
|                                                        | - ZERO Banking/Payout Visibility    |   |
|                                                        | - NO Property Deletion Authority    |   |
|                                                        +-------------------------------------+   |
|                                                                                                  |
|   ========================================================================================       |
|                               SUPER ADMIN & INTERNAL OPERATIONS SUITE                            |
|   [Super Admin] -> [Trust & Safety] | [Finance Ops] | [Verification] | [Support Specialists]     |
|   ========================================================================================       |
+--------------------------------------------------------------------------------------------------+
```

### 8.1 Primary Customer Roles
1. **GUEST:**
   * **Role Overview:** End-consumer who browses, saves, books, and experiences short-term accommodations and local services.
   * **Core Objectives:** Discover verified properties, execute secure payments, receive transparent booking receipts, access self-check-in guides, communicate with hosts, and submit post-checkout reviews.
   * **Permitted Actions:** Search inventory; filter properties; add to wishlists; initiate Instant Bookings; submit Requests to Book; submit structured stay requests (discounts, early check-in, late checkout); pay via gateway; view past/current trips; cancel bookings subject to policy; submit two-way reviews.
   * **Restricted Actions:** Cannot create listings; cannot access host management portals; cannot view unconfirmed guest personal contact details; cannot bypass payment gateway.
2. **HOST (PROPERTY OWNER / PRIMARY LISTING OPERATOR):**
   * **Role Overview:** Legal property owner or authorized prime lessee holding contractual authority to list accommodations.
   * **Core Objectives:** Monetize real estate inventory; manage listing content; configure availability and pricing rate plans; evaluate booking requests; coordinate on-ground hospitality; receive automated net earnings on checkout date.
   * **Permitted Actions:** Register verified host profile; submit PAN/bank details; create and publish properties/units (subject to admin verification); configure base, weekend, and seasonal rates; block/unblock calendar dates; accept/decline booking requests; invite co-hosts with granular permissions; view comprehensive "Guest Paid" and "You Earn" financial breakdowns; purchase listing subscriptions.
   * **Restricted Actions:** Cannot modify a confirmed reservation's pricing or dates unilaterally without guest agreement; cannot bypass platform commission; cannot access other hosts' listings or financials.
3. **CO-HOST (DELEGATED PROPERTY MANAGER):**
   * **Role Overview:** Authorized individual appointed by the primary Host to manage specific operational tasks for designated properties.
   * **Core Objectives:** Facilitate smooth guest check-ins, resolve maintenance inquiries, maintain calendar accuracy, and respond promptly to guest messages.
   * **Permitted Actions:** View assigned properties; manage assigned unit calendars; respond to guest messages; adjust check-in/checkout instructions; coordinate cleaning and key handovers; create operational notes.
   * **Absolute Restrictions [SECURITY GUARDRAIL]:** Co-hosts have **ZERO** access to the primary Host's bank accounts, payout profiles, tax identifiers (PAN/GSTIN), subscription billing records, or ownership documents. Co-hosts cannot delete a property, transfer ownership, or invite additional co-hosts unless explicitly granted elevated administrative privileges by the owner.

### 8.2 Internal Administrative & Operational Sub-Roles
Under the overarching **SUPER ADMIN** entity, the system defines granular, least-privilege internal staff roles to maintain auditability and data privacy:
1. **Verification Team (Listing & Identity Specialists):**
   * *Permissions:* Read-only access to host KYC documents, government IDs, utility bills, and property title deeds. Authority to mark verification steps as Approved, Rejected, or Request Corrections. Zero access to payment gateway payout triggers.
2. **Customer Support Team (Tier 1 & Tier 2 Specialists):**
   * *Permissions:* View guest and host public profiles, reservation histories, policy snapshots, and message threads. Authority to mediate guest-host inquiries and issue cancellation adjustments up to pre-authorized financial thresholds (e.g., maximum refund ₹5,000 without supervisory approval).
3. **Finance & Settlement Operations Team:**
   * *Permissions:* Full visibility into platform gross transaction volume, commission accruals, GST liability ledgers, TDS Section 194-O withholdings, and gateway settlement batches. Authority to inspect payout hold queues, resolve bank UTR exceptions, and review payout retries. **Dual-Authorization Rule:** Any manual payout release or refund exceeding ₹25,000 requires two distinct authorized finance signatures (Maker-Checker model).
4. **Risk, Trust & Safety Team:**
   * *Permissions:* Access to automated fraud detection flags, suspicious account alerts, payment chargeback notifications, and listing abuse reports. Authority to immediately suspend high-risk listings or freeze compromised user accounts pending investigation.
5. **Content & Moderation Team:**
   * *Permissions:* Review reported user reviews, listing descriptions, and public message attachments. Authority to quarantine content violating community standards (hate speech, abusive language, off-platform payment solicitations).
6. **SUPER ADMIN (SYSTEM EXECUTIVE ROLE):**
   * *Permissions:* Unrestricted supervisory access across all platform modules, global configuration settings (commission rates, subscription fee tiers), role assignments, and system audit logs. All actions taken by Super Admin are immutably logged with actor ID, IP address, timestamp, and justification reason code.

---

## 9. GUEST APP REQUIREMENTS

The Guest App represents the consumer discovery and transaction surface, engineered for mobile-first responsiveness, high visual fidelity, and absolute transactional clarity.

### 9.1 Explore (Home / Discovery Feed)
The Explore screen serves as the dynamic discovery gateway, delivering a vertically stacked feed composed of intelligent horizontal property carousels.

```
+--------------------------------------------------------------------------------------------------+
|                                      EXPLORE DISCOVERY FEED                                      |
+--------------------------------------------------------------------------------------------------+
|  [ Search Where / Dates / Guests Bar ]                                                           |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|  SECTION: Recently Viewed                                                                        |
|  +----------------+  +----------------+  +----------------+  +----------------+  +------------+  |
|  | [Img] ₹8,500/nt|  | [Img] ₹4,200/nt|  | [Img] ₹12,000/n|  | [Img] ₹6,100/nt|  |  SEE ALL   |  |
|  | Jaipur Villa   |  | Udaipur Studio |  | Goa Luxury Pad |  | Rishikesh Camp |  |  (12 More) |  |
|  | ★ 4.92 (GuestF)|  | ★ 4.85         |  | ★ 4.98 (GuestF)|  | ★ 4.75         |  |            |  |
|  +----------------+  +----------------+  +----------------+  +----------------+  +------------+  |
|                                                                                                  |
|  SECTION: Popular Homes in Jaipur                                                                |
|  +----------------+  +----------------+  +----------------+  +----------------+  +------------+  |
|  | [Img] ₹9,000/nt|  | [Img] ₹5,500/nt|  | [Img] ₹15,000/n|  | [Img] ₹7,800/nt|  |  SEE ALL   |  |
|  | C-Scheme Haveli|  | Amer Courtyard |  | Civil Lines Pad|  | Kukas Farm     |  |  (24 More) |  |
|  +----------------+  +----------------+  +----------------+  +----------------+  +------------+  |
|                                                                                                  |
|  SECTION: Available in Gurugram This Weekend (Dynamic Inventory Feed)                           |
|  [ Horizontal Scrollable Carousel ... ]                                                          |
|                                                                                                  |
|  SECTION: Explore Verified Local Experiences & Services                                         |
|  [ Heritage Walking Tours | Professional Photoshoots | Gourmet Chefs ]                           |
+--------------------------------------------------------------------------------------------------+
```

* **Dynamic Carousel Feed Engine:**
  * The vertical feed dynamically generates curated horizontal carousels based on guest geolocation, historical search context, temporal signals (e.g., "Available This Weekend"), and seasonal campaigns.
  * *Standard Horizontal Carousel Mechanics:* Each carousel renders 2 to 3 property cards in immediate viewport view on standard mobile viewports, displaying 6 to 7 total property cards before terminating with an interactive "See All" card.
  * Clicking "See All" navigates the guest to a dedicated, paginated Search Results page scoped specifically to that carousel's filter query (e.g., `city=Jaipur&sort=popularity`).
* **Property Card Anatomy:**
  * High-resolution primary listing image supporting lazy-loading and WebP compression.
  * Location descriptor: Micro-market and City (e.g., "C-Scheme, Jaipur").
  * Pricing Line: Clear nightly base rate (e.g., "₹8,500 night"). Total trip price preview is displayed when search dates are active.
  * Star Rating: Aggregate rating formatted to two decimal places (e.g., "★ 4.92") alongside total verified review count in parentheses.
  * Interactive Wishlist Heart Action: Instant tap-to-save with animated state feedback; triggers quick-add to default collection or modal to choose a specific wishlist.
  * Trust Badges: Dynamic display of "Guest Favourite" badge for listings meeting rigorous quality thresholds.

### 9.2 Wishlists (Saved Collections)
* **Collection Management:** Guests can organize saved properties into custom, user-named collections (e.g., "Goa New Year Trip", "Jaipur Workations"). A default "Saved" list is generated automatically upon the first heart tap.
* **Real-Time Data Refresh:** Properties within wishlists dynamically reflect real-time nightly pricing and current date availability. If a saved property becomes booked, blocked, or delisted, the card visually indicates "Unavailable for selected dates" without removing the saved record.
* **Cross-Device State Synchronization:** Wishlist state is stored against the authenticated User ID, ensuring instantaneous synchronization across mobile app, tablet, and desktop web sessions.
* **Collaborative Wishlists [PROPOSED]:** Guests can generate a secure shareable link to allow travel companions to view or add properties to a shared collection.

### 9.3 Trips (Reservation Management Hub)
The Trips section acts as the traveler's digital concierge, bifurcated into distinct chronological tabs:
* **Upcoming Trips:** Confirmed bookings with a scheduled future arrival date. Displays countdown timer, confirmed reservation code, property title, host contact card, get-directions link, and check-in guide.
* **Current / In-Progress Trips:** Active stays where the current date falls between check-in and checkout. Features one-tap access to Wi-Fi credentials, property house rules, emergency support contact, and an interactive "Request Stay Modification" module.
* **Past Trips:** Completed reservations. Serves as the primary prompt for pending two-way reviews, access to downloadable tax invoices/receipts, and one-click "Book Again" flows.
* **Cancelled Trips:** Historic bookings cancelled by either guest or host. Details the applied cancellation policy snapshot, breakdown of processed refunds, and credit note documentation.

### 9.4 Messages and Request System
The messaging ecosystem is an authenticated, property-linked communication platform designed for structured guest-host interactions rather than an unmoderated social chat.

```
+--------------------------------------------------------------------------------------------------+
|                                    STRUCTURED REQUEST WORKFLOW                                   |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   GUEST ACTION                                                      HOST WORKFLOW                |
|   +--------------------------+                                      +------------------------+   |
|   | Submits Formal Request:  |                                      | Receives Structured    |   |
|   | - Special Discount       | ---- Encrypted Message Thread -----> | Request Card with SLA: |   |
|   | - Early Check-in         |                                      | [ACCEPT] or [DECLINE]  |   |
|   | - Late Checkout          |                                      +------------------------+   |
|   | - Date Change            |                                                   |               |
|   +--------------------------+                                                   |               |
|                                                                                  v               |
|   INVIOLABLE BUSINESS RULE (BR-28):                                 +------------------------+   |
|   A chat message NEVER modifies financial or inventory state!       | If Host Accepts:       |   |
|   Server issues an official Price Quote Amendment / Reservation     | System issues formal   |   |
|   Modification that requires Guest confirmation and payment.        | amended quote.         |   |
|                                                                     +------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

* **Pre-Booking Inquiries:** Guests can initiate inquiries prior to booking to clarify amenities, parking constraints, or pet rules. The listing ID is immutably anchored to the thread.
* **Structured Stay Requests:** Beyond plain text, guests can submit formal, system-tracked operational requests:
  * *Special Discount Request:* Guest proposes a customized nightly rate; host can issue an authoritative, time-limited Special Offer Quote.
  * *Early Check-in / Late Checkout Request:* Formally logs requested arrival/departure times; host can accept (with or without supplementary fee) or decline.
  * *Reservation Date Change Request:* Submits revised dates. If accepted, triggers an automated recalculation of the booking quote.
* **Inviolable Business Rule (BR-28):** **Chat Messages Never Silently Modify State.** A text agreement in chat between guest and host has zero legal or financial standing until formally executed via an authoritative system Modification Object with appropriate price adjustment and payment capture.

### 9.5 Guest Profile and Privacy
* **Public Identity vs. Private Data:**
  * *Public Profile Elements:* First name, profile avatar, account creation month/year, verified identity badge, and historical reviews received from hosts.
  * *Private Account Data:* Phone number, email address, physical billing address, PAN/government ID documents, and stored payment tokens. These are strictly shielded and never exposed publicly.
* **DPDP Privacy Controls (India):** Dedicated privacy dashboard allowing guests to download a machine-readable archive of their personal data or submit a formal Right to Erasure (account deletion) request, subject to statutory tax and financial retention rules (7 years under Indian Income Tax regulations).

### 9.6 Property Detail Page (PDP)
The Property Detail Page is the authoritative decision-making interface:
* **Rich Media Gallery:** Responsive photo grid showcasing exterior, interior, bedrooms, bathrooms, and floor plans.
* **Property Hierarchy Display:** Displays whether the accommodation is an "Entire Villa", "Private Room", or "Serviced Unit within a Complex".
* **Key Specs:** Max guest capacity, number of bedrooms, bed configurations (King, Queen, Twin), and full/half bathroom counts.
* **Transparent Address Handling:** Displays the general neighborhood, city, and approximate location circle on the map prior to booking. The exact street address, building number, and precise GPS coordinates are strictly released **only after payment confirmation** to safeguard host privacy and security.
* **Amenities Audit:** Granular breakdown categorized into Essentials, Kitchen, Bathroom, Climate Control, Entertainment, Outdoor, Safety (Smoke Alarm, Fire Extinguisher, First Aid Kit), and Work/Internet (verified Wi-Fi speed).
* **House Rules & Things to Know:** Explicit declaration of check-in/out windows, pet policies, smoking restrictions, commercial photography permissions, quiet hours, and security deposit terms.
* **Ratings & Reputation:** Summary score, category breakdowns (Cleanliness, Accuracy, Check-in, Communication, Location, Value), and searchable review list with host responses.
* **Meet Your Host:** Host bio, superhost/verified status, response rate, response time, and associated Co-Host profiles with authorized avatars.

### 9.7 Reservation and Checkout Flow
The checkout flow is a rigid, server-authoritative 15-step transaction funnel:

```
+--------------------------------------------------------------------------------------------------+
|                                    15-STEP CHECKOUT FUNNEL                                       |
+--------------------------------------------------------------------------------------------------+
|  [Step 1: Open PDP] -> [Step 2: Select Dates] -> [Step 3: Validate Inventory & Min/Max Stay]    |
|                                                                                                  |
|  [Step 4: Specify Guests (Adults/Kids/Infants/Pets)] -> [Step 5: Validate Capacity Limits]      |
|                                                                                                  |
|  [Step 6: Determine Booking Model (Instant Book vs Request to Book)]                             |
|                                                                                                  |
|  [Step 7: Render Frozen Cancellation Policy Snapshot] -> [Step 8: Select Rate Type]             |
|                                                                                                  |
|  [Step 9: Server Generates Authoritative Price Quote & 15-Min Inventory Lock]                    |
|                                                                                                  |
|  [Step 10: Guest Enters Billing Details] -> [Step 11: Payment Intent Initialized]                |
|                                                                                                  |
|  [Step 12: Gateway Webhook Verification & Idempotency Check]                                     |
|                                                                                                  |
|  [Step 13: Confirmation Object Generated & Dates Permanently Blocked]                            |
|                                                                                                  |
|  [Step 14: Automated Receipt & Tax Invoice Issued] -> [Step 15: Trip Injected into Guest Hub]    |
+--------------------------------------------------------------------------------------------------+
```

* **Inviolable Business Rule (BR-21):** **Zero Client Trust in Pricing.** The client application never calculates or submits the final payable amount. The server calculates all base rates, cleaning fees, extra guest charges, GST lines, and discounts, locking the authoritative quote for a configurable window (proposed: 15 minutes).

### 9.8 Search and Filters Architecture
* **Global Search Capabilities:** Destination/City autocompletion, date range picker with flexible +/- 1, 2, or 3-day browsing, and granular guest/pet counters.
* **Filter Taxonomy:**
  * *Price Bounds:* Min and max nightly rate slider; min and max total trip price.
  * *Space Type:* Entire place, Private room, Shared room.
  * *Rooms & Beds:* Minimum bedrooms, beds, and bathrooms (including 1+, 2+, 3+ filters).
  * *Property Type:* Villa, Apartment, Farmstay, Homestay, Cottage, Heritage Haveli.
  * *Amenities:* High-speed Wi-Fi, Private Pool, Kitchen, Free Parking, Air Conditioning, Washing Machine, Pet-Friendly.
  * *Booking Options:* Instant Book only, Self Check-in (Keypad/Smart Lock), Free Cancellation available.
  * *Host Criteria:* Guest Favourite, Verified Host, Languages spoken (English, Hindi, Regional languages).

---

## 10. HOST PANEL REQUIREMENTS

The Host Panel is an enterprise-grade web and mobile operational back-office engineered for property owners and professional hospitality operators.

### 10.1 Host Registration and Verification Onboarding
* **Identity Verification (KYC):** Mandated verification of primary host identity via Indian government ID (Aadhaar Offline XML / DigiLocker verification, Passport, or Voter ID).
* **Tax Compliance Profile:** Mandatory collection and automated verification of Permanent Account Number (PAN). Host must declare GST registration status; if GST-registered, the Goods and Services Tax Identification Number (GSTIN) must be validated via GST portal API integration.
* **Banking & Payout Profile:** Submission of beneficiary name, bank account number, and IFSC code. The platform enforces an automated "Penny-Drop" verification to validate account status and verify that the bank account name matches the host's legal identity/PAN before enabling payouts.
* **Proof of Right to List:** Submission of property ownership deed, electricity utility bill, or signed prime lease/management agreement authorizing commercial short-stay operations.

### 10.2 Property Hierarchy and Listing Creation
The platform implements a flexible, multi-tier property hierarchy supporting both single standalone villas and complex multi-unit boutique resorts:

```
+--------------------------------------------------------------------------------------------------+
|                                    PROPERTY ASSET HIERARCHY                                      |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | LEVEL 1: HOST / LEGAL OWNER ACCOUNT                                                      |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              v                                                   |
|   +------------------------------------------------------------------------------------------+   |
|   | LEVEL 2: PROPERTY / BUILDING (e.g., "Udaipur Lakeview Heritage Estate")                  |   |
|   | - Physical Street Address, Master Geolocation, Entry Access Instructions                 |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              v                                                   |
|   +------------------------------------------------------------------------------------------+   |
|   | LEVEL 3: FLOOR / WING (Optional structural grouping, e.g., "East Wing, 2nd Floor")       |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              v                                                   |
|   +------------------------------------------------------------------------------------------+   |
|   | LEVEL 4: RENTABLE UNIT / ROOM TYPE                                                       |   |
|   | - Exclusive Unit (e.g., "Entire Villa") OR                                               |   |
|   | - Multi-Inventory Unit Type (e.g., "Deluxe Lakeview Suite" with Total Inventory = 4)     |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              v                                                   |
|   +------------------------------------------------------------------------------------------+   |
|   | LEVEL 5: MARKETPLACE LISTING                                                             |   |
|   | - Public Marketing Title, Descriptions, Photo Gallery, Amenities, Pricing, Rules         |   |
|   +------------------------------------------------------------------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

* **Listing Lifecycle States:**
  * `DRAFT`: Listing created but incomplete. Not visible to admin or public.
  * `PENDING_VERIFICATION`: Complete listing submitted by host; queued for Super Admin review.
  * `APPROVED`: Verified by admin; eligible for public publishing.
  * `ACTIVE`: Live on the marketplace and bookable by guests.
  * `PAUSED`: Temporarily unlisted by host (maintenance or personal use). Existing confirmed bookings remain valid and binding!
  * `REJECTED`: Admin rejected due to fraudulent documents or substandard listing quality.
  * `SUSPENDED`: Administratively disabled due to safety violations, severe guest complaints, or legal issues.
  * `ARCHIVED`: Permanently decommissioned listing.

### 10.3 Master Calendar and Inventory Management
* **Dual-View Calendar:** Interactive monthly grid and multi-unit timeline (Gantt view) showing reservation blocks, manual maintenance blocks, pending requests, and seasonal pricing.
* **Multi-Unit Inventory Allocation:** For properties with multiple identical units (e.g., 5 Deluxe Rooms), the calendar tracks physical unit assignments dynamically, preventing overselling while maximizing occupancy.
* **Stay Rules & Restrictions:**
  * Minimum stay duration (e.g., minimum 2 nights on weekends, 3 nights during holidays).
  * Maximum stay duration (enforced cap of 30 nights under Vertical 1 short-stay rules).
  * Advance notice requirement (e.g., no same-day bookings after 4:00 PM).
  * Preparation time / Buffer days (automated 1-day block between bookings for deep cleaning).

### 10.4 Pricing Strategy and Rate Plans
* **Dynamic Pricing Engine:**
  * Base Nightly Rate: Standard weekday pricing.
  * Weekend Pricing: Automated differential pricing for Friday and Saturday nights.
  * Seasonal & Custom Date Overrides: Specific rate overrides for peak holiday periods (e.g., Diwali, Christmas/New Year).
  * Extra Guest Charges: Daily surcharge for every guest exceeding the standard base capacity (e.g., base 4 guests; ₹1,500/night per extra guest up to max 8).
  * Mandatory Cleaning Fee: One-time per-stay cleaning charge.
  * Pet Surcharge: Flat or per-night fee for guests traveling with approved pets.
  * Length-of-Stay Discounts: Automated percentage discounts for weekly (7+ nights) or extended stays.
* **Inviolable Business Rule (BR-22):** **Quote Invariance.** Pricing changes configured by the host apply strictly to future search quotes. A host can never retroactively alter pricing on an existing confirmed reservation or an active locked quote.

### 10.5 Booking Management
* **Request to Book SLAs:** Hosts receive real-time push and SMS alerts for new booking requests. The host has a strict 24-hour SLA window to accept or decline. If the host fails to respond within 24 hours, the request automatically expires, the inventory lock is released, and the guest's pre-authorized funds are voided without penalty.
* **Instant Booking Controls:** Hosts can toggle Instant Booking with pre-requisite guest filters:
  * Guest must have a verified government ID badge.
  * Guest must have at least 1 positive review from a previous host.
  * Zero negative recommendations.
* **In-Stay Operational Hub:** Real-time visibility into arriving, staying, and departing guests; direct communication channel with verified guests; digital check-in acknowledgement.

### 10.6 Host Financial Operations & Earnings Visibility
The Host Panel provides total financial transparency, breaking down every reservation into its exact components:

```
+--------------------------------------------------------------------------------------------------+
|                                  HOST RESERVATION EARNINGS VIEW                                  |
+--------------------------------------------------------------------------------------------------+
|  Reservation Code: EXS-2026-98124 | Property: Royal Amer Villa, Jaipur                           |
|  Guest: Rohan Sharma | Stay: 3 Nights (Dec 12 - Dec 15, 2026)                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|  GUEST PAID (TOTAL TRANSACTION VOLUME):                                            ₹34,500.00    |
|  - Room Nights (₹10,000 x 3 nights):                             ₹30,000.00                      |
|  - Cleaning Fee:                                                  ₹1,500.00                      |
|  - Accommodation GST (12% on ₹31,500 under Section 9(5)):         ₹3,000.00                      |
|                                                                                                  |
|  ----------------------------------------------------------------------------------------------  |
|                                                                                                  |
|  YOU EARN (HOST NET PAYOUT BREAKDOWN):                                             ₹27,768.50    |
|  - Host Gross Chargeable Subtotal (Room + Cleaning):             ₹31,500.00                      |
|  - Platform Commission (10% of Subtotal) [BR-02]:                -₹3,150.00                      |
|  - GST on Platform Service Fee (18% on ₹3,150 Commission):         -₹567.00                      |
|  - Section 194-O Income Tax TDS (0.1% on Gross Subtotal):           -₹31.50                      |
|  - Post-Stay Damage / Adjustment Retentions:                          ₹0.00                      |
|                                                                                                  |
|  PAYOUT STATUS: SCHEDULED                                                                        |
|  Scheduled Initiation Date: Dec 15, 2026 (Guest Checkout Date) [BR-03]                           |
|  Payout Target: HDFC Bank Account ending in 4091 (Verified Vikram Singhania)                     |
+--------------------------------------------------------------------------------------------------+
```

### 10.7 Co-Host Team Management
Hosts can invite professional property managers or family members to assist in hosting duties. The host specifies the assigned properties and configures explicit permission sets. The host retains unilateral authority to modify permissions or revoke co-host access instantly.

---

## 11. CO-HOST PANEL REQUIREMENTS

The Co-Host portal is an operational console restricted strictly to delegated property management functions.

### 11.1 Delegated Access Lifecycle
1. **Host Invitation:** Host enters the Co-Host's registered email/phone number and selects assigned properties.
2. **Permission Scoping:** Host selects granular permission flags for the invitation.
3. **Acceptance:** Co-Host receives an invitation notification and accepts via their authenticated Experience Stays account.
4. **Scoper Session:** Upon login, the Co-Host console renders ONLY the properties explicitly assigned to them.
5. **Instant Revocation:** If the primary host revokes access, all active co-host sessions for that property are terminated immediately.

### 11.2 Granular Permission Matrix
The following permission matrix defines the operational scope available to co-hosts:

| Permission Name | View Access | Create / Add | Edit / Update | Delete Access | Sensitive Data Restrictions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **View Listing Content** | YES | NO | NO | NO | None |
| **Edit Listing Details** | YES | NO | YES | NO | Cannot edit title deeds or ownership verification documents. |
| **Manage Availability Calendar** | YES | YES (Blocks) | YES | YES (Blocks) | Can block dates for maintenance; cannot override confirmed bookings. |
| **Manage Pricing & Rates** | YES | NO | YES | NO | Can update rates only if explicitly granted by Host. |
| **Manage Booking Requests** | YES | NO | YES (Accept/Decline) | NO | Can accept/decline booking requests within the 24-hr SLA. |
| **Guest Messaging** | YES | YES | YES | NO | Full messaging access with guests of assigned properties. |
| **Check-in / Key Operations** | YES | YES (Notes) | YES (Instructions) | NO | Can view arrival times and send digital entry codes. |
| **Post-Stay Reviews** | YES | YES | NO | NO | Can draft or submit reviews of guests on behalf of the host. |
| **Financial / Earnings Portal** | NO | NO | NO | NO | **ABSOLUTE RESTRICTION:** Co-hosts have ZERO visibility into host earnings, bank accounts, PAN, or payouts. |

### 11.3 Hardcoded Security Guardrails
* **No Ownership Rights:** Co-hosts cannot delete a property, unlist a property permanently, or transfer ownership.
* **No Privilege Escalation:** Co-hosts cannot invite other co-hosts or elevate their own permissions.
* **No Banking Exposure:** Under no circumstances are host bank details, payout histories, or tax filings rendered in the Co-Host view.

---

## 12. SUPER ADMIN AND OPERATIONS REQUIREMENTS

The Super Admin back-office provides unified governance, risk management, and operational arbitration across the entire Experience Stays marketplace.

### 12.1 Central Operations Dashboard
* Real-time platform metrics: Gross Booking Value (GBV), Active Listings, Total Verified Hosts, Real-Time In-Stay Guests.
* Operational Queues: Listings Pending Verification, High-Risk Booking Alerts, Unresolved Guest Disputes, Payout Exception Queue.

### 12.2 User Lifecycle Management
* Complete search and audit directory of all registered Guests, Hosts, Co-Hosts, and Internal Staff.
* Account state controls: Suspend, Ban, Force Password Reset, Require KYC Resubmission.
* Internal Staff Administration: Assignment of operational sub-roles (Verification Team, Customer Support, Finance Ops, Risk & Safety) adhering to least-privilege principles.

### 12.3 Property Listing Moderation and Quality Control
* **Verification Workflow:** Dedicated queue to inspect host ownership deeds, utility bills, trade licenses, and listing photographs. Admin can Approve, Reject with Reason Code, or Request Document Clarification.
* **Emergency Property Suspension:** Admin can instantly delist a property for safety or legal infractions.
* **Inviolable Business Rule (BR-15):** **Preservation of Existing Bookings upon Delisting.** If a property is paused, unlisted, or suspended due to administrative action, all pre-existing confirmed bookings remain legally binding and operational unless explicitly cancelled by Super Admin following guest safety risk assessment.

### 12.4 Booking & Dispute Resolution Desk
* Search and inspect any reservation across the platform using booking ID, guest name, host name, or transaction UTR.
* Multi-party conversation inspection: Read-only access to guest-host message threads during an active dispute.
* Dispute Arbitration: Admin can review photographic evidence of property defects or damage claims, issue unilateral financial adjustments, and order partial or full refunds.

### 12.5 Financial Operations & Dual-Authorization Safety
* **Payout Release & Hold Engine:** System monitors automated checkout-date payouts. Admin can place a temporary administrative hold on a payout in the event of an active guest dispute, credit card chargeback, or suspected host fraud.
* **Dual-Authorization Rule (Maker-Checker):** Any manual administrative override that releases a held payout or issues a discretionary guest refund exceeding ₹25,000 requires two distinct staff approvals (initiated by a Support Specialist, verified and approved by a Finance Operations Lead).
* **Tax Ledger Exports:** Generation of statutory audit reports for Section 194-O TDS filings and Monthly GSTR-8 e-commerce operator returns.

### 12.6 System Taxonomy & Configuration Control
* Global master catalogs: Amenity definitions, Property Categories (Villas, Cottages, Haveli, Homestays), Neighborhood Boundaries, City Taxonomies.
* Subscription Package Management: Configuration of owner listing subscription fees, duration, included property quotas, and add-on property packs.
* Dynamic Take-Rate Control: Platform commission baseline (default: 10% [APPROVED DIRECTION]).

### 12.7 Immutable System Audit Trail
Every single administrative action—including listing approvals, fee overrides, account suspensions, dispute judgments, and manual payout releases—is recorded in an append-only, immutable audit log capturing:
* Timestamp (UTC and IST)
* Staff Actor ID & Assigned Sub-Role
* Target Entity ID & Entity Type
* Action Performed & Parameter Diff (Before vs. After state snapshot)
* Mandatory Business Justification Reason Code

---

## 13. EXPERIENCES AND SERVICES MARKETPLACE

Beyond physical accommodations, Experience Stays integrates an on-demand Services and Local Experiences Marketplace into the discovery ecosystem.

### 13.1 Service Catalog Taxonomy
* **Curated Local Experiences:** Guided heritage walking tours, private culinary sessions, pottery and handicraft workshops, guided wildlife treks.
* **Professional On-Demand Travel Services:** Vacation photographers, bridal/event makeup artists, personal chefs, verified local chauffeurs, yoga and wellness instructors.

### 13.2 Service Provider Lifecycle
* **Onboarding & Vetting:** Service providers submit professional portfolios, business registrations, police clearance certificates, and service coverage radii.
* **Admin Verification:** All service listings undergo manual verification by the Experience Stays Operations team before public activation.

### 13.3 Scheduling, Booking, and Pricing Models
* **Pricing Paradigms:**
  * *Per-Person Pricing:* Standard for group walking tours, workshops, and excursions (e.g., ₹1,200 per attendee).
  * *Flat Service Fee:* Standard for professional services such as a 2-hour vacation photoshoot (e.g., ₹6,500 flat fee including 50 edited images).
* **Booking Engine:** Dedicated slot-based availability calendar tracking maximum capacity per session.
* **Stay Lifecycle vs. Service Lifecycle:**
  * While physical stays span multiple calendar days, services operate on specific hourly time slots or single-day events.
  * *Cancellation Policy Separation:* Experiences enforce weather-dependent and short-notice cancellation rules independent of the guest's villa booking policy. A cancellation of a stay does not automatically cancel an associated experience unless explicitly bundled.
* **Scope Demarcation:** The core data structures and discovery cards are included in Phase 1 [PROPOSED]; complete multi-party service provider portals and real-time schedule dispatching are subject to client launch confirmation.

---

## 14. END-TO-END USER WORKFLOWS

This section defines the authoritative, step-by-step user journeys and operational processes governing the Experience Stays ecosystem. All 27 core workflows are documented with structured preconditions, numbered execution steps, business validations, and accompanying Mermaid flowcharts.

### Workflow 1: Guest Registration & Identity Verification
* **Primary Actor:** Guest
* **Preconditions:** Unregistered user opens application or web portal.
* **Execution Steps:**
  1. User enters mobile phone number or email address on registration screen.
  2. System validates format and dispatches 6-digit One-Time Password (OTP) with 120-second validity.
  3. User enters OTP; system verifies authenticity and checks rate-limiting bounds.
  4. User provides basic profile details: First Name, Last Name, and Date of Birth (must be >= 18 years).
  5. User consents to Terms of Service and DPDP Act Privacy Notice.
  6. Account object created in database with status `ACTIVE` and verification badge `UNVERIFIED`.
  7. Optional: User initiates instant identity verification via Aadhaar Offline XML / DigiLocker. Upon successful match, profile badge transitions to `ID_VERIFIED`.
* **Outcomes:** Authenticated user session generated; guest permissions active.

```mermaid
flowchart TD
    A["Guest Enters Phone/Email"] --> B["System Issues OTP (120s TTL)"]
    B --> C{"OTP Valid?"}
    C -- "No" --> D["Render Error & Decrement Retries"]
    D --> B
    C -- "Yes" --> E["Capture Name, DOB & DPDP Consent"]
    E --> F{"Age >= 18?"}
    F -- "No" --> G["Reject Registration"]
    F -- "Yes" --> H["Create Active Account"]
    H --> I["Optional: KYC via DigiLocker / Aadhaar"]
    I --> J["Account Ready for Discovery & Booking"]
```

---

### Workflow 2: Guest Explore & Dynamic Feed Discovery
* **Primary Actor:** Guest
* **Preconditions:** Guest opens application homepage.
* **Execution Steps:**
  1. App requests user geolocation (GPS) with user consent; falls back to default metropolitan hub (Delhi NCR).
  2. System fetches dynamic feed configuration: Recently Viewed, Nearby Homes, Popular Cities (Jaipur, Udaipur, Goa), and Curated Experiences.
  3. Client renders vertically stacked horizontal carousels (2–3 cards visible per screen).
  4. Guest scrolls horizontally through up to 7 items; views "See All" card at carousel end.
  5. Guest taps a property card: system registers an impression event and navigates to the Property Detail Page.
  6. Alternatively, guest taps "See All": system navigates to a dedicated Search Results page pre-filtered to that specific category.

```mermaid
flowchart TD
    A["Guest Opens Explore Screen"] --> B["Detect Location / Retrieve Preferences"]
    B --> C["Fetch Active Carousels from Catalog"]
    C --> D["Render Stacked Horizontal Carousels"]
    D --> E{"Guest Interaction"}
    E -- "Tap Property Card" --> F["Open Property Detail Page"]
    E -- "Tap 'See All' Card" --> G["Open Filtered Category Results Page"]
    E -- "Tap Wishlist Heart" --> H["Trigger Quick-Save to Collection"]
```

---

### Workflow 3: Search, Filters & City-Level Map Browsing
* **Primary Actor:** Guest
* **Preconditions:** Guest initiates search from top navigation bar.
* **Execution Steps:**
  1. Guest enters destination query (e.g., "Rajasthan"), selects check-in/out dates, and specifies guest counts (adults, children, pets).
  2. Map view initializes: System renders a **City-Level Cluster Marker** (e.g., "Jaipur — 84 Stays", "Udaipur — 52 Stays") to prevent mobile map pin clutter.
  3. Guest taps the "Jaipur" city cluster marker.
  4. System transitions into the dedicated City Results Page ("Homes in Jaipur").
  5. Map automatically zooms to metropolitan bounds; individual property **Price Markers** (e.g., "₹6,500") appear at approximate GPS coordinates.
  6. Guest applies filters: Price range, Private Pool, Entire Villa, Instant Book.
  7. Map and synchronized list view instantly refresh showing only matching inventory.

```mermaid
flowchart TD
    A["Guest Searches Destination & Dates"] --> B["Render High-Level City Cluster Markers"]
    B --> C["Guest Taps Specific City Marker"]
    C --> D["Open Dedicated City Landing Page"]
    D --> E["Zoom Map & Render Individual Property Price Markers"]
    E --> F["Guest Applies Granular Filters (Pool, Price, Instant)"]
    F --> G["Synchronized Map & Property List View Updated"]
```

---

### Workflow 4: Property Detail Exploration & Pre-Booking Inquiry
* **Primary Actor:** Guest
* **Preconditions:** Guest views Property Detail Page (PDP).
* **Execution Steps:**
  1. System displays full photo gallery, property specs, amenity checklist, house rules, and aggregated star ratings.
  2. Approximate location circle rendered on map (exact street address masked).
  3. Guest selects tentative dates; system queries real-time availability calendar.
  4. Price calculation engine renders itemized cost preview (nightly rate, cleaning fee, taxes).
  5. If guest has questions, guest taps "Contact Host".
  6. System creates a contextual conversation thread linked permanently to the Property ID and selected dates.
  7. Guest submits text inquiry; host receives real-time notification.

```mermaid
flowchart TD
    A["Guest Opens Property Detail Page"] --> B["Render Photos, Amenities & Masked Location"]
    B --> C["Guest Selects Dates & Guest Count"]
    C --> D["System Validates Calendar & Calculates Quote"]
    D --> E{"Guest Intent"}
    E -- "Proceed to Reserve" --> F["Initiate Reservation Funnel"]
    E -- "Submit Query" --> G["Create Property-Linked Chat Thread"]
    G --> H["Host Receives Instant Inquiry Alert"]
```

---

### Workflow 5: Wishlist Creation & Cross-Device Sync
* **Primary Actor:** Guest
* **Preconditions:** Guest is browsing properties on any search or feed screen.
* **Execution Steps:**
  1. Guest taps heart icon on a property card.
  2. If guest has no custom wishlists, system saves to default "Saved Stays" collection.
  3. If guest has multiple collections, system displays modal: "Add to 'Goa 2026' or Create New Collection".
  4. Heart icon transitions to active filled state with haptic confirmation.
  5. Backend updates user's wishlist record.
  6. When user logs in on another device (e.g., tablet or desktop web), the updated wishlist collection is immediately hydrated via cloud sync.
  7. If a saved property is delisted by the host, the wishlist displays an "Unavailable" badge without breaking the collection layout.

```mermaid
flowchart TD
    A["Guest Taps Heart Icon on Property Card"] --> B{"Has Multiple Wishlists?"}
    B -- "No" --> C["Save to Default 'Saved Stays' Collection"]
    B -- "Yes" --> D["Open Selection Modal: Choose or Create New"]
    C --> E["Persist to User Cloud Profile"]
    D --> E
    E --> F["Synchronize Wishlist Across All Logged-in Devices"]
```

---

### Workflow 6: Authoritative Booking & Checkout Funnel
* **Primary Actor:** Guest
* **Preconditions:** Property is available; guest clicks "Reserve".
* **Execution Steps:**
  1. Client sends reservation parameters (Property ID, Unit ID, Check-in, Checkout, Guest Counts) to server.
  2. Server performs atomic availability validation and establishes a **15-minute temporary inventory lock**.
  3. Server calculates authoritative Price Quote (Base Nights, Extra Guest Fees, Cleaning Fee, GST lines, Platform Commission).
  4. Server generates a frozen **Cancellation Policy Snapshot** tied to the quote.
  5. Checkout screen renders the authoritative price breakdown and policy terms to the guest.
  6. Guest confirms billing details and initiates payment.
  7. Server initializes Payment Intent with the licensed Payment Gateway.
  8. Guest completes transaction via UPI, NetBanking, Credit/Debit Card, or Approved Wallet.
  9. Gateway issues asynchronous signed webhook notification to Experience Stays backend.
  10. Server verifies webhook signature, commits booking to database (`CONFIRMED`), permanently blocks master calendar, and issues digital booking receipt.

```mermaid
flowchart TD
    A["Guest Clicks 'Reserve' on PDP"] --> B["Server Validates Inventory & Locks Unit (15 Mins)"]
    B --> C["Server Generates Authoritative Quote & Policy Snapshot"]
    C --> D["Guest Reviews Itemized Breakdown & Selects Payment Method"]
    D --> E["Payment Intent Created with Payment Gateway"]
    E --> F["Guest Completes Payment (UPI / Card / NetBanking)"]
    F --> G["Gateway Dispatches Signed Webhook Callback"]
    G --> H{"Webhook Verified & Successful?"}
    H -- "No" --> I["Release Inventory Lock & Alert Guest"]
    H -- "Yes" --> J["Transition Booking to CONFIRMED"]
    J --> K["Permanently Block Calendar Dates & Issue Tax Invoice"]
```

---

### Workflow 7: Request-to-Book Lifecycle
* **Primary Actor:** Guest & Host
* **Preconditions:** Listing is configured under "Request to Book" model (Instant Book disabled).
* **Execution Steps:**
  1. Guest reviews price quote and submits booking request along with a mandatory introductory message to the host.
  2. Payment gateway pre-authorizes guest's payment method (or captures authorization hold); inventory is temporarily flagged as `PENDING_APPROVAL`.
  3. Host receives urgent notification with a **strict 24-hour SLA countdown timer**.
  4. Host reviews guest profile, verification status, and past reviews.
  5. *Scenario A (Host Accepts):* Host taps "Accept". Server captures pre-authorized funds, marks booking as `CONFIRMED`, locks calendar dates, and sends confirmation voucher to guest.
  6. *Scenario B (Host Declines or 24h SLA Expires):* Host taps "Decline" or timer reaches 00:00:00. Server immediately releases payment authorization hold, voids request, unblocks calendar, and notifies guest.

```mermaid
flowchart TD
    A["Guest Submits Booking Request & Authorizes Payment"] --> B["System Flags Dates PENDING_APPROVAL"]
    B --> C["Host Receives Alert with 24-Hour SLA Timer"]
    C --> D{"Host Action within 24h?"}
    D -- "Accepts Request" --> E["Capture Pre-Authorized Funds"]
    E --> F["Set Booking CONFIRMED & Block Master Calendar"]
    D -- "Declines Request" --> G["Void Payment Authorization & Release Calendar"]
    D -- "Timer Expires (00:00:00)" --> G
```

---

### Workflow 8: Instant Booking Lifecycle
* **Primary Actor:** Guest
* **Preconditions:** Host has enabled Instant Booking; guest satisfies all host pre-conditions.
* **Execution Steps:**
  1. Guest selects available dates on an Instant Book eligible listing.
  2. System verifies guest satisfies host criteria (ID Verified, positive review history).
  3. Server creates authoritative quote and locks dates for 15 minutes.
  4. Guest completes payment through gateway.
  5. Gateway confirms payment capture immediately via synchronous response and verified webhook.
  6. Server marks reservation as `CONFIRMED` without requiring host intervention.
  7. Calendar dates are blocked instantly; automated confirmation SMS, email, and push notifications are dispatched to both guest and host.

```mermaid
flowchart TD
    A["Guest Selects Dates on Instant Book Listing"] --> B{"Guest Meets Host Criteria?"}
    B -- "No" --> C["Fallback to Request-to-Book Funnel"]
    B -- "Yes" --> D["Server Locks Inventory & Issues Quote (15 Mins)"]
    D --> E["Guest Executes Payment Gateway Checkout"]
    E --> F["Gateway Confirms Payment Capture"]
    F --> G["Booking Automatically Set to CONFIRMED"]
    G --> H["Calendar Blocked & Instant Vouchers Dispatched"]
```

---

### Workflow 9: Guest Cancellation and Refund Processing
* **Primary Actor:** Guest
* **Preconditions:** Guest has an active confirmed booking and requests cancellation prior to check-in.
* **Execution Steps:**
  1. Guest navigates to Trips -> Selects Reservation -> Clicks "Cancel Booking".
  2. System retrieves the **Frozen Cancellation Policy Snapshot** recorded at the moment of booking confirmation.
  3. System calculates refund entitlement based on exact cancellation timestamp relative to scheduled check-in time:
     * *Example (Flexible Policy):* Full refund if cancelled > 48 hours prior to check-in; 50% accommodation refund if cancelled within 48 hours.
  4. System renders transparent Refund Preview: Accommodation Refund, Cleaning Fee Refund, Platform Fee Retentions, and Net Refund Amount.
  5. Guest confirms cancellation.
  6. Server transitions booking status to `CANCELLED_BY_GUEST`.
  7. Master calendar dates are immediately released and made available for other guests.
  8. Refund instruction dispatched to payment gateway for reversal to original payment source.
  9. System automatically cancels or recalculates scheduled host payout.

```mermaid
flowchart TD
    A["Guest Initiates Cancellation in Trips Hub"] --> B["Retrieve Frozen Policy Snapshot from Booking Record"]
    B --> C["Evaluate Current Timestamp vs. Check-in Timestamp"]
    C --> D["Calculate Exact Refund Entitlement & Fee Retentions"]
    D --> E["Render Refund Preview Screen to Guest"]
    E --> F{"Guest Confirms Cancellation?"}
    F -- "No" --> G["Abort Cancellation; Booking Stays Active"]
    F -- "Yes" --> H["Update Booking Status to CANCELLED_BY_GUEST"]
    H --> I["Release Calendar Dates for Public Booking"]
    I --> J["Dispatch Automated Refund via Payment Gateway"]
    J --> K["Void or Adjust Scheduled Host Payout Object"]
```

---

### Workflow 10: Reservation Date Change & Early Checkout
* **Primary Actor:** Guest & Host
* **Preconditions:** Confirmed reservation exists; guest requests date modification.
* **Execution Steps:**
  1. **Date Change Request:** Guest selects new check-in/out dates via Trips hub.
  2. System validates whether new dates are free on host calendar.
  3. System computes Price Variance (additional amount due or partial refund due based on revised nightly rates).
  4. Host receives formal Date Change Request Card with revised financial summary.
  5. Host accepts: If additional payment is required, guest is prompted to pay difference within 4 hours; once paid, dates are updated. If refund is due, refund is queued.
  6. **Early Checkout Request (During In-Progress Stay):** Guest departs prior to scheduled checkout date.
  7. **Inviolable Business Rule (BR-12):** Early checkout does NOT automatically trigger an automatic refund or reduce host earnings.
  8. Host must formally review and approve any discretionary refund for unused nights. If host declines, original payout terms remain binding.

```mermaid
flowchart TD
    A["Guest Submits Date Change / Early Checkout"] --> B{"Request Type"}
    B -- "Date Change Prior to Check-in" --> C["Validate New Dates Availability on Calendar"]
    C --> D["Compute Pricing Difference (Variance)"]
    D --> E["Host Reviews & Formally Accepts Change"]
    E --> F["Capture Balance Payment or Issue Differential Refund"]
    F --> G["Update Confirmed Reservation Dates on Master Calendar"]
    B -- "Early Checkout During Stay" --> H["Guest Departs Early"]
    H --> I["Inviolable Rule BR-12: Zero Automatic Refund"]
    I --> J{"Host Approves Discretionary Refund?"}
    J -- "No" --> K["Host Retains Full Scheduled Payout"]
    J -- "Yes" --> L["Admin Queues Partial Adjustment Refund"]
```

---

### Workflow 11: Structured Guest-Host Messaging & Request Handling
* **Primary Actor:** Guest & Host
* **Preconditions:** Communication initiated via listing PDP or active reservation.
* **Execution Steps:**
  1. Guest sends structured request (e.g., "Request Late Checkout until 2:00 PM").
  2. Message thread renders a dedicated **Request Card** displaying proposed parameters and optional surcharge.
  3. Host opens thread; views structured action buttons: [ACCEPT REQUEST] or [DECLINE REQUEST].
  4. Host taps [ACCEPT REQUEST].
  5. System creates an authoritative Reservation Amendment Object.
  6. If surcharge applies, guest receives an in-app payment prompt; once paid, the check-out time in the reservation object updates automatically.
  7. Plain text messages in the chat cannot bypass this formal amendment mechanism.

```mermaid
flowchart TD
    A["Guest Submits Structured Request in Chat"] --> B["System Renders Interactive Request Card in Thread"]
    B --> C["Host Evaluates Request Details & Pricing"]
    C --> D{"Host Decision"}
    D -- "Decline" --> E["Request Marked DECLINED in Thread"]
    D -- "Accept" --> F["System Issues Authoritative Amendment Object"]
    F --> G{"Requires Surcharge Payment?"}
    G -- "Yes" --> H["Guest Completes Payment via App"]
    G -- "No" --> I["Reservation Object Automatically Updated"]
    H --> I
```

---

### Workflow 12: Host Registration, KYC & Bank Verification
* **Primary Actor:** Host
* **Preconditions:** Individual wishes to list accommodation on Experience Stays.
* **Execution Steps:**
  1. User navigates to "Become a Host" in profile menu.
  2. Host enters PAN; system executes automated PAN format and verification check.
  3. Host submits government identity document (Aadhaar / Passport) and takes live verification selfie.
  4. Host enters banking details: Account Holder Name, Bank Account Number, and IFSC Code.
  5. System triggers automated **Penny-Drop Verification** via banking integration API:
     * System deposits ₹1.00 into host account; retrieves registered account name from banking network.
     * Automated name-matching algorithm compares bank account name against verified PAN and ID name.
  6. Upon successful match, Host Payout Profile is flagged as `VERIFIED`.
  7. Host profile status transitions to `ONBOARDED`; listing creation tools are unlocked.

```mermaid
flowchart TD
    A["Host Enters 'Become a Host' Funnel"] --> B["Submit PAN & Identity Documents (Aadhaar/Passport)"]
    B --> C["Enter Bank Account Number & IFSC Code"]
    C --> D["System Executes Automated Penny-Drop API Call"]
    D --> E{"Bank Name Matches Verified PAN?"}
    E -- "No Match / Mismatch" --> F["Flag for Manual Ops Review / Request Re-entry"]
    E -- "Exact / High-Confidence Match" --> G["Bank Profile Marked VERIFIED"]
    G --> H["Host Dashboard Unlocked for Property Creation"]
```

---

### Workflow 13: Property Creation, Document Submission & Listing Approval
* **Primary Actor:** Host & Super Admin (Verification Team)
* **Preconditions:** Host has a verified payout profile.
* **Execution Steps:**
  1. Host initiates listing creation wizard: Selects Property Type (Villa, Apartment, Homestay).
  2. Host specifies physical address, pinpoints GPS map coordinates, and enters entry instructions.
  3. Host defines capacity: Bedrooms, bed types, bathrooms, maximum guest count.
  4. Host uploads minimum 5 high-resolution photographs; system executes automated image quality check.
  5. Host selects amenities, defines House Rules, and sets base pricing and cancellation policy.
  6. Host uploads mandatory **Proof of Right to List** (Property Deed, Electricity Bill, or Lease Agreement).
  7. Host submits listing: State changes to `PENDING_VERIFICATION`.
  8. Listing appears in Super Admin Verification Queue.
  9. Admin Verification Specialist inspects documents, address authenticity, and photo compliance.
  10. Admin approves listing: State transitions to `APPROVED`.
  11. Host activates listing: State transitions to `ACTIVE` (publicly visible and bookable).

```mermaid
flowchart TD
    A["Host Completes Multi-Step Listing Creation Wizard"] --> B["Upload Photos, Specs, Amenities & House Rules"]
    B --> C["Upload Property Deed / Utility Bill (Right to List)"]
    C --> D["Submit Listing -> Status: PENDING_VERIFICATION"]
    D --> E["Appears in Super Admin Moderation Queue"]
    E --> F{"Admin Verification Decision"}
    F -- "Reject / Needs Changes" --> G["Notify Host with Specific Reason Code"]
    G --> B
    F -- "Approve" --> H["Status Transitions to APPROVED"]
    H --> I["Host Toggles Status to ACTIVE (Live on Marketplace)"]
```

---

### Workflow 14: Multi-Unit Property & Inventory Setup
* **Primary Actor:** Host (Multi-Unit Operator)
* **Preconditions:** Host operates a property with multiple identical rentable units (e.g., 6 Deluxe Garden Cottages).
* **Execution Steps:**
  1. Host creates Master Property record: "Nilgiri Mountain Retreat" (Physical building and shared amenities).
  2. Host adds a Rentable Unit Group: "Deluxe Garden Cottage".
  3. Host configures Inventory Count = 6 (declaring 6 structurally identical units under one listing).
  4. Host sets unified base pricing, cleaning fees, and photo gallery for the unit type.
  5. System instantiates 6 virtual inventory slots tied to the master listing.
  6. When a guest books one unit, the system decrements available inventory for those dates from 6 to 5.
  7. The listing remains active on search until all 6 units are booked for overlapping dates.
  8. Host assigns physical unit numbers (e.g., "Cottage #3") prior to guest arrival.

```mermaid
flowchart TD
    A["Host Defines Master Property Asset"] --> B["Create Rentable Unit Group (e.g., Deluxe Cottage)"]
    B --> C["Specify Total Inventory Count (e.g., N = 6)"]
    C --> D["Define Shared Listing Content, Photos & Rate Plan"]
    D --> E["System Generates Pooled Inventory Calendar"]
    E --> F{"Guest Books Unit for Date Range"}
    F --> G["System Decrements Available Units (N = N - 1)"]
    G --> H{"Remaining Units == 0?"}
    H -- "No" --> I["Listing Remains Searchable & Bookable"]
    H -- "Yes" --> J["Block Dates on Public Search Calendar"]
```

---

### Workflow 15: Host Calendar & Pricing Rate Plan Management
* **Primary Actor:** Host / Authorized Co-Host
* **Preconditions:** Host accesses listing calendar.
* **Execution Steps:**
  1. Host opens interactive monthly calendar view for a specific property or multi-unit group.
  2. Host selects a single date or date range (e.g., Dec 24 to Jan 2).
  3. Action Drawer opens: Host can toggle "Block Dates" (mark unavailable for maintenance or owner personal use) or "Set Custom Price".
  4. Host inputs custom peak holiday price: ₹18,000 / night (overriding the base ₹10,000 rate).
  5. Host sets minimum stay rule for this holiday block = 3 nights.
  6. Host saves changes: System validates that no conflicting confirmed bookings overlap with manual blocks.
  7. Master calendar persists new rate overrides and instantly reflects updated pricing on search endpoints.

```mermaid
flowchart TD
    A["Host Opens Interactive Listing Calendar"] --> B["Selects Date Range (e.g., Dec 24 - Jan 2)"]
    B --> C{"Action Required"}
    C -- "Maintenance / Personal Block" --> D["Toggle 'Block Dates' (Unavailable for Search)"]
    C -- "Dynamic Pricing Override" --> E["Set Seasonal Rate (e.g., ₹18,000/night)"]
    E --> F["Configure Minimum Stay Rule (e.g., Min 3 Nights)"]
    D --> G["System Validates Zero Conflict with Confirmed Bookings"]
    F --> G
    G --> H["Persist Overrides & Refresh Search Engine Cache"]
```

---

### Workflow 16: Host In-Stay Booking Management
* **Primary Actor:** Host / Co-Host
* **Preconditions:** Active or upcoming reservation exists.
* **Execution Steps:**
  1. Host navigates to Host Portal -> "Reservations".
  2. Dashboard displays segmented tabs: "Arriving Today", "Currently Hosting", "Departing Today", "Upcoming", and "Completed".
  3. Host selects a reservation: Views guest profile, confirmed guest count (adults, kids, pets), expected check-in time, and special requests.
  4. Host accesses the "Host Operations Action Bar":
     * Send Check-in Guide & Wi-Fi Details.
     * Log Maintenance Note.
     * Report In-Stay Issue to Super Admin.
  5. System records all operational communications in the permanent booking audit log.

```mermaid
flowchart TD
    A["Host Opens Reservations Dashboard"] --> B["Filter by Status: Arriving / Hosting / Departing"]
    B --> C["Select Individual Reservation Record"]
    C --> D["Inspect Guest Specs, ETA & Special Preferences"]
    D --> E{"Operational Action"}
    E -- "Pre-Arrival" --> F["Dispatch Digital Check-in Guide & Door Code"]
    E -- "Mid-Stay Issue" --> G["Submit Urgent Assistance Request to Support"]
    E -- "Departure" --> H["Initiate Turnover Cleaning Checklist"]
```

---

### Workflow 17: On-Ground Check-in and Checkout Operations
* **Primary Actor:** Host, Co-Host & Guest
* **Preconditions:** Check-in date has arrived (local property timezone).
* **Execution Steps:**
  1. At 8:00 AM on check-in day, system dispatches automated Check-in Notification to guest containing door access keypad code or on-site caretaker contact.
  2. Guest arrives at property; executes self-check-in or in-person greeting.
  3. In-App Check-in Confirmation: Guest taps "I Have Arrived" in Trips hub (or host marks "Guest Checked In").
  4. System activates the In-Stay Concierge view in the Guest App (emergency numbers, Wi-Fi passwords, house manual).
  5. On checkout morning (e.g., 9:00 AM), system sends automated Checkout Reminder specifying key return, trash disposal, and lock-up instructions.
  6. Guest completes departure and taps "Completed Checkout".
  7. Host is notified; turnover cleaning task is triggered.

```mermaid
flowchart TD
    A["Check-in Date 08:00 Local Time"] --> B["Automated Push/SMS: Digital Access Guide Dispatched"]
    B --> C["Guest Arrives at Property & Accesses Accommodation"]
    C --> D["Guest or Host Confirms In-App 'Checked In' Status"]
    D --> E["System Unlocks In-Stay Emergency & House Manual View"]
    E --> F["Checkout Morning 09:00 Local Time: Checkout Reminder Alert"]
    F --> G["Guest Departs & Taps 'Completed Checkout'"]
    G --> H["Host Alerted to Initiate Turnover Inspection & Cleaning"]
```

---

### Workflow 18: Co-Host Invitation, Scoping & Acceptance
* **Primary Actor:** Host & Co-Host
* **Preconditions:** Host wants to delegate management of a specific property.
* **Execution Steps:**
  1. Host navigates to Property Settings -> "Co-Hosts" -> Clicks "Invite Co-Host".
  2. Host enters Co-Host's email or registered phone number.
  3. Host selects assigned property (e.g., "Udaipur Heritage Villa").
  4. Host configures specific permission toggles:
     * [x] Messaging Guests
     * [x] Manage Calendar & Maintenance Blocks
     * [x] Accept/Decline Booking Requests
     * [ ] Manage Pricing (Disabled)
  5. Host confirms invitation: System generates secure cryptographic token and dispatches invite email/push notification.
  6. Co-Host opens invite link, authenticates on Experience Stays, and reviews assigned property and permissions.
  7. Co-Host clicks "Accept Invitation".
  8. System binds Co-Host User ID to the Property Record with the configured RBAC scope.

```mermaid
flowchart TD
    A["Host Clicks 'Invite Co-Host' in Property Settings"] --> B["Enters Co-Host Email & Selects Property"]
    B --> C["Selects Granular Permissions (Messaging, Calendar, Requests)"]
    C --> D["Dispatches Cryptographic Invite Token"]
    D --> E["Co-Host Receives Notification & Reviews Scope"]
    E --> F{"Co-Host Accepts?"}
    F -- "No / Ignored" --> G["Token Expires in 7 Days; Access Nullified"]
    F -- "Yes" --> H["System Binds Co-Host Account to Property Scope"]
    H --> I["Co-Host Dashboard Populated with Delegated Inventory"]
```

---

### Workflow 19: Co-Host Permission-Based Access & Security Enforcement
* **Primary Actor:** Co-Host
* **Preconditions:** Co-Host logs into the Experience Stays platform.
* **Execution Steps:**
  1. Co-Host authenticates with multi-factor credentials.
  2. System resolves User Role: Identifies user as `CO_HOST` and retrieves active delegation mappings.
  3. Dashboard renders ONLY properties where Co-Host mapping is active; all other platform inventory is invisible.
  4. Co-Host attempts to click "Pricing & Rates":
     * System evaluates permission flag: `CAN_MANAGE_PRICING == FALSE`.
     * UI renders disabled state; API intercepts request and returns 403 Forbidden.
  5. Co-Host navigates to "Messages": System grants access to guest chats for assigned properties only.
  6. **Security Guardrail:** Co-Host attempts to view "Earnings / Bank Accounts": Section does not exist in Co-Host DOM/Navigation; API strictly prohibits access to host financial models.

```mermaid
flowchart TD
    A["Co-Host Logs into Platform Console"] --> B["System Evaluates Delegated Property Mappings"]
    B --> C["Render Dashboard Scoped Strictly to Assigned Listings"]
    C --> D{"Co-Host Attempts Action"}
    D -- "Permitted Action (e.g., Reply to Guest)" --> E["Execute Action & Log Audit Event"]
    D -- "Restricted Action (e.g., Edit Pricing)" --> F["Evaluate Permission Flag: Fails -> Render 403 Forbidden"]
    D -- "Prohibited Area (Bank Details / Earnings)" --> G["Hardcoded Security Boundary: Zero Access Allowed"]
```

---

### Workflow 20: Automated Host Payout on Checkout Date
* **Primary Actor:** Experience Stays Settlement Engine & Host
* **Preconditions:** Booking was completed; guest checkout date has arrived.
* **Execution Steps:**
  1. Payout Batch Engine triggers at **12:00 PM local property timezone on the scheduled Checkout Date [APPROVED BR-03]**.
  2. Preflight Validation Suite executes:
     * Check 1: Reservation status is `CONFIRMED` or `CHECKED_IN`.
     * Check 2: Zero unresolved disputes or open refund requests on file.
     * Check 3: Host KYC status is `VERIFIED` and Penny-Drop bank verification is active.
     * Check 4: Host payout profile has no administrative compliance holds.
  3. Payout state transitions from `SCHEDULED` to `PROCESSING`.
  4. System compiles immutable payout instruction payload with unique Idempotency Key:
     * Net Amount: Gross Subtotal - 10% Commission - 18% GST on Fee - Section 194-O TDS.
  5. System transmits instruction to RBI-compliant Banking Payout Partner API.
  6. Banking Partner executes IMPS / NEFT transfer; returns transaction reference number (UTR).
  7. Backend receives confirmation callback, records UTR number, and transitions payout state to `PAID`.
  8. Host receives SMS, email, and in-app alert: "Your payout of ₹27,768.50 has been transferred. UTR: HDFC981240192."

```mermaid
flowchart TD
    A["Checkout Date Reached (Property Local Time)"] --> B["Payout Engine Triggers Preflight Validation Suite"]
    B --> C{"Preflight Checks Pass? (No Disputes, Verified Bank)"}
    C -- "No: Open Dispute / Bank Unverified" --> D["Transition State to ON_HOLD & Alert Finance Team"]
    C -- "Yes: All Conditions Satisfied" --> E["Transition Payout State to PROCESSING"]
    E --> F["Generate Idempotent Payout Payload to Banking Partner"]
    F --> G["Banking Partner Executes IMPS / NEFT Transfer"]
    G --> H{"Transfer Status Callback"}
    H -- "Failed / Bank Reject" --> I["Set State FAILED -> Schedule Retry & Alert Host"]
    H -- "Success" --> J["Set State PAID & Persist Bank UTR Reference"]
    J --> K["Dispatch Real-Time Notification & Statement to Host"]
```

---

### Workflow 21: Super Admin Listing Review & Moderation
* **Primary Actor:** Super Admin (Verification Specialist)
* **Preconditions:** Host submits a new listing for marketplace activation.
* **Execution Steps:**
  1. Admin opens Verification Queue; selects listing in status `PENDING_VERIFICATION`.
  2. Admin console renders dual-pane review screen:
     * Left Pane: Property details, address, photo gallery, house rules, pricing.
     * Right Pane: Host uploaded proof-of-ownership document (Title Deed / Utility Bill) and PAN verification badge.
  3. Admin cross-references address on deed against geolocation map pinpoint.
  4. Admin verifies photo compliance (no watermarks, no copyright infringement, minimum 5 high-res photos).
  5. *Decision Point:*
     * If approved: Admin clicks [APPROVE LISTING]. System transitions status to `APPROVED`; notifies host to activate.
     * If incomplete: Admin clicks [REQUEST CORRECTIONS], selects reason code "Blurry Utility Bill", and enters instructions. Host receives notification to re-upload.
     * If fraudulent: Admin clicks [REJECT & SUSPEND HOST]. Account flagged for fraud investigation.

```mermaid
flowchart TD
    A["Super Admin Opens Listing Verification Queue"] --> B["Selects Submission in PENDING_VERIFICATION"]
    B --> C["Inspects Property Specs, Geolocation & Uploaded Title Deeds"]
    C --> D{"Verification Assessment"}
    D -- "Fraudulent / Malicious" --> E["REJECT & Flag Host Account for Fraud"]
    D -- "Incomplete / Substandard" --> F["REQUEST CORRECTIONS with Specific Reason Code"]
    F --> G["Host Notified to Resubmit Corrected Assets"]
    D -- "Compliant & Verified" --> H["Click APPROVE -> Status Transitions to APPROVED"]
    H --> I["Host Authorized to Make Listing ACTIVE on Marketplace"]
```

---

### Workflow 22: Super Admin Dispute Arbitration & Refund Adjustment
* **Primary Actor:** Super Admin (Dispute Specialist)
* **Preconditions:** Guest files a formal dispute regarding major property defect (e.g., no water, electricity failure, severe misrepresentation).
* **Execution Steps:**
  1. Dispute case opened: System immediately places an automated **Administrative Payout Hold [BR-04]** on the associated host payout.
  2. Guest uploads photographic/video evidence and text claim within 24 hours of check-in.
  3. Host is notified and given 12 hours to submit counter-evidence or resolution proof.
  4. Dispute Specialist reviews evidence, booking policy snapshot, and communication transcripts.
  5. *Dispute Resolution Options:*
     * *Option A (Guest Claim Upheld):* Specialist determines property was uninhabitable. Issues 100% refund to guest. Host payout voided; host assessed cancellation/maintenance penalty.
     * *Option B (Partial Compensation):* Specialist determines partial amenity failure (e.g., AC broken in 1 room). Issues 20% partial refund to guest. Host payout adjusted downwards accordingly.
     * *Option C (Host Claim Upheld):* Specialist determines claim was fraudulent. Dispute dismissed; payout hold released for normal checkout-date execution.
  6. **Dual-Authorization:** If discretionary refund exceeds ₹25,000, secondary approval by Finance Lead is mandatory prior to execution.

```mermaid
flowchart TD
    A["Guest Files Formal Dispute (Property Defect / Misrepresentation)"] --> B["System Places Immediate Payout Hold on Host Payout (BR-04)"]
    B --> C["Guest & Host Upload Evidence within Mandatory SLA Windows"]
    C --> D["Dispute Specialist Reviews Evidence & Policy Snapshot"]
    D --> E{"Arbitration Decision"}
    E -- "Claim Dismissed" --> F["Release Payout Hold -> Scheduled Payout Resumes"]
    E -- "Partial Refund Upheld" --> G["Issue Partial Refund to Guest & Adjust Net Host Payout"]
    E -- "Full Refund Upheld" --> H["Issue 100% Guest Refund & Void Host Payout"]
    G --> I{"Adjustment > ₹25,000?"}
    H --> I
    I -- "Yes" --> J["Require Secondary Approval by Finance Operations Lead"]
    I -- "No" --> K["Execute Gateway Refund & Update Booking Ledger"]
    J --> K
```

---

### Workflow 23: Customer Support Ticket Escalation
* **Primary Actor:** Guest / Host & Tier 1/2 Support Agent
* **Preconditions:** User initiates help request via in-app "Get Help" module.
* **Execution Steps:**
  1. User selects issue category: "Payment Issue", "Reservation Problem", "Safety Concern", or "Account Access".
  2. Automated triage bot presents relevant self-service help articles.
  3. If unresolved, user taps "Connect with Support Specialist": Support ticket generated with Priority (Low, Medium, High, Urgent Safety).
  4. Ticket routed to active Support Agent console based on queue load and language preference.
  5. Agent accesses unified Customer Context Drawer: View active bookings, past trips, verification status, and communication logs.
  6. Agent assists user via live chat or phone callback.
  7. If ticket involves safety or policy override, agent escalates to Tier 2 Lead with internal notes.
  8. Ticket marked `RESOLVED`; user receives CSAT satisfaction survey.

```mermaid
flowchart TD
    A["User Initiates Support Request in App"] --> B["Automated Help Center Self-Service Triage"]
    B --> C{"Self-Service Resolves Issue?"}
    C -- "Yes" --> D["Case Closed Without Staff Intervention"]
    C -- "No" --> E["System Generates Ticket with Priority Classification"]
    E --> F["Routed to Tier 1 Support Specialist Queue"]
    F --> G["Specialist Inspects Unified Customer Context Drawer"]
    G --> H{"Requires Supervisory Override / Safety Escalation?"}
    H -- "Yes" --> I["Escalate to Tier 2 Operations Lead"]
    H -- "No" --> J["Resolve Inquiry & Dispatch Resolution Notice"]
    I --> J
    J --> K["Trigger Automated Post-Support CSAT Survey"]
```

---

### Workflow 24: Two-Way Double-Blind Review Submission & Publication
* **Primary Actor:** Guest & Host
* **Preconditions:** Booking status is `COMPLETED` (guest has checked out).
* **Execution Steps:**
  1. System triggers review prompt to both guest and host at 2:00 PM local time on day following checkout.
  2. **Double-Blind 14-Day Window [APPROVED DIRECTION BR-09]:** Both parties have exactly 14 calendar days to submit a review. Neither party can view the other's submitted review during this window!
  3. Guest submits: Overall Star Rating (1 to 5), Category Ratings (Cleanliness, Accuracy, Check-in, Communication, Location, Value), and Public Text Feedback.
  4. Host submits: Overall Guest Star Rating (1 to 5), House Rules Compliance rating, and Public Feedback.
  5. *Publication Trigger:*
     * *Condition 1:* Both guest and host submit their reviews prior to the 14-day cutoff -> System publishes both reviews simultaneously.
     * *Condition 2:* Exactly 14 days elapse from trigger date -> System automatically publishes whichever review was submitted; unsubmitted review opportunity expires permanently.
  6. Published reviews immediately update listing aggregate star ratings and host profile metrics.
  7. Host is granted one opportunity to submit a single, public, non-deletable response to the guest's review.

```mermaid
flowchart TD
    A["Booking Status Reaches COMPLETED"] --> B["System Opens 14-Day Double-Blind Review Window (BR-09)"]
    B --> C["Guest & Host Receive Review Invitations"]
    C --> D{"Review Submission State"}
    D -- "Both Parties Submit within 14 Days" --> E["Simultaneous Instant Publication of Both Reviews"]
    D -- "Only One Party Submits & 14 Days Elapse" --> F["Auto-Publish Submitted Review; Void Pending One"]
    D -- "Neither Submits within 14 Days" --> G["Review Window Closes Permanently"]
    E --> H["Recalculate Listing Aggregate Star Ratings & Trust Metrics"]
    F --> H
    H --> I["Host Permitted Single Public Follow-up Response"]
```

---

### Workflow 25: Guest Transitions to Host ("Become a Host")
* **Primary Actor:** Authenticated Guest
* **Preconditions:** User has an active guest account and wishes to monetize real estate.
* **Execution Steps:**
  1. Authenticated guest opens Profile tab -> Clicks "Become a Host".
  2. System checks existing user record: Seamlessly preserves existing user identity, email, phone, and verification records.
  3. System prompts user to complete host-specific compliance prerequisites: PAN submission, GSTIN declaration (if applicable), and Bank Payout Profile.
  4. System executes automated Penny-Drop bank verification.
  5. Upon bank verification, system updates user account, assigning the supplementary `HOST` role alongside the existing `GUEST` role.
  6. Navigation bar renders a persistent role switcher: "Switch to Hosting" / "Switch to Traveling".
  7. User enters the Property Creation Wizard to draft their initial listing.

```mermaid
flowchart TD
    A["Authenticated Guest Taps 'Become a Host'"] --> B["System Retains Existing User Auth & Profile Data"]
    B --> C["Prompt for Host Compliance: PAN & Bank Account Details"]
    C --> D["Execute Automated Penny-Drop Bank Verification"]
    D --> E{"Bank Account Name Matches Verified Identity?"}
    E -- "Mismatch" --> F["Request Correct Account Details / Ops Review"]
    E -- "Match" --> G["Assign HOST Role to User Entity"]
    G --> H["Render Persistent Role Switcher (Hosting vs. Traveling)"]
    H --> I["Launch Step 1 of Property Creation Wizard"]
```

---

### Workflow 26: Future OTA Module Onboarding & Channel Mapping (Phase 2 — FUTURE)
* **Primary Actor:** Host & OTA Integration Engine
* **Preconditions:** Phase 2 activated; Host has subscribed to OTA Channel Manager SaaS plan.
* **Execution Steps:**
  1. Host navigates to Channel Manager portal -> Clicks "Connect New Channel" (e.g., Airbnb, Booking.com, MakeMyTrip).
  2. Host authenticates channel credentials via OAuth2 / API Partner Connector (or inputs external iCal URL as fallback).
  3. System retrieves external channel listing catalog.
  4. Channel Mapping Wizard: Host maps internal Rentable Unit (e.g., "Unit 101 - Luxury Suite") to corresponding external OTA Room Type.
  5. Rate Plan Mapping: Host links Experience Stays Base Rate plan to external channel rate codes.
  6. Master Availability Push: Experience Stays executes full master calendar sync, updating availability across connected channels.
  7. Two-Way Sync Active: When an external booking occurs on Booking.com, webhook triggers instant inventory lock on Experience Stays, closing those dates across Airbnb and MakeMyTrip within 15 seconds.

```mermaid
flowchart TD
    A["Host Subscribes to Phase 2 Channel Manager Plan"] --> B["Selects OTA Channel (Airbnb, Booking.com, MakeMyTrip)"]
    B --> C["Establishes OAuth2 Connection / Enters Partner API Keys"]
    C --> D["Channel Mapping Wizard: Link Internal Units to External Listings"]
    D --> E["Rate Plan Mapping: Link Base Rates & Multipliers"]
    E --> F["Execute Initial Master Inventory & Calendar Push"]
    F --> G["Activate Real-Time Two-Way Webhook Listener"]
    G --> H["External Booking Received -> Close Dates Globally Across All Channels"]
```

---

### Workflow 27: Future Long-Term Rental Enquiry-to-Lease Lifecycle (Phase 3 — FUTURE)
* **Primary Actor:** Prospective Tenant, Landlord & Super Admin
* **Preconditions:** Phase 3 activated; property listed under Long-Term Rental vertical with **minimum 11-month term [BR-08]**.
* **Execution Steps:**
  1. Tenant searches long-term residential listings; applies filters (Furnished, 2BHK, Pet Friendly).
  2. Inviolable Rule BR-08 Check: Rental engine strictly validates lease term >= 11 months.
  3. Tenant submits formal Rental Inquiry and schedules physical property visit.
  4. Visit completed: Tenant submits Digital Tenancy Application along with employment proof and KYC documents.
  5. Landlord reviews background profile and approves application.
  6. System generates standard **Digital 11-Month Lease Agreement** conforming to State Tenancy Laws.
  7. Both parties execute legal Aadhaar e-Sign / Digital Signature on the agreement.
  8. Tenant deposits Security Deposit and first month's rent into secure escrow account.
  9. Key handover confirmed; deposit held in escrow; monthly automated rent invoicing schedule initialized.

```mermaid
flowchart TD
    A["Tenant Discovers Long-Term Rental Listing"] --> B["System Validates Mandatory 11-Month Term (BR-08)"]
    B --> C["Tenant Schedules Property Visit & Meets Landlord"]
    C --> D["Tenant Submits Tenancy Application & KYC / Salary Slips"]
    D --> E["Landlord Reviews Screening Profile & Approves"]
    E --> F["System Authors Standard 11-Month Digital Lease Agreement"]
    F --> G["Landlord & Tenant Complete Aadhaar e-Sign Execution"]
    G --> H["Tenant Funds Security Deposit & Month-1 Rent via Escrow"]
    H --> I["Lease Active: Automated Monthly Rent Invoicing Initialized"]
```

---

## 15. BOOKING AND RESERVATION LIFECYCLE

The reservation domain forms the transactional backbone of the Experience Stays marketplace. To guarantee absolute consistency and eliminate concurrency conflicts, every booking transitions through a formally governed state machine.

### 15.1 Reservation State Machine
```
+--------------------------------------------------------------------------------------------------+
|                                    RESERVATION STATE MACHINE                                     |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   [DRAFT]                                                                                        |
|      |                                                                                           |
|      v (Guest Clicks Reserve -> Authoritative Quote & 15-Min Lock Issued)                        |
|   [PENDING_PAYMENT]                                                                              |
|      |                                                                                           |
|      +---> (Timeout 15 mins / User Aborts) ----------> [EXPIRED]                                 |
|      |                                                                                           |
|      v (Payment Captured / Authorized)                                                           |
|   {Booking Model Check}                                                                          |
|      |                                                                                           |
|      +-- [Instant Book] -----------------------------> [CONFIRMED]                               |
|      |                                                     |                                     |
|      +-- [Request to Book] -> [PENDING_HOST_APPROVAL]      |                                     |
|                                    |                       |                                     |
|                                    +-- (Host Accepts) ----->                                     |
|                                    |                                                             |
|                                    +-- (Declined / 24h) ---> [REJECTED]                          |
|                                                                |                                 |
|   +------------------------------------------------------------+                                 |
|   |                                                                                              |
|   v                                                                                              |
|   [CONFIRMED]                                                                                    |
|      |                                                                                           |
|      +---> (Guest Cancels prior to Check-in) --------> [CANCELLED_BY_GUEST]                      |
|      +---> (Host Cancels prior to Check-in) ----------> [CANCELLED_BY_HOST]                       |
|      |                                                                                           |
|      v (Check-in Date Reached & Guest Arrives)                                                   |
|   [CHECKED_IN]                                                                                   |
|      |                                                                                           |
|      +---> (Serious Misrepresentation / Defect) -----> [DISPUTED]                                |
|      |                                                                                           |
|      v (Checkout Date Reached & Completed)                                                       |
|   [COMPLETED]                                                                                    |
|      |                                                                                           |
|      v (Automated Checkout-Date Payout Engine Evaluates)                                         |
|   [SETTLED]                                                                                      |
+--------------------------------------------------------------------------------------------------+
```

### 15.2 Authoritative Quote Generation & Concurrency Lock
* **Quote Expiration Window:** When a guest proceeds to checkout, the server generates an immutable `PriceQuote` record with an exact 15-minute time-to-live (TTL).
* **Distributed Inventory Lock:** During this 15-minute window, the underlying physical unit (or virtual inventory slot in multi-unit properties) is placed in an exclusive soft-lock state.
* **Concurrency Protection (Race-Condition Prevention):** If a secondary guest attempts to check out for overlapping dates on an exclusive unit while a lock is active, the system intercepts the request, returning an informational notice: *"These dates are currently on hold for another traveler completing payment. Please check back in a few minutes or explore alternative dates."*
* **Lock Expiration:** If the 15-minute TTL elapses without verified payment capture, the system triggers an automated background cleanup job that releases the inventory lock, restores open calendar availability, and transitions the quote to `EXPIRED`.

---

## 16. SEARCH, EXPLORE, MAPS AND FILTERS

The discovery architecture is engineered for low cognitive load and optimal performance across variable network conditions in India.

### 16.1 Hierarchical Map-Based Discovery
Rather than overwhelming the user's mobile screen with hundreds of individual pins across broad regions, Experience Stays enforces a two-tiered geographic discovery hierarchy:

```
+--------------------------------------------------------------------------------------------------+
|                                  HIERARCHICAL DISCOVERY MAP                                      |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   STATE 1: REGIONAL / MACRO DISCOVERY VIEW                                                       |
|   +------------------------------------------------------------------------------------------+   |
|   |                                                                                          |   |
|   |           ( Delhi NCR - 312 Stays )                                                      |   |
|   |                                                                                          |   |
|   |                  ( Jaipur - 124 Stays )                                                  |   |
|   |                                                                                          |   |
|   |                                 ( Udaipur - 68 Stays )                                   |   |
|   |                                                                                          |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              v (Guest Taps "Jaipur" Cluster Marker)              |
|                                                                                                  |
|   STATE 2: CITY-LEVEL RESULTS VIEW ("Homes in Jaipur")                                           |
|   +------------------------------------------------------------------------------------------+   |
|   | [ Interactive Map Centered on Jaipur Bounds ]                                            |   |
|   |                                                                                          |   |
|   |       [₹8,500] (Amer)                                                                    |   |
|   |                                  [₹12,000] (C-Scheme)                                    |   |
|   |                  [₹6,200] (Mansarovar)                                                   |   |
|   |                                                                                          |   |
|   | ---------------------------------------------------------------------------------------- |   |
|   | Synchronized Bottom Drawer: List of Property Cards matching map bounding box             |   |
|   +------------------------------------------------------------------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

* **State 1 — Macro View (City Clusters):** When browsing broad geographical bounds (e.g., North India or state-level views), the map aggregates inventory into single **City-Level Cluster Markers** indicating the total number of available properties (e.g., "Jaipur — 124 Stays").
* **State 2 — City Results View (Individual Price Markers):** Selecting a city cluster marker navigates the guest to the dedicated City Results Page. The map smoothly zooms into the municipal boundaries of that city and unpacks the cluster into individual **Interactive Price Markers** (e.g., "₹8,500") plotted at approximate location coordinates.
* **Map & List Synchronization:** As the guest pans or zooms the map viewport, the bottom list view dynamically re-queries and updates to render property cards contained strictly within the active map bounding coordinates.

---

## 17. PRICING, FEES, TAXES AND FINANCIAL RULES

Financial precision is fundamental to marketplace integrity. All monetary computations are modeled strictly as **64-bit integer values in Indian Paise** (1 INR = 100 Paise) to eliminate floating-point rounding errors.

### 17.1 Mathematical Model: "Guest Paid" vs. "You Earn"
Every completed transaction establishes two distinct financial viewpoints tied to an immutable ledger:

```
+--------------------------------------------------------------------------------------------------+
|                                    FINANCIAL TRANSACTION FORMULA                                 |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   GUEST PAID (TOTAL CHARGEABLE INVOICE):                                                         |
|   Guest Paid = Gross Accommodation Subtotal (Base Nights + Extra Guest Surcharges)               |
|              + Cleaning Fee                                                                      |
|              + Pet / Special Service Surcharges                                                  |
|              - Applicable Promotional Discounts                                                  |
|              + Applicable Accommodation GST (under Section 9(5) CGST Act)                        |
|                                                                                                  |
|   ============================================================================================   |
|                                                                                                  |
|   YOU EARN (HOST NET PAYOUT DISBURSEMENT):                                                       |
|   Host Net Payout = Host Gross Chargeable Subtotal (Room Nights + Cleaning + Extras - Discounts) |
|                   - Platform Commission (10% of Subtotal) [BR-02]                                |
|                   - GST on Platform Service Fee (18% on Commission)                              |
|                   - Section 194-O Income Tax TDS (0.1% for PAN / 1% for Non-PAN)                 |
|                   - Resolved Damage / Dispute Hold Deductions                                    |
+--------------------------------------------------------------------------------------------------+
```

### 17.2 Indian Statutory Tax & Regulatory Architecture
* **Platform Commission (BR-02):** Experience Stays charges a baseline **10% platform commission** on the host's chargeable booking subtotal [APPROVED DIRECTION].
* **GST on Platform Service Fee:** Under the Central Goods and Services Tax (CGST) Act, the 10% platform commission represents an e-commerce facilitation service subject to **18% GST** (9% CGST + 9% SGST for intra-state, or 18% IGST for inter-state). This GST is deducted from the host disbursement and remitted by Experience Stays to the tax authorities.
* **Section 194-O Income Tax TDS:** Under Section 194-O of the Indian Income Tax Act 1961, e-commerce operators are mandated to withhold Tax Deducted at Source (TDS) at **0.1%** of the gross amount of sales facilitated through the digital platform for PAN-verified resident hosts. For hosts who fail to furnish a verified PAN, the statutory withholding rate escalates to **1.0%** (under Section 206AA).
* **Section 9(5) CGST Act Operator Liability:** For short-term accommodation services where the underlying property owner is unregistered under GST, Section 9(5) mandates that the e-commerce operator (Experience Stays) assumes legal liability to collect and discharge applicable accommodation GST (typically 12% on room tariffs).
* **Disclaimer:** *All tax rates, withholding thresholds, and invoice obligations must undergo formal validation and sign-off by a qualified Chartered Accountant (CA) or tax legal counsel prior to production ledger deployment.*

### 17.3 Illustrative Transaction Walkthrough (Integer Paise Ledger)
To illustrate the mathematical ledger mechanics, consider a 3-night stay at an illustrative base rate of ₹10,000/night with a ₹1,500 cleaning fee:

| Financial Line Item | Display Value (INR) | Ledger Integer (Paise) | Payer / Beneficiary | Regulatory / Business Basis |
| :--- | :--- | :--- | :--- | :--- |
| **Room Nights Subtotal (3 x ₹10,000)** | ₹30,000.00 | 3,000,000 | Guest Pays | Contractual Nightly Tariff |
| **Mandatory Cleaning Fee** | ₹1,500.00 | 150,000 | Guest Pays | Host Turnover Surcharge |
| **Gross Chargeable Subtotal** | **₹31,500.00** | **3,150,000** | **Guest Subtotal** | **Chargeable Base** |
| **Accommodation GST (12% under Sec 9(5))** | ₹3,780.00 | 378,000 | Guest Pays | Remitted to GST Authority |
| **TOTAL GUEST PAID (TRANSACTION VALUE)** | **₹35,280.00** | **3,528,000** | **Guest Total Outflow** | **Captured by Payment Gateway** |
| | | | | |
| **Platform Commission (10% on ₹31,500)** | -₹3,150.00 | -315,000 | Host Deduction | Experience Stays Take-Rate [BR-02] |
| **GST on Commission (18% on ₹3,150)** | -₹567.00 | -56,700 | Host Deduction | Remitted to GST Authority |
| **Section 194-O TDS (0.1% on ₹31,500)** | -₹31.50 | -3,150 | Host Deduction | Deposited to Govt for Host PAN |
| **Damage Retentions / Adjustments** | ₹0.00 | 0 | N/A | Zero Active Claims |
| **NET HOST DISBURSEMENT (YOU EARN)** | **₹27,751.50** | **2,775,150** | **Host Payout** | **Initiated on Checkout Date [BR-03]** |

---

## 18. PAYMENTS, REFUNDS AND PAYOUTS

The disbursement engine governs the release of marketplace funds, ensuring full legal compliance with Reserve Bank of India (RBI) payment aggregator and nodal escrow guidelines.

### 18.1 Checkout-Date Payout Lifecycle State Machine
In strict adherence to client **Business Rule BR-03 [APPROVED]**, host payouts are NOT released at guest check-in. Payouts are automatically **initiated on the scheduled guest checkout date**.

```
+--------------------------------------------------------------------------------------------------+
|                                     PAYOUT STATE MACHINE                                         |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   [UPCOMING] (Created upon booking confirmation; scheduled for future checkout date)             |
|      |                                                                                           |
|      v (T-24 Hours prior to checkout date)                                                       |
|   [SCHEDULED] (Queued in settlement batch)                                                       |
|      |                                                                                           |
|      +---> (Guest files damage/defect dispute) -------> [ON_HOLD] [BR-04]                        |
|      +---> (Guest requests early departure) ----------> [ADJUSTMENT_PENDING]                     |
|      |                                                                                           |
|      v (12:00 PM Checkout Date Reached & Preflight Checks Cleared)                               |
|   [PROCESSING] (Payload transmitted to Banking API with Idempotency Key)                        |
|      |                                                                                           |
|      +-- (Bank Rejection / Invalid IFSC) -------------> [FAILED]                                 |
|      |                                                     |                                     |
|      |                                                     v (Auto-retry within 24h)             |
|      |                                                  [RETRY_SCHEDULED]                        |
|      |                                                                                           |
|      v (Bank Returns Successful IMPS/NEFT UTR Reference)                                         |
|   [PAID]                                                                                         |
|      |                                                                                           |
|      v (Daily Bank Statement Reconciliation Matches to the Paise)                                 |
|   [RECONCILED]                                                                                   |
+--------------------------------------------------------------------------------------------------+
```

### 18.2 Payout Hold Triggers (BR-04)
The settlement engine automatically halts an upcoming payout, transitioning the state to `ON_HOLD`, if any of the following risk conditions occur:
1. **Active Guest Dispute:** Guest files a verified dispute regarding property condition, safety violation, or host unreachability.
2. **Pending Cancellation / Refund:** An open request for stay shortening or cancellation adjustment remains unadjudicated.
3. **Incomplete Host Compliance:** Host's KYC profile is revoked or PAN is flagged as inactive.
4. **Banking Network Rejection:** Host bank account details fail penny-drop re-verification.
5. **High-Risk Fraud Flag:** Internal Trust & Safety team places a supervisory security freeze.

---

## 19. CANCELLATION, CHANGES AND DISPUTES

To prevent unilateral policy modifications and protect traveler expectations, Experience Stays enforces frozen policy snapshots and structured dispute workflows.

### 19.1 Standardized Cancellation Policy Framework
Listings must select one of the following standardized platform policies:
* **Flexible:** Full refund of accommodation subtotal if cancelled up to 24 hours prior to scheduled property check-in time. If cancelled < 24 hours, the first night is non-refundable, and 50% of remaining nights are refunded. Cleaning fee is always refunded 100% if cancelled prior to check-in.
* **Moderate:** Full refund of accommodation subtotal if cancelled up to 5 full days prior to scheduled check-in. If cancelled < 5 days, 50% refund on remaining nights. Cleaning fee refunded 100% prior to check-in.
* **Strict:** Full refund if cancelled within 48 hours of booking confirmation AND at least 14 full days prior to check-in. 50% refund if cancelled up to 7 days prior to check-in. Zero accommodation refund if cancelled < 7 days prior to check-in.
* **Non-Refundable Rate Option:** Hosts can optionally offer a discounted rate plan (e.g., 10% off base rate) where the guest waives all rights to an accommodation refund upon confirmation, regardless of cancellation date.

### 19.2 Inviolable Business Rule (BR-11): Frozen Policy Snapshot
At the exact moment a booking transitions to `CONFIRMED`, the system extracts a complete, immutable JSON snapshot of the active cancellation policy, including exact cutoff timestamps calculated in the property's local timezone.
* If a host subsequently edits their listing cancellation policy from "Flexible" to "Strict", that change applies strictly to future searches.
* **Existing confirmed bookings remain permanently governed by the original frozen snapshot.**

### 19.3 Early Checkout Financial Mechanics (BR-12)
If a guest chooses to depart a property prior to their confirmed checkout date:
* **Zero Automatic Recalculation:** The checkout-date payout engine does NOT automatically recalculate or decrement the host's earnings.
* **Discretionary Host Approval:** The guest must submit a formal "Early Checkout Refund Request". The host retains full contractual authority to accept, partially refund, or decline the request. If the host declines, the original scheduled payout executes in full on the original checkout date.

---

## 20. OWNER SUBSCRIPTION AND ENTITLEMENTS

To establish a diversified business model beyond per-booking commissions, Experience Stays integrates an administrative Subscription and Listing Entitlement Engine.

### 20.1 Configurable Subscription Architecture (BR-06)
Platform administrators can author, version, and publish tiered subscription plans governing how many active listings an owner or operator can maintain on the marketplace:

```
+--------------------------------------------------------------------------------------------------+
|                                  SUBSCRIPTION & ENTITLEMENT MODEL                                |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   MASTER HOST ACCOUNT                                                                            |
|   +------------------------------------------------------------------------------------------+   |
|   | Active Subscription Plan: "Professional Host Tier"                                       |   |
|   | - Base Property Quota: 5 Active Listings                                                 |   |
|   | - Plan Validity: 12 Months (Renews Nov 30, 2027)                                        |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              + (Optional Add-on Packs Purchased)                 |
|                                              v                                                   |
|   +------------------------------------------------------------------------------------------+   |
|   | Add-On Pack #1: "+2 Active Properties Pack" (Inherits Master Plan Expiry)                 |   |
|   | Add-On Pack #2: "+1 Active Property Pack"                                                |   |
|   +------------------------------------------------------------------------------------------+   |
|                                              |                                                   |
|                                              v                                                   |
|   +------------------------------------------------------------------------------------------+   |
|   | TOTAL ACTIVE LISTING QUOTA = 8 PROPERTIES                                                |   |
|   | Currently Active Listings: 7 | Available Activation Slots: 1                             |   |
|   +------------------------------------------------------------------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

### 20.2 Admin-Configurable Subscription Attributes
The Super Admin configuration portal allows dynamic specification of:
* **Plan Identifier & Version:** Unique string (e.g., `PLAN-STARTER-V2`).
* **Subscription Price & Billing Cadence:** Flat monetary amount (e.g., ₹4,999/year or ₹499/month) exclusive of 18% GST.
* **Included Active Property Quota:** Maximum number of listings the host can simultaneously toggle to `ACTIVE`.
* **Grace Period Configuration:** Number of days (e.g., 7 days) a host has to renew an expired subscription before excess active listings are automatically transitioned to `PAUSED`.
* **Extra-Property Add-on Packs:** Modular purchase options allowing hosts to expand their active property quota (e.g., "Add 1 Property for ₹1,200/year") without upgrading their entire plan.
* **Concurrency-Safe Listing Activation (BR-25):** The system enforces atomic quota validation. If a host with 1 remaining slot attempts to activate two draft listings simultaneously across two browser tabs, database-level locking guarantees that exactly one activation succeeds while the second fails with a "Quota Exceeded" exception.

---

## 21. REVIEWS, RATINGS AND TRUST SIGNALS

Reputation systems establish mutual accountability in decentralized marketplaces. Experience Stays enforces an objective, verified, double-blind review methodology.

### 21.1 Two-Way Double-Blind Review Mechanics (BR-09)
* **Verified Stay Prerequisite:** Reviews can strictly be submitted by a guest and host associated with a booking in status `COMPLETED`. Inquiries, cancelled bookings, or no-shows have zero review rights.
* **14-Day Double-Blind Submission Window:**
  * Following guest checkout, both guest and host receive an invitation to review the stay.
  * A strict 14-calendar-day countdown timer begins.
  * To eliminate retaliatory bias, **neither party can read the other's review until both have submitted, or until the 14-day window expires [APPROVED DIRECTION BR-09]**.
  * Once published, reviews are permanent and cannot be deleted or altered by either party.
* **Category Rating System (Guest Reviews Listing):**
  1. Cleanliness (1 to 5 Stars)
  2. Accuracy of Listing Description (1 to 5 Stars)
  3. Check-in Experience (1 to 5 Stars)
  4. Host Communication (1 to 5 Stars)
  5. Location & Neighborhood (1 to 5 Stars)
  6. Overall Value for Money (1 to 5 Stars)
* **Host Reviews Guest:**
  * Cleanliness & Respect for Property (1 to 5 Stars)
  * House Rules Compliance (1 to 5 Stars)
  * Communication & Friendliness (1 to 5 Stars)
  * Binary Recommendation: "Would you host this guest again?" [Yes / No]

### 21.2 Trust Signals and Quality Badges
* **"Guest Favourite" Recognition [PROPOSED OBJECTIVE CRITERIA - PENDING RATIFICATION]:**
  * Rather than subjective editorial selection, the "Guest Favourite" badge is awarded dynamically by an automated quality algorithm evaluating:
    1. Overall rating >= 4.90 stars across a minimum of 20 verified reviews.
    2. Zero host-initiated cancellations in the preceding 12 months.
    3. Host response rate >= 95% with an average response time < 60 minutes.
    4. Sub-category cleanliness and accuracy ratings >= 4.92 stars.
    5. Incident rate (disputes or safety reports) < 0.5% of completed stays.
* **Property Ranking Tiers (Normal, Silver, Gold) [PENDING BUSINESS RATIFICATION]:**
  * The conceptual tiers "Normal", "Silver", and "Gold" are reserved for a future structured property stratification model.
  * *Status Tag:* **[PENDING]**. These tiers must NOT be implemented as paid promotions or unverified quality scores until leadership confirms exact commercial and physical audit criteria (e.g., in-person physical property inspection for Gold status).

---

## 22. MESSAGING AND NOTIFICATIONS

Experience Stays implements a multi-channel event notification matrix and secure messaging hub.

### 22.1 Role-Wise Notification Catalogue
The following catalogue specifies transactional and operational notifications dispatched across the platform:

| Event ID | Event Name | Target Recipient | Trigger Condition | Delivery Channels | System Priority | User Configurable Opt-Out? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **NOTIF-01** | OTP Authentication | Guest / Host | User requests login / registration | SMS, WhatsApp | URGENT | NO (Security Critical) |
| **NOTIF-02** | New Booking Request | Host & Co-Hosts | Guest submits Request to Book | Push, SMS, Email | HIGH | NO (Transactional SLA) |
| **NOTIF-03** | Booking Request Accepted | Guest | Host clicks Accept | Push, Email, SMS | HIGH | NO (Transactional) |
| **NOTIF-04** | Booking Request Declined | Guest | Host declines / 24h SLA expires | Push, Email, SMS | HIGH | NO (Transactional) |
| **NOTIF-05** | Instant Booking Confirmed | Guest & Host | Payment captured successfully | Push, Email, SMS | URGENT | NO (Transactional) |
| **NOTIF-06** | Payment Captured / Receipt | Guest | Gateway confirms payment capture | Email, In-App | NORMAL | NO (Financial) |
| **NOTIF-07** | Payment Failed | Guest | Gateway returns payment drop/failure | In-App, Push | HIGH | NO (Transactional) |
| **NOTIF-08** | Guest Cancellation | Host & Co-Hosts | Guest cancels confirmed booking | Push, Email, SMS | HIGH | NO (Transactional) |
| **NOTIF-09** | Host Cancellation | Guest & Admin | Host cancels confirmed booking | Push, SMS, Email | URGENT | NO (Critical Safety) |
| **NOTIF-10** | Date Change Request | Host / Guest | Modification requested | Push, In-App | NORMAL | NO (Transactional) |
| **NOTIF-11** | New Structured Message | Guest / Host | Counterparty posts message | Push, In-App | NORMAL | YES (Can mute push) |
| **NOTIF-12** | Upcoming Check-in Guide | Guest | T-24 Hours before scheduled check-in | Push, Email, WhatsApp | NORMAL | YES |
| **NOTIF-13** | Digital Door Code Release | Guest | 08:00 AM on Check-in Date | Push, SMS | HIGH | NO (Access Critical) |
| **NOTIF-14** | Checkout Reminder | Guest | 09:00 AM on Checkout Date | Push, In-App | NORMAL | YES |
| **NOTIF-15** | Payout Scheduled Notice | Host | Booking confirmed (reflects checkout date) | In-App | LOW | YES |
| **NOTIF-16** | Payout Dispatched / UTR | Host | Payout engine executes IMPS/NEFT | Push, SMS, Email | HIGH | NO (Financial) |
| **NOTIF-17** | Payout Placed On Hold | Host & Admin | Dispute or KYC issue blocks payout | Push, Email | URGENT | NO (Financial Exception) |
| **NOTIF-18** | Payout Transfer Failed | Host & Finance | Bank network returns transfer rejection | SMS, Email, Push | URGENT | NO (Financial Exception) |
| **NOTIF-19** | Review Window Opened | Guest & Host | Checkout completed | Push, Email | NORMAL | YES |
| **NOTIF-20** | Review Published | Guest & Host | Double-blind window resolves | Push, In-App | NORMAL | YES |
| **NOTIF-21** | Co-Host Invite Dispatched | Co-Host | Host issues delegation invite | Email, Push | NORMAL | NO (Access Invitation) |
| **NOTIF-22** | Co-Host Invite Accepted | Host | Co-Host accepts delegation | In-App, Push | NORMAL | YES |
| **NOTIF-23** | Co-Host Access Revoked | Co-Host | Host terminates co-host mapping | Email, Push | HIGH | NO (Security Revocation) |
| **NOTIF-24** | Listing Approved | Host | Admin approves submitted property | Push, Email | NORMAL | NO (Lifecycle) |
| **NOTIF-25** | Listing Corrections Needed | Host | Admin requests document re-upload | Push, Email | HIGH | NO (Lifecycle) |
| **NOTIF-26** | Dispute Case Opened | Host & Guest | Formal claim lodged | Email, Push | URGENT | NO (Legal/Dispute) |
| **NOTIF-27** | Dispute Adjudicated | Host & Guest | Admin issues final dispute ruling | Email, Push | HIGH | NO (Legal/Dispute) |
| **NOTIF-28** | Subscription Expiring | Host | T-7 Days before subscription renewal | Push, Email | NORMAL | YES |
| **NOTIF-29** | Subscription Grace Exceeded | Host | Grace period ends; listings paused | Push, Email, SMS | URGENT | NO (Operational) |
| **NOTIF-30** | Security / New Device Login | Guest / Host | Account authenticated from new IP/device | Email, SMS | URGENT | NO (Account Security) |

### 22.2 Anti-Disintermediation & Communication Guardrails
To protect marketplace liquidity and ensure guest safety:
* **Pre-Booking Contact Information Masking:** Before a reservation is confirmed and paid, the in-app chat engine scans for and masks phone numbers, email addresses, external URLs, and social media handles (e.g., displaying `[Contact info hidden until booking is confirmed]`).
* **Attachment Safeguards:** Pre-booking attachments are restricted to approved image formats (JPEG, PNG, WebP) with automated malware scanning and virus inspection. Executable files, archives (.zip), and arbitrary documents (.pdf) are prohibited in pre-booking chats.

---

## 23. TRUST, SAFETY, PRIVACY AND COMPLIANCE

Operating an accommodation marketplace in India entails rigorous compliance with emerging digital data privacy mandates and national tax statutes.

### 23.1 India Digital Personal Data Protection (DPDP) Act 2023 Compliance
Experience Stays operates as a **Data Fiduciary** under the DPDP Act 2023:
* **Explicit, Granular Consent:** During user onboarding, clear, unbundled consent notices are presented in plain language explaining the exact purposes of data collection (identity verification, booking fulfillment, tax reporting).
* **Purpose Limitation:** Personal data collected for KYC or police verification cannot be repurposed for marketing or sold to third-party ad networks.
* **Right to Erasure & Deletion:** Users can request permanent account deletion. However, data retention overrides apply where mandated by statutory law (e.g., financial ledger entries and tax invoices must be retained for 7 years under Section 44AA of the Indian Income Tax Act).
* **Designated Grievance Redressal Officer:** The platform publishes the legal name, contact email, and escalation office of an India-resident Grievance Officer in the application footer and terms of service.

### 23.2 Hospitality Regulatory Compliance in India
* **Foreign Guest Registration (Form C & S-Form):** Indian immigration law mandates that commercial accommodation providers record details of all foreign nationals and submit Form C within 24 hours of arrival to the Foreigners Regional Registration Office (FRRO). Experience Stays captures foreign guest passport numbers, visa details, and arrival vectors in the guest check-in portal to facilitate seamless host compliance.
* **Police Verification & Guest Registers:** The platform provides hosts with a digital export of the Guest Register (Guest Names, Permanent Address, Government ID number, Check-in/out timestamps) formatted to satisfy local municipal police verification requirements.

### 23.3 Compliance Decision Register
The following register tracks the regulatory validation requirements governing Experience Stays:

| Compliance ID | Regulatory Domain | Statutory Authority / Act | Current Product Assumption | Risk / Impact | Validation Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **COMP-01** | Section 194-O Income Tax TDS | Income Tax Act 1961 | Platform deducts 0.1% TDS on gross subtotal for PAN-verified hosts; 1.0% for non-PAN. | High (Tax penalty for non-withholding) | Chartered Accountant (CA) |
| **COMP-02** | Section 9(5) CGST Liability | Central GST Act 2017 | Platform collects and discharges 12% accommodation GST for unregistered homestay hosts. | High (Direct tax liability on platform) | Indirect Tax Counsel |
| **COMP-03** | 18% GST on Platform Take-Rate | Central GST Act 2017 | 10% platform commission is treated as a service fee subject to 18% GST. | Medium (Billing compliance) | Chartered Accountant (CA) |
| **COMP-04** | DPDP Act 2023 Consent & Retention | Ministry of Electronics & IT (MeitY) | Granular consent notices; 7-year financial record retention override on deletion requests. | High (Statutory fines up to ₹250 Cr) | Legal / Privacy Counsel |
| **COMP-05** | Escrow & Nodal Account Settlement | Reserve Bank of India (RBI) | Guest funds held by licensed RBI Payment Aggregator; payout initiated on checkout date. | Critical (Banking compliance) | Payment Gateway Partner & Legal |
| **COMP-06** | Mandatory 11-Month Tenancy Rule | State Rent Control & Tenancy Acts | Long-Term Rental vertical strictly enforces lease terms >= 11 months [BR-08]. | Medium (Legal distinction from short-stay) | Real Estate Legal Advisor |

---

## 24. BUSINESS DOMAIN AND ENTITY INVENTORY

The following inventory defines the core product domain entities and structural relationships governing Experience Stays, without referencing specific database engines or schema languages.

```
+--------------------------------------------------------------------------------------------------+
|                                    BUSINESS DOMAIN ENTITY MAP                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   USER DIRECTORY:                                                                                |
|   [User] 1 --- * [RoleAssignment] (Guest, Host, Co-Host, AdminStaff)                            |
|   [User] 1 --- 1 [HostProfile] 1 --- 1 [PayoutProfile] 1 --- * [BankVerificationRecord]          |
|                                                                                                  |
|   PROPERTY ASSET HIERARCHY:                                                                      |
|   [HostProfile] 1 --- * [Property] 1 --- * [Floor] 1 --- * [RentableUnit] 1 --- 1 [Listing]     |
|   [Property] 1 --- * [CoHostAssignment] * --- 1 [User (Co-Host)]                                 |
|   [Listing] 1 --- * [ListingDocument] (Deed, Electricity Bill, Trade License)                    |
|   [Listing] 1 --- * [AmenityMapping] * --- 1 [AmenityMaster]                                     |
|   [RentableUnit] 1 --- * [RatePlanOverride]                                                      |
|   [RentableUnit] 1 --- * [AvailabilityBlock] (Maintenance, Owner Block, Reservation Lock)        |
|                                                                                                  |
|   RESERVATION & FINANCIAL DOMAIN:                                                                |
|   [Listing] 1 --- * [Booking] * --- 1 [User (Guest)]                                             |
|   [Booking] 1 --- 1 [PolicySnapshot] (Frozen Cancellation Terms)                                 |
|   [Booking] 1 --- 1 [PriceQuote] 1 --- * [ChargeLineItem] (Room, Cleaning, GST, Comm, TDS)       |
|   [Booking] 1 --- * [PaymentAttempt] (Gateway Transaction, Webhook, UTR)                         |
|   [Booking] 1 --- 1 [HostPayout] 1 --- * [PayoutAttempt] (IMPS/NEFT, UTR, FailureCode)           |
|   [Booking] 1 --- * [DisputeClaim] 1 --- * [DisputeEvidence]                                     |
|   [Booking] 1 --- ? [RefundRecord]                                                               |
|                                                                                                  |
|   REPUTATION & COMMUNICATION:                                                                    |
|   [Booking] 1 --- 0..2 [Review] (Guest Review & Host Review within 14-Day Blind Window)          |
|   [Booking] 1 --- 1 [ConversationThread] 1 --- * [Message]                                       |
|   [User] 1 --- * [NotificationEvent]                                                             |
|   [System] 1 --- * [AuditLogEntry] (Immutable administrative & financial tracking)               |
|                                                                                                  |
|   SUBSCRIPTION & ENTITLEMENT DOMAIN:                                                             |
|   [SubscriptionPlan] 1 --- * [OwnerSubscription] * --- 1 [HostProfile]                           |
|   [OwnerSubscription] 1 --- * [AddonPropertyPack]                                                |
|                                                                                                  |
|   FUTURE DOMAINS (PHASE 2 & PHASE 3 ENTITIES - STRICTLY FUTURE):                                 |
|   [RentableUnit] 1 --- * [OTAChannelMapping] 1 --- 1 [ExternalChannelConnection] [FUTURE]        |
|   [ExternalChannelConnection] 1 --- * [ExternalReservation] [FUTURE]                             |
|   [Property] 1 --- * [LongTermLease] 1 --- 1 [TenantApplication] [FUTURE]                        |
|   [LongTermLease] 1 --- * [MonthlyRentInvoice] [FUTURE]                                          |
|   [LongTermLease] 1 --- 1 [SecurityDepositEscrow] [FUTURE]                                       |
+--------------------------------------------------------------------------------------------------+
```

---

## 25. BUSINESS RULES CATALOGUE

The following catalog establishes the authoritative, binding business rules governing system behavior across the Experience Stays marketplace:

* **BR-01: Short-Stay Core Marketplace Model [APPROVED]**  
  The platform operates an Airbnb-style short-term accommodation marketplace providing search, discovery, calendar management, transparent price breakdowns, structured cancellations, verified reviews, and automated owner earnings.
* **BR-02: 10% Platform Commission [APPROVED DIRECTION / TAX BASE PENDING]**  
  Experience Stays levies a baseline 10% platform commission on the chargeable booking subtotal. The exact tax treatment and whether the fee applies to cleaning surcharges requires formal CA ratification.
* **BR-03: Automated Checkout-Date Host Payout [APPROVED]**  
  For all short-stay accommodations, host payouts MUST automatically initiate on the guest's scheduled checkout date (in property-local timezone), NOT on the check-in date. Actual bank account credit timing remains subject to payment partner processing.
* **BR-04: Mandatory Payout Hold on Open Exceptions [APPROVED]**  
  Any unresolved guest dispute, pending cancellation refund, suspected host fraud, or bank account verification failure immediately places an automated hold on the associated host payout.
* **BR-05: Dual Financial Visibility ("Guest Paid" vs. "You Earn") [APPROVED]**  
  Every reservation record must maintain two distinct, reconciled financial viewpoints displaying gross transaction volume, cleaning fees, GST, platform take-rate, Section 194-O TDS withholding, and net host disbursement.
* **BR-06: Configurable Owner Subscriptions & Quotas [APPROVED CONFIGURABILITY / VALUES PENDING]**  
  Owner listing subscriptions, validity durations, included active property quotas, and extra-property add-on packs must be dynamically configurable by Super Admin.
* **BR-07: India-Specific Identity & Bank Compliance [APPROVED DIRECTION]**  
  Hosts must undergo PAN verification, Penny-Drop bank verification matching legal identity, and submit valid proof of right to list prior to listing activation.
* **BR-08: Mandatory 11-Month Minimum Term for Long-Term Rentals [APPROVED - FUTURE VERTICAL 3]**  
  The future Long-Term Rental vertical strictly prohibits rental inquiries, agreements, or leases under 11 months duration.
* **BR-09: Double-Blind 14-Day Review Publication [APPROVED DIRECTION]**  
  Stay reviews operate under a strict 14-day double-blind model. Neither party can view the other's review until both have submitted or the 14-day window closes.
* **BR-10: OTA Channel Management Scope [APPROVED DIRECTION - FUTURE VERTICAL 2]**  
  Multi-channel inventory and rate distribution is recognized in the long-term architecture, subject to formal partner API agreements and commercial licensing.
* **BR-11: Frozen Policy Snapshot Invariance [APPROVED]**  
  Confirmed bookings are permanently governed by the exact cancellation policy snapshot active at the moment of booking confirmation; subsequent host edits apply only to future bookings.
* **BR-12: Zero Automatic Refund on Early Checkout [APPROVED]**  
  An early guest departure does not automatically recalculate host earnings or trigger a refund. Any refund for unused nights remains at the host's contractual discretion.
* **BR-13: Integer Paise Accounting Standard [APPROVED]**  
  All monetary calculations, fee splits, GST allocations, and ledger records must be stored and computed as 64-bit integers in Indian Paise (₹1.00 = 100 Paise).
* **BR-14: Concurrency-Safe Inventory Locking [APPROVED]**  
  A 15-minute temporary inventory lock must be atomically applied when a guest proceeds to checkout, preventing double-booking race conditions.
* **BR-15: Preservation of Booked Guest Obligations [APPROVED]**  
  If a listing is paused, unlisted, or suspended by the host or admin, all pre-existing confirmed bookings remain legally binding and active.
* **BR-16: Strict Co-Host Financial Masking [APPROVED]**  
  Co-hosts have zero access to the host's banking details, payout profiles, tax filings (PAN/GSTIN), or earnings dashboards.
* **BR-17: Maker-Checker Dual Authorization on High-Value Overrides [APPROVED]**  
  Manual administrative payouts or discretionary refunds exceeding ₹25,000 require two distinct staff approvals (Support Specialist initiator + Finance Lead approver).
* **BR-18: Maximum Short-Stay Duration Cap [APPROVED]**  
  Bookings within Vertical 1 cannot exceed 30 consecutive nights. Any stay exceeding 30 nights must be split or directed to the long-term rental vertical.
* **BR-19: 24-Hour Host SLA for Booking Requests [APPROVED]**  
  Hosts have exactly 24 hours to accept or decline a Request to Book. Failure to respond within 24 hours triggers automated request expiration and voiding of pre-authorized funds.
* **BR-20: Penny-Drop Name Matching Requirement [APPROVED]**  
  A host bank account is approved for payouts only when the beneficiary name returned by the banking network matches the host's verified PAN/KYC name with high confidence.
* **BR-21: Zero Client Trust in Pricing [APPROVED]**  
  Client applications cannot submit calculated price totals. The server generates and verifies all price quotes.
* **BR-22: Quote Price Invariance [APPROVED]**  
  Host rate changes apply strictly to future search quotes and never affect active quotes or confirmed reservations.
* **BR-23: DPDP Purpose Limitation [APPROVED]**  
  Identity verification documents collected for KYC or police compliance cannot be repurposed for marketing or sold to third parties.
* **BR-24: Form C Compliance for Foreign Guests [APPROVED]**  
  The system must capture passport and visa details for all non-Indian guests to enable host compliance with Indian immigration Form C mandates.
* **BR-25: Concurrency-Safe Subscription Quota Activation [APPROVED]**  
  Listing activations evaluate available subscription quotas using atomic database-level locking to prevent quota overselling.
* **BR-26: Pre-Booking Contact Information Masking [APPROVED]**  
  Phone numbers, email addresses, and external links are automatically masked in pre-booking chats to prevent disintermediation.
* **BR-27: Non-Refundable Rate Plan Rigidity [APPROVED]**  
  Bookings confirmed under a Non-Refundable rate plan waive all rights to accommodation refunds upon confirmation, regardless of cancellation lead time.
* **BR-28: Chat Messages Never Silently Modify State [APPROVED]**  
  Text agreements between guest and host in messaging threads have zero transactional effect until formally executed via an authoritative Reservation Amendment Object.
* **BR-29: Verified Stay Prerequisite for Reviews [APPROVED]**  
  Only bookings reaching status `COMPLETED` can submit reviews. Inquiries, cancellations, and no-shows have zero review rights.
* **BR-30: Automated Review Expiration [APPROVED]**  
  If only one party submits a review within the 14-day window, that review is published upon window closure, and the other party's review right is permanently revoked.
* **BR-31: Single Host Response to Reviews [APPROVED]**  
  Hosts are permitted exactly one public, permanent response to a guest review. No subsequent rebuttal threads are permitted.
* **BR-32: Emergency Safety Delisting [APPROVED]**  
  Super Admin retains the authority to immediately suspend any listing reported for severe safety, hygiene, or fraud infractions.
* **BR-33: Automatic Calendar Block on Pending Approval [APPROVED]**  
  Dates associated with an active Request to Book are temporarily held to prevent overlapping instant bookings until the host decides.
* **BR-34: Statutory 7-Year Financial Data Retention [APPROVED]**  
  User deletion requests under the DPDP Act 2023 cannot purge financial transaction ledgers, tax invoices, and booking receipts, which must be retained for 7 years under Indian tax statutes.
* **BR-35: Transparent Address Masking Prior to Confirmation [APPROVED]**  
  Exact street addresses and precise map coordinates are masked prior to booking confirmation and released only upon verified payment capture.

---

## 26. FUNCTIONAL REQUIREMENTS CATALOGUE

This catalog establishes the comprehensive functional requirements governing Experience Stays. Every requirement is assigned a stable identifier, actor, workflow, business rules, and acceptance criteria.

### 26.1 Guest Surface Functional Requirements
* **GUEST-001: Mobile & Email OTP Authentication**
  * *Description:* Secure passwordless authentication via SMS and Email OTP.
  * *Actor:* Guest
  * *Preconditions:* Unauthenticated user.
  * *Main Workflow:* User inputs mobile number or email; system dispatches 6-digit OTP (120s TTL); user enters code; system validates and issues session token.
  * *Business Rules:* Max 3 attempts per OTP; 60s cooldown between resends; rate limited to 5 OTP requests per hour per IP.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-002: Dynamic Explore Feed Browsing**
  * *Description:* Vertically stacked feed composed of horizontal property carousels.
  * *Actor:* Guest
  * *Preconditions:* Guest opens home screen.
  * *Main Workflow:* App sends geolocation coordinates; server returns tailored carousels (Recently Viewed, Nearby, Jaipur Stays, Weekend Getaways); carousels render 2–3 cards in view, up to 7 items before "See All" card.
  * *Business Rules:* Empty carousels suppressed; cards display nightly rate, rating, location, and Guest Favourite badge.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-003: Hierarchical Map & Price Marker Exploration**
  * *Description:* Two-tiered map interface transitioning from city clusters to property price markers.
  * *Actor:* Guest
  * *Preconditions:* Search executed on broad region.
  * *Main Workflow:* Map renders high-level City Cluster markers; guest taps city marker; map zooms into city bounds; individual property price markers (e.g., "₹8,500") appear at approximate coordinates; bottom drawer syncs matching listings.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-004: Wishlist Collection Management**
  * *Description:* Save properties to named collections with cross-device synchronization.
  * *Actor:* Guest
  * *Preconditions:* Authenticated guest.
  * *Main Workflow:* Tapping heart icon opens modal to select or create a collection; backend updates cloud profile; synced across all logged-in devices.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-005: Property Detail Exploration**
  * *Description:* Comprehensive listing information, photo gallery, amenities, and house rules.
  * *Actor:* Guest
  * *Preconditions:* Guest selects property card.
  * *Main Workflow:* System displays gallery, specs, amenities checklist, house rules, Things to Know, Host profile, and interactive booking widget with approximate map circle.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-006: Pre-Booking Host Inquiry**
  * *Description:* Contextual messaging linked directly to a property before booking.
  * *Actor:* Guest
  * *Preconditions:* Guest views PDP.
  * *Main Workflow:* Guest taps "Contact Host", enters message; system generates property-linked conversation thread; contact masking enforced prior to booking confirmation.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-007: Structured Stay Modification Requests**
  * *Description:* Formal in-app requests for discounts, early check-in, late checkout, and date changes.
  * *Actor:* Guest
  * *Preconditions:* Active inquiry or confirmed booking exists.
  * *Main Workflow:* Guest submits structured request card; host reviews and clicks Accept/Decline; system issues formal amendment; chat messages alone never modify financial or booking records [BR-28].
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-008: Trips Management Dashboard**
  * *Description:* Chronological organization of Upcoming, Current, Past, and Cancelled stays.
  * *Actor:* Guest
  * *Preconditions:* Authenticated guest.
  * *Main Workflow:* Displays confirmed reservation cards with check-in guides, door codes (released on check-in morning), tax invoices, and cancellation triggers.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-009: Digital Check-in & In-Stay Concierge**
  * *Description:* Access to Wi-Fi passwords, house manual, and caretaker contacts during active stay.
  * *Actor:* Guest
  * *Preconditions:* Booking status is `CHECKED_IN`.
  * *Main Workflow:* App unlocks in-stay dashboard displaying direct emergency contacts, Wi-Fi credentials, and house guide.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **GUEST-010: DPDP Data Privacy & Profile Controls**
  * *Description:* User controls for profile data, consent preferences, data download, and account deletion.
  * *Actor:* Guest
  * *Preconditions:* Authenticated guest.
  * *Main Workflow:* User can update public name/avatar, view DPDP consent records, request data archive, or submit deletion request subject to 7-year statutory tax retention [BR-34].
  * *Priority:* MUST HAVE | *Status:* [APPROVED]

### 26.2 Host Surface Functional Requirements
* **HOST-001: Host Onboarding & KYC Verification**
  * *Description:* Collection and validation of PAN, government identity, and proof of right to list.
  * *Actor:* Host
  * *Preconditions:* Authenticated user.
  * *Main Workflow:* Host enters PAN, uploads Aadhaar/Passport, and submits property deed or utility bill; automated checks execute; manual verification queued.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-002: Penny-Drop Bank Verification**
  * *Description:* Automated bank account verification via ₹1.00 penny-drop API call.
  * *Actor:* Host
  * *Preconditions:* Host inputs Bank Account Number and IFSC.
  * *Main Workflow:* Banking API deposits ₹1.00; system compares returned beneficiary name against verified PAN name; approves bank profile on high-confidence match.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-003: Multi-Tier Property Hierarchy Setup**
  * *Description:* Configuration of properties, floors, rentable units, and public listings.
  * *Actor:* Host
  * *Preconditions:* Onboarded host.
  * *Main Workflow:* Host creates master property asset, configures rentable units (exclusive villa vs. multi-unit pool), and authors public listing content.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-004: Interactive Calendar & Date Blocking**
  * *Description:* Visual calendar for managing availability, manual blocks, and minimum stay rules.
  * *Actor:* Host / Co-Host
  * *Preconditions:* Active listing exists.
  * *Main Workflow:* Host selects date range on monthly grid; toggles block/unblock; sets minimum night stay rules; updates reflected immediately.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-005: Dynamic Pricing & Seasonal Overrides**
  * *Description:* Rate plan management including weekend pricing, holiday overrides, and extra guest fees.
  * *Actor:* Host
  * *Preconditions:* Active listing exists.
  * *Main Workflow:* Host configures base rate, Friday/Saturday rates, custom date overrides, and per-guest surcharges; verified quote preview generated.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-006: Request-to-Book Evaluation (24h SLA)**
  * *Description:* Review and accept/decline booking requests within a strict 24-hour window.
  * *Actor:* Host / Co-Host
  * *Preconditions:* New booking request submitted.
  * *Main Workflow:* Host receives alert with 24h countdown; reviews guest profile and message; clicks Accept (captures payment) or Decline (releases hold).
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-007: Transparent Financial Dashboard ("Guest Paid" vs "You Earn")**
  * *Description:* Itemized breakdown of gross transaction volume, commission, GST, TDS, and net payout.
  * *Actor:* Host
  * *Preconditions:* Confirmed reservation exists.
  * *Main Workflow:* Host inspects reservation earnings; system renders gross subtotal, 10% platform fee, 18% GST on fee, Section 194-O TDS withholding, and scheduled checkout-date payout.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-008: Co-Host Delegation & Permission Scoping**
  * *Description:* Invite co-hosts with property-specific, granular operational permissions.
  * *Actor:* Host
  * *Preconditions:* Active listing exists.
  * *Main Workflow:* Host enters co-host email; selects property; toggles permissions (Messaging, Calendar, Bookings); sends secure invitation token.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **HOST-009: Subscription & Entitlement Purchase**
  * *Description:* Purchase active listing subscription plans and extra-property add-on packs.
  * *Actor:* Host
  * *Preconditions:* Host dashboard access.
  * *Main Workflow:* Host selects plan tier, completes payment via gateway, and receives expanded active listing quota with atomic concurrency locking.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]

### 26.3 Co-Host Surface Functional Requirements
* **COHOST-001: Delegated Session Scoping**
  * *Description:* Co-host dashboard restricted strictly to assigned properties.
  * *Actor:* Co-Host
  * *Preconditions:* Co-host accepts host invitation.
  * *Main Workflow:* System resolves co-host mappings on login; renders ONLY delegated properties; all other platform inventory is inaccessible.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **COHOST-002: Guest Operations & Messaging**
  * *Description:* Exchange messages and structured stay requests with guests of assigned listings.
  * *Actor:* Co-Host
  * *Preconditions:* Permission `CAN_MESSAGE_GUESTS == TRUE`.
  * *Main Workflow:* Co-host accesses thread, answers inquiries, and sends check-in access guides.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **COHOST-003: Operational Calendar Management**
  * *Description:* Block dates for maintenance and cleaning on assigned units.
  * *Actor:* Co-Host
  * *Preconditions:* Permission `CAN_MANAGE_CALENDAR == TRUE`.
  * *Main Workflow:* Co-host blocks specific dates for repairs; cannot override confirmed bookings.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **COHOST-004: Strict Financial Shielding**
  * *Description:* Absolute prohibition of co-host access to host banking, payouts, PAN, and earnings.
  * *Actor:* Co-Host
  * *Preconditions:* Any co-host session.
  * *Main Workflow:* System enforces hardcoded security boundaries: Financial navigation items omitted; API returns 403 Forbidden on financial endpoints.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]

### 26.4 Super Admin Surface Functional Requirements
* **ADMIN-001: Central Marketplace Overview Dashboard**
  * *Description:* Real-time operational metrics across GMV, listings, disputes, and settlement queues.
  * *Actor:* Super Admin / Staff
  * *Preconditions:* Authenticated admin staff.
  * *Main Workflow:* Renders live KPI widgets, pending KYC queues, high-risk flags, and financial batch statuses.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **ADMIN-002: Listing Moderation & Document Verification**
  * *Description:* Dual-pane document inspection and listing approval/rejection.
  * *Actor:* Admin Verification Specialist
  * *Preconditions:* Listing in `PENDING_VERIFICATION`.
  * *Main Workflow:* Specialist reviews property specs against uploaded deed/utility bill; clicks Approve, Reject, or Request Corrections with reason code.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **ADMIN-003: Booking Dispute Arbitration**
  * *Description:* Case management console for arbitrating guest-host damage or defect claims.
  * *Actor:* Dispute Specialist
  * *Preconditions:* Dispute claim opened.
  * *Main Workflow:* Specialist reviews evidence, policy snapshot, and transcripts; issues binding ruling (dismissal, partial refund, or full cancellation).
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **ADMIN-004: Dual-Authorization Financial Overrides (Maker-Checker)**
  * *Description:* Two-signature workflow for manual payout releases or refunds > ₹25,000.
  * *Actor:* Support Specialist (Maker) & Finance Lead (Checker)
  * *Preconditions:* High-value financial adjustment initiated.
  * *Main Workflow:* Specialist queues adjustment; Finance Lead reviews justification and counter-signs; system executes refund via gateway.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **ADMIN-005: Platform Taxonomy & Subscription Configuration**
  * *Description:* Authoring of amenity masters, property categories, commission baselines, and subscription plans.
  * *Actor:* Super Admin
  * *Preconditions:* Super Admin role.
  * *Main Workflow:* Admin updates platform master catalogs and adjusts subscription plan pricing and property quotas dynamically.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **ADMIN-006: Immutable System Audit Logging**
  * *Description:* Append-only audit logging of all administrative and financial actions.
  * *Actor:* System / All Staff
  * *Preconditions:* Any admin mutation executed.
  * *Main Workflow:* System immutably records actor ID, timestamp, target entity, parameter diff, and mandatory reason code.
  * *Priority:* MUST HAVE | *Status:* [APPROVED]

### 26.5 Booking & Transactional Requirements
* **BOOK-001: 15-Minute Concurrency Inventory Lock**
  * *Description:* Distributed locking of dates during active guest checkout to prevent double-booking.
  * *Actor:* System / Guest
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **BOOK-002: Frozen Policy Snapshot Binding**
  * *Description:* Binding of active cancellation terms into an immutable snapshot upon booking confirmation.
  * *Actor:* System
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **PAY-001: Automated Checkout-Date Payout Initiation**
  * *Description:* Automated triggering of host payout on guest checkout date (12:00 PM property local time).
  * *Actor:* System / Settlement Engine
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **PAY-002: Automated Payout Hold on Open Disputes**
  * *Description:* Immediate suspension of scheduled payout if an unresolved dispute exists on checkout date.
  * *Actor:* System
  * *Priority:* MUST HAVE | *Status:* [APPROVED]
* **PAY-003: Integer Paise Ledger Accounting**
  * *Description:* Exact mathematical accounting in 64-bit integer paise eliminating floating-point rounding errors.
  * *Actor:* System / Ledger
  * *Priority:* MUST HAVE | *Status:* [APPROVED]

---

## 27. NON-FUNCTIONAL REQUIREMENTS

The following quality requirements establish the engineering standards governing Experience Stays, without referencing specific software frameworks or cloud hosting vendors.

### 27.1 Security Architecture
* **Encryption Standards:** Full Transport Layer Security (TLS 1.3) enforced across all public and internal communications. Storage of sensitive data at rest (PAN numbers, bank account numbers, identity documents) encrypted using AES-256 standard.
* **Payment Form Security:** Payment collection executed strictly via PCI-DSS SAQ A compliant hosted fields or redirect checkouts provided by licensed payment gateways. Zero raw credit card or CVV data enters or traverses Experience Stays application servers.
* **Role-Based Least Privilege:** Enforce strict RBAC with session tokens carrying cryptographic role scopes. Internal API endpoints validate actor permissions and reject unauthorized operations with HTTP 403 Forbidden.

### 27.2 Data Privacy & DPDP Compliance
* **Data Minimization:** Collect only personal attributes strictly required for booking fulfillment, identity verification, or tax compliance.
* **Immutable Auditability:** Financial transactions, tax ledgers, and administrative overrides must be stored in tamper-evident, append-only logs retained for a minimum statutory period of 7 years.

### 27.3 Reliability & Availability
* **High Availability Target:** The core discovery, search, booking, and payment services must achieve an uptime SLA of **99.9%** (excluding scheduled, off-peak maintenance windows announced 48 hours in advance).
* **Zero Data Loss in Financial Transactions:** Payout batches, payment callbacks, and ledger entries must achieve an RPO (Recovery Point Objective) of exactly **0 seconds** and an RTO (Recovery Time Objective) < **15 minutes**.

### 27.4 Performance & Latency SLAs
* **Search Response Latency:** Global text and filtered search queries must return results within **< 500 milliseconds** under standard 4G mobile network conditions for 95% of requests.
* **Authoritative Quote Generation:** Real-time price quote generation and 15-minute inventory lock execution must complete within **< 1,200 milliseconds**.
* **Payment Webhook Processing:** Inbound payment gateway webhook callbacks must be acknowledged and processed within **< 2.0 seconds** to guarantee real-time booking confirmation.

### 27.5 Usability & Accessibility
* **Mobile-First Responsiveness:** All guest and host interfaces must be fully responsive, supporting thumb-zone interaction on smartphones and touch-friendly controls.
* **Accessibility Standards:** Web and mobile user interfaces must adhere to **WCAG 2.1 Level AA** compliance, ensuring adequate color contrast ratios, screen-reader compatibility, and accessible touch targets (minimum 48x48 dp).

### 27.6 Localization & Regional Readiness
* **Language Support:** Architectural readiness for bi-lingual user experience in **English and Hindi** for primary guest discovery, booking vouchers, and SMS alerts.
* **Currency Formatting:** Strict Indian numbering format (e.g., ₹1,50,000.00) across all consumer-facing pricing displays and financial statements.

---

## 28. EDGE CASES AND FAILURE SCENARIOS

This section provides an exhaustive analysis of failure modes, race conditions, and edge cases across the marketplace.

| Scenario ID | Trigger Condition | Expected System & Business Behavior | User-Visible Outcome | Financial Impact | Operations Team Involvement | Audit Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **EDGE-01** | Two guests attempt to book the same exclusive villa for overlapping dates simultaneously. | Atomic distributed lock acquired by Guest A on step 9; Guest B's lock request rejected. | Guest A proceeds to payment. Guest B sees: *"Dates currently held by another traveler."* | Zero impact; prevents double-booking. | None (automated concurrency control). | Lock acquisition logged with timestamp and quote ID. |
| **EDGE-02** | Guest payment succeeds at gateway, but mobile client crashes before loading confirmation page. | Gateway webhook arrives asynchronously; server verifies signature and marks booking `CONFIRMED`. | Upon reopening app, booking appears in Trips hub; confirmation SMS/email already received. | Booking confirmed; funds accounted. | None. | Webhook processing logged with transaction UTR. |
| **EDGE-03** | Guest abandons checkout funnel after initiating payment intent; 15-min TTL elapses. | Automated background cleanup task expires quote; inventory lock released; calendar unblocked. | If guest returns after 15 mins, screen shows: *"Quote expired. Please re-select dates."* | Zero impact; funds not captured. | None. | Lock release event logged. |
| **EDGE-04** | Payment gateway delivers identical payment confirmation webhook twice (duplicate delivery). | Webhook endpoint enforces idempotency key on Gateway Transaction ID; second callback ignored. | Guest experiences seamless confirmation; zero duplicate vouchers issued. | Zero duplicate charge; zero duplicate booking. | None. | Duplicate webhook ignored and logged. |
| **EDGE-05** | Payment callback delayed by 45 minutes due to banking network outage; arrives after lock expired. | System inspects inventory. If still free, confirms booking. If booked by another, issues instant full auto-refund. | Guest either receives confirmation or automated refund alert explaining network delay. | Net zero; full refund reversed if dates lost. | Finance ops alerted to verify refund reversal. | Late callback and refund reconciliation logged. |
| **EDGE-06** | Host declines booking request after guest payment authorization held by gateway. | System voids payment authorization immediately; releases temporary calendar block. | Guest notified: *"Host declined request. Pre-authorization released to your card."* | Pre-authorization hold voided; zero net charge. | None. | Request decline and void event logged. |
| **EDGE-07** | Host fails to respond to Request to Book within 24-hour SLA window. | System executes automated expiration job at T+24:00:01; voids payment authorization. | Guest notified: *"Request expired. Hold released."* Host receives warning on response metrics. | Zero financial loss to guest. | System flags host response metric degradation. | Auto-expiration logged with SLA breach flag. |
| **EDGE-08** | Host attempts to manually block calendar dates currently locked by a guest in checkout. | System intercepts block request; returns warning: *"Dates currently locked in checkout."* | Host sees error modal; must wait 15 minutes for lock to resolve. | Prevents host from preempting active checkout. | None. | Intercepted block attempt logged. |
| **EDGE-09** | Host pauses or unlists listing while future confirmed bookings exist on calendar. | Listing removed from search results; **all existing confirmed bookings remain active and binding [BR-15]**. | Host dashboard displays: *"Listing paused. You must honor 3 upcoming reservations."* | Host remains obligated to fulfill stays or face cancellation penalty. | Support alerted to monitor upcoming check-ins. | Status change logged with active booking links. |
| **EDGE-10** | Host account suspended by Super Admin due to severe safety violation with upcoming bookings. | Admin console triggers Booking Relocation Workflow: Admin evaluates guest safety risk; cancels bookings. | Guests receive urgent alert and 100% full refund + travel credit assistance. | Host payouts voided; host assessed penalty. | High: Support re-books guests in alternate accommodations. | Full suspension audit log with incident report. |
| **EDGE-11** | Primary host revokes Co-Host access while co-host is actively messaging a guest. | Co-host active session terminated instantly; subsequent API requests return 403 Forbidden. | Co-host screen displays: *"Access revoked by listing owner."* Chat disconnected. | Zero financial impact. | None. | Revocation logged with timestamp and actor ID. |
| **EDGE-12** | Co-host attempts to manipulate API payload to view host bank account or earnings. | API gateway enforces role boundary; intercepts request; returns 403 Forbidden; flags security alert. | Co-host receives permission error. Zero financial data returned. | Zero security breach. | Risk team alerted to investigate privilege breach. | Security intrusion attempt logged. |
| **EDGE-13** | Host edits bank account details 2 hours before scheduled checkout-date payout. | System places automated 48-hour security hold on payouts; requires penny-drop re-verification. | Host notified: *"Bank details updated. Payout on hold for 48 hours for fraud verification."* | Payout safely delayed until bank identity confirmed. | Finance team reviews bank match report. | Bank change and payout hold logged. |
| **EDGE-14** | Guest files formal dispute regarding uninhabitable property at 10:00 AM on checkout date. | System immediately places an automated **Administrative Payout Hold [BR-04]** on host payout. | Host dashboard shows: *"Payout held due to active guest dispute #DISP-9812."* | Host payout frozen; funds remain protected in escrow. | Dispute Specialist assigned to arbitrate within 24h. | Dispute creation and payout hold logged. |
| **EDGE-15** | Banking payout API fails during IMPS transfer on checkout date (bank network timeout). | System catches error; sets payout status to `RETRY_SCHEDULED`; queues auto-retry in 4 hours. | Host statement displays: *"Payout processing; brief bank network delay."* | Zero funds lost; auto-retry executes. | Finance ops alerted if retry fails twice. | API failure response code and retry event logged. |
| **EDGE-16** | Guest departs property 2 days early and demands full refund for unused nights. | System enforces **Rule BR-12**: Zero automatic refund. Request routed to host for review. | Guest sees: *"Early checkout logged. Refund request submitted for host review."* | Host retains full payout unless host voluntarily approves partial refund. | Support intervenes only if host consents. | Early departure and host response logged. |
| **EDGE-17** | Guest fails to arrive at property on check-in date (Guest No-Show). | Reservation marked `NO_SHOW`; cancellation terms applied; host scheduled payout remains active. | Guest receives no-show notice. Host retains full scheduled earnings per policy. | Host receives full net payout on scheduled checkout date. | None. | No-show event logged. |
| **EDGE-18** | Host cancels confirmed booking 48 hours prior to guest arrival. | System cancels booking; issues 100% immediate guest refund; charges host cancellation penalty fee. | Guest receives full refund alert + priority rebooking assistance. Host calendar blocked. | Host charged penalty; listing search ranking degraded. | High: Support assists stranded guest. | Host cancellation penalty and audit record logged. |
| **EDGE-19** | Host reaches active property subscription quota and attempts concurrent activations across two tabs. | Atomic database lock evaluates quota; first request succeeds; second request throws quota error. | Tab 1: *"Listing Activated."* Tab 2: *"Subscription Quota Exceeded. Purchase Add-on Pack."* | Prevents unauthorized listing activation. | None. | Concurrency conflict and quota check logged. |
| **EDGE-20** | Chargeback notification received from bank 15 days after host payout was completed. | System opens Chargeback Case; attempts dispute defense with signed check-in proof; debits host balance. | Host notified of bank chargeback; future payouts held until balance recovered. | Platform incurs provisional debit; recovered from host future earnings. | Finance & Legal teams prepare dispute pack. | Chargeback ledger entry and evidence logged. |

---

## 29. ACCEPTANCE CRITERIA AND QA SCENARIOS

The following structured acceptance criteria define the validation standards for development and quality assurance engineering.

### 29.1 Critical Path Acceptance Scenarios (Given / When / Then)

#### Scenario QA-01: Double-Booking Prevention Under Concurrent Checkout
* **Given:** An exclusive villa listing is available for dates `2026-12-24` to `2026-12-28`.
* **When:** Guest A and Guest B simultaneously click "Reserve" at millisecond `T0`, and both complete payment intent within the 15-minute window.
* **Then:**
  1. The distributed inventory locking mechanism must grant the lock strictly to Guest A.
  2. Guest B must receive an immediate API response indicating that dates are currently held.
  3. The master availability calendar must record exactly one confirmed booking.
  4. Under zero circumstances can both guests hold confirmed reservations for overlapping dates on exclusive inventory.

#### Scenario QA-02: Mathematical Paise-Level Financial Reconciliation
* **Given:** A confirmed 3-night booking with base subtotal ₹30,000, cleaning fee ₹1,500, and 12% accommodation GST (₹3,780).
* **When:** The transaction ledger commits to the database upon payment confirmation.
* **Then:**
  1. `Guest_Paid` must equal exactly `3,528,000` paise (₹35,280.00).
  2. `Platform_Commission` must equal exactly `315,000` paise (₹3,150.00).
  3. `GST_on_Commission` (18%) must equal exactly `56,700` paise (₹567.00).
  4. `TDS_Section_194O` (0.1%) must equal exactly `3,150` paise (₹31.50).
  5. `Host_Net_Payout` must equal exactly `2,775,150` paise (₹27,751.50).
  6. The sum of Host Net Payout + Commission + GST lines + TDS must reconcile with Guest Paid to exactly 0 paise variance.

#### Scenario QA-03: Automated Payout Initiation Strictly on Checkout Date (BR-03)
* **Given:** A confirmed booking with check-in on `2026-12-10` and checkout on `2026-12-15` at a property in Jaipur (IST timezone).
* **When:** The system clock reaches `2026-12-10 12:00 PM IST` (Check-in Date).
* **Then:** Payout state must remain `SCHEDULED` or `UPCOMING`; zero payout instruction is dispatched to the banking API.
* **When:** The system clock reaches `2026-12-15 12:00 PM IST` (Checkout Date).
* **Then:** The payout preflight suite executes; payout state transitions to `PROCESSING`; and an idempotent payout payload is transmitted to the banking partner API.

#### Scenario QA-04: Mandatory Payout Hold on Open Dispute (BR-04)
* **Given:** A booking reaching its checkout date `2026-12-15` with a scheduled host payout of ₹27,751.50.
* **When:** The guest files a formal defect dispute at `2026-12-15 09:30 AM IST` prior to batch execution.
* **Then:**
  1. The payout state must immediately transition to `ON_HOLD`.
  2. The automated 12:00 PM payout batch must skip this transaction.
  3. An alert must be generated in the Super Admin Dispute Queue.
  4. Funds must remain held in nodal escrow until administrative dispute resolution.

#### Scenario QA-05: Host Earnings Protection on Unilateral Early Checkout (BR-12)
* **Given:** An active 5-night reservation where the guest departs after 2 nights.
* **When:** The guest marks "Completed Checkout" on Day 2 without a host-accepted date change amendment.
* **Then:**
  1. The system must NOT automatically recalculate or reduce the host's earnings for the remaining 3 nights.
  2. The host scheduled payout must remain unchanged.
  3. A discretionary refund request is routed to the host; if declined, the full original payout executes on the original checkout date.

#### Scenario QA-06: Co-Host Privilege Boundary & Banking Data Shield (BR-16)
* **Given:** An authenticated user possessing strictly the `CO_HOST` role for Property `PROP-101`.
* **When:** The co-host attempts to access the endpoint `/api/v1/host/properties/PROP-101/payout-profile` or `/earnings`.
* **Then:**
  1. The API Gateway must reject the request with HTTP `403 Forbidden`.
  2. The response body must contain zero bank account numbers, IFSC codes, PAN identifiers, or earnings figures.
  3. A security audit event must be logged recording an unauthorized data access attempt.

#### Scenario QA-07: Concurrency-Safe Subscription Quota Enforcement (BR-25)
* **Given:** A host on a subscription plan permitting 3 active listings, currently possessing 2 active listings and 2 draft listings.
* **When:** The host attempts to activate both draft listings concurrently across two separate browser sessions.
* **Then:**
  1. The database-level locking mechanism must permit exactly one activation.
  2. The second activation must fail immediately with a "Subscription Quota Exceeded" error.
  3. The host's total active listing count must remain exactly 3.

#### Scenario QA-08: Validation of 11-Month Term for Future Long-Term Rental (BR-08)
* **Given:** The future Long-Term Rental vertical search or lease creation module.
* **When:** A user attempts to search for or author a tenancy agreement with a duration of 10 months.
* **Then:**
  1. The system must reject the input with validation error: *"Minimum lease term for Long-Term Rentals is 11 months."*
  2. The system must prevent creation of any rental agreement under 11 months duration.

#### Scenario QA-09: Maker-Checker Dual Authorization on High-Value Refunds (BR-17)
* **Given:** A customer support specialist attempting to issue a discretionary guest refund of ₹35,000 (exceeding the ₹25,000 threshold).
* **When:** The support specialist submits the refund request.
* **Then:**
  1. The refund status must be set to `PENDING_SECOND_APPROVAL`.
  2. Zero refund instruction is transmitted to the payment gateway.
  3. A task is dispatched to the Finance Operations Lead queue.
  4. Only after the Finance Lead signs off does the payment gateway refund execute.

---

## 30. ADMIN, SUPPORT AND FINANCE OPERATIONS

Enterprise marketplace operations demand structured back-office workflows, operational service level agreements (SLAs), and strict governance controls.

### 30.1 Operational Service Level Agreements (SLAs)
| Operational Process | Target SLA Window | Responsible Team / Sub-Role | Escalation Path if Breached |
| :--- | :--- | :--- | :--- |
| **Host Listing Verification** | < 24 Hours from submission | Verification Team Specialist | Verification Lead -> Head of Operations |
| **Host Penny-Drop Bank Review** | < 2 Hours (if automated match fails) | Finance Operations Specialist | Finance Lead |
| **Guest Urgent In-Stay Safety Ticket** | < 15 Minutes (24/7 Queue) | Trust & Safety Rapid Response | Operations Director & On-Call Executive |
| **Guest General Support Inquiry** | < 60 Minutes (8:00 AM - 10:00 PM) | Customer Support Tier 1 | Support Supervisor |
| **Guest-Host Dispute Adjudication** | < 48 Hours from evidence cutoff | Dispute Specialist | Senior Legal / Operations Arbitrator |
| **Failed Payout Exception Resolution** | < 12 Hours from bank network reject | Settlement Operations Specialist | Finance Controller |

### 30.2 Maker-Checker Dual-Authorization Procedures
To mitigate internal fraud and operational error, any high-impact mutation follows the Maker-Checker protocol:
1. **Initiation (Maker):** An authorized Support Specialist or Finance Operations Analyst drafts the action (e.g., releasing an on-hold payout of ₹85,000 or granting a goodwill guest compensation > ₹25,000). The initiator enters a mandatory business rationale and attaches supporting evidence (chat logs, damage photos).
2. **Review & Approval (Checker):** A supervisory user holding the `FINANCE_LEAD` or `SUPER_ADMIN` role reviews the draft in a dedicated authorization queue. The checker verifies evidence and either countersigns with an approval token or rejects with revision notes.
3. **Execution & Auditing:** The system executes the financial instruction only upon receipt of both cryptographic signatures, committing both staff IDs to the immutable audit ledger.

---

## 31. PHASE 1 DEVELOPMENT SCOPE

The following matrix establishes the authoritative functional deliverables comprising Phase 1 (Current Active Scope):

```
+--------------------------------------------------------------------------------------------------+
|                                    PHASE 1 DELIVERABLE MATRIX                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. GUEST DISCOVERY & TRANSACTION SURFACE:                                                      |
|   - Mobile/Web Responsive Guest App                                                              |
|   - Dynamic Explore Feed with Horizontal Carousels & "See All" Flow                              |
|   - Hierarchical Map: City Clusters -> City Results Page -> Property Price Markers               |
|   - Multi-Criteria Search & Filter Taxonomy                                                      |
|   - Property Detail Page (Gallery, Amenities, House Rules, Masked Location)                      |
|   - Wishlists with Cross-Device Cloud Synchronization                                            |
|   - 15-Step Authoritative Checkout Funnel with 15-Min Concurrency Lock                           |
|   - Payment Gateway Integration (UPI, Cards, NetBanking, Domestic Wallets)                       |
|   - Trips Hub (Upcoming, In-Progress, Completed, Cancelled Stays)                                |
|   - Contextual Messaging with Structured Stay Request Engine (Discounts, Early Check-in)         |
|   - Two-Way Double-Blind 14-Day Review Submission & Publication                                  |
|   - User Profile & DPDP Act Data Privacy Controls                                                |
|                                                                                                  |
|   2. HOST OPERATIONS PORTAL:                                                                     |
|   - Host Registration, PAN & Automated Penny-Drop Bank Verification                              |
|   - Multi-Tier Property Hierarchy (Property -> Floor -> Unit -> Listing)                         |
|   - Master Calendar & Interactive Monthly Grid (Date Blocking & Minimum Stay Rules)              |
|   - Dynamic Pricing Engine (Weekend, Seasonal, Extra Guest, Cleaning Fees)                       |
|   - Booking Request Management with 24-Hour SLA Timer & Instant Booking Controls                 |
|   - Transparent Earnings Breakdown ("Guest Paid" vs. "You Earn")                                 |
|   - Co-Host Team Management & Permission Scoping                                                 |
|   - Owner Subscription Purchase & Concurrency-Safe Quota Enforcement                             |
|                                                                                                  |
|   3. CO-HOST DELEGATED CONSOLE:                                                                  |
|   - Delegated Access Restricted Strictly to Assigned Properties                                  |
|   - Permission-Scoped Operations (Messaging, Calendar Maintenance, Guest Welcome)                |
|   - Absolute Shielding of Host Banking, Payouts, PAN, and Tax Records                            |
|                                                                                                  |
|   4. SUPER ADMIN BACK-OFFICE SUITE:                                                              |
|   - Platform Governance Dashboard (Live GMV, Listings, Dispute Queues)                          |
|   - User Lifecycle & Staff RBAC Assignment (Verification, Support, Finance, Safety)              |
|   - Listing Moderation & Title Deed Verification Queue                                           |
|   - Booking Search, Cancellation, and Dispute Arbitration Engine                                 |
|   - Settlement Operations: Automated Checkout-Date Payout Engine, Payout Holds, Retries           |
|   - Maker-Checker Dual Authorization for Adjustments > ₹25,000                                   |
|   - System Taxonomy Management & Subscription Plan Authoring                                     |
|   - Immutable Audit Logging of Administrative & Financial Mutations                              |
+--------------------------------------------------------------------------------------------------+
```

---

## 32. PHASE 2 — OTA / CHANNEL MANAGER FUTURE SCOPE

* **Phase Status:** STRICTLY FUTURE | *Scope Tag:* **[FUTURE]**
* **Target Audience:** Multi-property hosts, boutique resort operators, and professional property managers.

### 32.1 Architectural Objectives
The Channel Manager module will eliminate manual calendar synchronization by establishing automated two-way connectivity between the Experience Stays master calendar and leading third-party Online Travel Agencies (OTAs), including Airbnb, Booking.com, Agoda, and MakeMyTrip.

### 32.2 Two-Way Synchronization Primitives
1. **Master Availability Distribution:** When a booking is confirmed on Experience Stays (or dates are manually blocked by the host), the Channel Manager pushes an instant calendar block to all connected OTAs within 15 seconds.
2. **External Reservation Ingestion:** When an external booking occurs on an OTA (e.g., Booking.com), the OTA webhooks notify Experience Stays. The system automatically creates an `ExternalReservation` record, decrements local unit inventory, and blocks the dates across all remaining channels.
3. **Dynamic Rate & Restriction Parity:** The host manages nightly base rates, weekend multipliers, and minimum stay rules in Experience Stays; the platform syndicates these rate plans outward to connected OTAs via API connectors.

### 32.3 Strategic Integration Dependencies & Caveats
* **API Licensing & Approval:** Full two-way XML/REST synchronization requires certified partner API access from each external OTA. Major OTAs enforce strict partner accreditation, security audits, and minimum active inventory thresholds (e.g., minimum 500 rooms).
* **Transitional Fallback (iCal Sync):** For early Phase 2 rollout or channels where direct API certification is pending, the system will support standard iCal URL import and export. *Operational Caveat:* iCal synchronization relies on periodic polling (typically 15 to 30-minute intervals) and cannot guarantee instant synchronization, carrying an inherent residual risk of double-booking during peak flash sales.
* **Commercial Model:** The Channel Manager will operate as a SaaS subscription tier (e.g., flat monthly fee per connected channel or per active unit), completely distinct from short-stay guest commissions.

---

## 33. PHASE 3 — LONG-TERM RENTAL FUTURE SCOPE

* **Phase Status:** STRICTLY FUTURE | *Scope Tag:* **[FUTURE]**
* **Target Audience:** Residential landlords, property investors, and long-term tenants.

### 33.1 Mandatory 11-Month Tenancy Rule (BR-08)
In strict accordance with client business requirements, the Long-Term Rental vertical enforces a **mandatory minimum lease term of 11 months [APPROVED]**.
* *Legal Context:* In India, residential tenancy agreements authored for 11 months fall under standard leave-and-license conventions rather than statutory rent-control tenure, providing optimal legal protection for property owners while meeting standard residential leasing norms.
* *System Enforcement:* Any rental listing, inquiry, or draft agreement with a duration under 11 months is automatically rejected by the platform validation engine.

### 33.2 Core Capabilities for Residential Leasing
* **Digital Tenancy Application & Screening:** Prospective tenants submit digital applications, employment verification (salary slips or Form 16), and identity credentials.
* **Automated 11-Month Lease Agreement Generation:** The platform dynamically populates legally vetted lease agreements conforming to the State Tenancy Acts of the property jurisdiction (e.g., Maharashtra Rent Control Act, Delhi Rent Control Act).
* **Aadhaar e-Sign & Digital Stamp Duty Integration:** Both landlord and tenant execute legally binding digital signatures via Aadhaar OTP e-Sign. The system integrates with state e-stamping utilities (such as StockHolding Corporation of India) to attach valid digital stamp duty certificates.
* **Security Deposit Escrow Handling:** Security deposits (typically 2 to 6 months rent) are held in secure tripartite escrow accounts, eliminating arbitrary move-out deposit withholding disputes.
* **Automated Recurring Monthly Rent Collection:** Automated generation of monthly rent invoices on the 1st of each calendar month, supported by automated UPI AutoPay, e-NACH mandates, and rent payment receipts eligible for employee House Rent Allowance (HRA) tax exemption.
* **Commercial Model:** To be finalized [PENDING]. Recommended model: Flat listing fee paid by landlord upon lease signing, or nominal monthly rent collection SaaS fee (0.5% - 1.0%).

---

## 34. SHARED CAPABILITIES AND EXPANSION STRATEGY

Experience Stays is architecturally designed around a core platform backbone that powers all three verticals, ensuring high code reusability, consistent security, and unified user identities:

```
+--------------------------------------------------------------------------------------------------+
|                                    SHARED ENTERPRISE FOUNDATION                                  |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   [SHARED IDENTITY & AUTHENTICATION]                                                             |
|   - Single User Directory across Guest, Host, Co-Host, Landlord, Tenant, and Admin Staff        |
|   - Common OTP, OAuth, and Multi-Factor Authentication Services                                  |
|   - Centralized KYC & Identity Verification Engine (Aadhaar, PAN, Passport)                     |
|                                                                                                  |
|   [SHARED FINANCIAL & LEDGER INFRASTRUCTURE]                                                     |
|   - Unified Integer Paise Accounting Engine                                                      |
|   - RBI-Compliant Payment Gateway Integration Hub (UPI, NetBanking, Cards)                       |
|   - Statutory Tax Withholding & Remittance Framework (GST, Section 194-O TDS)                    |
|                                                                                                  |
|   [SHARED COMMUNICATION & ENGAGEMENT]                                                            |
|   - Contextual In-App Chat & Masked Messaging Infrastructure                                     |
|   - Multi-Channel Notification Broker (Push, SMS, Email, WhatsApp)                              |
|   - Append-Only Audit Logging Service for Administrative Operations                              |
|                                                                                                  |
|   [SHARED GEOGRAPHIC & TAXONOMY ENGINES]                                                         |
|   - Master City, Micro-Market, and Geolocation Directory                                         |
|   - Global Amenity Masters & Categorization Standards                                            |
|                                                                                                  |
|   ========================================================================================       |
|                               VERTICAL-SPECIFIC BUSINESS LOGIC                                   |
|   +--------------------------+  +--------------------------+  +--------------------------+       |
|   | VERTICAL 1: SHORT-STAY   |  | VERTICAL 2: CHANNEL MGR  |  | VERTICAL 3: LONG-TERM    |       |
|   | - 1-30 Nights Max        |  | - External OTA Connect   |  | - 11-Month Min Lease     |       |
|   | - 10% Platform Take-Rate |  | - Rate/Availability Push |  | - Monthly Rent Invoicing |       |
|   | - Checkout-Date Payout   |  | - SaaS Subscription Fee  |  | - Deposit Escrow Mgmt    |       |
|   +--------------------------+  +--------------------------+  +--------------------------+       |
+--------------------------------------------------------------------------------------------------+
```

---

## 35. OPEN QUESTIONS AND DECISION REGISTER

The following register details all open product, commercial, legal, and operational decisions, establishing transparency and defining approval ownership:

| Decision ID | Topic & Functional Area | Current Working Understanding | Status Tag | Commercial / Operational Rationale | Recommended Option | Responsible Approver |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DEC-01** | Platform Commission Base & Cleaning Fee | 10% fee on total booking amount [BR-02]. Unclear if fee applies to cleaning surcharge. | APPROVED DIRECTION / TAX BASE PENDING | Applying commission to cleaning fees prevents hosts from shifting room tariffs into cleaning charges to bypass fees. | Levy 10% commission on (Room Nights + Cleaning Fee). Exempt refundable damage deposits. | Client Commercial Lead & CA |
| **DEC-02** | GST Section 9(5) Tax Invoicing Authority | Platform collects 12% GST on behalf of unregistered homestay hosts. | PENDING LEGAL CONFIRMATION | Under Section 9(5) CGST Act, e-commerce operators must issue the formal tax invoice for unregistered suppliers. | Platform issues accommodation tax invoice directly to guest; issues separate service invoice for 10% fee. | Indirect Tax Counsel |
| **DEC-03** | Inventory Lock Duration Window | Proposed 10–15 minutes temporary hold during active checkout. | PROPOSED / PENDING RATIFICATION | Balance between giving guests adequate time to complete UPI PIN entry vs. preventing inventory hoarding. | Set authoritative inventory lock at exactly **15 minutes**; admin-configurable. | Product Management |
| **DEC-04** | "Guest Favourite" Badge Thresholds | Algorithmic badge for top-tier listings. | PROPOSED / PENDING RATIFICATION | Objective metrics prevent accusations of favoritism and elevate marketplace quality. | Overall rating >= 4.90, min 20 reviews, 0 host cancellations, <0.5% dispute rate. | Marketplace Quality Lead |
| **DEC-05** | Normal / Silver / Gold Property Tiers | Strategic property ranking tiers mentioned in client brief. | PENDING BUSINESS DEFINITION | Avoid misleading users with unverified quality tiers without physical inspection. | Keep tiers dormant in UI until in-person property audit criteria are finalized. | Commercial Operations Lead |
| **DEC-06** | Host Subscription Pricing & Quotas | Host pays subscription + add-on packs to list properties [BR-06]. | APPROVED CONFIGURABILITY / VALUES PENDING | Tiered pricing allows small homestay owners to onboard affordably while monetizing multi-villa operators. | Propose: Starter (1 property: ₹1,999/yr), Pro (5 properties: ₹7,999/yr), Add-on (₹1,200/property/yr). | Business Development Lead |
| **DEC-07** | Services Marketplace Launch Readiness | Tours, photographers, makeup artists listed in Explore feed. | PROPOSED / PENDING CONFIRMATION | Adds high-margin regional experiences but introduces operational overhead for service provider vetting. | Launch Phase 1 with static/curated service discovery cards; launch self-service provider booking in Phase 1.5. | Executive Sponsor |
| **DEC-08** | Revised-Checkout Payout Behavior | Guest departs early without host approval [BR-12]. | APPROVED DIRECTION | Protects host business model against unearned guest refunds for committed dates. | Zero automatic payout reduction. Full payout initiates on scheduled checkout date unless host approves refund. | Head of Operations |
| **DEC-09** | Minimum Payout Threshold | Payout initiated on checkout date regardless of amount. | PENDING CONFIRMATION | High frequency of small payouts (e.g., ₹800) incurs banking IMPS transaction overhead. | Set minimum payout batch threshold at ₹500.00; balances below roll into host's next checkout payout. | Finance Controller |
| **DEC-10** | Double-Blind Review Window Duration | Proposed 14 calendar days [BR-09]. | APPROVED DIRECTION | Standard marketplace pattern preventing retaliatory feedback. | 14 calendar days; auto-publishes submitted reviews at midnight on Day 14. | Product Management |
| **DEC-11** | Long-Term Rental Commission Model | Commercial fee model for Vertical 3 residential leasing. | FUTURE / PENDING | Tenancy brokerage models vary across Indian states (15 days to 1 month rent). | Flat facilitation fee (e.g., ₹5,000 paid by landlord upon lease signing) or 1% monthly rent processing. | Real Estate Strategy Lead |
| **DEC-12** | Co-Host Permission Defaults | Default privileges granted upon co-host invitation. | PROPOSED | Principle of least privilege prevents accidental calendar disruption. | Default: Messaging = ON, Maintenance Blocks = ON; Pricing & Booking Approval = OFF. | Product Security Lead |

---

## 36. DEPENDENCIES, RISKS AND LAUNCH GATES

### 36.1 Critical External Dependencies
1. **Licensed RBI Payment Aggregator Partner:** Formal commercial contract and technical sandbox access with an RBI-approved payment aggregator (e.g., Razorpay, Cashfree, or PayU) supporting split payouts, nodal/escrow accounts, and automated IMPS/NEFT transfers.
2. **Banking Verification API Partner:** Integration with an authorized banking infrastructure provider for automated PAN verification and Penny-Drop bank verification APIs.
3. **Government ID & KYC Gateway:** Integration with an authorized Aadhaar Offline XML / DigiLocker gateway (e.g., Karza, Signzy, or Bureau) for frictionless guest and host identity verification.
4. **Telecom SMS & WhatsApp Gateway:** Licensed Enterprise SMS DLT (Distributed Ledger Technology) registration in India (TRAI compliance) for transactional OTP and booking alert dispatch.

### 36.2 Strategic Risks & Mitigation Matrix
| Risk Description | Severity | Probability | Marketplace Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Host Disintermediation (Off-Platform Deals)** | HIGH | HIGH | Loss of 10% commission revenue; unmonitored safety risks. | Algorithmic masking of phone/email prior to confirmation; host education on payout protections; cancellation penalties. |
| **Host Listing Quality Misrepresentation** | HIGH | MEDIUM | Severe guest dissatisfaction, brand damage, chargebacks. | Mandatory utility bill / title deed inspection; 5-photo minimum; 14-day double-blind reviews; Guest Favourite quality badges. |
| **Payment Gateway Checkout Drop-Off** | MEDIUM | MEDIUM | Lost bookings during payment intent phase. | Support for instant UPI intent flows (GPay, PhonePe, Paytm); automated payment retry notifications for dropped sessions. |
| **Dispute Escalation on Checkout Date** | HIGH | LOW | Disputed funds disbursed to host prematurely. | Automated preflight check halts payout instantly if an open dispute exists on checkout morning [BR-04]. |
| **Regulatory Shifts in Indian DPDP / Tenancy Laws** | MEDIUM | LOW | Compliance penalties or forced operational alterations. | Dedicated compliance decision register; 7-year data retention overrides; legal sign-off gates. |

### 36.3 Mandatory Production Launch Gates
Before the Experience Stays production environment is opened to public traffic, the following five launch gates must achieve formal sign-off:
1. **Gate 1: Financial & Tax Audit Sign-Off:** Complete mathematical reconciliation of the integer paise ledger; formal approval of GST Section 9(5) and Section 194-O TDS withholding logic by external tax counsel.
2. **Gate 2: Concurrency & Stress Verification:** Successful completion of automated race-condition testing proving that concurrent checkouts on exclusive inventory never yield duplicate confirmed bookings.
3. **Gate 3: Payout Engine Dry-Run Verification:** Successful execution of 100 consecutive end-to-end sandbox payouts triggered on checkout date, validating penny-drop verification, hold triggers, and UTR recording.
4. **Gate 4: Security & Penetration Testing:** Remediation of all critical and high vulnerabilities identified in independent third-party application penetration testing, with verified RBAC boundary enforcement.
5. **Gate 5: Legal & Privacy Review:** Ratification of Terms of Service, Cancellation Policies, DPDP Act 2023 Privacy Notices, and Host Service Agreements by certified legal counsel.

---

## 37. GLOSSARY

* **Accommodation GST:** Goods and Services Tax levied on short-term residential accommodation tariffs in India, governed by Section 9(5) of the CGST Act.
* **Aadhaar Offline XML:** Secure, privacy-preserving, digitally signed XML file issued by UIDAI used for electronic KYC verification without exposing raw biometric data.
* **Authoritative Price Quote:** Server-generated, time-limited financial calculation binding all charge lines, taxes, and fees for an active checkout session.
* **Co-Host:** An authorized operational user delegated by a primary Host to manage specific property tasks, possessing zero access to host financial credentials.
* **Double-Blind Review:** Reputation evaluation mechanism where guest and host reviews are held privately and published simultaneously only after both submit or the 14-day window closes.
* **Dynamic Explore Feed:** Mobile/web discovery feed that adapts property recommendations and horizontal carousels based on user location, search history, and seasonal campaigns.
* **Frozen Policy Snapshot:** Immutable copy of the active cancellation terms captured at the moment of booking confirmation, governing that reservation permanently.
* **Guest:** Consumer who searches, saves, books, and stays at accommodations or purchases local services on the marketplace.
* **Guest Favourite:** Objective quality badge awarded dynamically to listings meeting top-tier star rating, review volume, and low cancellation thresholds.
* **Host:** Legal property owner or authorized commercial operator holding primary contractual authority to list accommodations and receive payouts.
* **Idempotency Key:** Unique cryptographic token transmitted with payment and payout instructions to guarantee that network retries never duplicate financial transactions.
* **Instant Booking:** Booking workflow where a reservation is confirmed and paid immediately without requiring prior host review.
* **Inventory Lock:** Temporary distributed lock placed on an accommodation unit for 15 minutes during checkout to prevent concurrent double-booking.
* **Long-Term Rental:** Residential leasing vertical governed by a mandatory minimum lease term of 11 months [BR-08].
* **Maker-Checker:** Dual-authorization security policy requiring high-value financial actions to be initiated by one staff member and verified by a secondary supervisor.
* **Nodal / Escrow Account:** Special bank account operated under RBI guidelines where guest funds are held in trust until payout conditions are satisfied.
* **Online Travel Agency (OTA):** Third-party booking channels (e.g., Airbnb, Booking.com, Agoda, MakeMyTrip) distributed via the Phase 2 Channel Manager.
* **Penny-Drop Verification:** Automated banking verification process where ₹1.00 is deposited into a host's bank account to validate active status and match the legal beneficiary name.
* **Property Hierarchy:** Multi-tier architectural asset structure (Owner -> Property -> Floor -> Rentable Unit -> Public Listing).
* **Request to Book:** Reservation workflow where the host has a strict 24-hour SLA to accept or decline a booking request before payment is captured.
* **Section 194-O TDS:** Mandatory Tax Deducted at Source under the Indian Income Tax Act 1961, requiring e-commerce platforms to withhold 0.1% (or 1.0% without PAN) of gross sales.
* **Super Admin:** Executive platform administration role possessing global configuration, verification, moderation, dispute arbitration, and audit privileges.
* **UTR (Unique Transaction Reference):** 16 to 22-character alphanumeric reference number issued by Indian banking networks (IMPS/NEFT/RTGS) confirming successful bank transfer.

---

## 38. RESEARCH METHODOLOGY AND REFERENCES

### 38.1 Product Research Methodology
The functional and architectural specifications compiled in this document are the result of structured competitive benchmarking, empirical product teardowns, and statutory legal analysis conducted between October and November 2026:
1. **Airbnb Ecosystem Benchmarking:** Systematic analysis of official Airbnb product documentation, community help centers, and public product releases (including Airbnb 2023/2024 Summer & Winter Releases) covering Instant Book workflows, Co-Host permission sets, Guest Favourite trust algorithms, and two-way review mechanics.
2. **Indian Online Travel & Hospitality Teardown:** Comparative evaluation of domestic booking flows and host onboarding practices across MakeMyTrip, Goibibo, and regional luxury homestay aggregators (e.g., SaffronStays, Vista Rooms / StayVista) to identify regional trust requirements and guest communication patterns.
3. **Statutory Tax & Regulatory Analysis:** Review of official circulars from the Central Board of Indirect Taxes and Customs (CBIC) regarding Section 9(5) e-commerce operator liability, Section 194-O Income Tax circulars, and the Digital Personal Data Protection (DPDP) Act 2023 statutory guidelines issued by MeitY.

### 38.2 Authoritative References & Statutory Documentation
* **Digital Personal Data Protection Act 2023 (Act No. 22 of 2023):** Ministry of Law and Justice, Government of India.
* **Central Goods and Services Tax Act 2017 (Section 9(5) & Section 52):** Ministry of Finance, Government of India.
* **Income Tax Act 1961 (Section 194-O & Section 206AA):** Central Board of Direct Taxes (CBDT), Government of India.
* **RBI Guidelines on Regulation of Payment Aggregators and Payment Gateways (DPSS.CO.PD.No.1810/02.14.008/2019-20):** Reserve Bank of India.
* **Model Tenancy Act 2021:** Ministry of Housing and Urban Affairs, Government of India.
* **Bureau of Immigration Form C Online Guidance:** Foreigners Regional Registration Office (FRRO), Ministry of Home Affairs, Government of India.
* **Airbnb Official Help Center Documentation:**
  * *How Co-Hosting Works and Permission Sets (help.airbnb.com)*
  * *Guest Favourite Badges & Review Criteria (airbnb.com/release)*
  * *Standardized Cancellation Policies & Extenuating Circumstances (help.airbnb.com)*
  * *Instant Book vs. Request to Book Mechanics (help.airbnb.com)*
