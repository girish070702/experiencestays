# Phase 08 — Listing Security, Image Moderation & Address Anti-Fraud System

## 1. Overview
Phase 08 establishes automated fraud-prevention and trust-and-safety controls for host property onboarding (`HostApplication` submission) without altering existing booking, payout, or UI flows.

---

## 2. Listing Image Security & Moderation System (Documented Baseline)
> *Note: Implemented prior to Phase 08 address verification; documented here for completeness without modifying its existing code.*

- **Automated Image Moderation:** Submitted listing photos are evaluated asynchronously via `ModerationService` (`apps/api/src/modules/moderation/`).
- **Moderation Audit Trail (`ListingModerationLog`):** Every moderation check records `applicationId`, `userId`, `clientIp`, `verdict`, `confidence`, and `reason` in `listing_moderation_logs`.
- **IP Blocking (`BlockedIp` & `IpBlockGuard`):** Repeated abuse from an IP address is persisted in `blocked_ips` and enforced at the API gateway via `IpBlockGuard`.

---

## 3. Address Mismatch & Fake Listing Security System (New)

### 3.1 Address Comparison Rule (80% Match Threshold)
When a host submits a listing (`POST /host-applications/submit`), the system compares **Stage 1 Property Location** against **Final Step Residential Address**:
1. **PIN Code** (`postalCode` vs `residentialAddress.pinCode`) — exact normalized match.
2. **State** (`state` vs `residentialAddress.state`) — case-insensitive normalized match.
3. **City** (`city` vs `residentialAddress.city`) — case-insensitive normalized match.
4. **District / Locality** (`formattedAddress` / locality vs `residentialAddress.locality`) — case-insensitive normalized match.
5. **Flat / House Number** (numeric tokens extracted from `formattedAddress` vs `residentialAddress.flatHouse`, e.g., `"Flat 402, Tower B"` → `"402"`; only compared when a number is present).

- **Threshold:** At least **80%** of the applicable address components must match.

### 3.2 Enforcement & Escalation Rules
1. **Immediate Listing Block:**
   - If the address match score is **< 80%**, the listing is immediately marked **`REJECTED`** (blocked) with `rejectionReason`:
     `"Fake Listing You Register, You Use an Fake Address Your Property is not matching to that place"`
   - The violation is logged in `listing_moderation_logs` with `verdict: 'ADDRESS_MISMATCH'` and `clientIp`.
2. **Account Block (> 2 Violations):**
   - If the same `userId` triggers **more than 2** address-mismatch violations (`> 2`, i.e., 3rd offense), the user account is immediately blocked (`User.status = 'SUSPENDED'`).
3. **7-Day IP Network Block (> 3 Violations within 7 Days):**
   - If the same `clientIp` triggers **more than 3** address-mismatch violations within a **7-day window** (`> 3`), the IP is immediately added to `blocked_ips` (`isPermanent: true`), blocking further submissions system-wide via `IpBlockGuard`, **and all user accounts associated with that IP** are suspended (`User.status = 'SUSPENDED'`).
   - **Auto-Unlive All Listings:** Whenever an account or IP is blocked, all `APPROVED` (live) and `PENDING_REVIEW` listings belonging to those accounts are immediately set to `REJECTED` (`"Listing removed due to account/IP security block"`).

---

## 4. Acceptance Criteria
- [x] `PHASE_08.md` documents both the image moderation baseline and the address anti-fraud system.
- [ ] Address mismatch (< 80%) immediately blocks the listing with the exact required reason.
- [ ] > 2 violations by the same user account suspends the user account.
- [ ] > 3 violations from the same IP address blocks the IP in `blocked_ips`.
- [ ] `pnpm typecheck` passes with 0 errors.
