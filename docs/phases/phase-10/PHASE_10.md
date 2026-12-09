# PHASE 10: Guest Listing View, Host Listing Editor & Super Admin Tracking Sync

**Phase ID:** `PHASE-10`  
**Status:** `PROPOSED — READY FOR IMPLEMENTATION`  
**Scope:** Vertical 1 (Short-Stay Marketplace & PMS) — Full-Stack Sync (Database + NestJS API + Host Listing Editor + Guest Listing View + Super Admin Tracking)  
**Target Files:** `packages/database/prisma/schema.prisma`, `apps/api/src/modules/properties/*`, `apps/web/src/app/hosting/listings/editor/*`, `apps/web/src/app/rooms/[id]/page.tsx`, `apps/web/src/app/admin/*`

---

## 1. EXECUTIVE OBJECTIVE

Synchronize property metadata, capacity counts, structured property taxonomy, pricing/smart-pricing, and weekly/monthly discounts across **Host Listing Creation**, **Host Listing Editor**, **Guest Listing View (`/rooms/[id]`)**, and **Super Admin Listing Tracking**—ensuring zero hardcoded values, 100% database persistence, and Airbnb-grade split-pane editing UX.

---

## 2. CORE REQUIREMENTS & DESIGN SPECIFICATIONS

### 2.1 Guest Listing View (`/rooms/[id]`) — Exact Capacity Sync
* **Problem:** Guest PDP currently shows mismatched or fallback counts (`4 guests · 2 bedrooms · 2 beds · 2 baths`) instead of the exact values selected by the Host during onboarding ("Share some basics about your place").
* **Solution:**
  * Bind `maxGuests`, `bedrooms`, `beds`, and `bathrooms` directly from the authoritative `Property` / `Unit` database record.
  * Ensure updates made in Host Onboarding or Host Listing Editor immediately reflect on `/rooms/[id]` (invalidate Next.js cache / TanStack Query).

### 2.2 Host Listing Editor — Split-Pane UI & Removed Sections
* **Layout:** Left sidebar (`Your space` / `Arrival guide` tabs + section cards) + Right-side interactive detail editor pane with bottom sticky `Cancel` / `Save` action bar.
* **Removed Section:** **Completely remove `Booking settings`** card and route/drawer from the Listing Editor.

### 2.3 Title Editor (Split-Pane)
* Clicking the **Title** card opens the right-side Title Editor:
  * Live character counter: `{remaining}/50 available` (max 50 characters).
  * Large, clean centered/minimalist title input.
  * Helpful tip icon (`Lightbulb`) below the input.
  * `Save` button disabled until modified and valid; saves via `PATCH /api/v1/properties/:id`.

