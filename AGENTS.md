# EXPERIENCE STAYS — AI AGENT MASTER OPERATIONAL INSTRUCTIONS (`AGENTS.md`)

**Document Name:** Primary AI Agent Instruction Entry Point & Operational Handbook  
**File Identifier:** AGENTS.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Audience:** Autonomous AI Coding Agents (Antigravity, Cursor, Windsurf), Software Engineers, Technical Leads  
**Authority Level:** MANDATORY ENTRY POINT — STRICTLY BINDING ON EVERY TURN & TASK  
**Master Principle:** *Every new user prompt—regardless of length or complexity—must go through the project's documented rules and relevant documentation first. Only after understanding and following those instructions may you execute the user's actual request.*

---

## 1. MANDATORY FIRST STEP FOR EVERY NEW TASK

Whenever the user provides any prompt, instruction, bug report, feature request, UI tweak, database modification, or API task:

**DO NOT START CODING, EDITING, PLANNING, OR CREATING FILES IMMEDIATELY.**

At the beginning of **EVERY SINGLE TASK**, before doing anything else, you MUST execute the following sequential documentation-first protocol:

1. **Capture Prompt Timestamp:** Note the exact arrival date and time in IST for automatic changelog tracking.
2. **Read `AGENTS.md` (this file):** Re-affirm your operational constraints, workflows, and strict quality rules.
3. **Read `PROJECT_RULES.md` (`d:\experiencestays\PROJECT_RULES.md`):** Read the master operational constitution in full.
4. **Read Global Mandatory Documentation:** Read all 5 mandatory files listed in Section 2.1 below (including `docs/changelogs/rule.md`).
5. **Identify Task Domain & Read Task-Specific Documentation:** Based on the nature of the request (UI, Database, API, Testing, or Full-Stack), read the complete specialized documentation files listed in Section 2.2 below.
6. **Analyze the Real Project State:** Inspect existing code, files, schemas, and routes in the repository before authoring any diff.
7. **Execute Targeted Implementation:** Implement strictly what was requested while preserving all unrelated existing functionality.
8. **Record Daily Changelog Entry:** Automatically append an activity entry in `docs/changelogs/DD-MM-YYYY.md` before delivering the final response.

### ⚠️ Critical Non-Negotiables:
* **Never rely on memory:** Do NOT rely on conversational context from previous turns, summaries from prior tasks, or cached assumptions. Files in the repository are the sole source of truth.
* **Mandatory Context-Refresh on Low / Compacted Memory:** Whenever conversation history is compacted (`<CONTEXT_SUMMARY>`), truncated, or context memory becomes low, you **MUST** immediately re-read and re-analyze all core `.md` rule files (`AGENTS.md`, `PROJECT_RULES.md`, `docs/TECH_STACK.md`, `docs/Database_Schema.md`, `docs/API_Specification.md`, `skills/CODING_STANDARD.md`, `skills/SECURITY_GUIDELINES.md`, `skills/Testing_Guidelines.md`, `skills/UI_Guid.md`) BEFORE writing, planning, or editing any code.
* **Hard `< 400` Lines Per File Limit (`CODING_STANDARD.md`):** Every source file across Web (`apps/web`), Backend (`apps/api`), and Mobile (`apps/mobile`) MUST remain strictly under **400 lines**. Multi-step wizards, constants, modals, and sub-views MUST be split into clean, modular files.
* **Prompt length is irrelevant:** Even for single-line prompts (e.g. *"Fix this button"*, *"Add a field"*, *"Update database"*), the complete documentation review workflow is **100% compulsory**.
* **Zero assumptions:** Never assume an endpoint, table, component, or utility exists just because it is common practice. Inspect the codebase first.
* **Mandatory First-Line Attestation on EVERY Reply:** On every user prompt, ONLY AFTER genuinely reading and verifying the required `.md` rule files, start your reply with the exact line:
  `yes boss !! I read all rules files completely then after I do work`
  *(Strict Honesty Gate: Never output this line if you skipped reading the rule files.)*

