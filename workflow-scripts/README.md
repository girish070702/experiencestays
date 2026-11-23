# EXPERIENCE STAYS — FEATURE WORKFLOW AUTOMATION & REGRESSION TESTING SYSTEM

**Document Name:** Feature Workflow Automation, Preservation & Regression Testing Handbook  
**File Identifier:** workflow-scripts/README.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Location:** `d:\experiencestays\workflow-scripts/README.md`  
**Target Roles:** AI Coding Agents (Antigravity, Cursor, Windsurf), Solo Developers, QA Automation Engineers, Backend/Frontend Leads  
**Authority Level:** MANDATORY OPERATIONAL CONSTITUTION FOR WORKFLOW REGRESSION TESTING  
**Master Principle:** *Every completed and approved feature must preserve its verified working behavior through a reusable automated regression workflow. Future code changes must never silently break, degrade, or bypass existing features.*

---

## 1. PURPOSE & ARCHITECTURAL NECESSITY

Experience Stays is developed primarily by a solo developer collaborating with autonomous AI coding agents.

In AI-assisted software development, the single greatest failure mode is **silent regression**:
* While implementing a new feature (e.g. Host Multi-Unit Calendar), an AI agent modifies a shared database query, an authentication middleware, or a common UI component.
* Unintentionally, an already completed and approved feature (e.g. Guest Instant Booking or Host Login) is broken or corrupted.
* Manually re-testing every previously implemented feature across 27+ workflows after every single prompt is physically impossible.

The **Feature Workflow Automation & Regression Testing System** solves this permanently:
1. When a feature is completed, manually validated, and approved by the developer, its end-to-end user journey is codified into an **executable workflow regression script** (`.spec.ts`).
2. These scripts live in `workflow-scripts/` categorized by domain and role.
3. Every future code modification (feature, refactor, bug fix, UI tweak, schema migration) requires the agent to **identify affected workflows, run regression tests, compare before-and-after baselines, and report results**.
4. If a regression occurs, the agent detects it immediately and reports the exact breaking step in simple, actionable **Hinglish**.

---

## 2. THE CORE CONCEPT: "CAPTURE A KNOWN WORKING FEATURE"

A workflow script is **NOT** a speculative or hypothetical test written before code exists.  
A workflow script is an **immutable capture of an approved, working feature behavior**.

```
[Developer Approves Feature] ➔ [Explicit Request to Capture] ➔ [Codify Working Behavior in workflow-scripts/] ➔ [Register in WORKFLOW_REGISTRY.md] ➔ [Permanent Automated Regression Shield]
```

### 2.1 The 13-Step Workflow Capture Lifecycle
When the developer explicitly states: *"Create an end-to-end workflow regression script for [Feature X] based on its current working behavior"*, the engineer or AI agent executes this exact lifecycle:

1. **Read Relevant Documentation:** Review `PRD.md`, `Testing_Guidelines.md`, `TECH_STACK.md`, `API_Specification.md`, and `Database_Schema.md`.
2. **Inspect Real Implementation:** Thoroughly inspect the existing controllers, services, React components, and database models powering the feature.
3. **Map the Real User Workflow:** Document the exact user interactions, API payloads, response structures, and state transitions.
4. **Identify Invariants & Validations:** Document all client-side and server-side validation rules enforced during the workflow.
5. **Map Database State Transitions:** Identify records created, updated, or deleted (e.g. `Booking` inserted with `STATUS_PENDING`, `RoomInventory` locked).
6. **Identify Success & Boundary Scenarios:** Document both the happy path and critical boundary/negative scenarios.
7. **Clarify Ambiguities:** If any expected behavior is undocumented or unclear, halt and ask the developer before scripting.
8. **Author Workflow Specification:** Fill out `WORKFLOW_TEMPLATE.md` with complete, unambiguous specifications.
9. **Author Executable Automated Script:** Create the `.spec.ts` test file in the appropriate domain folder using Playwright (E2E) or Supertest (API).
10. **Execute the Script:** Run the automated test in the local test environment.
11. **Resolve Test Infrastructure Deficiencies:** Fix any selector instability, timing issues, or environment discrepancies.
12. **Verify Meaningful Execution:** Confirm that the test genuinely exercises the real workflow (never passing due to tautological assertions or accidental mocks).
13. **Register in Registry:** Add the workflow entry to `workflow-scripts/WORKFLOW_REGISTRY.md` with status `Verified` or `Active Regression Test`.

