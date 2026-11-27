import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Airbnb-Matched Custom Vector Iconography (30 Categories)
 * Built with precision to achieve 1:1 visual parity with Airbnb category icons (Image 1 Parity).
 */

// 1. House: Classic pitched gable roof with chimney and doorway
export const HouseIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 14.5L16 4.5l12 10" />
    <path d="M22 6.5v4" />
    <path d="M6 13.5v13a1 1 0 001 1h18a1 1 0 001-1v-13" />
    <path d="M12.5 27.5v-10a1 1 0 011-1h5a1 1 0 011 1v10" />
  </svg>
);

// 2. Flat / Apartment: Two side-by-side city apartments with window grid
export const ApartmentIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 28V6a1 1 0 011-1h9a1 1 0 011 1v22" />
    <path d="M16 11h9a1 1 0 011 1v16" />
    <path d="M8 8.5h2 M12 8.5h2 M8 13.5h2 M12 13.5h2 M8 18.5h2 M12 18.5h2 M8 23.5h2 M12 23.5h2" />
    <path d="M19 14.5h2 M22.5 14.5h2 M19 19.5h2 M22.5 19.5h2" />
    <path d="M3 28h26" />
  </svg>
);

// 3. Barn: Traditional rural barn with gambrel roof and signature 'X' cross-brace doors
export const BarnIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 14L8.5 5.5h15L27 14" />
    <path d="M5 14v13a1 1 0 001 1h20a1 1 0 001-1V14" />
    <path d="M10.5 28V16.5h11V28" />
    <path d="M10.5 16.5l11 11.5 M21.5 16.5l-11 11.5" />
    <rect x="13.5" y="9" width="5" height="4" rx="0.5" />
  </svg>
);

// 4. Bed & Breakfast: Steaming hot coffee mug with rising steam lines
export const BedAndBreakfastIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 13h15v8a5 5 0 01-5 5h-5a5 5 0 01-5-5v-8z" />
    <path d="M21 15h2a3 3 0 013 3v0a3 3 0 01-3 3h-2" />
    <path d="M4 28h19" />
    <path d="M9 9c0-2 1-3 1-4 M13.5 9c0-2 1-3 1-4 M18 9c0-2 1-3 1-4" />
  </svg>
);

// 5. Boat: Classic sailboat on gentle water with full triangular mainsail and jib
export const BoatIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4.5 22.5c2.5 3 6 4 11.5 4s9-1 11.5-4l-3-4.5H7.5l-3 4.5z" />
    <path d="M16 4.5v13.5" />
    <path d="M16 5.5l9 11.5h-9V5.5z" />
    <path d="M14 8.5l-7 8.5h7V8.5z" />
  </svg>
);

// 6. Cabin: Rustic log cabin with horizontal log siding and pitched roof
export const CabinIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 13.5L16 3.5l13 10" />
    <path d="M22 5v3.5" />
    <path d="M5.5 13.5v14h21v-14" />
    <path d="M5.5 17h21 M5.5 20.5h21 M5.5 24h21" />
    <path d="M12 27.5v-8.5h8v8.5" />
  </svg>
);

// 7. Campervan / Motorhome: Road trip RV van with front windshield and dual wheels
export const CampervanIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 19V8.5a1.5 1.5 0 011.5-1.5h14.5l5 4.5 2 4.5v4a1 1 0 01-1 1h-2" />
    <path d="M20 8.5l4.5 4.5V16h-4.5V8.5z" />
    <rect x="9" y="9.5" width="8" height="5.5" rx="0.5" />
    <circle cx="9" cy="22.5" r="2.8" />
    <circle cx="21" cy="22.5" r="2.8" />
    <path d="M4 19h2.2 M11.8 22.5h6.4 M23.8 21H27" />
  </svg>
);

// 8. Casa Particular: Colonial townhouse facade with upper arched balcony windows and ornate entrance
export const CasaParticularIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 6.5h24 M6 4.5h20" />
    <path d="M7 6.5v21h18v-21" />
    <path d="M7 16h18 M9 16v-2 M12 16v-2 M15 16v-2 M18 16v-2 M21 16v-2 M23 16v-2" />
    <path d="M9.5 14v-2.5a2 2 0 014 0V14h-4z" />
    <path d="M18.5 14v-2.5a2 2 0 014 0V14h-4z" />
    <path d="M13 27.5v-6a3 3 0 016 0v6" />
  </svg>
);

