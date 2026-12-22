export interface EcosystemVertical {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  accentClass: string;
}

export interface WhyPillar {
  title: string;
  description: string;
  tag: string;
}

export interface TechShowcaseTab {
  id: string;
  label: string;
  headline: string;
  summary: string;
  capabilities: string[];
  videoSrc?: string;
  posterSrc?: string;
  ctaLabel: string;
  ctaHref: string;
}

export const BRAND_CONTACT = {
  email: 'support@experiencestays.com',
  phone: '+91 9358002691',
  location: 'Jaipur, Rajasthan, India',
  leadArchitect: 'Girish Goswami',
} as const;

export const ECOSYSTEM_VERTICALS: EcosystemVertical[] = [
  {
    id: 'short-term-stays',
    index: '01',
    title: 'Short-Term Stays',
    subtitle: 'Curated Marketplace (1–30 Nights)',
    statusLabel: 'Active Marketplace',
    description:
      'Verified private villas, heritage homes, boutique apartments, and retreats across India. Built for travelers seeking authentic hospitality with transparent pricing and instant or request-based booking.',
    highlights: [
      'Manual Super Admin quality & safety screening',
      'Instant & host-approved booking workflows',
      'Weekend pricing, seasonal rates & stay discounts',
    ],
    ctaLabel: 'Explore Stays',
    ctaHref: '/explore',
    accentClass: 'bg-[#FFF1F2] text-[#E00B41] border-[#FECDD3]',
  },
  {
    id: 'channel-manager-pms',
    index: '02',
    title: 'Channel Manager & PMS',
    subtitle: 'Unified Host Operations',
    statusLabel: 'Host Onboarding Live',
    description:
      'A structured property management workspace empowering homeowners and co-hosts to manage listings, sleeping arrangements, media, pricing rules, and payout tracking from one calm dashboard.',
    highlights: [
      'Guided multi-step property onboarding wizard',
      'Co-host collaboration with role-based permissions',
      'Dedicated Host Portal for listings & calendar readiness',
    ],
    ctaLabel: 'List Your Property',
    ctaHref: '/become-a-host',
    accentClass: 'bg-[#F3F8F4] text-[#1A1A1A] border-[#D3E6D7]',
  },
  {
    id: 'long-term-rentals',
    index: '03',
    title: 'Long-Term Rentals',
    subtitle: 'Extended Living (11-Month+ Vision)',
    statusLabel: 'Ecosystem Roadmap',
    description:
      'Extending Experience Stays beyond getaways into verified residential living—built on the same foundation of identity verification, transparent agreements, and dependable property stewardship.',
    highlights: [
      'Built on verified host & guest KYC foundations',
      'Structured residential address & ownership checks',
      'Unified portfolio architecture for multi-stay owners',
    ],
    ctaLabel: 'Partner With Us',
    ctaHref: '/contact',
    accentClass: 'bg-[#FDF4EE] text-[#A94708] border-[#F3D7C3]',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    tag: 'Curation',
    title: 'Verified Quality Standards',
    description:
      'Every property submission goes through structured media checks and Super Admin review before appearing on public explore.',
  },
  {
    tag: 'Trust & Safety',
    title: 'Identity & Address Accountability',
    description:
      'Built-in host identity verification, safety disclosure tracking, and automated moderation protect both travelers and property owners.',
  },
  {
    tag: 'Economics',
    title: 'Transparent Pricing Architecture',
    description:
      'Clear base-rate, weekend surcharge, and multi-night discount controls with straightforward host payout visibility.',
  },
  {
    tag: 'Architecture',
    title: 'Web & Mobile Continuity',
    description:
      'Designed as one cohesive ecosystem across web and mobile so hosts can onboard, update photos, and manage stays anywhere.',
  },
];

export const TECH_SHOWCASES: TechShowcaseTab[] = [
  {
    id: 'onboarding',
    label: 'Host Onboarding Wizard',
    headline: 'From empty listing to publication-ready in guided steps.',
    summary:
      'Owners configure property type, location, sleeping arrangements, amenities, high-resolution photos, house rules, and pricing through a structured step-by-step flow.',
    capabilities: [
      'Step-by-step draft persistence with resume support',
      'Room-by-room sleeping arrangement & bed configuration',
      'Automated image moderation & cover photo selection',
    ],
    videoSrc: '/animations/step-1-animation.mp4',
    ctaLabel: 'Start Onboarding',
    ctaHref: '/become-a-host',
  },
  {
    id: 'host-pms',
    label: 'Host Management Suite',
    headline: 'Calm operational control for every approved property.',
    summary:
      'Hosts manage live listings, update descriptions and pricing, track identity verification status, and prepare calendars from the Experience Stays Hosting Workspace.',
    capabilities: [
      'Live listing editor for photos, pricing & amenities',
      'Owner & co-host workspace separation',
      'Safety disclosures & instant-book readiness checks',
    ],
    videoSrc: '/animations/step-2-animation.mp4',
    ctaLabel: 'Open Host Workspace',
    ctaHref: '/hosting/listings',
  },
  {
    id: 'governance',
    label: 'Trust & Admin Governance',
    headline: 'Multi-tier review built for platform integrity.',
    summary:
      'Super Admins and scoped Sub-Admins review host applications, audit identity documents, and enforce IP/content moderation without slowing down genuine hosts.',
    capabilities: [
      'Tiered Sub-Admin & Super Admin approval workflow',
      'Image fingerprinting & fraud-prevention safeguards',
      'Full audit trail across listing & verification reviews',
    ],
    videoSrc: '/animations/step-3-animation.mp4',
    ctaLabel: 'Explore Verified Stays',
    ctaHref: '/explore',
  },
];