### 2.2 The Broken Baseline Prohibition
**NEVER create a baseline that silently accepts broken or incomplete functionality.**  
If a feature currently fails on Step 6, do not write a workflow script asserting that Step 6 fails. Halt, report the defect, fix the application code, verify it works, and only then capture the baseline.

---

## 3. EXPLICIT PERMISSION RULE FOR CREATING WORKFLOW SCRIPTS

**AI agents must NEVER automatically create new workflow scripts without explicit developer permission.**

### Authorized Triggers:
* *"Create an E2E workflow script for Guest Registration."*
* *"Save the current working booking flow as a regression test."*
* *"Create a workflow test for the Host Property Listing feature."*
* *"Add this feature to the workflow regression system."*

### Unauthorized Situations:
* Discussing or brainstorming a feature.
* Writing initial draft implementation code for an unverified feature.
* Fixing a localized bug where no request was made to codify a new workflow.
* Proactively generating empty or dummy test scripts to populate folders.

---

## 4. DIRECTORY STRUCTURE & DOMAIN ORGANIZATION

The `workflow-scripts/` system is organized by user role and functional domain:

```text
workflow-scripts/
├── README.md                  # This master handbook and operational protocol
├── WORKFLOW_TEMPLATE.md       # Mandatory 27-point specification and test structure template
├── WORKFLOW_REGISTRY.md       # Central index of all registered workflows and their verification state
│
├── guest/                     # Guest-facing user journeys (Registration, Login, Search, Wishlist, Profile)
├── host/                      # Host-facing operations (Listing creation, Pricing calendar, Co-Host invites)
├── co-host/                   # Co-Host scoped journeys (Guest messaging, Check-in management, Task tracking)
├── admin/                     # Super Admin workflows (KYC verification, Listing approval, Commission overrides)
├── booking/                   # End-to-end booking journeys (Instant Booking, Request-to-Book, Cancellation)
├── payments/                  # Financial transactions (Razorpay checkout, Webhook ingestion, Host payouts)
└── shared/                    # Cross-cutting journeys (OTP generation/validation, Session refresh, Global search)
```

### Domain Categorization Rules:
1. **Role Specificity:** Workflows driven primarily by a specific actor belong in that actor's directory (`guest/`, `host/`, `co-host/`, `admin/`).
2. **Multi-Actor Core Workflows:** End-to-end transactions involving multiple actors (e.g. Guest reserves ➔ Host approves ➔ Guest pays) belong in `booking/` or `payments/`.
3. **No Empty Placeholder Scripts:** Do not create dummy `.spec.ts` files. Folders remain clean until real, verified workflows are scripted.

---

## 5. TECHNICAL STACK & TEST LEVEL MAPPING

Per `docs/TECH_STACK.md` and `skills/Testing_Guidelines.md`, Experience Stays uses specific testing tools for specific workflow layers:

| Workflow Type | Primary Tool | Execution Level | Typical Scope |
|---|---|---|---|
| **Full Browser User Journeys** | **Playwright (v1.44+)** | End-to-End (E2E) Browser | Multi-page guest booking, host listing wizard, search filters with map |
| **Backend API Workflows** | **Supertest (v6.x) + NestJS** | API Integration | OTP authentication, DTO validation, DB transaction rollbacks, Webhook signatures |
| **Isolated Domain Logic** | **Vitest (v1.6+) / Jest** | Unit / Component | Server-side pricing quotes (integer paise), date math, pricing calendar rules |

### Non-Negotiable Test Authoring Invariants:
1. **Real Application Behavior:** Tests must interact with real HTTP endpoints or live browser DOM trees.
2. **Stable Selectors:** Use dedicated test IDs (`data-testid="booking-submit-button"`) or accessible ARIA roles (`role="button", name="Reserve"`). NEVER use fragile CSS class chains (`div > div.flex > button.bg-blue-600`).
3. **Zero Tautological Asserts:** Never write trivial assertions like `expect(true).toBe(true)` or assert merely that an HTTP 200 was returned without verifying the response payload.
4. **Authoritative Server Calculations:** Always verify server-computed financial fields (nightly subtotal, 10% platform fee, 18% GST, gross total in integer Paise).
5. **No Dangerous Mocks:** Never mock the internal business logic or database queries of the feature under test. Mocks are restricted to external third-party boundaries (MSG91 SMS gateway, Razorpay payment APIs, Google Maps script loader).