// 9. Castle: Medieval fortress tower with notched battlement parapets and stone turret
export const CastleIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 8V4.5h3.5V7h3V4.5h3V7h3V4.5h3V7h3.5V4.5H27V8" />
    <path d="M6 8v19.5h20V8" />
    <path d="M16 13v6 M14 15h4" />
    <path d="M12 27.5v-5a4 4 0 018 0v5" />
    <path d="M14 27.5v-3 M18 27.5v-3" />
  </svg>
);

// 10. Cave: Natural stone cavern with subterranean arched entrance
export const CaveIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 27C4 16 9 7.5 16 7.5s12 8.5 13 19.5" />
    <path d="M11 27v-4.5a5 5 0 0110 0V27" />
    <path d="M9.5 14.5l2.5 1.5 M19.5 13l2.5 2" />
  </svg>
);

// 11. Container: Modern industrial shipping container with vertical corrugated steel ribs
export const ContainerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3.5" y="8.5" width="25" height="15" rx="0.5" />
    <path d="M7.5 8.5v15 M11.5 8.5v15 M15.5 8.5v15 M19.5 8.5v15 M23.5 8.5v15" />
    <path d="M3.5 11h4 M24.5 11h4 M3.5 21h4 M24.5 21h4" />
  </svg>
);

// 12. Cycladic Home: Traditional Santorini whitewashed cubic architecture with blue dome roof
export const CycladicIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 14.5C8 9.5 11.5 6 16 6s8 3.5 8 8.5" />
    <path d="M6 14.5v12a1 1 0 001 1h18a1 1 0 001-1v-12" />
    <path d="M13 27.5v-6.5a3 3 0 016 0v6.5" />
    <path d="M14 12.5a2 2 0 014 0v1.5h-4v-1.5z" />
  </svg>
);

// 13. Dammuso: Traditional Pantelleria stone house with vaulted white dome and stone parapet
export const DammusoIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Low Curved Vault */}
    <path d="M8 13.5c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5" />
    {/* Thick Stone Base Walls */}
    <path d="M5 13.5v13.5a1 1 0 001 1h20a1 1 0 001-1V13.5" />
    {/* Roof Parapet Step */}
    <path d="M4 13.5h24" />
    {/* Arched Entrance */}
    <path d="M12.5 27V19a3.5 3.5 0 017 0v8" />
  </svg>
);

// 14. Dome: Geodesic hemisphere architectural dome with arched tunnel entryway
export const DomeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4.5 26.5C4.5 15 9.5 6 16 6s11.5 9 11.5 20.5" />
    {/* Geodesic Ribs */}
    <path d="M8 19.5h16 M10 13.5h12" />
    <path d="M16 6v14" />
    {/* Arched Entryway */}
    <path d="M12 26.5v-5a4 4 0 018 0v5" />
    <path d="M3 26.5h26" />
  </svg>
);

// 15. Earth Home: Turf subterranean hillside home with rooftop greenery and circular portal
export const EarthHomeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Earth Mound */}
    <path d="M3 27C4 18 9 12 16 12s12 6 13 15" />
    {/* Rooftop Sprout Plants */}
    <path d="M16 12V7 M16 9.5c-2-2-4-1-4 1 M16 8.5c2-2 4-1 4 1" />
    {/* Round Hobbit Door */}
    <circle cx="16" cy="20.5" r="4.5" />
    <path d="M16 16v9" />
    <circle cx="18" cy="20.5" r="0.6" fill="currentColor" />
  </svg>
);

// 16. Farm: Traditional farmhouse with tall cylindrical grain silo
export const FarmIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 10.5c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5V27H5V10.5z" />
    <path d="M5 14.5h8 M5 19.5h8" />
    <path d="M13 14.5L19 10l7 4.5v12.5H13" />
    <path d="M18 27v-5h4v5" />
    <path d="M2 27.5c6-1.5 13-1.5 28 0" />
  </svg>
);

// 17. Guest House: Private garden guesthouse cottage with porch
export const GuestHouseIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 13L16 3l13 10" />
    <path d="M6 12.5v14.5h20V12.5" />
    <path d="M10 27v-8.5h6V27" />
    <rect x="18.5" y="16.5" width="5" height="5" />
    <path d="M18.5 19h5 M21 16.5v5" />
  </svg>
);

// 18. Hotel: Classic hotel service bellhop luggage cart with arched hanging brass rail
export const HotelIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Top Finial Ball */}
    <circle cx="16" cy="4" r="1.5" />
    {/* Arched Rail */}
    <path d="M10 24V10a6 6 0 0112 0v14" />
    <path d="M16 5.5v18.5" />
    {/* Cart Base Platform */}
    <path d="M5 24h22" />
    {/* Suitcase / Luggage on Cart */}
    <rect x="9" y="16" width="14" height="8" rx="1" />
    <path d="M13 16v-2h6v2" />
    {/* Dual Wheels */}
    <circle cx="8" cy="27" r="2" />
    <circle cx="24" cy="27" r="2" />
  </svg>
);