### 2.4 Property Type Editor (Split-Pane + 30-Category Dynamic Taxonomy)
* Clicking **Property type** opens the right-side Property Type Editor with:
  1. **Which is most like your place?** (Category dropdown): Pre-populated from Host onboarding; editable across all **30+ categories**:
     * `House`, `Flat/apartment`, `Barn`, `Bed & breakfast`, `Boat`, `Cabin`, `Campervan/motorhome`, `Casa particular`, `Castle`, `Cave`, `Container`, `Cycladic home`, `Dammuso`, `Dome`, `Earth home`, `Farm`, `Guest house`, `Hotel`, `Houseboat`, `Minsu`, `Riad`, `Ryokan`, `Shepherd's hut`, `Tent`, `Tiny home`, `Tower`, `Tree house`, `Trullo`, `Windmill`, `Yurt`.
  2. **Property type** (Dynamic Sub-Type dropdown): Options dynamically update based on the selected Category, with a 1-line helper description below:
     * *Flat/apartment:* `Rental unit`, `Apartment`, `Serviced apartment`, `Loft`, `Condo`
     * *House:* `Home`, `Townhouse`, `Bungalow`, `Cabin`, `Chalet`, `Earthen home`, `Hut`, `Lighthouse`, `Villa`, `Dome`, `Cottage`, `Farm stay`, `Houseboat`, `Tiny home`
     * *Barn:* `Converted barn`, `Barn loft`, `Farm barn`
     * *Bed & breakfast:* `Bed & breakfast`, `Heritage B&B`, `Boutique B&B`, `Homestay B&B`
     * *Boat:* `Sailboat`, `Yacht`, `Motorboat`, `Catamaran`
     * *Cabin:* `Log cabin`, `A-frame cabin`, `Mountain cabin`, `Lakefront cabin`
     * *Campervan/motorhome:* `Campervan`, `Motorhome`, `RV`, `Caravan`
     * *Casa particular:* `Private casa`, `Colonial casa`, `Family casa`
     * *Castle:* `Heritage castle`, `Fortress`, `Palace`, `Haveli`
     * *Cave:* `Cave home`, `Cliffside cave`, `Rock-cut stay`
     * *Container:* `Shipping container`, `Modular container`, `Eco container`
     * *Cycladic home:* `Cycladic villa`, `Whitewashed house`, `Island studio`
     * *Dammuso:* `Traditional dammuso`, `Stone dammuso`
     * *Dome:* `Geodesic dome`, `Glass dome`, `Eco dome`
     * *Earth home:* `Earthen home`, `Mud house`, `Cob house`, `Rammed-earth home`
     * *Farm:* `Farm stay`, `Orchard stay`, `Vineyard stay`, `Agritourism cottage`
     * *Guest house:* `Guest house`, `Guest suite`, `In-law suite`, `Annexe`
     * *Hotel:* `Boutique hotel`, `Heritage hotel`, `Resort`, `Aparthotel`
     * *Houseboat:* `Traditional houseboat`, `Shikara`, `Kettuvallam`, `Luxury houseboat`
     * *Minsu:* `Traditional minsu`, `Countryside minsu`, `Design minsu`
     * *Riad:* `Traditional riad`, `Courtyard riad`, `Luxury riad`
     * *Ryokan:* `Traditional ryokan`, `Onsen ryokan`, `Machiyastay`
     * *Shepherd's hut:* `Classic shepherd's hut`, `Luxury glamping hut`
     * *Tent:* `Luxury tent`, `Safari tent`, `Bell tent`, `Swiss tent`
     * *Tiny home:* `Tiny house`, `Micro-cabin`, `Shepherd's tiny home`
     * *Tower:* `Watchtower`, `Stone tower`, `Water tower`
     * *Tree house:* `Canopy treehouse`, `Luxury treehouse`, `Bamboo treehouse`
     * *Trullo:* `Traditional trullo`, `Restored trullo`
     * *Windmill:* `Historic windmill`, `Converted windmill`
     * *Yurt:* `Traditional yurt`, `Luxury glamping yurt`
  3. **Listing type:** `Entire place`, `Room`, `Shared room` (with 1-line description).
  4. **Floors:** `How many floors in the building?` (`-`/`+` stepper) & `Which floor is the listing on?` (`-`/`+` stepper).
  5. **Year built:** Numeric year input (e.g., `2018`).
  6. **Property size:** Numeric value + Unit dropdown (`Square feet`, `Square metres`).

### 2.5 Pricing & Smart Pricing Editor (Split-Pane)
* **Main Pricing View:**
  * Displays current nightly rate or Smart Pricing range (e.g., `₹3,000 – ₹4,000`).
  * **Smart Pricing** toggle switch (`Your prices will be automatically adjusted based on guest demand.`).
  * Link: `Find more discounts and fees in the calendar`.
* **Smart Pricing Sub-Pane:**
  * `Minimum nightly price*` (in INR, stored in Paise `BIGINT`).
  * `Maximum nightly price` (in INR, stored in Paise `BIGINT`).
  * Disclaimer: `*The price the guest sees could be lower than the minimum nightly price you set if you have discounts or promotions.`
  * `Cancel` / `Save` buttons.

### 2.6 Discounts Editor (Split-Pane)
* **Main Discounts View:**
  * **Weekly (`For 7 nights or more`):** Shows percentage (e.g. `10%`) + calculated weekly average (`Weekly average is ₹20,480`).
  * **Monthly (`For 28 nights or more`):** Shows percentage (e.g. `25%`) + calculated monthly average (`Monthly average is ₹73,140`).
  * Link: `Find more discounts and fees in the calendar`.
* **Discount Sub-Pane (Weekly / Monthly):**
  * Large calculated total (e.g. `₹20,480`) + `You earn ₹17,306` (after 10% platform commission).
  * **Set a discount:** Interactive range slider (`0%` to `99%`) synced with percentage input box + tip (`Tip: To attract weekly stays, try 10%`).
  * `Cancel` / `Save` buttons.

