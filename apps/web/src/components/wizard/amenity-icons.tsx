import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Airbnb-Matched Vector Iconography for Amenities (Images 2, 3, 4, 5, 6 Parity)
 * Consistent 32x32 viewBox, 2px stroke, round caps & joins.
 */

// 1. Air conditioning (Snowflake)
export const AirConditioningIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 3v26 M3 16h26" />
    <path d="M6.8 6.8l18.4 18.4 M25.2 6.8L6.8 25.2" />
    <path d="M13 5l3-2 3 2 M13 27l3 2 3-2 M5 13l-2 3 2 3 M27 13l2 3-2 3" />
    <path d="M8 10l-1.2-3.2 3.2 1.2 M24 10l1.2-3.2-3.2 1.2 M8 22l-1.2 3.2 3.2-1.2 M24 22l1.2 3.2-3.2-1.2" />
  </svg>
);

// 2. Essentials (Folded/Hanging Towels)
export const EssentialsIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="6" y="5" width="8" height="22" rx="1.5" />
    <rect x="18" y="5" width="8" height="22" rx="1.5" />
    <path d="M9 10h2 M9 15h2 M21 10h2 M21 15h2" />
  </svg>
);

// 3. Fridge (Refrigerator)
export const FridgeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="6" y="4" width="20" height="24" rx="2" />
    <path d="M6 13h20" />
    <path d="M9 8v2 M9 17v4" />
  </svg>
);

// 4. Heating (Thermometer)
export const HeatingIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M14 14.5V6a2 2 0 114 0v8.5a4 4 0 11-4 0z" />
    <circle cx="16" cy="20" r="1.5" fill="currentColor" />
    <path d="M22 8h3 M22 12h2 M22 16h3" />
  </svg>
);

// 5. Hot water (Shower/Steam over basin)
export const HotWaterIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 19h22v2a5 5 0 01-5 5H10a5 5 0 01-5-5v-2z" />
    <path d="M8 8v4h16V8" />
    <path d="M11 15v1 M16 14v2 M21 15v1" />
  </svg>
);

// 6. Kitchen (Oven / Stove)
export const KitchenOvenIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="5" y="5" width="22" height="22" rx="2" />
    <circle cx="9" cy="9" r="1" fill="currentColor" />
    <circle cx="13.5" cy="9" r="1" fill="currentColor" />
    <circle cx="18.5" cy="9" r="1" fill="currentColor" />
    <circle cx="23" cy="9" r="1" fill="currentColor" />
    <rect x="9" y="14" width="14" height="9" rx="1" />
  </svg>
);

// 7. TV (Television)
export const TvDisplayIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="4" y="6" width="24" height="17" rx="2" />
    <path d="M12 26h8 M16 23v3" />
  </svg>
);

// 8. Tumble dryer
export const TumbleDryerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="5" y="4" width="22" height="24" rx="2" />
    <circle cx="16" cy="17" r="6" />
    <path d="M13 14l6 6" />
    <circle cx="16" cy="7.5" r="1" fill="currentColor" />
  </svg>
);

// 9. Washing machine
export const WashingMachineIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="5" y="4" width="22" height="24" rx="2" />
    <circle cx="16" cy="17" r="6" />
    <path d="M16 14a3 3 0 013 3" />
    <circle cx="9" cy="7.5" r="1" fill="currentColor" />
    <circle cx="13" cy="7.5" r="1" fill="currentColor" />
  </svg>
);

// 10. Wifi
export const WifiSignalIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 10a14 14 0 0120 0" />
    <path d="M9.5 14.5a9 9 0 0113 0" />
    <path d="M13 19a4.5 4.5 0 016 0" />
    <circle cx="16" cy="24" r="1.5" fill="currentColor" />
  </svg>
);

// 11. Coffee maker
export const CoffeeMakerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 5h16v5H6z" />
    <path d="M8 10v16h16V10" />
    <path d="M12 10v4h8v-4" />
    <path d="M24 13h3a2 2 0 012 2v4a2 2 0 01-2 2h-3" />
  </svg>
);

// 12. Cooking basics (Cutlery & pan)
export const CookingBasicsIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M10 5v21 M8 5v5a2 2 0 004 0V5" />
    <path d="M16 5v21 M14 5h4" />
    <path d="M22 5v21 M20 5a3 3 0 014 3v3h-4V5z" />
  </svg>
);

// 13. Hairdryer
export const HairdryerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 8h12a5 5 0 015 5v1a5 5 0 01-5 5H5V8z" />
    <path d="M14 19v7a2 2 0 01-2 2h-1" />
    <path d="M5 11h2v5H5z" />
  </svg>
);

// 14. Hangers
export const HangersIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 11a3 3 0 10-3-3" />
    <path d="M16 11l12 9a2 2 0 01-1.2 3.5H5.2A2 2 0 014 20l12-9z" />
  </svg>
);