// 19. Houseboat: Floating residential home with pitched roof and water ripples
export const HouseboatIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* House on Deck */}
    <path d="M4 14.5L16 5l12 9.5" />
    <path d="M7 14v8h18v-8" />
    <path d="M13 22v-5h6v5" />
    {/* Boat Hull Platform */}
    <path d="M3 23l2.5 3.5h21L29 23H3z" />
    {/* Water Ripples */}
    <path d="M2 28.5c3-1 6 1 9 0s6-1 9 0 6-1 10 0" />
  </svg>
);

// 20. Minsu: Traditional Taiwanese/East Asian dwelling with sweeping curved eaves
export const MinsuIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Swept Curved Eaves */}
    <path d="M2 13c5-2 9-5 14-5s9 3 14 5l-3 4H5l-3-4z" />
    {/* Main Structure */}
    <path d="M7 17v10h18V17" />
    {/* Central Sliding Entry Door */}
    <path d="M12 27v-7h8v7" />
    <path d="M16 20v7" />
  </svg>
);

// 21. Riad: Traditional Moroccan riad mansion with intricate arched courtyard towers
export const RiadIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Crest / Parapet */}
    <path d="M6 7h20 M6 5h20" />
    <path d="M7 7v20h18V7" />
    {/* Upper Multi-tier Arches */}
    <path d="M10 14v-2.5a3 3 0 016 0V14h-6z" />
    <path d="M16 14v-2.5a3 3 0 016 0V14h-6z" />
    {/* Ground Horseshoe Keyhole Arch */}
    <path d="M12.5 27v-6.5a3.5 3.5 0 017 0V27" />
  </svg>
);

// 22. Ryokan: Traditional Japanese wooden inn with tiered pagoda eaves and lattice screens
export const RyokanIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Upper Tier Roof */}
    <path d="M8 8c3-2 5-3.5 8-3.5s5 1.5 8 3.5" />
    {/* Lower Tier Pagoda Roof */}
    <path d="M3 14c4-2 8-4.5 13-4.5s9 2.5 13 4.5l-2.5 3H5.5L3 14z" />
    {/* Wooden Lattice Body */}
    <path d="M6.5 17v10h19V17" />
    {/* Shoji Sliding Screens */}
    <rect x="10.5" y="19" width="11" height="8" />
    <path d="M16 19v8 M10.5 23h11" />
  </svg>
);

// 23. Shepherd’s Hut: Curved corrugated wagon hut on spoked wheels with stove chimney
export const ShepherdsHutIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Barrel Curved Roof */}
    <path d="M4 14C4 8.5 9 6.5 16 6.5s12 2 12 7.5" />
    {/* Chimney Stovepipe */}
    <path d="M22 6.5V3h2v3.5" />
    {/* Hut Body */}
    <path d="M5 14v8h22v-8" />
    {/* Door & Window */}
    <path d="M8 22v-5h4v5 M18 16h4v4h-4z" />
    {/* Wagon Chassis & 4 Wheels */}
    <path d="M4 22h24" />
    <circle cx="8" cy="25.5" r="2.8" />
    <circle cx="24" cy="25.5" r="2.8" />
  </svg>
);

// 24. Tent: Outdoor safari / bell tent pitched next to forest pine trees
export const TentIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Triangular Tent */}
    <path d="M12 7L4 26h16L12 7z" />
    <path d="M12 7v19" />
    <path d="M9 26l3-8 3 8" />
    {/* Twin Pine Trees */}
    <path d="M24 13l-3 4h2l-3 4h2l-3 5h8l-3-5h2l-3-4h2l-3-4z" />
    <path d="M24 26v2" />
  </svg>
);

// 25. Tiny Home: Minimalist modern tiny house with sharp mono-pitch shed roof and loft window
export const TinyHomeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Slanted Mono-pitch Roof */}
    <path d="M4 9l20 5.5v12.5H4V9z" />
    {/* Tall Vertical Window */}
    <rect x="7" y="12" width="5.5" height="11" rx="0.5" />
    <path d="M7 17.5h5.5" />
    {/* Entry Door */}
    <path d="M16 27v-8h5.5v8" />
  </svg>
);