---

## 6. REGRESSION TESTING EXECUTION PROTOCOL (BEFORE & AFTER)

Whenever ANY code change is requested (feature, bug fix, UI change, backend endpoint, Prisma migration, refactor):

```mermaid
flowchart TD
    A["Step 1: Inspect Change Scope & Registry"] --> B["Step 2: Identify Affected Workflows"]
    B --> C["Step 3: Run Baseline Regression (BEFORE Change)"]
    C --> D["Step 4: Implement Requested Code Change"]
    D --> E["Step 5: Run Regression Tests (AFTER Change)"]
    E --> F["Step 6: Compare Before-and-After Results"]
    F -->|All Passed| G["Step 7: Verify New Feature & Deliver Final Report"]
    F -->|Regression Detected| H["Step 8: Halt & Report Breaking Step in Hinglish"]
```

### 6.1 Identifying Affected Workflows
Before writing code, inspect `WORKFLOW_REGISTRY.md` and assess dependencies:
* Changing `User` schema or auth guards ➔ Impacts ALL workflows in `guest/`, `host/`, `co-host/`, `admin/`.
* Changing pricing calculator or commission math ➔ Impacts all workflows in `booking/` and `payments/`.
* Changing navigation, layout, or header ➔ Impacts E2E browser journeys across all roles.
* Localized changes (e.g. updating a single FAQ string) ➔ Impacts only the specific informational view.

### 6.2 Pre-Change Baseline Run
Where a test runner is configured, execute the relevant existing scripts BEFORE editing code:
* Record the pass/fail baseline.
* If a test is already failing prior to your turn, document it. **Never blame an existing failure on the new change.**

### 6.3 Post-Change Verification Run
Execute the same suite after applying changes:
* Confirm that all previously passing workflows still pass.
* Execute newly authored tests for the current feature.
* Confirm that no regressions have been introduced.

### 6.4 Test Commands
Once the application package structure is initialized:
* **Targeted Workflow:** `pnpm test:e2e -- workflow-scripts/guest/workflow-001-guest-registration.spec.ts`
* **Domain Regression:** `pnpm test:e2e -- workflow-scripts/booking/`
* **Full Regression Suite:** `pnpm test:regression`
* **API Integration Regression:** `pnpm test:integration`

*(Note: Currently, the project is in the architectural specification phase. Package commands will be activated when project packages are initialized).*

---

## 7. AUTOMATIC DEFECT DETECTION & HINGLISH REPORTING

When any regression test fails, the agent must **immediately halt and report the defect in clear, conversational Hinglish**.  
Do not simply output a 50-line raw TypeScript error or stack trace.

### Mandatory 8-Point Defect Report Structure:

1. **A. Which Feature Broke? (Kaunsa Feature Toota?)**
2. **B. Which Exact Step Failed? (Kaunsa Step Fail Hua?)**
3. **C. What Was Expected? (Kya Hona Chahiye Tha?)**
4. **D. What Actually Happened? (Actual Me Kya Hua?)**
5. **E. Where Is the Failure? (Kahan Failure Hai? File, Line, Endpoint, Component)**
6. **F. Is It a New Regression? (Kya Ye Naya Regression Hai Ya Purana?)**
7. **G. Possible Impact? (Iska Asar Kahan Padega?)**
8. **H. What Needs to Be Investigated? (Agla Kadam Kya Hona Chahiye?)**

### Standard Hinglish Reporting Example:

