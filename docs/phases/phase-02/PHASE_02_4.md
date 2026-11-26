# EXPERIENCE STAYS — PHASE 02.4 SPECIFICATION DOCUMENT

**Document Name:** Phase Specification Document — Phase 02.4: User Governance (Block, Soft-Delete), Blocked Account Enforcement, Appeal Submission Flow & Super Admin Appeals Management  
**File Identifier:** PHASE_02_4.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Phase Directory:** `docs/phases/phase-02/PHASE_02_4.md`  
**Phase Status:** APPROVED FOR IMPLEMENTATION  
**Implementation Authorization:** AUTHORIZED BY USER (2026-11-26 15:13 IST)  
**Lead System Architect:** Principal Software Architect, Security Engineer & Lead Product Designer  
**Created Date:** 2026-11-26  
**Last Updated:** 2026-11-26  

---

## TABLE OF CONTENTS
1. [Phase Overview](#1-phase-overview)
2. [Phase Objectives](#2-phase-objectives)
3. [Business Context & Problem Statement](#3-business-context--problem-statement)
4. [User Roles & Permission Matrix](#4-user-roles--permission-matrix)
5. [Feature Breakdown](#5-feature-breakdown)
6. [Detailed Functional Requirements](#6-detailed-functional-requirements)
7. [Visual Reference Mapping & UX Flows](#7-visual-reference-mapping--ux-flows)
8. [Data & Relational Schema Requirements](#8-data--relational-schema-requirements)
9. [API & Backend Contract Requirements](#9-api--backend-contract-requirements)
10. [Security, Privacy & IDOR Defenses](#10-security-privacy--idor-defenses)
11. [Super Admin Appeals Portal Specifications](#11-super-admin-appeals-portal-specifications)
12. [Architectural Implementation Sequence](#12-architectural-implementation-sequence)
13. [Verifiable Acceptance Criteria](#13-verifiable-acceptance-criteria)

---

## 1. PHASE OVERVIEW

Phase 02.4 establishes comprehensive platform trust and safety governance for Experience Stays. It delivers:
1. **Super Admin User Moderation:** Full capability for the Super Admin to inspect, block (`SUSPENDED`), unblock (`ACTIVE`), and soft-delete (`DELETED`) any user account on the platform directly from the Super Admin Users tab.
2. **Blocked Account Enforcement Screen (Reference Image 1):** When a suspended user attempts to log in or access protected platform features, they are presented with an authoritative, Airbnb-style **"Your account has been removed"** notification page detailing the policy violation, its implications, and an option to appeal.
3. **User Appeal Submission Workflow (Reference Image 2):** A dedicated multi-step appeal journey (**"Write your statement"**) where suspended users can explain their situation and submit formal counter-evidence for administrator re-evaluation.
4. **Super Admin Appeals Management Tab (Reference Image 3 + New Tab):** A dedicated **"Appeals"** view in the Super Admin sidebar (`/admin/appeals`) enabling platform administrators to review submitted statements, verify documentation, and execute one-click **Reinstate (Unblock)** or **Uphold Removal (Reject)** decisions.

---

## 2. PHASE OBJECTIVES

* **Zero Fraud Toleration:** Provide immediate administrative tools to suspend bad actors, fraudulent host accounts, and suspicious guest profiles.
* **Transparent Due Process:** Guarantee procedural fairness by providing blocked users with clear policy reasons and a dignified, structured appeal submission channel.
* **Complete Session Termination:** When an account is blocked or deleted, immediately invalidate all issued refresh tokens and active JWT sessions (`isRevoked: true`).
* **Auditability & Traceability:** Persist all moderation actions, appeal statements, reviewer identity, and timestamped resolution notes in relational tables.

---

## 3. BUSINESS CONTEXT & PROBLEM STATEMENT

In peer-to-peer hospitality marketplaces, platform integrity is paramount. Bad actors who upload fake properties, misrepresent IDs, or violate community standards must be neutralized immediately. However, algorithmic or manual false positives can occur. Without an in-app appeal system:
1. Users are locked out without explanation, creating customer support backlogs.
2. Admins lack a unified queue to triage appeals alongside property listings.
3. Account state transitions remain ad-hoc without formal database records.

Phase 02.4 solves this with an end-to-end governance lifecycle modeled after Airbnb's trust and safety architecture.

---

## 4. USER ROLES & PERMISSION MATRIX

| Role | Block User | Soft-Delete User | View Blocked Screen | Submit Appeal | Review Appeals | Reinstate User |
|---|---|---|---|---|---|---|
| **SUPER_ADMIN** | ✅ Full | ✅ Full | ❌ (Exempt) | ❌ | ✅ Full | ✅ Full |
| **GUEST (Active)** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **GUEST (Suspended)** | ❌ | ❌ | ✅ Mandatory | ✅ Permitted (1 active) | ❌ | ❌ |
| **HOST (Active)** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **HOST (Suspended)** | ❌ | ❌ | ✅ Mandatory | ✅ Permitted (1 active) | ❌ | ❌ |

---

## 5. FEATURE BREAKDOWN

### 5.1 Super Admin User Actions (`/admin/users`)
* **Action Menu / Buttons on each user row:**
  * **Block Account:** Prompts for suspension reason (e.g. *Fake profile information*, *Payment dispute*, *Policy violation*). Sets `User.status = SUSPENDED` and terminates all active sessions.
  * **Unblock Account:** Re-activates a suspended user (`User.status = ACTIVE`).
  * **Delete Account (Soft-Delete):** Confirms deletion. Sets `User.status = DELETED` and sets `User.deletedAt = now()`.
* **Visual Status Pills:**
  * `ACTIVE`: Emerald green pill with checkmark.
  * `SUSPENDED`: Amber/red pill with lock/ban icon.
  * `DELETED`: Dark neutral pill with trash icon.

### 5.2 Blocked Account Notice Screen (`/account-suspended` or upon `/login`) — Ref Image 1
* **Header:** Official Experience Stays brand logo.
* **Heading:** `Your account has been removed`
* **Lead Text:** *"We have an important update to share about your Experience Stays account. We've removed your account from the platform because you haven't followed our policy on interacting honestly. This means you'll no longer be able to make reservations or use Experience Stays."*
* **Section: "Why we made this decision":**
  * Displays specific administrator reason: e.g. *"Your profile contains false information — for example, a fake profile photo or email address."*
* **Section: "What this means for your account":**
  * Bullet 1: Any future reservations have been cancelled and fully refunded according to payment processing timelines.
  * Bullet 2: You can still access your privacy settings and personal data.
* **Section: "Did we make a mistake?":**
  * Text: *"We understand that the information we have may not tell the full story. Please submit an appeal if anything appears incorrect or if you'd like to share more details that we should consider."*
  * Button: **`[Submit an appeal]`** (Navigates to `/account-appeal`).

### 5.3 Appeal Submission Flow (`/account-appeal`) — Ref Image 2
* **Header:** Experience Stays logo on left; "Save and exit" text link on right.
* **Heading:** `Write your statement`
* **Subtext:** *"Tell us more about the situation. You'll be able to add photos or other files in the next step."*
* **Statement Input:** Rich, responsive multi-line textarea (minimum 20 characters, maximum 2,000 characters).
* **Privacy Assurance:** `🔒 We won't share your appeal with anyone other than the team reviewing it. Review our Privacy Policy.`
* **Bottom Controls:**
  * "Back" button (returns to `/account-suspended`).
  * "Submit Appeal" button (primary rose button, validates length, sends payload to `/api/v1/auth/appeals`).
* **Confirmation Pop-up / Screen:** Displays celebration/acknowledgment modal: *"Thank you for submitting your appeal. Our safety team will review your statement and notify you at your registered email address within 24–48 hours."*

### 5.4 Super Admin Appeals Management (`/admin/appeals`)
* **Sidebar Integration:** Added 3rd navigation tab in `AdminSidebar.tsx`:
  * Tab 1: `Requested Host Query` (`/admin/host-queries`)
  * Tab 2: `Users` (`/admin/users`)
  * Tab 3: `Appeals` (`/admin/appeals`)
* **Appeals Table:**
  * Columns: User, Contact, Suspension Reason, Appeal Statement, Submission Date, Review Status, Actions.
  * Filters: `All`, `Pending Review`, `Approved (Reinstated)`, `Rejected`.
* **Appeal Detail & Decision Modal:**
  * Displays user profile, suspension reason, full statement text.
  * Admin resolution notes textarea.
  * Decision Buttons:
    * **`Reinstate Account` (Green):** Sets user status back to `ACTIVE`, marks appeal `APPROVED`.
    * **`Uphold Removal` (Red):** Leaves user `SUSPENDED`, marks appeal `REJECTED`.

---

## 6. DETAILED FUNCTIONAL REQUIREMENTS

### 6.1 Authentication Interceptor for Blocked Users
1. When a user submits credentials or OTP on `/login`, if `user.status === 'SUSPENDED'`:
   - The backend returns HTTP 403 Forbidden with custom error payload:
     ```json
     {
       "statusCode": 403,
       "error": "ACCOUNT_SUSPENDED",
       "message": "Your account has been removed due to a policy violation",
       "data": {
         "userId": "uuid",
         "reason": "Profile contains false information"
       }
     }
     ```
   - The frontend `/login` page catches `ACCOUNT_SUSPENDED` and immediately routes the client to `/account-suspended?userId=<uuid>`.
2. Direct navigation to protected routes with a suspended session immediately triggers token revocation and redirects to `/account-suspended`.

### 6.2 Idempotent Appeal Submission
* A suspended user may have **at most one active pending appeal** (`status = PENDING_REVIEW`).
* If an appeal is already pending, visiting `/account-suspended` displays: *"Your appeal is currently under active review by our moderation team."*

---

## 7. VISUAL REFERENCE MAPPING & UX FLOWS

```mermaid
flowchart TD
    AdminUserView["Admin Users Table (/admin/users)"] -->|Clicks 'Block'| SuspendsUser["User.status = SUSPENDED"]
    SuspendsUser -->|User attempts /login| BlockedScreen["'Your account has been removed' (/account-suspended) - Image 1"]
    BlockedScreen -->|Clicks 'Submit an appeal'| AppealForm["'Write your statement' (/account-appeal) - Image 2"]
    AppealForm -->|Submits statement| PendingAppeal["UserAppeal created with PENDING_REVIEW"]
    PendingAppeal -->|Appears in Admin Queue| AdminAppealsTab["Super Admin Appeals Tab (/admin/appeals)"]
    AdminAppealsTab -->|Reinstate| ActiveUser["User.status = ACTIVE (Unblocked)"]
    AdminAppealsTab -->|Reject| MaintainedSuspended["User.status = SUSPENDED (Confirmed)"]
```

---

## 8. DATA & RELATIONAL SCHEMA REQUIREMENTS

### 8.1 Schema Updates in `packages/database/prisma/schema.prisma`

```prisma
enum AppealStatus {
  PENDING_REVIEW
  APPROVED
  REJECTED
}

model User {
  // Existing fields...
  status             UserStatus   @default(ACTIVE)
  suspensionReason   String?      @map("suspension_reason") @db.VarChar(500)
  suspendedAt        DateTime?    @map("suspended_at") @db.Timestamptz
  deletedAt          DateTime?    @map("deleted_at") @db.Timestamptz

  appeals            UserAppeal[]
  // Relations...
}

model UserAppeal {
  id               String       @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId           String       @map("user_id") @db.Uuid
  statement        String       @db.Text
  status           AppealStatus @default(PENDING_REVIEW)
  adminNotes       String?      @map("admin_notes") @db.Text
  reviewedBy       String?      @map("reviewed_by") @db.Uuid
  reviewedAt       DateTime?    @map("reviewed_at") @db.Timestamptz
  createdAt        DateTime     @default(now()) @map("created_at") @db.Timestamptz
  updatedAt        DateTime     @updatedAt @map("updated_at") @db.Timestamptz

  user             User         @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([status])
  @@map("user_appeals")
}
```

---

## 9. API & BACKEND CONTRACT REQUIREMENTS

### 9.1 Super Admin User Status Management
* **`PATCH /api/v1/auth/admin/users/:id/status`**
  * Guard: `JwtAuthGuard`, `RolesGuard`, `Roles(RoleType.SUPER_ADMIN)`
  * Request Body:
    ```typescript
    export class UpdateUserStatusDto {
      @IsEnum(UserStatus)
      status: UserStatus; // ACTIVE, SUSPENDED, DELETED

      @IsOptional()
      @IsString()
      reason?: string;
    }
    ```
  * Action:
    * Updates user status, `suspensionReason`, and `suspendedAt` (if suspended).
    * If `SUSPENDED` or `DELETED`, revokes all active sessions in `UserSession`.

### 9.2 Public Appeal Submission Endpoint
* **`POST /api/v1/auth/appeals`**
  * Request Body:
    ```typescript
    export class SubmitAppealDto {
      @IsUUID()
      userId: string;

      @IsNotEmpty()
      @IsString()
      @MinLength(20)
      @MaxLength(2000)
      statement: string;
    }
    ```
  * Validation: Verifies user exists, is currently `SUSPENDED`, and has no duplicate `PENDING_REVIEW` appeal.

### 9.3 Super Admin Appeals Review Endpoints
* **`GET /api/v1/auth/admin/appeals`**
  * Returns paginated list of appeals with user details, status, and submission dates.
* **`PATCH /api/v1/auth/admin/appeals/:id/review`**
  * Request Body:
    ```typescript
    export class ReviewAppealDto {
      @IsEnum(['APPROVED', 'REJECTED'])
      decision: 'APPROVED' | 'REJECTED';

      @IsOptional()
      @IsString()
      adminNotes?: string;
    }
    ```
  * Action: If `APPROVED`, updates `User.status = ACTIVE` and `User.suspensionReason = null`. If `REJECTED`, retains suspension.

---

## 10. SECURITY, PRIVACY & IDOR DEFENSES

1. **Session Killing on Suspension:** When an administrator clicks "Block", all refresh tokens for that `userId` are immediately marked `isRevoked = true` in PostgreSQL.
2. **Rate-Limiting on Appeals:** An IP address or user ID may submit at most 3 appeal requests per hour to avoid spamming the review queue.
3. **Admin Attribution:** All appeal review actions record the reviewing Super Admin's UUID in `reviewedBy`.

---

## 11. SUPER ADMIN APPEALS PORTAL SPECIFICATIONS

### 11.1 Route: `/admin/appeals`
* Integrated into `AdminSidebar.tsx`.
* Metric summary cards:
  * Total Appeals
  * Pending Review (Amber)
  * Approved / Reinstated (Green)
  * Rejected / Upheld (Neutral/Red)
* Actionable table with search by applicant name/email.
* "Review Statement" modal displaying user's original statement with one-click decision buttons.

---

## 12. ARCHITECTURAL IMPLEMENTATION SEQUENCE

```mermaid
flowchart TD
    S1["Step 1: Database Migration (UserAppeal & User.suspensionReason)"] --> S2["Step 2: Backend Status & Appeal Endpoints in AuthService/Controller"]
    S2 --> S3["Step 3: Frontend Blocked Screen (/account-suspended - Image 1)"]
    S3 --> S4["Step 4: Frontend Appeal Submission Screen (/account-appeal - Image 2)"]
    S4 --> S5["Step 5: Super Admin Users Action Dropdown (Block/Delete)"]
    S5 --> S6["Step 6: Super Admin Appeals Management Tab (/admin/appeals)"]
    S6 --> S7["Step 7: Monorepo Typecheck, E2E Test & Daily Changelog"]
```

---

## 13. VERIFIABLE ACCEPTANCE CRITERIA

1. **Admin Block Capability:** Super Admin can block an active user from `/admin/users` with an explanation. Status pill updates to `SUSPENDED`.
2. **Admin Soft-Delete Capability:** Super Admin can soft-delete a user. Record receives `deletedAt` timestamp and status `DELETED`.
3. **Blocked Login Redirect:** When a suspended user attempts login, system displays the exact **"Your account has been removed"** page (Image 1) with why we made this decision.
4. **Statement Submission:** Blocked user can click "Submit an appeal", enter their statement on **"Write your statement"** (Image 2), and submit successfully.
5. **Appeals Management Queue:** Submitted appeal appears immediately in the Super Admin **Appeals** tab (`/admin/appeals`).
6. **One-Click Reinstatement:** Super Admin clicking "Reinstate Account" sets user back to `ACTIVE`, and user can immediately log in again.