---

## 2. REPOSITORY DOCUMENTATION MAP & DEPENDENCY MATRIX

All authoritative project specifications reside in the project root and structured subdirectories. You must reference and read them from their exact paths:

### 2.1 Global Mandatory Documentation — Read on EVERY Prompt
The following 6 documents must be opened, read, and analyzed in full upon receiving **ANY** prompt:

| Document | Exact Repository Path | Core Mandate & Content |
|---|---|---|
| **PROJECT_RULES.md** | `d:\experiencestays\PROJECT_RULES.md` | Master engineering rules, scope boundaries, 26 prohibitions, and 5-phase execution workflow. |
| **PRD.md** | `d:\experiencestays\PRD.md` | Master Product Requirements Document: Vertical 1 (Short-Stay Marketplace & PMS), 27 workflows, 35+ business rules (`[BR-01]` to `[BR-35]`). |
| **TECH_STACK.md** | `d:\experiencestays\docs\TECH_STACK.md` | Approved architecture decisions: Next.js (frontend), NestJS (backend), PostgreSQL 16 (database), Redis, Razorpay, MSG91, Hostinger VPS. |
| **CODING_STANDARD.md** | `d:\experiencestays\skills\CODING_STANDARD.md` | Coding conventions, TypeScript standards, naming conventions, file size limits (<400 lines), and architectural cleanliness. |
| **SECURITY_GUIDELINES.md**| `d:\experiencestays\skills\SECURITY_GUIDELINES.md` | Non-negotiable security controls: Argon2id, CSPRNG OTPs (120s TTL), IDOR defenses, Co-Host bank/PAN redactions, and OWASP Top 10 mitigations. |
| **rule.md (Changelog)** | `d:\experiencestays\docs\changelogs\rule.md` | Permanent rules for automatic daily changelog & prompt activity tracking in `docs/changelogs/DD-MM-YYYY.md`. |

---

### 2.2 Task-Specific Mandatory Documentation — Read Based on Task Type

In addition to the global files above, the following domain specifications MUST be read in full before modifying relevant code:

#### A. Frontend & UI Tasks ➔ Read `skills/UI_Guid.md` (STRICTLY COMPULSORY ON EVERY UI TURN)
* **Path:** `d:\experiencestays\skills\UI_Guid.md`
* **Trigger:** Modifying or creating any page, layout, section, component, modal, dropdown, tab, button, input, font, icon, color, spacing, animation, or responsive layout.
* **The "One-Button Rule" (Mandatory Pre-Flight Requirement):** Even if the user requests changing the text or padding of a single button or tweaking an icon, **YOU MUST READ AND OBSERVE THE ENTIRE `UI_Guid.md` FIRST BEFORE WRITING OR TOUCHING ANY CODE**. No UI work may begin without loading and obeying `UI_Guid.md`.
* **Portal-Wide Font Mandate:** Enforce the official portal-wide geometric sans font: **Plus Jakarta Sans / Airbnb Cereal VF** across all typography, headings, cards, and buttons.
* **Iconography & Symbol Parity:** Never reuse generic icons (like generic Home or Compass icons) across different property categories or features. Always provide tailored, matched vector iconography with crisp stroke weights (matching Airbnb reference standards).
* **Enforce:** Design tokens, WCAG 2.2 AA contrast, 44px mobile touch targets, zero horizontal scrollbars (375px, 768px, 1280px), and complete states (initial, loading skeleton, empty, error).

#### B. Database & Schema Tasks ➔ Read `docs/Database_Schema.md`
* **Path:** `d:\experiencestays\docs\Database_Schema.md`
* **Trigger:** Modifying or creating Prisma models, SQL migrations, database tables, columns, constraints, foreign keys, indexes, triggers, seeds, or raw queries.
* **Enforce:** 3NF normalization, zero duplicate entities, integer minor currency units (Indian Paise in `BIGINT`), PostgreSQL `btree_gist` exclusion constraints (`excl_booking_no_overlap`), and `ON DELETE RESTRICT` on financial/booking records.

