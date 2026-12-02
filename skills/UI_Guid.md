# EXPERIENCE STAYS — UI/UX ENGINEERING GUIDELINES & DESIGN STANDARDS

**Document Name:** Comprehensive UI/UX Engineering Guidelines & Design Standards  
**File Identifier:** UI_Guid.md  
**Product:** Experience Stays (Multi-Vertical Hospitality & Rental Platform)  
**Target Roles:** AI Coding Agents, Frontend Engineers, UI/UX Designers, Design System Engineers, QA Engineers  
**Document Status:** MANDATORY OPERATIONAL RULEBOOK — STRICTLY ENFORCEABLE  
**Author Baseline:** Principal UI/UX Designer, Senior Frontend Engineer, Design Systems Specialist, Motion Designer, Frontend QA Lead (7+ Years Production Experience)  

---

## TABLE OF CONTENTS

1. [Project Context & Multi-Vertical Role Demarcation](#1-project-context--multi-vertical-role-demarcation)
2. [Absolute Rule: Understand Before Implementing](#2-absolute-rule-understand-before-implementing)
3. [Strictly Forbidden UI Design Mistakes](#3-strictly-forbidden-ui-design-mistakes)
   - [3.1 Design and Visual Appearance](#31-design-and-visual-appearance)
   - [3.2 AI-Generated Layout Problems](#32-ai-generated-layout-problems)
   - [3.3 Typography Mistakes](#33-typography-mistakes)
   - [3.4 Component Mistakes](#34-component-mistakes)
   - [3.5 Dashboard Mistakes](#35-dashboard-mistakes)
   - [3.6 Content Mistakes](#36-content-mistakes)
   - [3.7 Responsive Design Mistakes](#37-responsive-design-mistakes)
   - [3.8 Image and Media Mistakes](#38-image-and-media-mistakes)
   - [3.9 Animation Mistakes](#39-animation-mistakes)
   - [3.10 Over-Engineering Mistakes](#310-over-engineering-mistakes)
   - [3.11 Design Consistency Mistakes](#311-design-consistency-mistakes)
   - [3.12 UI Coding Mistakes](#312-ui-coding-mistakes)
4. [Professional UI Design Process](#4-professional-ui-design-process)
5. [Visual Hierarchy](#5-visual-hierarchy)
6. [Design System and Design Tokens](#6-design-system-and-design-tokens)
7. [Layout and Spacing Quality](#7-layout-and-spacing-quality)
8. [Typography Standards](#8-typography-standards)
9. [Colour Standards](#9-colour-standards)
10. [Component Quality and Reusability](#10-component-quality-and-reusability)
11. [Micro-Details and Visual Polish](#11-micro-details-and-visual-polish)
12. [Creative Design and Visual Identity](#12-creative-design-and-visual-identity)
13. [Professional Animation and Motion Design](#13-professional-animation-and-motion-design)
14. [Responsive Design Standards](#14-responsive-design-standards)
15. [Realistic Content and Edge Cases](#15-realistic-content-and-edge-cases)
16. [Complete UI States](#16-complete-ui-states)
17. [Accessibility Standards](#17-accessibility-standards)
18. [Frontend Performance and Code Quality](#18-frontend-performance-and-code-quality)
19. [Design Reference Analysis](#19-design-reference-analysis)
20. [Visual Rhythm and Page Composition](#20-visual-rhythm-and-page-composition)
21. [UI Simplification and Clutter Removal](#21-ui-simplification-and-clutter-removal)
22. [Experience Stays Brand Identity](#22-experience-stays-brand-identity)
23. [Iterative UI Refinement](#23-iterative-ui-refinement)
24. [Visual UI Quality Assurance](#24-visual-ui-quality-assurance)
25. [Existing Project Protection Rules](#25-existing-project-protection-rules)
26. [Page-Specific Design Judgement](#26-page-specific-design-judgement)
27. [Design and Implementation Decision Rules](#27-design-and-implementation-decision-rules)
28. [Mandatory UI Task Completion Checklist](#28-mandatory-ui-task-completion-checklist)
29. [Final UI Development Philosophy](#29-final-ui-development-philosophy)
30. [Operational Governance & Rulebook Enforcement](#30-operational-governance--rulebook-enforcement)

---

## 1. PROJECT CONTEXT & MULTI-VERTICAL ROLE DEMARCATION

Experience Stays is an enterprise-grade hospitality, accommodation, property management, and residential rental marketplace designed primarily for the Indian subcontinent with global architectural scalability.

### 1.1 The Three Business Verticals
1. **Vertical 1: Short-Stay Marketplace & Property Management (CURRENT ACTIVE SCOPE)**  
   * Airbnb-style short-term stay discovery (1–30 nights), verified villa/homestay bookings, transparent price breakdowns, interactive map search, multi-unit calendar management, host onboarding, co-host team delegation, and automated payouts.
2. **Vertical 2: OTA / Channel Manager (FUTURE SCOPE)**  
   * Two-way external inventory, rate, and reservation synchronization with major travel channels (Airbnb, Booking.com, Agoda, MakeMyTrip).
3. **Vertical 3: Long-Term Rental Marketplace (FUTURE SCOPE)**  
   * Extended residential leasing strictly governed by a mandatory **11-month minimum lease term**, tenant verification, and recurring monthly rent invoicing.

### 1.2 Surface & Role Diversity: Never One Layout for All
UI engineers and AI agents MUST NOT force a generic visual template across all roles. Each user persona and interface type demands an intentional layout paradigm:

```
+--------------------------------------------------------------------------------------------------+
|                                INTERFACE PARADIGM DEMARCATION                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   GUEST SURFACES                                         HOST & CO-HOST SURFACES                 |
|   - Discovery & Immersion Paradigm                      - Operational & Density Paradigm         |
|   - High-fidelity property photography                   - Master inventory calendar grids       |
|   - Spatial map & neighborhood context                   - Real-time arrival & checkout queues   |
|   - Low-friction 15-step checkout flow                  - "Guest Paid" vs "You Earn" statements  |
|   - Visual trust signals & reviews                      - Granular permission management         |
|                                                                                                  |
|   ========================================================================================       |
|                                                                                                  |
|   SUPER ADMIN & BACK-OFFICE SURFACES                    PUBLIC / MARKETING SURFACES              |
|   - High-Density Data & Control Paradigm                - Brand Storytelling & Conversion        |
|   - Dense tabular data with column sorting               - Dynamic Explore feed carousels        |
|   - Dual-pane title deed & KYC inspection                - Trust badges & category browsing      |
|   - Maker-Checker refund authorization screens           - Clear value proposition headlines     |
|   - Immutable audit logs & dispute arbitration           - Frictionless mobile search entry      |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 2. ABSOLUTE RULE: UNDERSTAND BEFORE IMPLEMENTING

Every UI engineer and AI agent MUST execute a structured pre-implementation analysis before writing a single line of component code, JSX, or CSS.

### 2.1 The Twelve Pre-Flight Mandates
Before implementing or modifying any component or page, you MUST explicitly identify:
1. **Page Purpose:** What specific user problem does this interface solve?
2. **Target Persona:** Is this user an exploratory guest, an operational host, a delegated co-host, or an internal admin specialist?
3. **Business Requirement:** Which specific requirement from the PRD does this satisfy?
4. **Primary User Workflow:** What is the exact sequence of user actions from entry to task completion?
5. **The Primary Action (Singular):** What is the single most important action on this screen (e.g., "Reserve Now", "Confirm Check-in", "Approve Listing")?
6. **Secondary & Tertiary Actions:** What actions are supportive but must not compete with the primary action (e.g., "Save to Wishlist", "Contact Host", "Download PDF")?
7. **Critical Core Information:** What data must the user absorb immediately (e.g., Nightly price ₹8,500, Booking Dates, Payout Hold Reason)?
8. **Supporting & Ancillary Information:** What data can be de-emphasized, placed in disclosure accordions, or displayed as secondary captions?
9. **Existing Conventions & Token Standards:** Does the project already define a matching pattern, table structure, or card anatomy?
10. **Component Reusability:** Can this be built using existing primitives (Button, Input, Badge, Dialog) rather than creating custom one-off components?
11. **Design Reference Alignment:** If reference designs or teardowns are provided, what are the underlying usability principles?
12. **Necessity Audit:** What elements can be eliminated to achieve the cleanest, fastest, and most intuitive experience?

### 2.2 Anti-Hallucination & Feature Guardrails
* **NEVER invent business features:** Do not add AI chatbots, predictive analytics cards, arbitrary cryptocurrency payment options, or unrequested social media widgets.
* **NEVER invent business terminology:** Use the exact domain terms approved in the PRD (e.g., "Guest Paid", "You Earn", "Request to Book", "Instant Booking", "Co-Host", "Guest Favourite", "Checkout Date Payout").
* **When requirements are ambiguous:** Stop and clarify. Never silently invent speculative functionality.

---

## 3. STRICTLY FORBIDDEN UI DESIGN MISTAKES

This section establishes non-negotiable negative constraints. Any implementation containing these anti-patterns will be rejected in code review and QA audit.

### 3.1 Design and Visual Appearance
* **MUST NOT apply arbitrary gradients:** Never use purple-blue, pink-cyan, sunset gradients, or radial glow washes across backgrounds, navbars, cards, or buttons. Gradients are strictly prohibited unless a specific brand asset explicitly calls for a subtle 1-degree tonal transition.
* **MUST NOT overuse glassmorphism:** Never apply `backdrop-blur`, semi-transparent card backgrounds, or frosted glass borders across standard data interfaces, dashboards, or forms. Glassmorphism damages legibility and impairs low-end mobile performance.
* **MUST NOT make simple functional pages unnecessarily fancy:** An administrative verification queue or a host payout statement is a business tool, not an interactive visual showcase.
* **MUST NOT animate every element on hover:** Hover states must be purposeful and subtle (e.g., background tint change or crisp border shift). Elements must never jiggle, scale excessively (`scale-110`), rotate, or emit neon glow shadows on mouse hover.
* **MUST NOT add glow effects:** Glowing borders, neon text shadows, and pulsating box-shadows around buttons, headings, or cards are strictly banned.
* **MUST NOT apply excessive border radii:** Do not make standard cards or containers pill-shaped (`rounded-full`) or overly rounded (`rounded-3xl` on small cards). Standard enterprise UI utilizes crisp, controlled radii (4px, 6px, 8px, max 12px for modal dialogs).
* **MUST NOT introduce random accent colors:** A single page must never feature multiple uncoordinated accent hues (e.g., blue button, orange badge, purple link, green header). Color usage must strictly adhere to the defined semantic token palette.
* **MUST NOT use low-contrast text:** Never place light gray text (`#9CA3AF`) on white backgrounds or dark gray on black backgrounds. All body and interactive text MUST satisfy WCAG 2.2 AA contrast ratios.
* **MUST NOT insert decorative abstract clutter:** Floating 3D spheres, geometric blobs, star sparkles, decorative confetti, and abstract vector waves are strictly forbidden across all functional surfaces.

### 3.2 AI-Generated Layout Problems
* **MUST NOT place every single data point in an isolated card:** Avoid the "Card Soup" syndrome where a dashboard displays 12 tiny disjointed cards with arbitrary borders. Group related information logically using whitespace, dividers, and cohesive surface containers.
* **MUST NOT replicate the generic "Heading + 4 Cards + Button" layout:** Avoid algorithmic repetition. Tailor page architecture to the specific data being consumed.
* **MUST NOT introduce excessive or erratic whitespace:** Spacing must be mathematically predictable (multiples of 8px). Avoid random margins (`mt-17`, `py-23`) and cavernous empty voids that force excessive scrolling.
* **MUST NOT misalign elements:** Icons, labels, buttons, and headers must share explicit vertical and horizontal baselines. Never permit an icon to float 2px higher than its adjacent text string.
* **MUST NOT use arbitrary container widths:** Use standardized layout containers (`max-w-7xl`, `max-w-5xl`, `max-w-prose`). Content must not stretch uncontrollably across ultra-wide monitors.
* **MUST NOT make every element visually equal:** If everything is bold, highlighted, or boxed, nothing is important. Establish a stark contrast between primary, secondary, and tertiary information.
* **MUST NOT force 100vh full-screen sections unnecessarily:** Outside of specific hero or login panels, functional product views should flow naturally with content height rather than forcing artificial viewport-height constraints.

### 3.3 Typography Mistakes
* **MUST NOT use oversized headings across functional screens:** Page titles on dashboards and operational portals should rarely exceed 24px–28px (`text-2xl` / `text-3xl`). Huge 64px display typography is restricted strictly to public marketing hero banners.
* **MUST NOT make standard body content unnecessarily bold:** Do not use `font-bold` (700) or `font-extrabold` (800) for standard paragraphs, table cells, or metadata labels. Reserve bold weights strictly for headings and active status indicators.
* **MUST NOT introduce multiple disjointed font sizes:** Stick rigidly to the defined typographic scale (12px, 14px, 16px, 18px, 20px, 24px, 30px, 36px). Never introduce rogue sizes (e.g., 13px, 15px, 17px, 22px).
* **MUST NOT mix unrelated font families:** The application uses a single primary sans-serif family for interface elements and an optional complementary serif for luxury property editorial highlights. Never mix 3 or 4 disparate font families.
* **MUST NOT apply exaggerated letter-spacing:** Avoid wide tracking (`tracking-widest`) on sentence-case body text. Wide tracking is permissible only on small, uppercase metadata captions (10px–12px).
* **MUST NOT make secondary text unreadably small:** Text must never drop below 12px (`text-xs`). Critical financial and legal disclaimers must never be rendered below 12px.

### 3.4 Component Mistakes
* **MUST NOT make all buttons oversized:** Standard button heights MUST be calibrated: Small (32px), Medium (40px), Large (48px). Never render 64px buttons across operational dashboards.
* **MUST NOT use identical styling for different action hierarchies:** Primary (solid brand fill), Secondary (subtle outline or neutral surface), Tertiary/Ghost (text with hover background), and Destructive (error red fill or outline) actions MUST have unmistakably distinct visual identities.
* **MUST NOT clutter buttons with gratuitous icons:** Do not append sparkles, trailing chevrons, or plus signs to every button label unless it performs a genuine navigational or additive function.
* **MUST NOT assign icons to every text string:** Icons must clarify meaning, not serve as visual wallpaper. If an icon does not accelerate scannability, remove it.
* **MUST NOT use mismatched icon metaphors:** Use established iconography (e.g., Bed for bedrooms, Bath for bathrooms, Calendar for dates, Shield for verification). Never use abstract or contradictory symbols.
* **MUST NOT mix icon stroke weights and styles:** Never combine a thin 1px outline icon with a 2.5px chunky icon or a solid filled icon within the same navigation or card component. Maintain a uniform 1.5px or 2px stroke width.
* **MUST NOT rely on unstyled native browser form controls:** Form elements (select dropdowns, checkboxes, radios, date inputs) must be styled consistently using design system tokens, avoiding raw OS-default controls.
* **MUST NOT create gargantuan modal dialogs:** Modals must not occupy 95% of the desktop viewport. If an operational workflow requires substantial screen space, use a dedicated full-page view or a sliding lateral drawer.

### 3.5 Dashboard Mistakes
* **MUST NOT treat functional dashboards like marketing landing pages:** Host and admin dashboards require high information density, clear operational queues, and rapid scanning—not decorative animated hero sections or stock photography banners.
* **MUST NOT render decorative welcome banners without actionable purpose:** A giant card saying "Good Morning, Vikram! Explore your magical hosting journey!" wastes critical above-the-fold workspace. Replace with immediate operational metrics ("2 Check-ins Today", "1 Pending Request").
* **MUST NOT display 10–15 disconnected KPI metric cards:** Limit top-level KPI metrics to 3–5 meaningful business figures. Group related figures logically.
* **MUST NOT invent dummy statistics or vanity charts:** Never display a decorative spline chart showing fake revenue trajectory merely to make a dashboard look busy. Every chart must reflect verifiable, filtered data.
* **MUST NOT replace tabular data with bulky cards unnecessarily:** High-volume operational records (reservations, payout histories, user directories, dispute cases) MUST be presented in well-aligned, sortable data tables on desktop viewports.
* **MUST NOT overload table rows with excessive visible buttons:** Consolidate secondary row actions into an accessible contextual dropdown menu (`•••`).
* **MUST NOT render every single table cell as a colorful badge:** If every column (Date, Price, Room Type, City) is styled inside a colored pill, the visual hierarchy collapses. Badges are reserved exclusively for critical operational lifecycle states (Confirmed, Pending, Cancelled, On Hold).
* **MUST NOT use conflicting status colors:** If `CONFIRMED` is emerald green on the guest screen, it must NEVER be rendered as blue or purple on the host screen.

### 3.6 Content Mistakes
* **MUST NOT use placeholder dummy text in production code:** "Lorem ipsum", "John Doe", "Jane Smith", "Test Villa 123", or "₹99,999" are strictly forbidden in final pull requests.
* **MUST NOT generate generic AI marketing buzzwords:** Avoid vapid claims ("Revolutionary Stay Experience", "World-Class Seamless Hospitality", "Intelligent Next-Gen Stays"). Use concrete, professional language ("Private 4-Bedroom Villa with Infinity Pool", "Instant Booking Available").
* **MUST NOT append redundant explanatory subtitles under every header:** A table titled "Active Reservations" does not need a sub-label saying "Here you can view your active reservations."
* **MUST NOT attach fake "AI-Powered" labels:** Do not label standard search filters or sort algorithms as "AI Smart Match" or "Intelligent Insights" unless explicitly mandated by client business specifications.

### 3.7 Responsive Design Mistakes
* **MUST NOT simply downscale desktop viewports to mobile:** Never scale down entire desktop layouts using CSS zoom or microscopic font sizing. Mobile requires intelligent restructuring, vertical stacking, and purpose-built navigation drawers.
* **MUST NOT allow horizontal scrollbars:** The horizontal scroll of the entire viewport (`overflow-x: scroll` on body) is an absolute critical defect.
* **MUST NOT waste mobile screen real estate with giant padding:** Do not apply `p-12` or `px-8` on smartphone screens. Mobile containers use tight, calibrated padding (12px–16px / `p-3`–`p-4`).
* **MUST NOT render touch targets below 44x44 pixels:** Every interactive mobile element (buttons, icon toggles, pagination links, checkboxes) MUST provide a minimum tap target of **44x44 physical pixels (or 48x48dp)** to prevent user mis-taps.

### 3.8 Image and Media Mistakes
* **MUST NOT use distorted aspect ratios:** Property images must maintain fixed, standard aspect ratios (16:9 for banners, 4:3 or 3:2 for listing cards, 1:1 for profile avatars) using CSS `object-fit: cover`. Never stretch or squish photographs.
* **MUST NOT use generic, unvetted stock illustrations:** Avoid cartoonish corporate vector art or random AI-generated vector characters. Use authentic architectural, interior, and hospitality imagery.
* **MUST NOT leave permanent broken-image placeholders:** Implement robust fallback states (e.g., high-quality architectural placeholder with an image-off icon) if a user-uploaded image fails to hydrate.

### 3.9 Animation Mistakes
* **MUST NOT animate standard page loads unnecessarily:** Do not force full-screen fade-ins, sliding curtains, or spinning loaders on basic content navigation.
* **MUST NOT animate elements during standard vertical document scrolling:** Avoid scroll-jacking, elements sliding in from the left and right on every scroll tick, or bouncing paragraphs.
* **MUST NOT use sluggish transition timings:** UI feedback transitions MUST complete within **150ms to 250ms**. Any animation taking > 400ms feels sluggish and frustrates high-intent users.
* **MUST NOT ignore user accessibility preferences:** All CSS animations and transitions MUST be wrapped in `@media (prefers-reduced-motion: reduce)` overrides.

### 3.10 Over-Engineering Mistakes
* **MUST NOT convert a simple search input into an overwhelming multi-layer modal:** If a user wants to find "Goa", a clean search bar with an autocomplete dropdown is superior to a multi-step popup wizard.
* **MUST NOT split simple 3-field forms into multi-step wizards:** Multi-step wizards are reserved for heavy workflows (e.g., host property creation). A login, contact inquiry, or simple review form MUST remain a single, clean surface.
* **MUST NOT overcomplicate simple tables:** Do not turn clean tabular data into nested accordion cards on desktop viewports unless deep parent-child relationships genuinely exist.

### 3.11 Design Consistency Mistakes
* **MUST NOT use conflicting corner radii:** Do not mix `rounded-sm` (2px), `rounded-xl` (12px), and `rounded-full` (9999px) randomly across buttons and inputs on the same screen. Establish a uniform border-radius baseline.
* **MUST NOT alter navigation sidebar styles between routes:** The admin and host navigation sidebars must remain rock-solid in width, typography, padding, and active-state styling across every single internal route.
* **MUST NOT use inconsistent table row heights:** Data table row heights must remain uniform across all operational pages (e.g., 48px standard row height, 36px dense mode).

### 3.12 UI Coding Mistakes
* **MUST NOT use inline style overrides for design tokens:** Never write `style={{ marginTop: '18px', color: '#ff3366' }}`. All styling MUST utilize established Tailwind utility classes or centralized CSS design tokens.
* **MUST NOT use `!important` to resolve layout conflicts:** The use of `!important` indicates broken CSS specificity architecture. Refactor the component styles cleanly.
* **MUST NOT eliminate accessible focus outlines:** Never write `outline: none` or `focus:outline-none` without providing an immediate, high-contrast accessible replacement (e.g., `focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-primary`).
* **MUST NOT ignore semantic HTML tags:** Never build clickable buttons out of generic `<div onClick={...}>` tags. Use native `<button>`, `<a>`, `<nav>`, `<header>`, `<main>`, `<section>`, and `<article>` elements.

### 3.13 Dead Code & Obsolete UI Prohibition (Single Source of Truth UI Rule)
* **MUST NOT retain obsolete or prototype UI variants ("Dead UI"):** When a user interaction, modal, or form is approved and redesigned (such as migrating from prototype green "Demo OTP Code" boxes and pink continue buttons to the clean Airbnb-standard dash-box OTP confirmation), all legacy variants across different dialogs, modals, or routes MUST be immediately upgraded or eliminated. Leaving obsolete, dead UI components or half-migrated copies in the codebase is strictly prohibited.
* **MUST NOT maintain conflicting UI patterns for identical user actions:** If a standard OTP verification pattern (`Confirm it's you`, 6-digit auto-advancing dash-box, resend link, and `Try another way`) is approved for authentication, that exact pattern MUST be universally and consistently used across all login pages, modal dialogs, and verification touchpoints.
* **MUST NOT leave dead, commented-out JSX or orphaned handlers:** Remove obsolete state variables, unused test/demo cards, and legacy form handlers as soon as a design standard is established. Every UI surface must reflect the current approved design baseline.

### 3.14 Zero Spelling Mistakes, Typographical Errors & Terminology Hygiene (MANDATORY)
* **MUST NOT introduce spelling mistakes, typos, or grammatical errors:** Every single word rendered across the user interface—including page headings, navigation links, sidebar items, tab headers, buttons, form labels, input placeholders, tooltip texts, table column names, badge labels, modal dialogs, empty states, error messages, and success toasts—MUST be rigorously spell-checked and verified for correct grammar and orthography.
* **Strict Terminology & Spelling Invariants:**
  - Technical terms, domain categories, and UI labels must use accurate, standard English spelling (e.g., `Queries` — NEVER `Queiries` or `Querys`; `Help Centre` / `Help Center`; `Cancelled` / `Canceled`; `Suspended`; `Verification`; `Received`; `Privilege`; `Accommodation`).
  - Component names, route paths, sidebar tabs, and API endpoints must use pristine spelling without phonetic shortcuts or typos (e.g., admin tab is explicitly `Queries`, endpoint is `/api/v1/help/queries`).
* **Consistent Capitalization & Casing:** Maintain consistent Title Case or Sentence Case within identical visual tiers. Never mix lowercase and Title Case across parallel tabs, sidebar links, or dropdown actions.
* **Mandatory Pre-Delivery Typo Audit:** Every engineer and AI agent MUST execute a comprehensive spelling and typographical review across all modified JSX/TSX files prior to completing any task.

### 3.15 Mandatory Official Brand Loader Rule (`ExperienceStaysLoader` — Web & Mobile App)
* **MUST USE the official brand loader:** Whenever the website, portal, **React Native mobile app (`apps/mobile`)**, route transition, suspense boundary, full page, modal, or button is in a loading state, you **MUST ALWAYS** use the official `ExperienceStaysLoader` component (`apps/web/src/components/common/ExperienceStaysLoader.tsx` on Web and `apps/mobile/src/components/ExperienceStaysLoader.tsx` on Mobile, engineered directly from client asset `docs/extra/experience_stays_home_loader2.html`).
* **MUST NOT use generic spinning circles or default `ActivityIndicator`:** Never use generic spinning circles (`<Loader2 className="animate-spin" />`, default browser spinners, or React Native's default `<ActivityIndicator />`) anywhere in the Web portal or Mobile App — all loading states (screen boot, profile fetch, OTP verification, form submission) MUST render `ExperienceStaysLoader`.
* **Zero Black Flash / Media & Page Skeleton Rule (Web & Mobile):** Videos, images, maps, and asynchronous screens MUST NEVER display raw black rectangles, blank frames, or unstyled empty boxes while loading. Always render a soft skeleton placeholder (`#F5F5F5` / `animate-pulse`) paired with `ExperienceStaysLoader` on top until the media's first frame / `readyToPlay` / `onLoadedData` / `onLoadEnd` event fires, then smoothly reveal the loaded content.

---

## 4. PROFESSIONAL UI DESIGN PROCESS

Every UI feature, layout revision, and component implementation MUST follow an intentional, six-step engineering methodology:

```
+--------------------------------------------------------------------------------------------------+
|                                 PROFESSIONAL UI DESIGN PROCESS                                   |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   STEP 1: INTENT & WORKFLOW AUDIT                                                                |
|   - Identify the primary task: What is the user trying to accomplish in this exact turn?         |
|   - Identify the focal point: What single element should the user's eye register first?          |
|                                                                                                  |
|   STEP 2: INFORMATION ARCHITECTURE & SCANNABILITY                                                |
|   - Map content into 3 tiers: Critical (Immediate), Supporting (Contextual), Deferrable (Hidden) |
|   - Establish the natural Z-pattern or F-pattern reading path.                                   |
|                                                                                                  |
|   STEP 3: STRUCTURAL COMPONENT SELECTION                                                         |
|   - Evaluate existing design system primitives: Can this be solved with standard components?     |
|   - Choose appropriate density: High-density data table vs. visual listing card grid.            |
|                                                                                                  |
|   STEP 4: SUBTRACTION & SIMPLIFICATION AUDIT                                                     |
|   - Actively remove non-essential borders, redundant icons, decorative blobs, and subtitles.    |
|   - Verify that every visible element serves a documented usability purpose.                     |
|                                                                                                  |
|   STEP 5: STATE-MACHINE COMPLETION                                                               |
|   - Model all 8 core states: Default, Hover, Active, Focus, Disabled, Loading, Empty, Error.    |
|                                                                                                  |
|   STEP 6: RESPONSIVE & ACCESSIBILITY AUDIT                                                       |
|   - Verify mobile touch targets (>= 44x44px), keyboard tab-index, and screen-reader semantics.   |
+--------------------------------------------------------------------------------------------------+
```

---

## 5. VISUAL HIERARCHY

Visual hierarchy dictates how human eyes scan, prioritize, and digest interface elements. UI implementations MUST establish stark, unambiguous visual contrast between information tiers.

### 5.1 The Seven-Tier Typographic & Structural Contrast Hierarchy
1. **Tier 1 — Dominant Page Title (Single H1 per route):** Anchors the page context. Rendered in semi-bold display styling with high-contrast text.
2. **Tier 2 — Structural Section Headings (H2):** Groups discrete functional zones (e.g., "Amenities", "House Rules", "Payout History"). Clearly differentiated with top spacing.
3. **Tier 3 — Card & Group Headers (H3 / H4):** Identifies specific components or table card titles.
4. **Tier 4 — Primary Data & Value Callouts:** Emphasizes critical transactional metrics (e.g., "₹12,500 night", "CONFIRMED", "4.92 ★").
5. **Tier 5 — Primary Body & Form Content:** Standard paragraph text, form input values, and table cell strings. Rendered in neutral high-contrast tone.
6. **Tier 6 — Labels & Metadata:** Form field labels, table column headers, and timestamp captions. Rendered in medium weight or subtle neutral tones.
7. **Tier 7 — De-emphasized Helper Captions & Legal Disclaimers:** Secondary hints, character counters, and terms disclaimers. Smallest size, subtle neutral tone, never competing with body text.

### 5.2 Action Hierarchy Standards
* **Primary Action (Exactly ONE per viewport focus):** Solid high-contrast fill (e.g., Deep Charcoal or Brand Maroon). Draws immediate visual focus.
* **Secondary Action:** Crisp 1px neutral border with clean background fill. Complements the primary action without competing for visual dominance.
* **Tertiary / Ghost Action:** Zero border, transparent background, subtle hover fill. Used for minor navigational links or non-critical triggers.
* **Destructive Action:** Distinct Crimson Red visual identity. Used strictly for irreversible actions (e.g., "Cancel Reservation", "Revoke Co-Host", "Delete Block").

---

## 6. DESIGN SYSTEM AND DESIGN TOKENS

To maintain 100% visual consistency across all pages and teams, Experience Stays enforces a strict mathematical Design Token System. Arbitrary hex colors, raw pixel values, and custom margins are strictly prohibited.

### 6.1 Color Tokens & Semantic Mapping
The color architecture combines premium warm neutrals with crisp functional semantic accents:

```
+--------------------------------------------------------------------------------------------------+
|                                    COLOR TOKEN ARCHITECTURE                                      |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   BRAND PRIMARY (Hospitality Terracotta / Rich Heritage Slate)                                   |
|   - brand-primary-50:  #FFF5F3 (Subtle tint for active badges)                                   |
|   - brand-primary-500: #E05638 (Primary interactive brand accent)                                |
|   - brand-primary-600: #C84327 (Primary button hover state)                                      |
|   - brand-primary-900: #1A1A1A (Deep charcoal for primary buttons & dominant headings)           |
|                                                                                                  |
|   NEUTRAL SURFACES & FOUNDATIONS                                                                 |
|   - surface-canvas:     #F9FAFB (Default application background)                                 |
|   - surface-card:       #FFFFFF (Clean white card background)                                    |
|   - surface-subtle:     #F3F4F6 (Table header & disabled input background)                       |
|   - surface-hover:      #E5E7EB (Interactive row & menu hover background)                        |
|                                                                                                  |
|   TYPOGRAPHY CONTRAST NEUTRALS                                                                   |
|   - text-primary:       #111827 (Near-black, high contrast body & titles — WCAG AAA)             |
|   - text-secondary:     #4B5563 (Balanced gray for subtitles & table cells — WCAG AA)            |
|   - text-muted:         #6B7280 (Subtle gray for metadata, timestamps, and column headers)       |
|   - text-disabled:      #9CA3AF (Restricted strictly to inactive disabled controls)              |
|                                                                                                  |
|   SEMANTIC STATUS TOKENS (Strictly Enforced Consistency)                                         |
|   - status-success-bg:  #ECFDF5 | status-success-text: #065F46 (CONFIRMED / PAID)                |
|   - status-warning-bg:  #FFFBEB | status-warning-text: #92400E (PENDING APPROVAL / ON HOLD)      |
|   - status-error-bg:    #FEF2F2 | status-error-text:   #991B1B (CANCELLED / REJECTED / DISPUTE)   |
|   - status-info-bg:     #EFF6FF | status-info-text:    #1E40AF (CHECKED IN / IN PROGRESS)        |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 6.2 Spacing Token Scale (The 8-Point Grid)
All component padding, margins, gaps, and section spacing MUST be derived from the standard 8-point geometric scale (with 4px half-steps permitted strictly for micro-details):

| Token Name | Value | Permitted Use Cases |
| :--- | :--- | :--- |
| **space-1** | **4px** | Micro-gap: Icon-to-text spacing, compact badge internal padding. |
| **space-2** | **8px** | Component internal gap: Button icon-label spacing, compact form field gaps. |
| **space-3** | **12px**| Tight padding: Input vertical padding, compact table cell padding. |
| **space-4** | **16px**| Standard unit: Default card internal padding, standard form field vertical gaps. |
| **space-6** | **24px**| Medium spacing: Card group gaps, modal dialog internal padding. |
| **space-8** | **32px**| Large spacing: Section header bottom margin, dashboard widget separation. |
| **space-12**| **48px**| Major division: Separation between independent functional page zones. |
| **space-16**| **64px**| Macro layout: Public page section top/bottom padding. |

### 6.3 Border Radius Scale
* **radius-none:** `0px` (Used for full-bleed table headers and border dividers).
* **radius-sm:** `4px` (Used for table cells, small tags, and status dots).
* **radius-md:** `6px` (Used for standard form inputs, checkboxes, and buttons).
* **radius-lg:** `8px` (Used for standard cards, search filter boxes, and dropdown menus).
* **radius-xl:** `12px` (Used for modal dialogs and slide-out drawers).
* **radius-full:** `9999px` (Restricted strictly to circular user avatars and pill status badges).

### 6.4 Elevation & Shadow Scale
* **shadow-none:** Explicit zero shadow for flat tabular borders (`border border-neutral-200`).
* **shadow-sm:** `0 1px 2px 0 rgba(0, 0, 0, 0.05)` (Subtle elevation for standard cards and form inputs on focus).
* **shadow-md:** `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` (Hover state for listing cards and active search bars).
* **shadow-lg:** `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)` (Dropdown menus, popovers, and sticky booking bars).
* **shadow-xl:** `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)` (Modal dialogs and high-priority action drawers).

---

## 7. LAYOUT AND SPACING QUALITY

Interfaces must exhibit intentional spatial balance. Cluttered layouts overwhelm users, while uncalibrated empty space forces exhausting vertical scrolling.

### 7.1 Layout Grid & Container Standards
* **Max Content Widths:**
  * Public Marketing & Explore Feed: `max-w-7xl` (1280px) with fluid horizontal gutter padding (`px-4 sm:px-6 lg:px-8`).
  * Property Detail Page (PDP): `max-w-6xl` (1152px) to maintain optical balance between photo galleries and sticky booking widgets.
  * Form & Checkout Funnels: `max-w-3xl` (768px) or `max-w-2xl` (672px) to preserve single-column focus and prevent eye fatigue.
  * Operational Dashboards (Host/Admin): Fluid container with maximum width `max-w-[1600px]` to optimize tabular data scanning on wide desktop screens.
* **Proximity Principle:**
  * Elements with strong functional relationships (e.g., an input field and its label) MUST be placed close together (spacing: 6px–8px).
  * Unrelated groups (e.g., Personal Details vs. Payment Methods) MUST be separated by at least 24px–32px with clear visual dividers.

---

## 8. TYPOGRAPHY STANDARDS

Typography conveys brand character, authority, and transactional legibility. Experience Stays enforces a strict typographic scale.

### 8.1 Font Stack Baseline — MANDATORY PORTAL-WIDE FONT
* **Primary Portal-Wide Font:** **Plus Jakarta Sans / Airbnb Cereal VF** (`'Plus Jakarta Sans', 'Airbnb Cereal VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif`).
  - **Mandatory Portal Rule:** This exact geometric sans-serif typeface (matching Airbnb Cereal's round geometry, friendly open counterforms, tall x-height, and clean modern aesthetic) MUST be used across the entire Experience Stays application—including all public pages, host onboarding wizards, exploration feeds, checkout funnels, modals, cards, tabs, and admin desks.
  - **Fallback Stack:** `Plus Jakarta Sans`, `Airbnb Cereal VF`, `Inter`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif`.
  - **Agent Enforcement:** AI agents MUST enforce this font stack across all UI components and styling. Never use generic browser serif or unstyled system fonts.
* **Editorial & Luxury Accents (Optional / Public PDP):** **Playfair Display** or **Lora** (Permitted strictly for high-end villa titles and editorial storytelling headers; never used for interface labels, form inputs, or tables).

### 8.2 Typographic Hierarchy Scale Specification

| Element | Font Size | Line Height | Font Weight | Letter Spacing | Contextual Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | **36px / 40px** | 1.15 (44px) | Bold (700) | -0.02em | Public marketing hero titles only. |
| **Page Title (H1)** | **28px / 30px** | 1.20 (36px) | SemiBold (600) | -0.015em | Top-level dashboard & PDP titles. |
| **Section Header (H2)** | **20px / 22px** | 1.30 (28px) | SemiBold (600) | -0.01em | Major section headings (Amenities, Rules). |
| **Card Header (H3)** | **16px / 18px** | 1.35 (24px) | Medium (500) | 0.00em | Property card titles, widget headers. |
| **Body Standard** | **14px / 15px** | 1.50 (22px) | Regular (400) | 0.00em | Standard paragraphs, table cells, inputs. |
| **Body Emphasized** | **14px / 15px** | 1.50 (22px) | Medium (500) | 0.00em | Key table data, active filter labels. |
| **Caption / Metadata** | **12px / 13px** | 1.40 (18px) | Regular (400) | +0.01em | Timestamps, column headers, helper hints. |
| **Micro Badge** | **11px / 12px** | 1.20 (14px) | SemiBold (600) | +0.02em | Status pill badges, category tags. |

### 8.3 Paragraph Measure & Readability Rules
* **Optimal Line Length (Measure):** Paragraph text must never span unrestricted across wide viewports. Constrain body text to **45 to 75 characters per line** (`max-w-prose`).
* **Tabular Numbers for Currency:** Financial figures and countdown timers MUST enable tabular numbers (`font-variant-numeric: tabular-nums` or Tailwind `tabular-nums`) so numerical columns align cleanly in tables.

---

## 9. COLOUR STANDARDS

Color usage must be intentional, accessible, and structured to prevent visual noise.

### 9.1 Accessibility & Contrast Compliance (WCAG 2.2 AA)
* **Body Text Contrast:** Minimum contrast ratio of **4.5:1** against underlying surface backgrounds for standard text (< 18px).
* **Large Text Contrast:** Minimum contrast ratio of **3.0:1** for large headings (>= 18px bold or >= 24px regular).
* **Interactive UI Components & Borders:** Minimum contrast ratio of **3.0:1** for input boundaries, checkable controls, and active focus rings against adjacent backgrounds.
* **Color-Independent Status Indicators:** Status MUST NEVER be conveyed by color alone. Every colored badge or indicator MUST include an explicit accompanying text string or an established semantic icon.

---

## 10. COMPONENT QUALITY AND REUSABILITY

Components are the functional building blocks of Experience Stays. Every component must be built as a robust, state-complete, accessible unit.

### 10.1 Button Specifications
Buttons must have unmistakably distinct visual identities across their 4 hierarchy tiers:

```
+--------------------------------------------------------------------------------------------------+
|                                    BUTTON COMPONENT STANDARDS                                    |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   PRIMARY BUTTON (High Focus)                                                                    |
|   - Default: Solid Dark Charcoal (#1A1A1A) with White Text (#FFFFFF)                             |
|   - Hover: #2D2D2D with 150ms ease transition                                                    |
|   - Active: #0F0F0F with scale(0.98) micro-feedback                                              |
|   - Focus: High-contrast 2px ring with 2px offset (ring-brand-primary)                           |
|   - Loading: Spinner icon replaces leading icon; label text opacity-0; button disabled           |
|                                                                                                  |
|   SECONDARY BUTTON (Balanced Support)                                                            |
|   - Default: Solid White Fill (#FFFFFF) with 1px Neutral Border (#D1D5DB) & Dark Text (#1F2937)  |
|   - Hover: Neutral-50 (#F9FAFB) background with Darker Border (#9CA3AF)                          |
|                                                                                                  |
|   TERTIARY / GHOST BUTTON (Subtle Triggers)                                                      |
|   - Default: Transparent Background with Medium Gray Text (#4B5563)                              |
|   - Hover: Subtle Neutral-100 (#F3F4F6) Background with Dark Text (#111827)                      |
|                                                                                                  |
|   DESTRUCTIVE BUTTON (Irreversible / Danger)                                                     |
|   - Default: Solid Crimson Fill (#DC2626) with White Text (#FFFFFF)                              |
|   - Hover: Darker Crimson (#B91C1C)                                                              |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 10.2 Input & Form Control Specifications
* **Standard Form Field Heights:** Exactly **40px (h-10)** for desktop/tablet; **44px (h-11)** for mobile touch optimization.
* **Mandatory Mobile Number Input Rule (Universal Across Platform):**
  * Everywhere a mobile/phone number input field exists across the entire project (Guest registration, Host application, Profile settings, Admin view), the input MUST strictly enforce a maximum length of exactly 10 digits (`maxLength={10}`).
  * Only numeric characters `0-9` are permitted (`e.target.value.replace(/[^0-9]/g, '').slice(0, 10)`).
  * Country code prefixes (e.g. `+91`) must be displayed as a clean static prefix or badge, keeping the editable input to strictly 10 digits.
* **Clean Mandatory Form Fields (Zero Asterisk Policy):**
  * Do NOT place red asterisks (`*`) in form field labels across consumer-facing authentication and onboarding forms (e.g. `First name`, `Last name`, `Date of birth`, `Phone number`, `Password`). Keep labels typographic, elegant, and clean.
  * Every essential field MUST be made strictly mandatory via HTML5 `required`, robust client-side validation (disabling primary submission buttons until all fields satisfy their rules), and server-side DTO enforcement.
* **Input State Lifecycle:**
  * *Default:* 1px border (#D1D5DB), clean white background (#FFFFFF), neutral placeholder text (#9CA3AF).
  * *Hover:* Border shifts smoothly to darker neutral (#9CA3AF).
  * *Focus (Active):* Border shifts to Brand Primary (#1A1A1A), accompanied by a distinct 2px focus ring.
  * *Error (Validation Failure):* Border shifts to Crimson Red (#DC2626) with a subtle red focus ring; descriptive error text renders directly beneath the input (12px, font-medium, #DC2626).
  * *Disabled:* Surface transitions to muted gray (#F3F4F6), border fades to #E5E7EB, cursor changes to `not-allowed`.

### 10.3 Data Table Specifications (Host & Admin Operational Views)
* **Table Header Row:** Height 36px–40px, subtle neutral background (`#F9FAFB`), uppercase 12px semi-bold text with subtle letter-spacing, bottom border 1px (`#E5E7EB`).
* **Table Body Rows:** Uniform height (48px standard, 36px dense), white background, alternating hover background (`#F9FAFB` with 100ms transition).
* **Column Alignment Standards:**
  * Text & Names: **Left-aligned**.
  * Numerical Values & Prices: **Right-aligned** with tabular numbers (`tabular-nums`).
  * Status Badges & Date Stamps: **Left or Center-aligned**.
  * Row Actions: **Right-aligned** (consolidated into a clean 3-dot dropdown menu).

---

## 11. MICRO-DETAILS AND VISUAL POLISH

A page is not complete simply because the grid renders without errors. Professional digital products are distinguished by meticulous micro-details.

### 11.1 The Micro-Polish Verification Audit
Before committing any UI component, inspect and calibrate:
* **Icon and Text Baseline Alignment:** An inline icon next to text MUST be centered optically against the font's x-height, not the bounding box. Use `inline-flex items-center gap-1.5` or `gap-2`.
* **Button Label Centering:** Text inside buttons must be vertically centered to the exact pixel. Avoid misaligned top/bottom padding (`py-2.5 px-4` must yield identical optical margins).
* **Checkbox and Radio Vertical Alignment:** Checkbox inputs MUST align with the first line of their multi-line text label, not the vertical center of a multi-line paragraph (`items-start mt-0.5`).
* **Subtle, Soft Shadows:** Avoid harsh black shadows (`rgba(0,0,0,0.5)`). Shadows MUST be soft, diffused, and natural (`rgba(0, 0, 0, 0.04)` to `rgba(0, 0, 0, 0.08)`).
* **Crisp 1px Borders:** Never allow blurry borders. Use crisp solid 1px borders (`border border-neutral-200`) that render sharply on high-DPI Retina screens.
* **Modal Overlay Centering:** Modal dialogs MUST be centered optically on the viewport (with a subtle upward optical bias of 5% on desktop viewports to account for natural human gaze).
* **Dropdown Alignment & Collision Avoidance:** Dropdown menus MUST align to the trigger button's edge and automatically reposition themselves if rendering near the viewport boundary (collision detection via Radix UI / floating-ui).

---

## 12. CREATIVE DESIGN AND VISUAL IDENTITY

While functional simplicity is the rule, Experience Stays must never feel like a dull corporate administrative portal. Thoughtful, purposeful creative flourishes establish brand prestige.

### 12.1 Purposeful Creative Techniques
1. **Dynamic Explore Hero Composition:** Instead of a generic stock photo banner, the guest discovery hero combines a clean floating search pill, subtle architectural photography, and curated destination chips ("Jaipur Heritage Haveli", "Goa Beachfront Villa").
2. **Editorial Property Showcase (PDP):** The top of the Property Detail Page features an asymmetric 5-photo grid (1 dominant focal exterior photo on the left, 4 balanced interior tiles on the right), creating an immersive architectural story.
3. **Subtle Texture & Regional Warmth:** Rich Indian hospitality details—such as subtle warm terracotta accents (#E05638) and refined typography—infuse regional luxury without introducing decorative clutter.
4. **Interactive Price Marker Map:** On the city search results page, interactive map markers display the nightly price (e.g., "₹8,500"). Hovering over a property card in the list instantly elevates and highlights its corresponding pin on the map.

---

## 13. PROFESSIONAL ANIMATION AND MOTION DESIGN

Animation must be functional, smooth, and brief. Its role is to guide attention, provide confirmation feedback, and establish spatial continuity—never to entertain.

### 13.1 Motion Tokens & Timing Standards
* **Micro-Interactions (Button taps, icon toggles, checkbox ticks):**
  * *Duration:* **100ms to 150ms**
  * *Easing:* `cubic-bezier(0.4, 0, 0.2, 1)` (Standard ease-out)
* **Component Expansions (Dropdown menus, tooltips, accordion drawers):**
  * *Duration:* **150ms to 200ms**
  * *Easing:* `cubic-bezier(0.16, 1, 0.3, 1)` (Smooth spring ease-out)
* **Surface Transitions (Modal dialog popups, sliding sidebar drawers):**
  * *Duration:* **200ms to 300ms**
  * *Easing:* `cubic-bezier(0.32, 0.72, 0, 1)` (Natural decelerated entrance)

### 13.2 Choreography & Sequential Loading
When multiple elements appear simultaneously (e.g., a search results grid of property cards):
* **Staggered Reveals:** Cards reveal sequentially with a subtle 30ms to 40ms stagger between rows. Total stagger duration must never exceed 300ms.
* **Transform Constraints:** Movement during entrance animations MUST NOT exceed **8px to 12px** vertically (`translate-y-2` to `translate-y-0`). Massive 100px slides are strictly banned.

### 13.3 Mandatory Accessibility Reduced-Motion Overrides
Every animation, transition, and transform MUST honor the user's operating system preferences:
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 14. RESPONSIVE DESIGN STANDARDS

Responsive design is an engineering discipline requiring purposeful layout restructuring across all physical viewports.

### 14.1 Standardized Viewport Breakpoints
| Breakpoint Key | Min Width | Physical Target Devices | Primary Layout Adaptation |
| :--- | :--- | :--- | :--- |
| **sm** | **640px** | Large smartphones (landscape), small tablets | Multi-column forms; 2-column property card feeds. |
| **md** | **768px** | Standard tablets (iPad portrait), foldable phones | Side-by-side search controls; collapsible drawers. |
| **lg** | **1024px** | Laptops, desktop monitors, tablets (landscape) | Persistent operational sidebars; split map/list view. |
| **xl** | **1280px** | Standard desktop displays | 3 to 4 column card grids; full data tables. |
| **2xl**| **1536px** | Large widescreen monitors | Fixed maximum content bounds; optimized tabular density. |

### 14.2 Mobile-First Touch & Usability Rules
* **Touch Target Sizing:** Every mobile button, tab, close icon, and form field MUST occupy a minimum tappable area of **44x44 physical pixels (48x48dp)**.
* **Mobile Sticky Bottom Action Bars:** On mobile viewports (< 768px), high-intent screens (such as the Property Detail Page and Checkout Screen) MUST feature a persistent, fixed bottom action bar displaying the nightly price and a full-width "Reserve" button, eliminating the need to scroll through long descriptions to take action.
* **Zero Horizontal Viewport Overflow:** `overflow-x: hidden` on body must NOT be used as a lazy bandage to mask misaligned absolute children. All layout containers MUST calculate widths correctly using CSS flexbox or grid.

---

## 15. REALISTIC CONTENT AND EDGE CASES

Interfaces must be engineered to withstand chaotic, real-world data without breaking layout geometry or overflowing containers.

```
+--------------------------------------------------------------------------------------------------+
|                                    EDGE CASE STRESS-TEST MATRIX                                  |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   DATA SCENARIO                                       MANDATORY UI SAFEGUARD                     |
|   - Extreme Long Property Title (120+ characters)     Truncate to 2 lines with title tooltip      |
|   - Long Guest Name (e.g., "Dr. Thiruvenkatachari...") CSS text-overflow: ellipsis; wrap safely  |
|   - Large Financial Values (₹1,50,00,000.00 / Crores) Maintain tabular-nums; zero column overlap |
|   - Zero Reviews / Fresh Listing                       Display "★ New" badge cleanly              |
|   - Missing Host Profile Avatar                        Fall back to initials avatar (e.g., "VS")  |
|   - Broken Property Photograph                         Display neutral architectural placeholder  |
|   - High Number of Active Filters (8+ applied)         Collapsible filter chips with "Clear All"  |
|   - Long Email Address (45+ characters)                Wrap cleanly or truncate with hover copy   |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 16. COMPLETE UI STATES

A component or page is incomplete if it only renders the ideal data state. Every interface MUST explicitly implement and verify the following ten states:

```
+--------------------------------------------------------------------------------------------------+
|                                    COMPLETE STATE-MACHINE MATRIX                                 |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. DEFAULT (IDLE)        Clean, populated view under normal operational conditions.            |
|   2. SKELETON LOADING      Subtle shimmering gray wireframe matching exact content geometry.     |
|   3. EMPTY (ZERO-DATA)     Friendly illustration/icon, clear explanation, and primary action.   |
|   4. NO SEARCH RESULTS     Informs user of zero matches; suggests resetting specific filters.    |
|   5. ERROR (SERVER / API)  Clear error message (no raw stack traces), correlation ID, and Retry. |
|   6. DISABLED              Subtle neutral surface, reduced opacity (0.5), cursor not-allowed.    |
|   7. FOCUS (KEYBOARD)      High-contrast 2px focus ring with 2px offset.                         |
|   8. VALIDATION FAILURE    Red border, error text directly beneath input, focus shifts to field. |
|   9. PERMISSION DENIED     Explains access boundary (e.g., Co-Host banking shield) cleanly.       |
|   10. NETWORK OFFLINE      Sticky banner alerting user of lost internet connection; queue holds. |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

### 16.1 Skeleton Loading Standard vs. Generic Spinners
* **No Centered Full-Screen Spinners:** Never replace an entire page with a single spinning wheel.
* **Geometric Content Skeletons:** Use animated pulsating skeleton rectangles that mimic the exact dimensions of the inbound content (e.g., a card skeleton with a photo box, title line, and price placeholder). This eliminates layout shifts (CLS = 0) when data hydrates.

---

## 17. ACCESSIBILITY STANDARDS

Accessibility is not a post-launch compliance checklist; it is an active engineering mandate. The Experience Stays platform MUST achieve **WCAG 2.2 Level AA compliance** across all public and authenticated interfaces.

### 17.1 Semantic HTML & Landmark Architecture
* **Native Elements First:** Always use native semantic HTML tags:
  * Clickable triggers that alter page state or submit data MUST be `<button>` tags.
  * Navigational triggers that alter the URL MUST be `<a>` (or Next.js `<Link>`) tags.
  * Never attach `onClick` handlers to `<div>`, `<span>`, or `<li>` elements without explicit ARIA role and keyboard bindings.
* **Landmark Regions:** Every page MUST be structured with top-level landmarks: `<header>`, `<nav>`, `<main id="main-content">`, and `<footer>`.
* **Skip-to-Content Link:** A visible-on-focus "Skip to Main Content" link MUST be provided as the very first tabbable element on every page.

### 17.2 Keyboard Navigation & Focus Management
* **Logical Tab Order:** Tab sequence MUST follow the logical visual reading flow (left-to-right, top-to-bottom). Never disrupt tab order with arbitrary positive `tabindex` values.
* **Visible Focus Indicators:** Every interactive element MUST render an unmistakable, high-contrast focus ring when navigated via keyboard:
  `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900`
* **Focus Trapping in Modals:** When a modal dialog opens, keyboard focus MUST be trapped inside the modal container. Pressing `Tab` cycles strictly through modal controls.
* **Escape Key Dismissal:** Pressing `Escape` MUST immediately close active modal dialogs, dropdown menus, and lateral drawers, returning focus to the original trigger button.

### 17.3 Accessible Forms & Dynamic Screen-Reader Announcements
* **Explicit Label Associations:** Every input MUST have an associated `<label>` with matching `htmlFor` and `id` attributes. Placeholder text is NOT a replacement for a visible label.
* **Dynamic Price Recalculation Announcements:** When a guest selects dates or extra guests, the authoritative price recalculation MUST be announced to screen readers via an ARIA live region: `<div aria-live="polite" class="sr-only">Updated total price is ₹28,500 for 3 nights</div>`.
* **Accessible Form Errors:** Input errors MUST be linked via `aria-describedby` pointing to the unique ID of the error message container, accompanied by `aria-invalid="true"`.

---

## 18. FRONTEND PERFORMANCE AND CODE QUALITY

An interface that stutters, causes layout shifts, or lags on mobile devices fails the user experience standard regardless of visual design.

### 18.1 Core Web Vitals (CWV) Targets
* **Largest Contentful Paint (LCP):** **< 2.0 seconds** (Optimized hero imagery, modern WebP/AVIF formats, critical CSS inlining).
* **Cumulative Layout Shift (CLS):** **< 0.05** (Strictly enforced image width/height attributes, skeleton placeholders, zero unsized dynamic banners).
* **Interaction to Next Paint (INP):** **< 150 milliseconds** (Debounced search queries, light event handlers, non-blocking UI state transitions).

### 18.2 DOM Architecture & Styling Cleanliness
* **DOM Nesting Depth:** Component trees MUST NOT exceed **6 to 8 levels of nested DOM depth**. Avoid excessive `<div>` wrappers.
* **Zero CSS `!important` Rule:** The use of `!important` is strictly prohibited in custom stylesheets. Specificity issues must be resolved by cleaning utility cascade order.
* **Dynamic Code Splitting:** Heavy administrative modules (e.g., FullCalendar, complex charting engines, rich document previewers) MUST be loaded lazily using Next.js `dynamic(() => import(...), { ssr: false })`.

---

## 19. DESIGN REFERENCE ANALYSIS

When reviewing reference designs, teardowns (such as Airbnb, StayVista, or boutique luxury homestay platforms), or visual benchmarks:

```
+--------------------------------------------------------------------------------------------------+
|                                    REFERENCE ANALYSIS FRAMEWORK                                  |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. DECONSTRUCT THE USABILITY PRINCIPLE:                                                        |
|   - Why does this reference feel intuitive? (e.g., "The sticky booking card keeps pricing        |
|     visible while reviewing long house rules").                                                  |
|                                                                                                  |
|   2. EXTRACT SPATIAL & TYPOGRAPHIC RATIOS:                                                      |
|   - Examine font scale contrast, column ratios (e.g., 60% gallery / 40% booking widget),         |
|     and white-space breathing room.                                                              |
|                                                                                                  |
|   3. NEVER BLINDLY COPY PROPRIETARY ASSETS:                                                      |
|   - Do NOT copy proprietary brand typography, exact color hexes, or trademarked visual assets.   |
|   - Re-architect the underlying usability pattern using the Experience Stays Design Token System.|
|                                                                                                  |
|   4. LOCALIZATION ADAPTATION:                                                                    |
|   - Adapt global patterns to Indian marketplace requirements: Indian numbering (Lakhs/Crores),   |
|     Aadhaar/PAN verification badges, and localized WhatsApp/SMS communication channels.          |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 20. VISUAL RHYTHM AND PAGE COMPOSITION

A monotonous page composed of identical rows of cards causes visual fatigue. Interfaces must establish an organic visual rhythm through alternating density and layout pacing.

### 20.1 Pacing Public Marketing & Discovery Pages
* **Hero Section:** Spacious, immersive, high-contrast imagery with a floating, focused search pill.
* **Explore Feed Carousels:** Alternating horizontal scroll rows (Recently Viewed -> Popular Destinations -> Guest Favourite Villas -> Local Experiences).
* **Editorial Breakouts:** Occasional full-width feature cards highlighting luxury heritage stays or verified farmstays, breaking the repetition of standard 3-card grids.

### 20.2 Pacing Operational Dashboards (Host & Admin)
* **Top Overview Strip:** 3–4 compact KPI metric tiles displaying real-time operational figures.
* **Primary Work Area:** High-density, sortable data table or interactive calendar timeline occupying the central visual zone.
* **Contextual Drawer / Detail Inspector:** Slide-out lateral panel allowing deep inspection of individual reservations or title deeds without navigating away from the master table.

---

## 21. UI SIMPLIFICATION AND CLUTTER REMOVAL

Great product design is achieved not when there is nothing left to add, but when there is nothing left to take away. Every UI engineer MUST execute an active simplification audit.

### 21.1 The Subtraction Audit Checklist
Before final sign-off, challenge every element on the screen:
1. *Is this icon genuinely adding clarity, or is it decorative wallpaper?*
2. *Can this card border be eliminated in favor of clean whitespace?*
3. *Is this subtitle explaining the obvious? (If so, delete it).*
4. *Can secondary actions be collapsed into a contextual 3-dot dropdown menu?*
5. *Can advanced filters be moved to a progressive disclosure panel?*
6. *Is this shadow too heavy? (Softening improves elegance).*
7. *Are these badges competing with each other? (Limit to 1 badge per card).*
8. *Can this 4-step form be presented as a clean single-page layout?*
9. *Is this table column providing immediate value, or is it rarely inspected metadata?*
10. *Does this screen draw immediate focus to the single primary action?*

---

## 22. EXPERIENCE STAYS BRAND IDENTITY

The Experience Stays brand combines the elegance of boutique hospitality with the precision of a high-reliability marketplace.

### 22.1 Core Brand Attributes
* **Sophisticated, Warm, and Trustworthy:** Premium hospitality aesthetics grounded in warm neutrals (#F9FAFB, #FFFFFF), deep slate charcoals (#1A1A1A), and refined terracotta accents (#E05638).
* **Role-Differentiated Surface Expressions:**
  * *Guest Surface:* Open, airy, photography-driven, inspiring wanderlust while maintaining rigorous price transparency.
  * *Host Surface:* Crisp, structured, confidence-inspiring, and operationally empowering.
  * *Co-Host Surface:* Scoped, focused, clear boundaries, zero financial confusion.
  * *Super Admin Surface:* Utilitarian, dense, fast, and audit-ready.

---

## 23. ITERATIVE UI REFINEMENT

A professional frontend engineer never declares a UI complete after the initial draft. Implementation MUST progress through seven structured refinement stages:

```
+--------------------------------------------------------------------------------------------------+
|                                    SEVEN STAGES OF UI REFINEMENT                                 |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   STAGE 1: REQUIREMENT & DOMAIN STRUCTURING                                                      |
|   - Deeply understand user persona, PRD requirement, and primary action.                         |
|   - Map semantic HTML landmarks (<main>, <section>, <form>).                                     |
|                                                                                                  |
|   STAGE 2: VISUAL COMPOSITION & TOKEN BINDING                                                    |
|   - Establish 8-point spatial rhythm, typography scale, and color token bindings.                |
|   - Ensure strict contrast compliance across all text nodes.                                     |
|                                                                                                  |
|   STAGE 3: FUNCTIONAL INTERACTION & LOGIC BINDING                                                |
|   - Bind form validation (React Hook Form + Zod), data queries, and mutations.                   |
|   - Wire accessible keyboard triggers (Enter, Space, Escape).                                    |
|                                                                                                  |
|   STAGE 4: PURPOSEFUL MOTION & TRANSITIONS                                                       |
|   - Add subtle 150ms hover/active feedback and accessible modal entrance transitions.            |
|   - Verify prefers-reduced-motion CSS overrides.                                                 |
|                                                                                                  |
|   STAGE 5: MULTI-VIEWPORT RESPONSIVE AUDIT                                                       |
|   - Inspect and test viewports at 375px (Mobile), 768px (Tablet), and 1440px (Desktop).           |
|   - Verify minimum 44x44px touch targets on mobile viewports.                                    |
|                                                                                                  |
|   STAGE 6: MICRO-POLISH & EDGE-CASE STRESS TESTING                                               |
|   - Test long names, currency formatting (₹), missing images, and zero-data states.              |
|   - Calibrate optical alignment between icons, labels, and table cells.                          |
|                                                                                                  |
|   STAGE 7: BROWSER RENDERING QUALITY ASSURANCE                                                  |
|   - Inspect the actual rendered pixels via browser preview or visual testing tools.              |
|   - Verify zero console errors, zero layout shifts (CLS), and zero horizontal overflow.         |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

---

## 24. VISUAL UI QUALITY ASSURANCE

Before submitting any UI pull request, the developer or AI agent MUST execute this comprehensive verification protocol:

### 24.1 Visual & Layout Verification Checklist
* [ ] **Visual Hierarchy:** Does the primary action dominate the visual field without competing with secondary actions?
* [ ] **Grid & Spacing Consistency:** Are all margins and paddings mathematical multiples of 8px (or 4px half-steps)?
* [ ] **Typographic Consistency:** Are font sizes strictly bound to the design token scale?
* [ ] **Alignment Precision:** Do icons and adjacent text strings share an exact optical baseline?
* [ ] **Component Uniformity:** Do buttons and inputs share uniform heights and corner radii across the screen?
* [ ] **Color Integrity:** Are semantic status colors (Success, Warning, Error) applied consistently with approved tokens?
* [ ] **Responsive Integrity:** Does the layout adapt fluidly without any horizontal viewport scrollbar on mobile devices?
* [ ] **Motion Performance:** Do transitions complete within 150ms–250ms with zero stutter or layout reflows?
* [ ] **Interaction States:** Are Hover, Active, Focus, and Disabled states visually unmistakable?
* [ ] **State Machine Completeness:** Are Loading skeletons, Empty states, and Error boundaries fully implemented?
* [ ] **Accessibility Standards:** Can the entire page be operated using strictly a keyboard, with visible focus rings?
* [ ] **Content Overflow:** Do long property titles, host names, and multi-line descriptions wrap safely without breaking containers?
* [ ] **Console Health:** Does the browser developer console show zero JavaScript errors, unhandled rejections, or React hydration warnings?
* [ ] **Image Integrity:** Do all images maintain fixed aspect ratios with CSS `object-fit: cover` and robust fallback states?
* [ ] **Clutter Audit:** Have all non-essential borders, badges, decorative shapes, and redundant subtitles been eliminated?

---

## 25. EXISTING PROJECT PROTECTION RULES

When modifying or expanding an existing codebase, UI engineers and AI agents MUST protect established functionality and design conventions:

### 25.1 Golden Rules of Project Protection
1. **Inspect Before Changing:** Read existing component implementations and design token configurations before introducing new UI code.
2. **Preserve Working Business Functionality:** Never break an existing route, form handler, or state machine to make a purely cosmetic adjustment.
3. **Never Silently Change Business Terminology:** Maintain approved domain terms ("Guest Paid", "You Earn", "Request to Book", "Instant Booking", "Co-Host").
4. **Reuse Existing Primitives:** Never build a custom `<MyCustomButton />` if a standardized `<Button />` component already exists in the design system.
5. **Never Replace Real Data with Dummy Data:** If an API endpoint exists, bind to it. Never overwrite functional data hydration with hardcoded static mocks.
6. **No "Fake" Interactive Elements:** Never add clickable buttons or switches that animate on click but perform zero actual underlying business action.
7. **Maintain API & Schema Compatibility:** Never alter the data structure expected by backend API contracts without explicit coordination.

---

## 26. PAGE-SPECIFIC DESIGN JUDGEMENT

Different operational surfaces require different design paradigms. The engineer must apply deliberate context-specific judgment:

### 26.1 Guest-Facing Surfaces (Discovery, PDP, Checkout)
* **Design Priority:** High visual immersion, wanderlust inspiration, effortless exploration, spatial clarity, and absolute price transparency.
* **Layout Patterns:** Prominent photo galleries, clear amenity grids, interactive map pins, sticky booking bars, verified guest reviews, and high-trust badges ("Guest Favourite").
* **Spacing Feel:** Open, airy, balanced, and photography-forward.

### 26.2 Host-Facing Surfaces (Listing Management, Calendar, Earnings)
* **Design Priority:** Operational efficiency, inventory clarity, rapid task execution, and financial transparency.
* **Layout Patterns:** Master multi-unit calendar timelines (Gantt view), monthly availability grids, quick-action drawers, clear 24-hour SLA countdown timers for booking requests, and transparent "Guest Paid" vs. "You Earn" tables.
* **Spacing Feel:** Structured, dense, and productivity-oriented.

### 26.3 Co-Host Surfaces (Delegated Task Console)
* **Design Priority:** Property-scoped clarity, immediate operational task lists, and strict visual boundary enforcement.
* **Layout Patterns:** Filtered views showing ONLY assigned properties; immediate access to guest messaging, arrival times, and maintenance date blocks.
* **Security Guardrail:** Absolute absence of host banking details, payout statements, or ownership title documents.

### 26.4 Super Admin Surfaces (Back-Office Governance)
* **Design Priority:** High data density, rapid scannability, auditability, and robust operational control.
* **Layout Patterns:** Dense tabular data with column sorting, advanced filter drawers, dual-pane document inspection consoles (comparing uploaded title deeds against listing specs), Maker-Checker approval queues, and immutable audit log streams.
* **Spacing Feel:** Compact, utilitarian, and high-throughput.

---

## 27. DESIGN AND IMPLEMENTATION DECISION RULES

When trade-offs or conflicting priorities arise during UI implementation, engineers and AI agents MUST follow this strict priority hierarchy:

```
+--------------------------------------------------------------------------------------------------+
|                                    DECISION PRIORITY HIERARCHY                                   |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|   1. APPROVED PRODUCT REQUIREMENTS (PRD specifications always take absolute precedence)           |
|                                                                                                  |
|   2. EXISTING PROJECT CONVENTIONS & FUNCTIONALITY (Never break working features)                 |
|                                                                                                  |
|   3. USABILITY & ACCESSIBILITY (WCAG 2.2 AA & frictionless user workflows)                       |
|                                                                                                  |
|   4. BRAND IDENTITY & PREMIUM HOSPITALITY CHARACTER                                              |
|                                                                                                  |
|   5. DESIGN CONSISTENCY & TOKEN RIGIDITY (Uniform typography, spacing, and radii)                |
|                                                                                                  |
|   6. VISUAL POLISH & MICRO-DETAILS (Optical alignment and soft shadows)                         |
|                                                                                                  |
|   7. CREATIVE EXPERIMENTATION (Subtle visual flourishes, evaluated last)                         |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

* *Rule of Conflict:* If a creative design idea degrades usability or breaks accessibility, **usability and accessibility ALWAYS win**.
* *Rule of Simplicity:* If a simple layout achieves the same user goal as a complex multi-layered widget, **the simpler layout MUST be chosen**.

---

## 28. MANDATORY UI TASK COMPLETION CHECKLIST

Before marking any UI task, pull request, or user story as complete, the AI agent or developer MUST verify and confirm all 25 items:

- [ ] **Checklist 01:** Deeply understood the page requirements, user persona, and primary action before coding.
- [ ] **Checklist 02:** Fully respected and verified the primary user workflow.
- [ ] **Checklist 03:** Established a single dominant primary action on the screen.
- [ ] **Checklist 04:** Bound all spacing, colors, and typography strictly to approved Design Tokens.
- [ ] **Checklist 05:** Maintained unmistakable visual hierarchy between titles, headers, body, and metadata.
- [ ] **Checklist 06:** Enforced the approved typography scale and disabled wide letter-spacing on body text.
- [ ] **Checklist 07:** Maintained mathematical 8-point spatial consistency across all padding and margins.
- [ ] **Checklist 08:** Applied colors with strict semantic discipline (Success = Green, Warning = Amber, Error = Red).
- [ ] **Checklist 09:** Avoided all forbidden visual effects (zero random gradients, zero glow effects, zero glassmorphism).
- [ ] **Checklist 10:** Avoided "Card Soup" layout patterns; grouped related information cohesively.
- [ ] **Checklist 11:** Reused existing design system components rather than generating redundant one-off elements.
- [ ] **Checklist 12:** Implemented full functional interactivity, state binding, and form validation.
- [ ] **Checklist 13:** Fully implemented all 10 UI states (Loading Skeletons, Empty, Error, Disabled, Focus, etc.).
- [ ] **Checklist 14:** Stress-tested against realistic edge-case data (long titles, long names, large currency values).
- [ ] **Checklist 15:** Verified desktop responsiveness (> 1024px) with optimal table density and visual balance.
- [ ] **Checklist 16:** Verified tablet responsiveness (768px–1024px) with adaptive navigation.
- [ ] **Checklist 17:** Verified mobile responsiveness (< 768px) with zero horizontal overflow and sticky action bars.
- [ ] **Checklist 18:** Verified all mobile touch targets meet or exceed the mandatory 44x44px threshold.
- [ ] **Checklist 19:** Verified WCAG 2.2 AA accessibility, keyboard navigation, and high-contrast visible focus rings.
- [ ] **Checklist 20:** Verified animation timings are crisp (150ms–250ms) and honor `prefers-reduced-motion`.
- [ ] **Checklist 21:** Verified image aspect ratios with `object-fit: cover` and robust fallback states.
- [ ] **Checklist 22:** Inspected micro-details (icon-text alignment, button label optical centering).
- [ ] **Checklist 23:** Verified that the browser developer console shows zero JavaScript errors or hydration warnings.
- [ ] **Checklist 24:** Actively audited the screen for subtraction, eliminating all non-essential visual clutter.
- [ ] **Checklist 25:** Inspected the actual rendered UI pixels in browser preview, confirming production elegance.

---

## 29. FINAL UI DEVELOPMENT PHILOSOPHY

All frontend engineering on Experience Stays is governed by these twelve core maxims:

1. **Usability over Unnecessary Decoration:** A clean, intuitive interface always outperforms an over-decorated template.
2. **Visual Hierarchy over Visual Noise:** When everything screams for attention, the user absorbs nothing.
3. **Consistency over Randomness:** Uncompromising adherence to design tokens builds subconscious user trust.
4. **Purposeful Creativity over Generic Templates:** Express brand prestige through refined typography and photography, not gratuitous gimmicks.
5. **Smooth Motion over Excessive Animation:** Use animation strictly to guide spatial continuity; never slow down the user.
6. **Readability over Artistic Experimentation:** Ensure every line of text satisfies high-contrast legibility standards.
7. **Responsive Quality over Desktop-Only Thinking:** Mobile is not an afterthought; it is an intentionally architected experience.
8. **Real Functionality over Decorative Facades:** Never render buttons that do nothing or stats that represent fake numbers.
9. **Attention to Detail over Rushed Delivery:** Micro-pixel alignment and optical centering distinguish world-class products.
10. **Refinement over Unnecessary Complexity:** Elegance is achieved through thoughtful subtraction.
11. **Accessibility over Visual Shortcuts:** Digital hospitality must be inclusive of all humans, across all abilities and devices.
12. **Maintainability over Clever Hacks:** Write clean, declarative, tokenized CSS that any developer can maintain effortlessly.

---

## 30. OPERATIONAL GOVERNANCE & RULEBOOK ENFORCEMENT

This document is not an aspirational design essay. It is an **enforceable operational standard**:

1. **Automated CI/CD Linting:** ESLint, Prettier, and Tailwind configuration rules MUST enforce spacing tokens, color variables, and accessibility attributes.
2. **Code Review Gate:** Pull requests containing forbidden design anti-patterns (arbitrary gradients, neon glow effects, broken touch targets, missing loading skeletons) will be systematically rejected.
3. **AI Coding Agent Mandate:** AI coding agents working on the Experience Stays repository MUST parse, internalize, and strictly obey every instruction in this rulebook before generating or altering user interfaces.