// 26. Tower: Tall stone observation watchtower with conical turret and arrowslit window
export const TowerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Conical Roof */}
    <path d="M9 10L16 4l7 6" />
    <path d="M7 10h18" />
    {/* Tapered Tower Walls */}
    <path d="M9.5 10l1.5 17h10l1.5-17" />
    {/* Windows */}
    <path d="M15 14h2 M15 19h2" />
    {/* Arched Doorway */}
    <path d="M13.5 27v-4a2.5 2.5 0 015 0v4" />
  </svg>
);

// 27. Tree House: Rustic wooden cabin perched aloft in a mature leafy tree on stilts
export const TreeHouseIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Tree Branches & Foliage Canopy */}
    <path d="M6 14C4 9 8 5 13 6c2-3 7-3 9 1 4-1 7 3 5 7" />
    {/* Cabin Aloft */}
    <path d="M9 15l7-5 7 5v7H9v-7z" />
    <rect x="13" y="16" width="6" height="4" />
    {/* Stilts & Tree Trunk */}
    <path d="M15 22v6 M17 22v6" />
    <path d="M11 22v6 M21 22v6" />
  </svg>
);

// 28. Trullo: Traditional Apulian dry-stone conical hut with whitewashed walls and apex symbol
export const TrulloIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Apex Finial Symbol */}
    <path d="M16 4V1.5 M14 3h4" />
    {/* Conical Stone Roof */}
    <path d="M7 16.5L16 4l9 12.5" />
    <path d="M10 12.5h12 M12 8.5h8" />
    {/* Whitewashed Base Cylinder */}
    <path d="M7.5 16.5v10.5h17V16.5" />
    {/* Arched Entry Portal */}
    <path d="M13 27v-5.5a3 3 0 016 0V27" />
  </svg>
);

// 29. Windmill: Historic stone windmill with 4 rotating cross sail blades
export const WindmillIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Tower Base */}
    <path d="M10.5 27.5L12 14h8l1.5 13.5H10.5z" />
    <path d="M11 14a5 5 0 0110 0" />
    {/* Central Rotor */}
    <circle cx="16" cy="14" r="1.5" />
    {/* 4 Sails */}
    <path d="M16 14L8 6 M16 14l8-8 M16 14l8 8 M16 14l-8 8" />
    <path d="M9 7l2 3 M23 7l-2 3 M23 21l-2-3 M9 21l2-3" />
    {/* Door */}
    <path d="M14.5 27.5v-4h3v4" />
  </svg>
);

// 30. Yurt: Round nomadic circular ger tent with conical tension crown and entrance
export const YurtIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Conical Roof */}
    <path d="M4 16.5L16 6.5l12 10" />
    {/* Roof Crown (Toono Ring) */}
    <circle cx="16" cy="9.5" r="2.5" />
    {/* Circular Felt Wall */}
    <path d="M5 16.5v9.5a1 1 0 001 1h20a1 1 0 001-1v-9.5" />
    {/* Wooden Frame Door */}
    <path d="M13 27v-7h6v7" />
  </svg>
);

// 31. Villa: Luxury contemporary architectural villa with cantilevered roofs and glass facade
export const VillaIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M2 9.5h18" />
    <path d="M8 16.5h22" />
    <path d="M4 9.5v7h14v-7" />
    <path d="M8 9.5v7 M13 9.5v7" />
    <path d="M10 16.5v11h18v-11" />
    <path d="M15 16.5v11 M21 16.5v11" />
  </svg>
);

// ============================================================================
// PLACE TYPES ICONS (Image 2 Parity)
// ============================================================================

// An entire place: House outline with door
export const EntirePlaceIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 14.5L16 4.5l12 10" />
    <path d="M6 13.5v13a1 1 0 001 1h18a1 1 0 001-1v-13" />
    <path d="M12.5 27.5v-10a1 1 0 011-1h5a1 1 0 011 1v10" />
  </svg>
);

// A room: Open swinging door with door frame and knob
export const PrivateRoomIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Door Frame */}
    <path d="M7 28V4h18v24" />
    {/* Open Door Panel */}
    <path d="M7 4l13 3v20l-13-3V4z" />
    {/* Door Knob */}
    <circle cx="17.5" cy="18" r="1" fill="currentColor" />
  </svg>
);

// A shared room in a hostel: House outline with two people avatars inside
export const SharedRoomIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* House Outline */}
    <path d="M3 14.5L16 4.5l13 10v13H3v-13z" />
    {/* Person 1 Left */}
    <circle cx="11.5" cy="18" r="2.2" />
    <path d="M7.5 27.5c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5" />
    {/* Person 2 Right */}
    <circle cx="20.5" cy="18" r="2.2" />
    <path d="M16.5 27.5c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5" />
  </svg>
);