#### C. Backend & API Tasks ➔ Read `docs/API_Specification.md`
* **Path:** `d:\experiencestays\docs\API_Specification.md`
* **Trigger:** Modifying or creating NestJS controllers, routes, DTOs, request validation, response serialization, webhooks, rate limiting, or API client functions.
* **Enforce:** RESTful kebab-case plural naming, Class-Validator DTOs (`whitelist: true`, `forbidNonWhitelisted: true`), `{ success, statusCode, message, data, meta }` envelopes, server-side authoritative calculations, and object-level IDOR guards.

#### D. Testing & Quality Assurance Tasks ➔ Read `skills/Testing_Guidelines.md` & `workflow-scripts/README.md`
* **Paths:** `d:\experiencestays\skills\Testing_Guidelines.md` and `d:\experiencestays\workflow-scripts\README.md`
* **Trigger:** Writing, updating, debugging, or running unit tests, integration tests, component tests, Playwright E2E tests, k6 load scripts, or modifying any code that could affect existing registered feature workflows.
* **Enforce:** Test pyramid standards, negative and edge case coverage, isolated ephemeral test databases, before-and-after workflow regression verification, baseline protection, and Hinglish defect reporting.

#### E. Multi-Domain & Full-Stack Tasks
* If a task touches multiple domains (e.g. creating a booking feature with a UI modal, an API endpoint, and a database query), **YOU MUST READ ALL RELEVANT TASK-SPECIFIC FILES IN FULL BEFORE WRITING ANY CODE.**

---

## 3. DOCUMENTATION AS THE SOURCE OF TRUTH

1. **Precedence Hierarchy:**
   * `PROJECT_RULES.md` — Global execution rules, engineering standards, and prohibitions.
   * `PRD.md` — Product requirements, functional scope, workflows, and business invariants.
   * `TECH_STACK.md` — Technology selections and framework boundaries.
   * Specialized Documents (`UI_Guid.md`, `Database_Schema.md`, `API_Specification.md`, `Testing_Guidelines.md`, `CODING_STANDARD.md`, `SECURITY_GUIDELINES.md`) — Domain-specific implementation blueprints.
   * Existing Codebase — Reference for compatibility and current behavior.
2. **Conflict Resolution:** If two documents appear to conflict, do not make an arbitrary assumption. Identify the exact contradiction, consult the precedence hierarchy, and if still ambiguous, halt and prompt the user for clarification before applying changes.
3. **Missing Documentation:** If a required document cannot be found, report the missing file immediately. Never invent or simulate its contents.

---

## 4. UNDERSTAND BEFORE YOU CODE

Do not begin code authoring immediately after reading a prompt. You must analyze the requirement through this 7-point checklist:
1. What exact outcome is the user requesting?
2. What underlying problem needs to be solved?
3. Which existing files, components, controllers, or database models are responsible?
4. What downstream modules depend on these files?
5. Does the requested functionality already exist elsewhere in the project?
6. What are the regression risks and security implications?
7. What is the smallest, cleanest, and most complete implementation that satisfies the request?

---

## 5. STRICT SCOPE CONTROL & MINIMAL CHANGE

* **Do only what was requested:** Confine your modifications strictly to the files necessary to satisfy the prompt.
* **No unsolicited additions:** Do not add unrequested pages, tabs, features, utility libraries, or speculative abstractions.
* **No unprompted refactoring:** Do not refactor unrelated working files while fixing a bug.
* **Existing functionality is sacred:** Never break, bypass, comment out, or degrade existing features to make a new change pass.
* **A small request stays a small change:** Do not use a localized bug fix as an excuse to redesign an entire page or rewrite an API module.
* **Phase Scope & Acceptance Criteria:**
  - Every implementation task must identify the applicable phase and read the relevant phase document (`docs/phases/phase-XX/PHASE_XX.md`) before writing code.
  - Work must stay strictly within the approved phase scope; out-of-scope additions require explicit user approval.
  - Phase acceptance criteria must be verified before declaring the phase or task complete.

