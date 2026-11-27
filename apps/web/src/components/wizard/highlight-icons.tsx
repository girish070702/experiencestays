import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Airbnb-Matched Vector Iconography for Highlights (Image 4 Parity)
 * Consistent 24x24 viewBox, 1.8px stroke, round caps & joins.
 */

// 1. Rare (Diamond)
export const RareIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 3h12l4 7-10 11L2 10l4-7z" />
    <path d="M2 10h20 M12 21L8 10l1-7 M12 21l4-11-1-7" />
  </svg>
);

// 2. Rustic (Hearth / Fireplace)
export const RusticIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 4h18 M5 4v16h14V4" />
    <path d="M8 20v-7a1 1 0 011-1h6a1 1 0 011 1v7" />
    <path d="M12 15c0-1.5 1-2 1-3s-1-2-1-2-1 1-1 2 1 1.5 1 3z" />
  </svg>
);

// 3. In nature (Stem with flowers / leaves)
export const InNatureIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 22V9" />
    <circle cx="12" cy="7" r="2.5" />
    <path d="M12 4.5V2 M12 12v-2.5 M9.5 7H7 M17 7h-2.5" />
    <path d="M12 15c-3 0-5-2-5-4 3 0 5 1.5 5 4z M12 18c3 0 5-2 5-4-3 0-5 1.5-5 4z" />
  </svg>
);

// 4. Memorable (Landscape photo frame)
export const MemorableIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8" cy="9" r="1.5" />
    <path d="M21 16l-5-5-8 8" />
    <path d="M14 17l2-2 5 4" />
  </svg>
);

// 5. Romantic (Gift box with ribbon / bow)
export const RomanticIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="10" width="18" height="11" rx="1.5" />
    <path d="M2 7h20v3H2z" />
    <path d="M12 7v14" />
    <path d="M12 7c-2 0-3.5-1.5-3.5-3s1.5-2 3.5 0c2-2 3.5-1.5 3.5 0s-1.5 3-3.5 3z" />
  </svg>
);

// 6. Historic (Classical Greek/Roman column)
export const HistoricIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 3h16 M5 3v2h14V3" />
    <path d="M7 5v14 M11 5v14 M13 5v14 M17 5v14" />
    <path d="M5 19v2h14v-2 M4 21h16" />
  </svg>
);

// 7. Peaceful (Dove / Waves)
export const PeacefulIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 15c2.5 0 3.5-2 6-2s3.5 2 6 2 3.5-2 6-2" />
    <path d="M3 19c2.5 0 3.5-2 6-2s3.5 2 6 2 3.5-2 6-2" />
    <circle cx="12" cy="7" r="3" />
  </svg>
);

// 8. Unique (Sparkle / Star)
export const UniqueIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" />
  </svg>
);

// 9. Family-friendly (Users)
export const FamilyFriendlyIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="9" cy="7" r="3" />
    <path d="M3 19v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M15 19v-1.5a3 3 0 013-3h1a3 3 0 013 3V19" />
  </svg>
);

// 10. Stylish (Chic sunglasses)
export const StylishIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 10l2-2h14l2 2" />
    <rect x="4" y="10" width="6" height="6" rx="2" />
    <rect x="14" y="10" width="6" height="6" rx="2" />
    <path d="M10 13h4" />
  </svg>
);

// 11. Central (Pin target)
export const CentralIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3 M12 18v3 M3 12h3 M18 12h3" />
  </svg>
);

// 12. Spacious (Expanding room)
export const SpaciousIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 3h6v6 M9 21H3v-6 M21 3l-7 7 M3 21l7-7" />
  </svg>
);
