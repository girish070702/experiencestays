# Phase 09 — 3-Tier Property Approval Verification & Sub-Admin Panel

## 1. Overview
Phase 09 introduces a **3-Tier Property Approval Pipeline** and **Role-Based Sub-Admin Management** for Experience Stays.
- **Applies to:** Clean listings and 1st/2nd violation attempts.
- **Bypass Rule:** If an account (`> 2` violations) or IP network (`> 3` violations in 7 days) triggers severe fraud/security rules, **no 3-tier review occurs** — the listing is immediately `REJECTED`, the account is `SUSPENDED`, and the IP is permanently blocked.

---

## 2. 3-Tier Verification Pipeline

### Tier 1 — Automated System Security Check
- Runs on `POST /host-applications/submit`.
- Sets `systemStatus` to `APPROVED_BY_SYSTEM` or `REJECTED_BY_SYSTEM` and `systemCheckedAt = now()`.
- `APPROVED_BY_SYSTEM` is a status indicator only; it **never** makes a listing live.
- **Host Visibility:** Even if `systemStatus === 'REJECTED_BY_SYSTEM'`, the host continues to see `PENDING_APPROVAL` until Super Admin makes the final decision (or the 2-hour auto-reject timeout triggers).

### Tier 2 — Sub-Admin Manual Review (with 2-Hour Auto-Forward)
- Sub-Admin reviews the listing and submits `APPROVED_BY_SUBADMIN` or `REJECTED_BY_SUBADMIN` (with `subAdminReviewedAt = now()`).
- **2-Hour Timeout:** If Sub-Admin does not respond within **2 hours** of `systemCheckedAt`, the system automatically populates `subAdminStatus` with `APPROVED_BY_SYSTEM` or `REJECTED_BY_SYSTEM` (matching Tier 1) so the listing advances to Super Admin.

### Tier 3 — Super Admin Final Decision (with 2-Hour Auto-Reject for Violations)
- Super Admin's **Approve / Reject** actions are **only enabled** once both `systemStatus` and `subAdminStatus` are populated.
- The Admin table `STATUS` column displays **both** Tier 1 and Tier 2 badges.
- **Mandatory Rejection Reason:** Super Admin must enter a non-empty reason when rejecting a listing; this reason is saved to `rejectionReason` and displayed to the host.
- **2-Hour Timeout (Auto-Reject Only):** If Super Admin does not respond within **2 hours** of `subAdminReviewedAt` **and** `systemStatus === 'REJECTED_BY_SYSTEM'`, the system automatically finalizes `status = 'REJECTED'` with the system reason. The system **never** auto-approves.

---

## 3. Sub-Admin Management
- Super Admin can create `SUB_ADMIN` accounts (Name, Email, Password, and granular `adminPermissions` tab list).
- Sub-Admin logs in via `/admin/login` and only sees the sidebar tabs granted in `adminPermissions`.