### 2.7 Super Admin Listing Tracking
* Super Admin Listing Inspector displays:
  * Exact capacity (`maxGuests`, `bedrooms`, `beds`, `bathrooms`).
  * Full Property Taxonomy (`category`, `subType`, `listingType`, `totalFloors`, `floorNumber`, `yearBuilt`, `propertySize`, `sizeUnit`).
  * Pricing mode (`basePriceInPaise`, `isSmartPricingEnabled`, `smartMinPriceInPaise`, `smartMaxPriceInPaise`) & Discounts (`weeklyDiscountPct`, `monthlyDiscountPct`).
  * Immutable audit log entries whenever a Host updates listing details.

---

## 3. IMPLEMENTATION ARCHITECTURE

1. **Database (`packages/database/prisma/schema.prisma`):**
   * Add/verify fields on `Property`: `propertyCategory`, `propertySubType`, `listingType`, `totalFloors`, `floorNumber`, `yearBuilt`, `propertySize`, `propertySizeUnit`, `isSmartPricingEnabled`, `smartMinPriceInPaise`, `smartMaxPriceInPaise`, `weeklyDiscountPct`, `monthlyDiscountPct`.
   * Keep all monetary values in `BIGINT` Paise.
2. **Backend (`apps/api/src/modules/properties/`):**
   * Update `UpdatePropertyDto` with `class-validator` rules (`@IsInt()`, `@Min(0)`, `@Max(99)` for discounts, enum/string validation for taxonomy).
   * Enforce Host/Co-Host ownership guard (IDOR protection) + log changes to `audit` table.
   * Return exact capacity, taxonomy, pricing, and discount fields in `GET /api/v1/properties/:id`.
3. **Frontend (`apps/web/`):**
   * Create modular taxonomy config `apps/web/src/lib/property-taxonomy.ts` (< 400 lines) mapping all 30+ categories to their sub-types & descriptions.
   * Split Host Listing Editor into clean sub-components (< 400 lines each): `TitleEditorPane.tsx`, `PropertyTypeEditorPane.tsx`, `PricingEditorPane.tsx`, `DiscountsEditorPane.tsx`.
   * Update `apps/web/src/app/rooms/[id]/page.tsx` to render live capacity, taxonomy badge, and discounted pricing.
   * Update Super Admin listing detail view to display all synced fields & audit trail.

---

## 4. VERIFICATION CHECKLIST
* [ ] `npx tsc --noEmit` passes with 0 errors across `apps/api` and `apps/web`.
* [ ] All modified/created files are strictly `< 400` lines.
* [ ] Host edits Title, Property Type, Pricing, Discounts -> persists in DB -> reflects immediately on Guest `/rooms/[id]` and Super Admin view.
* [ ] `Booking settings` is completely removed from Listing Editor.
* [ ] Responsive check at `375px` and `1280px` with 0 horizontal overflow.

---

## 5. PHASE 10 EXTENSION: AVAILABILITY, MAX GUESTS, DESCRIPTION & AMENITIES

### 5.1 Availability Settings (Full Backend + Guest Booking Enforcement)
* **Host Listing Editor (`Availability` Split-Pane):**
  1. **Minimum nights:** Default per-stay minimum nights (e.g., `1`) + **"Customise by check-in day"** modal (Sunday through Saturday individual min-night overrides + `Save`).
  2. **Maximum nights:** Default max nights (e.g., `365`) + toggle **"Allow requests for longer stays"** (lets host review requests exceeding max nights).
  3. **Advance notice:** Dropdown/list (`Same day`, `1 day`, `2 days`, `3 days`, `7 days`) + toggle **"Allow requests for the same day"**.
  4. **Same-day advance notice:** Cutoff time selector (`10:00 am`, `11:00 am`, `12:00 pm`, `1:00 pm`, ..., `12:00 am`).
  5. Link: `Find more availability settings like these in the calendar`.
* **Real Backend & Guest Enforcement:**
  * Persist `minNights`, `minNightsByDay` (JSONB), `maxNights`, `allowLongerStayRequests`, `advanceNoticeDays`, `allowSameDayRequests`, `sameDayCutoffTime` on `Property`.
  * `BookingsService` (`quote` & `createReservation`) MUST enforce these rules in real time against `checkInDate` / `checkOutDate` (IST).

