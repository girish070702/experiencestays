# EXPERIENCE STAYS — PHASE 04: GUEST MOBILE APP (EXPO SETUP & GUEST AUTHENTICATION)

**Document Name:** Phase 04 Specification — Guest Mobile App Initialization & Auth  
**File Identifier:** `docs/phases/phase-04/PHASE_04.md`  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Surface:** `apps/mobile` (React Native + Expo + TypeScript, tested on Expo Go)  
**Status:** APPROVED FOR IMPLEMENTATION  

---

## 1. OBJECTIVE & SCOPE

Initialize the Experience Stays Guest Mobile App (`apps/mobile`) using **React Native + Expo (TypeScript)** inside the existing `pnpm` monorepo and deliver end-to-end **Guest Registration & Login** backed by `apps/api`.

### In-Scope (Phase 04)
1. **Expo Workspace Setup (`apps/mobile`):**
   - Managed Expo TypeScript app integrated with `pnpm-workspace.yaml` (`@experiencestays/mobile`).
   - `expo-secure-store` for encrypted storage of `accessToken` and `refreshToken` (never plain AsyncStorage).
   - Configurable API base URL (`EXPO_PUBLIC_API_URL`) with automatic local-host resolution for Expo Go on physical devices.
2. **Backend Mobile Session Support (`apps/api`):**
   - Preserve HttpOnly `SameSite=Strict` cookies for Web.
   - When `x-client-type: mobile` header is sent, return `refreshToken` in JSON for `login`, `verify-otp`, `register-guest`, and `refresh`, and accept `refreshToken` in `logout` body.
3. **Guest Authentication Flows (Mobile UI):**
   - **Identifier Entry:** Phone (10-digit Indian mobile) or Email + Continue.
   - **OTP Verification:** 6-digit OTP entry (`POST /auth/otp-request` + `POST /auth/verify-otp`) with Resend cooldown & error feedback.
   - **Password Login:** Email/Phone + Password (`POST /auth/login`) with show/hide toggle and OTP fallback.
   - **Guest Signup:** First Name, Last Name, DOB (18+ UTC validation), Strong Password (8+ chars, 1 uppercase, 1 lowercase, 1 number/symbol), and mandatory Community Commitment consent (`POST /api/v1/auth/register-guest`).
   - **Authenticated Guest Home:** Calls `GET /api/v1/auth/me` (with automatic silent `/auth/refresh` on 401), displays signed-in guest details, and supports **Logout** (`POST /api/v1/auth/logout`).
   - **Suspended Account Notice:** Clean notice if `ACCOUNT_SUSPENDED` is returned.

### Out-of-Scope (Future Mobile Phases)
* Property search, listing details, booking checkout, Razorpay mobile SDK, and Host mode.

---

## 2. SECURITY & QUALITY INVARIANTS

* Tokens stored strictly in `expo-secure-store` (OS Keystore / Keychain).
* Password complexity and 18+ UTC age validation match `RegisterGuestDto` and `AuthService.registerGuest`.
* Minimum 44x44pt touch targets and accessible inline error messages.

---

## 3. ACCEPTANCE CRITERIA

1. `apps/mobile` passes `pnpm typecheck` (`tsc --noEmit`) with 0 errors.
2. `apps/api` passes `pnpm typecheck` and `pnpm build` with 0 errors.
3. A guest can launch the app in **Expo Go**, register a new account, log out, and log back in via OTP or Password against `apps/api`.
