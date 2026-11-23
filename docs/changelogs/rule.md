# EXPERIENCE STAYS — AUTOMATIC DAILY CHANGELOG & PROMPT TRACKING SYSTEM RULES (`rule.md`)

**Document Name:** Master Daily Changelog & Prompt Activity Tracking Constitution  
**File Identifier:** docs/changelogs/rule.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Location:** `d:\experiencestays\docs\changelogs\rule.md`  
**Target Roles:** AI Coding Agents (Antigravity, Cursor, Windsurf), Software Engineers, Technical Leads  
**Authority Level:** MANDATORY OPERATIONAL CONSTITUTION FOR ACTIVITY TRACKING  
**Master Principle:** *Every user prompt is a recordable project activity. One date = One file (`DD-MM-YYYY.md`). One user prompt = One activity entry. Actual work = Actual record. No fabricated results. No missing history. No manual reminder required.*

---

## 1. PURPOSE & SCOPE OF THE CHANGELOG SYSTEM

The Changelog System is a permanent, automatic, date-wise **Daily Project Activity & Prompt History Log** for the Experience Stays project.

It is NOT merely a code git log or high-level release summary. It serves as an immutable operational ledger that systematically records:
1. What the user asked (the exact prompt or faithful representation).
2. On which date and time the prompt arrived.
3. The functional category of the request.
4. What the engineer or AI agent understood and executed.
5. What features, workflows, or logic were altered.
6. Which files were created, modified, or deleted.
7. What technical verification was performed (with real test/build/document outcomes).
8. The exact timestamp when the task or response was completed.
9. The truthful final outcome status (Completed, Partially Completed, Blocked, Failed, Answered, Analyzed Only, Cancelled).

---

## 2. MANDATORY AUTOMATIC LOGGING RULE

**EVERY USER PROMPT MUST BE RECORDED AUTOMATICALLY IN THE APPROPRIATE DAILY CHANGELOG FILE.**

This rule is automatic, permanent, and strictly binding on every interaction. The user does NOT need to prompt:
* *"Update the changelog."*
* *"Record this task."*
* *"Maintain the history."*

### 2.1 Universal Prompt Coverage
Every prompt must receive an entry, regardless of scope or length:
* Single-line questions or instructions (e.g. *"Fix this button"*, *"What is our payment policy?"*).
* Detailed feature or business workflow requirements.
* Bug reports, debugging sessions, and performance optimizations.
* Database, Prisma, and API schema or controller updates.
* Phase planning, phase specification creation, and phase implementation.
* Technical architecture questions, brainstorming, and research requests.
* Codebase inspection, dependency audits, and security evaluations.
* Requests that result in zero file changes (e.g. questions answered purely in chat).
* Blocked or failed requests where information or credentials were missing.

**Rule:** Zero silent turns. Every user prompt corresponds to one entry in that date's log file.

---

## 3. WHEN TO UPDATE THE CHANGELOG (4-STEP WORKFLOW)

Every task execution must follow this sequential lifecycle:

```mermaid
flowchart TD
    Step1["Step 1: Capture Prompt & Timestamp"] --> Step2["Step 2: Understand & Execute Task"]
    Step2 --> Step3["Step 3: Record Actual Outcome & Completion Time"]
    Step3 --> Step4["Step 4: Verify Daily Log File & State"]
```

### Step 1 — Prompt Received
Immediately when a user message or prompt arrives:
* Note the current calendar date (`DD-MM-YYYY`).
* Note the exact received time in IST (`HH:MM:SS IST`).
* Identify the matching daily log file (`docs/changelogs/DD-MM-YYYY.md`).
* Hold the received timestamp in memory for the final entry.