### 5.2 Maximum Overnight Guests
* **Host Listing Editor:** Split-pane with `"How many people can sleep in your home?"` + `-` / `+` stepper.
* **Sync:** Updates `maxGuests` in DB, Guest `/rooms/[id]` capacity line & guest selector, and Super Admin view.

### 5.3 Structured Description (5 Sub-Sections)
* **Host Listing Editor (`Description` Split-Pane):**
  1. `Listing description` (500-char limit with `{remaining}/500 available` counter + `Cancel` / `Save`).
  2. `Your property`
  3. `Guest access`
  4. `Interaction with guests`
  5. `Other details to note`
* **Sync:** All 5 fields stored in DB, rendered on Guest `/rooms/[id]` ("About this space" + "Show more" modal), and visible in Super Admin.

### 5.4 Amenities Catalogue & Editor (130+ Amenities)
* **Host Listing Editor (`Amenities`):**
  * **View Mode:** Lists selected amenities (icon + name + 1-line description), `Edit` button (toggles `-` remove & pencil edit), and `+` button.
  * **Add Amenities Pane:** Search bar + 14 category pills (`All`, `Basics`, `Bathroom`, `Bedroom and laundry`, `Entertainment`, `Family`, `Heating and cooling`, `Home safety`, `Internet and office`, `Kitchen and dining`, `Location features`, `Outdoor`, `Parking and facilities`, `Services`) + `+` / `✓` toggle + `Done` button.
  * **Complete 130+ Amenities List:** Includes all 130+ amenities specified (Air conditioning, Arcade games, Baby bath, Baby monitor, Baby safety gates, Babysitter recommendations, Back garden, Baking sheet, Barbecue utensils, Bath, Batting cage, BBQ grill, Beach access, Beach essentials, Bed linen, Bidet, Bikes, Blender, Board games, Boat berth, Body soap, Books and reading material, Bowling alley, Breadmaker, Breakfast, Carbon monoxide alarm, Caretaker, Ceiling fan, Changing table, Children's bikes, Children's books and toys, Children's playroom, Children's tableware, Cinema, Cleaning products, Climbing wall, Clothes drying rack, Clothes storage, Coffee, Coffee maker, Composting, Conditioner, Cooker, Cooking basics, Cot, Crockery and cutlery, Dedicated workspace, Dining table, Dishwasher, E-bike charger, Essentials, Ethernet connection, EV charger, Exercise equipment, Extra pillows and blankets, Fire extinguisher, Firepit, Fireplace guards, First aid kit, Free on-street parking, Free parking off premises, Free parking on premises, Freezer, Fridge, Games console, Gated community, Gym, Hairdryer, Hammock, Hangers, Heating, High chair, Hot tub, Hot water, Housekeeping, Ice hockey rink, Indoor fireplace, Iron, Kayak, Kettle, Kitchen, Kitchenette, Lake access, Laser tag, Launderette nearby, Laundry service, Life-size games, Lift, Long-term stays allowed, Luggage drop-off allowed, Microwave, Mini fridge, Mini golf, Mosquito net, Outdoor dining area, Outdoor furniture, Outdoor kitchen, Outdoor playground, Outdoor shower, Oven, Paid parking off premises, Paid parking on premises, Patio or balcony, Piano, Plug socket covers, Pocket wifi, Pool, Pool table, Portable fans, Porter, Private entrance, Private living room, Record player, Recycling, Resort access, Rice cooker, Room-darkening blinds, Safe, Sauna, Shampoo, Shower gel, Single-level home, Skate ramp, Ski-in/out, Smoke alarm, Solar panels, Sound system, Sun loungers, Table corner guards, Table tennis table, Theme room, Toaster, Travel cot, Tumble dryer, TV, Washing machine, Waste compactor, Waterfront, Wifi, Window guards, Wine glasses).
* **Sync:** Persisted in DB, rendered on Guest `/rooms/[id]` ("What this place offers" + "Show all amenities" modal), and tracked in Super Admin.

---

## 6. PHASE 10 EXTENSION: AMENITY DETAIL MODALS, ACCESSIBILITY & LOCATION