// 15. Iron
export const IronIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 21h20a3 3 0 003-3c0-4-3-8-8-8H9a4 4 0 00-4 4v7z" />
    <path d="M9 10V6h10v4" />
    <path d="M8 25v1 M13 25v1 M18 25v1 M23 25v1" />
  </svg>
);

// 16. Shampoo
export const ShampooIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="9" y="11" width="14" height="16" rx="3" />
    <path d="M13 11V7h6v4" />
    <path d="M16 7V4h4" />
    <path d="M13 18h6" />
  </svg>
);

// 17. Cot / Crib
export const CotCribIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="5" y="9" width="22" height="13" rx="1.5" />
    <path d="M5 6v20 M27 6v20" />
    <path d="M9 9v13 M13 9v13 M17 9v13 M21 9v13 M25 9v13" />
  </svg>
);

// 18. Dedicated workspace (Desk with lamp & laptop)
export const DedicatedWorkspaceIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 17h24v2H4z" />
    <path d="M6 19v8 M26 19v8" />
    <path d="M10 17v-4h6v4" />
    <path d="M22 9l-3 4h4z M20.5 13v4" />
  </svg>
);

// 19. EV charger
export const EvChargerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="6" y="5" width="13" height="22" rx="2" />
    <path d="M11 11l-2 4h4l-2 4" />
    <path d="M19 10h4a2 2 0 012 2v7a2 2 0 002 2" />
    <path d="M27 19v3" />
  </svg>
);

// 20. Free parking (Car front)
export const FreeParkingCarIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 16l2.5-6.5a2 2 0 011.8-1.5h9.4a2 2 0 011.8 1.5L25 16" />
    <rect x="5" y="16" width="22" height="9" rx="2" />
    <circle cx="9" cy="20.5" r="1.5" fill="currentColor" />
    <circle cx="23" cy="20.5" r="1.5" fill="currentColor" />
    <path d="M7 25v3 M25 25v3" />
  </svg>
);

// 21. Gym (Dumbbell)
export const GymDumbbellIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 13v6 M10 10v12 M22 10v12 M26 13v6" />
    <path d="M10 16h12 M6 16H4 M28 16h-2" />
  </svg>
);

// 22. Hot tub
export const HotTubIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 17h24v6a4 4 0 01-4 4H8a4 4 0 01-4-4v-6z" />
    <circle cx="11" cy="11" r="2.5" />
    <path d="M19 13c0-2 1.5-3 1.5-4 M23 13c0-2 1.5-3 1.5-4" />
  </svg>
);

// 23. Indoor fireplace
export const IndoorFireplaceIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 6h22 M7 6v20h18V6" />
    <path d="M11 26v-9a1 1 0 011-1h8a1 1 0 011 1v9" />
    <circle cx="16" cy="21" r="2" fill="currentColor" />
  </svg>
);

// 24. Outdoor furniture (Table with umbrella)
export const OutdoorFurnitureIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 6a9 9 0 00-9 9h18a9 9 0 00-9-9z" />
    <path d="M16 15v11" />
    <path d="M11 20h10" />
    <path d="M8 26h4 M20 26h4" />
  </svg>
);

// 25. Pool (Swimming pool with ladder)
export const PoolSwimIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 22c3 0 4-2 7-2s4 2 7 2 4-2 7-2 3 2 3 2 M4 26c3 0 4-2 7-2s4 2 7 2 4-2 7-2 3 2 3 2" />
    <path d="M14 6v10 M18 6v10" />
    <path d="M14 10h4 M14 13h4" />
    <path d="M11 6a3 3 0 013-3 M21 6a3 3 0 00-3-3" />
  </svg>
);

// 26. Beach access (Hut & Palm with waves)
export const BeachAccessIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 14l5-5 5 5 M11 9v8 M8 17h6" />
    <path d="M22 8c2-3 5-3 5-3s0 3-2 5 M22 8c-1 3-1 6 1 9 M20 10c-2-1-4 0-4 0" />
    <path d="M4 23c3 0 4-2 7-2s4 2 7 2 4-2 7-2 3 2 3 2 M4 27c3 0 4-2 7-2s4 2 7 2 4-2 7-2 3 2 3 2" />
  </svg>
);

// 27. Waterfront (House with pine & water)
export const WaterfrontIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 16l6-5 6 5 M9 15v4h8v-4" />
    <path d="M23 10l3 4h-2l2 4h-6l2-4h-2l3-4z" />
    <path d="M4 23c3 0 4-2 7-2s4 2 7 2 4-2 7-2 3 2 3 2 M4 27c3 0 4-2 7-2s4 2 7 2 4-2 7-2 3 2 3 2" />
  </svg>
);

// 28. Carbon monoxide alarm
export const CarbonMonoxideAlarmIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="10" />
    <circle cx="16" cy="16" r="3" />
    <path d="M16 6v3 M16 23v3 M6 16h3 M23 16h3" />
  </svg>
);

// 29. Smoke alarm
export const SmokeAlarmIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="11" />
    <circle cx="16" cy="16" r="5" />
    <circle cx="16" cy="16" r="1.5" fill="currentColor" />
  </svg>
);
