# EXPERIENCE STAYS — FEATURE WORKFLOW REGISTRY (`WORKFLOW_REGISTRY.md`)

**Document Name:** Central Feature Workflow Index & Verification Registry  
**File Identifier:** workflow-scripts/WORKFLOW_REGISTRY.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Location:** `d:\experiencestays\workflow-scripts/WORKFLOW_REGISTRY.md`  
**Target Roles:** AI Coding Agents, Software Engineers, QA Leads  
**Authority Level:** MANDATORY MASTER INDEX FOR ALL REGRESSION WORKFLOWS  
**Master Principle:** *Only genuinely implemented, manually approved, and automatically verified workflows are registered. Never register dummy scripts, hypothetical tests, or broken baselines.*

---

## 1. REGISTRY STATUS DEFINITIONS & LIFECYCLE

Every workflow recorded in this registry progresses through a defined lifecycle state:

| Status Label | Operational Definition | Agent Execution Mandate |
|---|---|---|
| **Draft** | Specification or script is being authored; not yet executed against a live test environment. | Do not treat as a verified regression baseline. |
| **Awaiting Verification** | Script authoring complete; awaiting execution against a live test environment. | Execute script and inspect results before promoting. |
| **Verified** | Script has executed with 100% assertions passing in test environment; approved by developer. | Ready for activation into active regression suite. |
| **Active Regression Test** | Confirmed baseline for an approved feature. Must be run before and after any code modification that could affect it. | **MANDATORY RUN** on any change impacting its domain. |
| **Failed** | A previously active workflow broke during a regression run or environment failure. | **HALT & REPORT IN HINGLISH**. Fix application code immediately. |
| **Needs Review** | Intentional business logic change proposed or pending developer approval to update baseline. | Do not tamper with test until explicit developer sign-off. |
| **Deprecated** | Feature retired, superseded, or completely redesigned with developer approval. | Archived; excluded from active regression suite. |

---

## 2. CENTRAL WORKFLOW INDEX TABLE

| Workflow ID | Feature Name | User Role | Script Location | Execution Command | Dependencies | Current Status | Last Verified Date | Last Result | Related Workflows |
|---|---|---|---|---|---|---|---|---|---|
| `WF-HST-001` | Host Listing Creation Wizard | Host | `workflow-scripts/host/wf-hst-001-host-listing-wizard.spec.ts` | `npx playwright test workflow-scripts/host/wf-hst-001-host-listing-wizard.spec.ts` | Auth, HostApplication API, Listing Editor | **Awaiting Verification** | 10-12-2026 | Authored | `WF-ADM-001` |

> [!NOTE]
> **Honest Baseline Disclosure:**  
> The Experience Stays project is currently in the Technical Architecture & System Rulebook phase. Application source code and test runners have not yet been instantiated. In strict adherence to Section 6 and Section 18 of the project rules, **zero fake or dummy feature workflows have been pre-registered**. Real workflow entries will be registered sequentially as each feature is completed, verified, and explicitly approved by the developer.

---

## 3. DOMAIN REGISTRATION TARGETS (PLANNED PHASE ROADMAP)

When features in upcoming development phases are completed and developer authorization is given, they will be registered under the following standardized identifiers:

### 3.1 Guest Domain (`workflow-scripts/guest/`)
* `WF-GST-001`: Guest Mobile Number & DLT OTP Registration
* `WF-GST-002`: Guest OTP Login & JWT Session Management
* `WF-GST-003`: Guest Search & Filter Exploration (Destination, Date Range, Guest Count)
* `WF-GST-004`: Guest Wishlist Creation & Property Heart Toggle (Optimistic UI)
* `WF-GST-005`: Guest Profile, Identity & Notification Preference Management

### 3.2 Host Domain (`workflow-scripts/host/`)
* `WF-HST-001`: Host Listing Creation Wizard (Multi-Step Draft, Amenities, Rules, KYC)
* `WF-HST-002`: Host Master Calendar (FullCalendar Multi-Unit Blackouts & Dynamic Pricing)
* `WF-HST-003`: Host Co-Host Invitation & RBAC Scope Delegation
* `WF-HST-004`: Host Reservation Management (Approval, Rejection, Dispute Raising)
* `WF-HST-005`: Host Bank Account Setup & Payout Ledger Verification

### 3.3 Co-Host Domain (`workflow-scripts/co-host/`)
* `WF-COH-001`: Co-Host Accept Invitation & Operational Dashboard Access
* `WF-COH-002`: Co-Host Guest Messaging & Check-In Key Coordination
* `WF-COH-003`: Co-Host Financial & Banking Data Isolation Verification (Security Redaction)

### 3.4 Booking Domain (`workflow-scripts/booking/`)
* `WF-BKG-001`: Guest Instant Booking Flow with Temporary 15-Minute Inventory Lock
* `WF-BKG-002`: Guest Request-to-Book Flow with 24-Hour Host Approval Window
* `WF-BKG-003`: Double-Booking Concurrency Race Prevention (`btree_gist` Exclusion Test)
* `WF-BKG-004`: Guest Booking Cancellation & Tiered Refund Matrix Calculation
* `WF-BKG-005`: Host Booking Cancellation with Penalties & Super Admin Notification

### 3.5 Payments Domain (`workflow-scripts/payments/`)
* `WF-PAY-001`: Razorpay Order Creation with Integer Minor Currency (Paise) Quote Matching
* `WF-PAY-002`: Razorpay Payment Signature Validation & Webhook Ingestion Idempotency
* `WF-PAY-003`: Automated Host Payout Calculation (TDS Deduction & Checkout Date Settlement)

### 3.6 Super Admin Domain (`workflow-scripts/admin/`)
* `WF-ADM-001`: Super Admin Listing Physical & Document Verification / Approval
* `WF-ADM-002`: Super Admin Dispute Arbitration & Booking Override
* `WF-ADM-003`: Super Admin Platform Commission Rate Adjustment & Audit Log

---

## 4. REGISTRY MAINTENANCE RULES FOR DEVELOPERS & AI AGENTS

1. **Explicit Permission Required:** Never register a new workflow without explicit developer instructions (*"Create an E2E workflow script for [Feature X]"*).
2. **Never Fabricate Execution Results:** Never enter `Verified` or `Active Regression Test` without successfully executing the test script and observing all assertions pass.
3. **Keep Information Synchronized:** Whenever a workflow script is added, modified, or deprecated, update the table above in the same commit/task.
4. **Before-and-After Check:** Before declaring any task complete, check this registry, run tests for all active workflows in the affected domain, and record the results.