### Step 2 — Understand & Execute the Request
* Follow [AGENTS.md](file:///d:/experiencestays/AGENTS.md), [PROJECT_RULES.md](file:///d:/experiencestays/PROJECT_RULES.md), and relevant domain specifications.
* Perform the actual requested work, implement the feature, solve the bug, create the document, or deliver the requested explanation.
* Do not skip the primary task just to write the changelog.

### Step 3 — Record the Actual Outcome
Upon completing the task or response:
* Open (or create) the target `docs/changelogs/DD-MM-YYYY.md` file.
* Append the structured activity entry documenting what was actually done.
* Record the exact completion time (`HH:MM:SS IST`).
* List actual files created, modified, or deleted.
* List real verification commands executed and their observable outcomes.
* Set the accurate status (e.g. `Completed`, `Answered`, `Partially Completed`).

### Step 4 — Verify the Log
* Confirm that previous entries in the daily file remain completely intact.
* Confirm that no duplicate entry was created.
* Ensure the entry accurately reflects the work completed in that specific turn.

---

## 4. DATE, TIME & TIMEZONE STANDARDS

### 4.1 System Timezone Standard
* **Timezone:** `Asia/Kolkata (IST)` (UTC +05:30).
* All timestamps recorded must be in Indian Standard Time (IST).

### 4.2 File Naming Convention
* Exact format: `DD-MM-YYYY.md`
* Examples:
  * `23-11-2026.md`
  * `24-11-2026.md`
* Resides strictly inside `docs/changelogs/`.
* **Prohibition:** NEVER use a single giant `CHANGELOG.md` file; NEVER create a separate file for every prompt; NEVER create future date files in advance.

### 4.3 Mandatory Header Format for Daily Files
Every daily log file MUST begin with this header:

```markdown
# Experience Stays — Daily Activity Changelog

**Date:** DD-MM-YYYY  
**Project:** Experience Stays  
**Timezone:** Asia/Kolkata (IST)  

---
```

### 4.4 Midnight & Date Boundary Invariant
The appropriate daily changelog file is determined by the **PROMPT RECEIVED DATE**, not the task completion date.
* If a prompt is received on `23-11-2026 at 23:55:00 IST` and completes on `24-11-2026 at 00:20:00 IST`:
  * The entry MUST be recorded in `23-11-2026.md`.
  * The `Task / Response Completed` field will explicitly state `24-11-2026 00:20:00 IST`.
* Never move an entry to another date's file merely because execution crossed midnight.

---

## 5. CHANGELOG ENTRY STRUCTURE

Every activity entry MUST follow this exact, clean markdown schema:

```markdown
## Feature: [Feature or Task Grouping Title]

### Attempt [N]

**Category:** [Standard Category from Section 6]

**Prompt Received:** DD-MM-YYYY HH:MM:SS IST

**Task / Response Completed:** DD-MM-YYYY HH:MM:SS IST

**User Prompt:**
> [Quote or faithful, concise representation of the user prompt]

**Features / Logic / Workflow Changes:**
- [Bullet points detailing what was implemented, analyzed, modified, or answered]
- [Include key business logic or workflow details]
- [If no code or logic changed, explicitly state: "None (Pure explanation/analysis provided)"]

**Files Modified:**
- `path/to/file.ext` (Created / Modified / Deleted)
*(If no files changed: "None (No file changes required)")*

**Summary:**
[Concise 2-4 sentence narrative summarizing the core solution, answer, or deliverable.]

**Verification:**
- [Exact verification commands executed and real observable outcomes]
- [E.g., "Executed `npx tsc --noEmit` -> 0 errors; Verified file existence via `Get-ChildItem`"]
- [If technical verification was not applicable, explicitly state: "Conceptual/textual answer verified against PRD.md"]

**Status:** Completed | Partially Completed | Blocked | Failed | Answered | Analyzed Only | Cancelled

**Prompt / Task Reference:**
`CATEGORY-001 — "Concise reference to the user's prompt"`

**Notes / Pending Items:** (Optional — only when relevant)
- [Unresolved decisions, missing API keys, or next immediate steps]
```

---

## 6. CATEGORY CLASSIFICATION TAXONOMY

Every prompt must be classified into one of the following standardized categories:

| Category Identifier | Appropriate Context & Usage |
|---|---|
| **Project Setup / Configuration** | Repository setup, build scripts, directory structures, environment setup |
| **Feature Development** | Implementing new frontend or backend application features |
| **UI / UX** | Modifying or creating UI components, layouts, styling, responsiveness |
| **Bug Fix / Debugging** | Investigating, isolating, and fixing code defects |
| **Backend Development** | Services, repositories, domain business logic, data models |
| **Database / Data Management** | Prisma models, migrations, SQL queries, seeds, data integrity |
| **API Development / Integration** | REST endpoints, DTOs, controllers, webhook integrations |
| **Authentication / Authorization**| Login, registration, OTPs, JWT tokens, RBAC, Co-Host permissions |
| **Security / Privacy** | Data encryption, IDOR defenses, XSS sanitization, rate limiting |
| **Testing / Quality Assurance** | Authoring or executing unit, API, component, or E2E tests |
| **Documentation** | Authoring or updating technical documentation, rules, and guidelines |
| **Phase Planning / Documentation**| Creating or updating phase specification documents (`PHASE_XX.md`) |
| **Phase Implementation** | Implementing code for an approved phase document |
| **Architecture / Technical Planning** | Architectural designs, stack decisions, design patterns |
| **Research / Analysis** | Investigating external packages, benchmarking, code evaluation |
| **Question / Explanation** | Answering user questions regarding project concepts or architecture |
| **Help / Guidance** | Providing advice, best practices, or workflow recommendations |
| **DevOps / Deployment** | Docker containers, Nginx, Hostinger VPS, CI/CD pipelines |
| **Performance Optimization** | Query optimization, caching, connection pooling, bundle size |
| **Other** | Miscellaneous requests not matching above categories |

---

## 7. FEATURE GROUPING & ATTEMPT TRACKING

When multiple successive prompts relate to the same feature or task:
1. **Group Under One Feature Heading:** Keep them under the same `## Feature: [Title]` heading in that day's file.
2. **Increment Attempt Counters:** Record each distinct user prompt as a separate `### Attempt 1`, `### Attempt 2`, `### Attempt 3`, etc.
3. **Preserve Chronological Order:** Never merge distinct user prompts into a single attempt. Never overwrite earlier attempts.
4. **New Feature Heading:** If the user switches context to an unrelated topic, create a new `## Feature: [New Title]` heading.

---

## 8. PROMPT REFERENCE ID CONVENTION

Every entry must declare a stable reference ID:
* Format: `<PREFIX>-<NUMBER>` (e.g. `SETUP-001`, `DOC-002`, `UI-003`, `API-004`, `BUG-005`, `PHS-006`, `QRY-007`).
* Prefix abbreviations:
  * `SETUP` — Setup / Configuration
  * `DOC` — Documentation
  * `FEAT` — Feature Development
  * `UI` — UI / UX Work
  * `API` — API / Controller Work
  * `DB` — Database / Schema Work
  * `AUTH` — Authentication / Security
  * `TEST` — Testing / QA
  * `BUG` — Bug Fixes
  * `PHS` — Phase Planning / Implementation
  * `QRY` — Questions / Explanations
  * `RES` — Research / Analysis
* Reference IDs must be sequential and unique across the daily file.

---

## 9. PRIVACY & TRUTHFULNESS INVARIANTS

1. **Zero Secret Storage:**
   * NEVER log plaintext passwords, live OTP values, JWT signing keys, payment private keys, or API tokens in the changelog.
   * If a prompt contains sensitive tokens, replace them with `[REDACTED]`.
2. **Truthful Status Reporting:**
   * Never mark a task `Completed` if verification failed or work is partial.
   * Use `Partially Completed` or `Blocked` and explain the exact blocker in `Notes / Pending Items`.
3. **Zero Fabrication:**
   * Never invent file changes that were not made.
   * Never invent test executions that did not run.
   * Never invent or estimate completion timestamps.

---

## 10. NON-INTERFERENCE PRINCIPLE

Changelog maintenance is an administrative audit function. It must NEVER:
* Expand the requested task scope.
* Alter application behavior.
* Replace or delay the user's requested work.
* Be treated as authorization to implement unapproved features.

Execute the requested task first; record the actual outcome in the changelog; deliver the response.