### 6.1 Amenity Detail Modals (Per-Amenity Metadata)
* Clicking the pencil icon on an added amenity opens `<AmenityName> details` modal with `Remove` & `Save`:
  * **Air conditioning:** Checkboxes (`Central air conditioning`, `Portable air conditioning`, `Window AC unit`, `Split-type ductless system`).
  * **Clothes storage:** Checkboxes (`Closet`, `Chest of drawers`, `Walk-in wardrobe`, `Wardrobe`).
  * **Free parking on premises:** Radio (`Multistorey car park`, `Carport`, `Driveway`, `Residential garage`) + `Number of spaces` + `Secure parking` toggle.
  * **Fridge:** `Brand` text input.
  * **Heating:** Checkboxes (`Central heating`, `Portable heater`, `Radiant heating`, `Split-type ductless system`, `Smart thermostat`, `Heat pump`).
  * **Patio or balcony:** Radio (`Private`, `Public or shared`).
  * **TV:** `Size` input + Type (`HD`, `Standard`) + `Streaming services and devices` (`Amazon Prime Video`, `Apple TV`, `Chromecast`, `Disney+`, `Fire TV`, `Max`, `Hulu`, `Netflix`, `Cable/satellite TV`, `Roku`, `Standard cable/satellite`, `DVD player`).
  * **Other configurable amenities:** Structured JSONB `details` stored on `PropertyAmenity` and displayed on Guest `/rooms/[id]`.

### 6.2 Accessibility Features (6 Features)
* **List:** `Disabled parking spot`, `Lit path to the guest entrance`, `Step-free access`, `Guest entrance wider than 32 inches (81 centimetres)`, `Swimming pool or hot tub hoist`, `Ceiling or mobile hoist`.
* **Right-Side Pane:** Feature description + example photos + `Review photo guidelines` + Radio (`I don't have this feature` / `I have this feature`) + `Cancel` / `Save`.
* **Sync:** Stored in DB, shown on Guest `/rooms/[id]`, and tracked in Super Admin.

### 6.3 Location Section
* **Map Preview:** Interactive map with 500m privacy circle + `Adjust` button.
* **Sub-Sections:**
  * `Verify your listing's location` (private verification photos/videos).
  * `Address` (full street address, masked pre-booking per BR-35).
  * `Location sharing` (specific vs approximate).
  * `Location features` (toggles: `Beach access`, `Lake access`, `Launderette nearby`, `Private entrance`, `Resort access`, `Ski-in/out`, `Waterfront` + `Cancel` / `Save`).
  * `Neighbourhood description`, `Getting around`, `Scenic views`.

---

## 7. PHASE 10 EXTENSION: LOCATION DETAILS, ABOUT HOST, CO-HOSTS & HOUSE RULES

### 7.1 Location Details (Scenic Views, Address, Neighbourhood)
* **Scenic views:** Multi-select checkboxes (`Bay view`, `Beach view`, `Canal view`, `City skyline view`, `Courtyard view`, `Desert view`, `Garden view`, `Golf course view`, `Harbour view`, `Lake view`, `Marina view`, `Mountain view`, etc.) + `Cancel` / `Save`.
* **Address:** Structured fields (`Flat, house, etc.`, `Street address`, `Nearby landmark`, `District/locality`, `City/town`, `State/union territory`, `PIN code`) + `Cancel` / `Save`.
* **Neighbourhood description:** Rich text highlights + `Cancel` / `Save`.

### 7.2 About the Host
* Displays Host card (Avatar, Verified badge, Total Reviews, Rating, Years Hosting), Work, School, Location, Bio, `What guests are saying` review carousel, `My interests` chips, and `Host's listings` grid—synced across Host Editor and Guest `/rooms/[id]`.

### 7.3 Co-Hosts Management & 3-Step Invite Flow
* **Co-Hosts Grid:** Primary Host (`Listing owner`), existing Co-Hosts (with permission badge), and `+ Invite a co-host`.
* **3-Step Invite Modal:**
  1. `Add your co-host's info` (Email input + `Cancel` / `Next`).
  2. `Set your Co-Host's permissions` (`Calendar and messaging access` vs `Calendar access` + `Back` / `Next`).
  3. `Review your invite` (Property preview + email + permissions + `Back` / `Send`).
* **Security:** Co-Hosts strictly have ZERO access to Host bank accounts, PAN/GSTIN, or payout ledgers.

### 7.4 House Rules (Standard & Additional)
* **Standard House Rules (Split-Pane):**
  * `Maximum overnight guests` (stepper).
  * `Pets` (`Not allowed` / `Allowed` + `Remove` / `Save`).
  * `Smoking` (`Not allowed` / `Allowed` / `Allowed outdoors only` + `Remove` / `Save`).
  * `Quiet hours` (time range), `Events`, `Commercial photography`, `Lock up at checkout`.