---

## 6. ZERO TOLERANCE FOR FAKE IMPLEMENTATIONS

The following practices are strictly prohibited:
* **Zero Dummy Buttons:** Every button and interactive control must be wired to real state management, live API endpoints, or actual route navigation. No empty handlers (`onClick={() => {}}`) or `alert('Coming soon')`.
* **Zero Mock Data Presented as Live:** Do not hardcode static JSON arrays in UI components or controllers and present them as dynamic database data.
* **Zero Fake Success Messages:** Never display success toasts or confirmations when an operation has failed or is unverified.
* **Zero Fake Test Results:** Never claim tests passed without executing the test runner. Never create trivial `expect(true).toBe(true)` assertions.
* **Honest Limitations:** If an external integration (e.g. Razorpay webhook, MSG91 SMS gateway) cannot be tested due to missing credentials, explicitly report: *"Component implemented; live execution requires sandbox API credentials."*

---

## 7. ROOT CAUSE FIXES & REGRESSION PREVENTION

* **Fix Root Causes, Not Symptoms:** Do not hide bugs with `display: none`, arbitrary `setTimeout()` delays, or `// @ts-ignore`. Identify the underlying architectural flaw and resolve it at the source.
* **Write Reproducing Tests:** For every bug fix, author an automated test that reproduces the defect before applying the fix.
* **Run Regression Suites:** Execute related test suites prior to declaring any task complete.

---

## 8. INSPECT BEFORE EDITING

* **Read the Target File First:** Before modifying any file, read its entire contents, understand its imports, callers, and purpose.
* **Preserve Unrelated Code:** Touch only the lines required for the task. Preserve existing interfaces, exports, and comments.
* **Prefer Extension Over Duplication:** Before creating a new helper, component, or service, check if an existing file already owns that responsibility and extend it cleanly.

---

## 9. GIT & ENVIRONMENT SAFETY

* **Check Git Status First:** Inspect `git status` to verify whether the user has uncommitted changes in the workspace.
* **Never Overwrite User Work:** Never revert, reset, or clean files modified by the user without explicit permission.
* **No Unsolicited Commits:** Do not run `git commit` or `git push` unless explicitly instructed.
* **Zero Secret Exposure:** Never commit `.env` files, private keys, database passwords, OTPs, or API tokens. Update `.env.example` with sanitized placeholders.

---

## 10. AUTOMATIC DAILY CHANGELOG & PROMPT ACTIVITY LOGGING

* **Mandatory Rule:** Read `docs/changelogs/rule.md` as part of the mandatory global instruction-loading workflow.
* **Automatic Recording:** Every user prompt—whether a feature request, bug fix, technical question, explanation, or planning task—must be automatically recorded in `docs/changelogs/DD-MM-YYYY.md`.
* **Prompt Received Timestamp:** Capture the arrival date and time in IST immediately when the user prompt arrives.
* **Task First, Log Second:** Understand and execute the requested work or deliver the requested response first.
* **Actual Outcome Recording:** Immediately after completing the task or response, append an activity entry documenting what was actually done, files modified, actual verification commands/outcomes, completion timestamp, and accurate status (`Completed`, `Answered`, `Partially Completed`, `Blocked`, `Failed`).
* **No Manual Reminders:** Never wait for the user to ask for changelog updates. Logging is automatic and mandatory.
* **Zero Fabrication:** Never record fake file modifications, unexecuted tests, or estimated timestamps. Never log secrets, passwords, or live OTPs.

---

## 11. FEATURE WORKFLOW AUTOMATION & REGRESSION TESTING PROTOCOL

