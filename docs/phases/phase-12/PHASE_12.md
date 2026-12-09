# Phase 12: Listing Editor — Dynamic Property Type & Smart Conditional Fields

## 1. Objective
Enable hosts to edit their **Property type** inside `/hosting/listings/[listingId]/editor` by clicking the `Property type` card in the left sidebar. The editor dynamically adapts its `Property type` dropdown options and conditional floor questions (`How many floors in the building?`, `Which floor is the listing on?`) based on the selected place category and property type.

## 2. Smart Conditional Rules
- **Category -> Property Type Mapping:**
  - `Flat`: Rental unit, Apartment, Serviced apartment, Loft
  - `House`: Home, Townhouse, Bungalow, Cabin, Chalet, Earthen home, Hut, Lighthouse, Villa, Dome, Cottage, Farm stay, Houseboat, Tiny home
  - `Secondary unit`: Guest house, Guest suite, Farm stay
  - `Unique space`: Barn, Boat, Bus, Camper/RV, Campsite, Castle, Cave, Dome, Earth home, Island, Tent, Tiny home, Tower, Treehouse, Yurt
  - `Bed and breakfast`: Bed and breakfast, Nature lodge, Farm stay
  - `Boutique hotel`: Boutique hotel, Resort, Hostel, Heritage hotel, Aparthotel, Serviced apartment
- **Floor Questions Visibility:**
  - Shown for multi-story/building stays (`Flat`, `Boutique hotel`, `Bed and breakfast`, `Secondary unit`, `Home`, `Townhouse`, `Villa`, `Chalet`, `Lighthouse`, `Castle`, `Tower`).
  - Hidden for non-building / single-unit unique stays (`Cave`, `Tent`, `Campsite`, `Camper/RV`, `Bus`, `Boat`, `Houseboat`, `Yurt`, `Dome`, `Hut`, `Island`, `Treehouse`, `Tiny home`, `Barn`, `Cabin`, `Cottage`, `Bungalow`).

## 3. Backend Sync
- `PATCH /api/v1/host-applications/:id/editor` updates `category` and `placeType` on `HostApplication` so Super Admin & Sub-Admin immediately see the updated property type.