* **Additional Rules:** `During the stay` and `Before checkout` custom instructions.
* **Sync:** Persisted in DB, displayed on Guest `/rooms/[id]` ("Things to know -> House rules"), and tracked in Super Admin.

---

## 8. PHASE 10 EXTENSION: HOUSE RULES DETAILS, GUEST SAFETY, CANCELLATION POLICY & CUSTOM LINK

### 8.1 House Rules Details
* **Lock up at checkout:** `Not required` / `Required` (with editable lockup instructions) + `Remove` / `Save`.
* **Commercial photography:** `Not allowed` / `Allowed` + `Remove` / `Save`.
* **Additional Rules:** `During the stay` & `Before checkout` multi-line editors with character counters, `Get tips`, and `Save`.

### 8.2 Guest Safety (3 Sub-Sections with `×` / `✓` Toggles)
1. **Safety considerations:** `Not a good fit for children 2–12`, `Not a good fit for infants under 2`, `Pool or hot tub doesn't have a gate or lock`, `Nearby water, like a lake or river`, `Climbing or play structure(s) on the property`.
2. **Safety devices:** `Exterior security camera present` (with editable disclosure note), `Noise decibel monitor present`, `Carbon monoxide alarm`, `Smoke alarm`.
3. **Property info:** `Guests must climb stairs`, `Potential noise during stays`, `Pet(s) live at the property`, `No parking on the property`, `Property has shared spaces`, `Limited essential amenities`, `Weapon(s) on the property`.
* Synced to Guest `/rooms/[id]` ("Things to know -> Safety & property") and Super Admin.

### 8.3 Cancellation Policy (Full Backend Refund Enforcement)
* **Short-term stays (< 28 nights):** `Flexible`, `Moderate`, `Limited`, `Firm`.
* **Long-term stays (28+ nights):** `Firm Long-Term`, `Strict Long-Term`.
* **Non-refundable option:** Toggle (guests pay 10% less; host keeps full payout on cancellation).
* **Backend:** `BookingsService` & `RefundService` enforce the exact policy snapshot on every booking and cancellation.

### 8.4 Custom Link (`/h/[slug]`)
* **Host Editor:** `experiencestays.in/h/<slug>` with `115`-char limit, uniqueness validation, `Copy link` button, and `Save`.
* **Guest Routing:** Next.js route `apps/web/src/app/h/[slug]/page.tsx` resolves the custom slug to the property's `/rooms/[id]` PDP.

---

## 9. PHASE 10 EXTENSION: ARRIVAL GUIDE TAB (SKIPPING GUIDEBOOKS)

* **Note:** `Guidebooks` is **explicitly excluded / skipped** from the `Arrival guide` tab.
* **Sub-Sections in `Arrival guide` Tab (Split-Pane):**
  1. **Check-in & checkout:**
     * Check-in window (`Start time` e.g. `2:00 pm`, `End time` e.g. `8:00 pm`).
     * Checkout (`Time` e.g. `11:00 am`) + `Save`.
  2. **Directions:**
     * Textarea for arrival directions (`Shared once a booking is confirmed`) + `Save`.
  3. **Check-in method & instructions:**
     * Choose method (`Smart lock`, `Keypad`, `Lockbox`, `Building staff`, `In-person greeting`, `Other`) + `Cancel`.
     * `Check-in instructions` + `+ Add instructions` (`Shared 48 hours before check-in`).
  4. **Wifi details:**
     * `Wifi network name` + `Wifi password` (`Shared 24–48 hours before check-in`) + `Save`.
  5. **House manual:**
     * Textarea (`Give guests tips about your space, like how to access the internet and use the TV.`, `Shared 24–48 hours before check-in`) + `Save`.
  6. **House rules (Linked Summary):**
     * Displays synced Standard & Additional house rules.
  7. **Interaction preferences (`Interaction with guests`):**
     * 4 radio options:
       * `I won't be available in person and prefer communicating through the app.`
       * `I like to say hello in person, but keep to myself otherwise.`
       * `I like socialising and spending time with guests`
       * `No preference – I follow my guests' lead.`
     * `Save` button.
* **Security & Guest Sync:**
  * Directions, Check-in instructions, Wifi details, and House manual are **strictly gated** on the backend and unlocked in Guest **Trips** only after booking confirmation (or 24–48h before check-in).