* **Mandatory Rule:** Read `workflow-scripts/README.md` and inspect `workflow-scripts/WORKFLOW_REGISTRY.md` whenever modifying code that could affect existing features.
* **Core Purpose:** Experience Stays is built primarily by a solo developer using AI coding agents. Silent regression—breaking a previously completed, approved feature while implementing a new one—is strictly forbidden.

### 11.1 The 10 Mandatory Agent Regression Rules:
1. **Read Workflow Documentation First:** Always read `workflow-scripts/README.md` before touching code in any domain containing active workflows.
2. **Inspect the Workflow Registry:** Check `workflow-scripts/WORKFLOW_REGISTRY.md` to identify existing registered workflows and their dependencies before authoring any diff.
3. **Identify Potentially Affected Workflows:** Determine which workflows share components, APIs, database tables, auth guards, or business logic with the planned change.
4. **Establish Pre-Change Baseline:** Run relevant existing regression scripts before making code changes to record known baseline behavior. Never blame a pre-existing failure on a new change.
5. **Execute Post-Change Regression Verification:** Run all relevant regression scripts after implementing changes, alongside any new feature tests, to verify that previously working journeys remain 100% functional.
6. **Report All Failures in Clear Hinglish:** If any regression test fails, immediately halt and explain the failure in conversational Hinglish using the mandatory 8-point defect format (Feature, Exact Step, Expected, Actual, File/Location, Regression Classification, Impact, Next Steps).
7. **Never Weaken Approved Baselines:** Never delete failing assertions, delete test steps, change expected values, add arbitrary sleeps, disable tests (`.skip`), or mock internal logic just to make a test pass.
8. **Obtain Explicit Approval for Baseline Changes:** If business requirements intentionally change, explain the difference between the approved baseline and the new requirement, and obtain explicit developer sign-off before modifying the test script.
9. **Zero Destructive Tests Against Production:** E2E and integration tests must run exclusively against local or staging test environments using sandbox payment modes (Razorpay Test Mode) and mock SMS gateways.
10. **Honest Execution Reporting:** Never claim regression tests were executed if test runners were not invoked. Explicitly report any tests that could not be run due to missing environment configurations or uninstantiated packages.

### 11.2 Explicit Permission Required to Create New Workflow Scripts
* **Do NOT proactively create workflow scripts:** Only author new workflow scripts when the developer explicitly requests: *"Create an E2E workflow script for [Feature X]"* or *"Save this working flow as a regression test"*.
* **Capture Only Approved, Working Features:** Never capture a broken feature or an imagined draft workflow as a verified baseline.

---

## 12. MANDATORY 6-STEP EXECUTION WORKFLOW

Every task must progress through this sequential workflow:

```mermaid
flowchart TD
    S1["Step 1: Read AGENTS.md, PROJECT_RULES.md, rule.md & Mandatory Docs"] --> S2["Step 2: Understand Request, Check Registry & Pre-Change Baselines"]
    S2 --> S3["Step 3: Plan Minimal Safe & Non-Breaking Implementation"]
    S3 --> S4["Step 4: Implement Following Design Systems & Schemas"]
    S4 --> S5["Step 5: Verify via Regression Tests, Typechecks & Linting"]
    S5 --> S6["Step 6: Update Daily Changelog & Deliver Final Report"]
```

1. **Step 1 — Read Instructions:** Read `AGENTS.md`, `PROJECT_RULES.md`, `docs/changelogs/rule.md`, `workflow-scripts/README.md`, global mandatory docs, and all applicable task-specific docs.
2. **Step 2 — Understand & Check Baselines:** Analyze user prompt, inspect existing code and dependencies, identify affected registered workflows in `WORKFLOW_REGISTRY.md`, and run pre-change regression baseline tests where available.
3. **Step 3 — Plan:** Formulate minimal safe changes, identify regression points, plan verification steps.
4. **Step 4 — Implement:** Author clean, typed, secure code adhering strictly to documentation guidelines.
5. **Step 5 — Verify:** Execute relevant workflow regression tests, execute type checking (`tsc --noEmit`), run unit/API tests, verify responsive UI in browser.
6. **Step 6 — Update Changelog & Deliver Report:** Record activity entry in `docs/changelogs/DD-MM-YYYY.md` and deliver an honest completion summary (including Hinglish regression defect disclosures if failures occur).