> ⚠️ **REGRESSION ALERT: Guest Booking Workflow Break Ho Gaya Hai**
> 
> **A. Kaunsa Feature Toota:**  
> Guest Instant Booking Workflow (`WF-BKG-001`).
> 
> **B. Kaunsa Step Fail Hua:**  
> **Step 8** — Property availability check after selecting check-in (2026-12-01) and check-out (2026-12-05).
> 
> **C. Kya Hona Chahiye Tha (Expected):**  
> System ko selected dates ke liye inventory available dikhani chahiye thi aur guest ko "Reserve / Proceed to Payment" button enable milna chahiye tha.
> 
> **D. Actual Me Kya Hua:**  
> Availability API (`POST /api/v1/properties/:id/check-availability`) ne unexpected `500 Internal Server Error` return kiya. UI par generic "Something went wrong" toast dikha aur checkout flow aage nahi badha.
> 
> **E. Kahan Failure Hai:**  
> - **File:** `src/modules/booking/services/availability.service.ts` (Line 142)
> - **API Endpoint:** `POST /api/v1/properties/:id/check-availability`
> - **Test File:** `workflow-scripts/booking/workflow-001-instant-booking.spec.ts` (Assertion line 88)
> 
> **F. Kya Ye Naya Regression Hai:**  
> **Haan, ye NEW REGRESSION hai.** Ye test code change se pehle pass ho raha tha. Host Calendar ke recent date-lock refactor ne availability service ka SQL query break kiya hai.
> 
> **G. Possible Impact:**  
> Koi bhi guest platform par kisi bhi property ko book nahi kar payega. Ye critical blocker hai.
> 
> **H. Agla Kadam Kya Hona Chahiye:**  
> `availability.service.ts` ke date-range comparison logic ko inspect karna hoga taaki host blackout dates aur guest reservation query ka conflict solve ho sake.

---

## 8. BASELINE PROTECTION & ANTI-TAMPERING INVARIANTS

When a regression test fails, the defect is in the **application code**, not the test!

### 🚫 STRICTLY PROHIBITED ACTIONS:
1. **Never delete failing assertions:** Do not comment out `expect(status).toBe(200)` or delete checks to make the test pass.
2. **Never delete test steps:** Do not skip Step 8 because it is failing.
3. **Never weaken expectations:** Do not change `expect(taxGstPaise).toBe(31500n)` to `expect(taxGstPaise).toBeDefined()` just to bypass an incorrect calculation.
4. **Never disable tests:** Do not add `.skip` or `.only` to hide failing workflows.
5. **Never add arbitrary sleeps to hide race conditions:** Do not insert `await page.waitForTimeout(5000)` to wallpaper over an unhandled async race condition.
6. **Never mock away failing internal code:** Do not mock the availability service just because it threw an error.

### The Intentional Product Change Protocol:
If the product requirements intentionally change (e.g. client decided platform fee is now 12% instead of 10%):
1. The agent must NOT silently update the test.
2. The agent must explain the difference between the approved baseline and new requirement.
3. Request explicit developer confirmation: *"Client has updated fee to 12%. Should I update baseline WF-BKG-001?"*
4. Only upon explicit written confirmation may the baseline specification and `.spec.ts` test be updated.
5. The baseline change must be recorded in `WORKFLOW_REGISTRY.md` with an updated timestamp and change justification.

---

## 9. TEST DATA & ENVIRONMENT SAFETY

Workflow scripts execute realistic user journeys, but they must **NEVER jeopardize production data or incur financial charges**.

### Safety Rules:
1. **Never Run Against Production:** E2E regression suites must be pointed exclusively to local development (`localhost:3000`, `localhost:4000`) or dedicated isolated staging environments.
2. **Zero Real Money Transactions:** All Razorpay interactions must run against Razorpay Test Mode with mock card numbers (`4111 1111 ...`) or sandbox UPI IDs (`success@razorpay`).
3. **Zero Real Telecom Dispatches:** All SMS and WhatsApp dispatches (MSG91) must be stubbed or intercepted via a local test provider stub.
4. **Deterministic Seed Data:** Tests must rely on dedicated deterministic seed records (e.g. `test-guest@experiencestays.in`, `test-host@experiencestays.in`, property slug `test-villa-goa`).
5. **Teardown & Cleanup:** Every workflow script must clean up ephemeral records created during its run (e.g. cancel test bookings, release calendar locks) to ensure idempotency.
6. **Zero Hardcoded Secrets:** Passwords, test API keys, and JWT salts must reside strictly in environment variables (`.env.test`).

---

## 10. CURRENT WORKSPACE STATUS & IMPLEMENTATION ROADMAP

As of `23-11-2026`:
* The Experience Stays project is in the **Technical Architecture & Engineering Rulebook** phase.
* All governance structures (`PRD.md`, `PROJECT_RULES.md`, `AGENTS.md`, `TECH_STACK.md`, `Database_Schema.md`, `API_Specification.md`, `Testing_Guidelines.md`, `docs/phases/`, `docs/changelogs/`) are established.
* The `workflow-scripts/` infrastructure is now permanently established.
* As features are implemented and approved in future phases, each approved workflow will be codified here one-by-one under explicit developer instructions.