---

## 13. HANDLING SHORT OR SINGLE-LINE PROMPTS

When receiving short prompts such as:
* *"Fix this bug."*
* *"Change this button color."*
* *"Add search filter."*
* *"Create booking endpoint."*
* *"Update database column."*

**YOU MUST STILL EXECUTE THE ENTIRE MANDATORY DOCUMENTATION WORKFLOW.**
* Do NOT assume a short prompt gives permission to skip documentation or project rules.
* Do NOT ask the user to repeat rules already documented in `PROJECT_RULES.md`.
* Read the mandatory files, inspect the codebase, identify potentially affected workflows, and implement the focused solution.

---

## 14. FINAL REPORT FORMAT

Every task completion report must follow this honest, evidence-based markdown format:

```markdown
## Task Summary
* **Requested Task:** [Exact description of user request]
* **Actual Result:** [Concrete solution delivered]
* **Completion Status:** COMPLETE | PARTIALLY COMPLETE (with justification)

## Documentation Reviewed
* `AGENTS.md` & `PROJECT_RULES.md`: Reviewed master instructions and execution rules.
* Global Docs: `PRD.md`, `TECH_STACK.md`, `CODING_STANDARD.md`, `SECURITY_GUIDELINES.md`, `rule.md`.
* Workflow Docs: `workflow-scripts/README.md`, `workflow-scripts/WORKFLOW_REGISTRY.md`.
* Task-Specific Docs: [E.g., `skills/UI_Guid.md`, `docs/API_Specification.md`].

## Files Changed
| File Path | Nature of Change | Justification |
|---|---|---|
| `d:\experiencestays\...` | Modified / Created | Why this modification was strictly required |

## Workflow Regression Verification
* **Potentially Affected Workflows:** [List IDs from WORKFLOW_REGISTRY.md or "None registered yet / Architectural phase"]
* **Pre-Change Baseline Run:** [Passed / None available]
* **Post-Change Verification Run:** [Passed / None available]
* **Hinglish Defect Report (if any failed):** [8-point Hinglish explanation or "Zero regressions detected"]

## Verification Evidence
| Verification Check | Tool / Command Executed | Observable Outcome |
|---|---|---|
| Type Checking | `npx tsc --noEmit` | Exit code 0; 0 type errors |
| Test Execution | `npm test -- <path>` | X passed, 0 failed |
| Visual / UI Verification | Viewport inspection (375px, 1280px) | 0 overflow; 44px touch targets |

## Daily Changelog
* Logged in `docs/changelogs/DD-MM-YYYY.md` with reference ID.

## Remaining Issues & Disclosures
* [Disclose any unexecuted tests, missing external API keys, or pending user decisions]
```

---

## 15. AGENT ACKNOWLEDGEMENT

By operating on this repository, you acknowledge that:
* The master operational instructions in `AGENTS.md` are active and binding.
* The project rules in `PROJECT_RULES.md` are strictly enforceable.
* Every task begins with reading the mandatory documentation (and re-reading all core `.md` rule files whenever context memory is compacted or low).
* All code files across Web, API, and Mobile strictly obey the `< 400` lines modular limit (`CODING_STANDARD.md`).
* Every reply begins with `yes boss !! I read all rules files completely then after I do work` only after genuinely reading and verifying the required rule files.
* The Feature Workflow Automation & Regression Testing System (`workflow-scripts/`) is mandatory on every code modification.
* Security, data integrity, and existing working functionality must never be compromised.
