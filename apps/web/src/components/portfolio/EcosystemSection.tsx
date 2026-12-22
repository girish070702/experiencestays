import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from './Reveal';

const ECOSYSTEM_ROWS = [
  {
    index: '01',
    title: 'Short-Term Stays',
    subtitle: 'Curated Villas, Heritage Homes & Boutique Retreats (1–30 Nights)',
    bgClass: 'bg-[#FFF5F6] border-[#FCD9DF]',
    badgeClass: 'bg-[#FF385C] text-white',
    ctaHref: '/short-term-stays',
    ctaLabel: 'Explore Short-Term Stays',
    imageSrc: '/images/portfolio-pool-villa.jpg',
    imageAlt: 'Luxury private pool villa deck for short-term stays',
    points: [
      'Every property reviewed by Super Admin before publication',
      'Instant & host-approved booking flexibility',
      'Transparent pricing with weekend & multi-night controls',
    ],
  },
  {
    index: '02',
    title: 'Channel Manager & PMS',
    subtitle: 'Guided Onboarding, Listing Controls & Co-Host Governance',
    bgClass: 'bg-[#F3F8F4] border-[#D3E6D7]',
    badgeClass: 'bg-[#1A1A1A] text-white',
    ctaHref: '/channel-manager',
    ctaLabel: 'Discover Host Technology',
    imageSrc: '/images/portfolio-hills-cabin.jpg',
    imageAlt: 'Modern hillside cabin managed via Experience Stays PMS',
    points: [
      'Step-by-step host onboarding with draft persistence',
      'Room-by-room sleeping arrangements & photo curation',
      'Role-scoped co-host & workspace permissions',
    ],
  },
  {
    index: '03',
    title: 'Long-Term Rentals',
    subtitle: 'Verified Residential Living & Extended Stays (11-Month+ Vision)',
    bgClass: 'bg-[#FDF4EC] border-[#F4DFC8]',
    badgeClass: 'bg-[#A94708] text-white',
    ctaHref: '/long-term-rentals',
    ctaLabel: 'Explore Long-Term Living',
    imageSrc: '/images/portfolio-apartment.jpg',
    imageAlt: 'Bright modern urban apartment for long-term living',
    points: [
      'Built on verified host & resident KYC accountability',
      'Residential address & ownership verification workflows',
      'Unified portfolio management for multi-property owners',
    ],
  },
];

export const EcosystemSection: React.FC = () => {
  return (
    <section id="ecosystem" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tight">
              Three Verticals. Distinct Experiences.
            </h2>
          </div>
          <p className="text-base text-[#5E5E5E] max-w-md">
            Each vertical pairs warm hospitality design with dedicated platform
            workflows—accessible through its own full experience.
          </p>
        </Reveal>

        <div className="mt-14 space-y-8">
          {ECOSYSTEM_ROWS.map((item, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={item.index} delayMs={idx * 70}>
                <article
                  className={`rounded-3xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${item.bgClass}`}
                >
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-md group">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider ${item.badgeClass}`}
                    >
                      VERTICAL {item.index}
                    </span>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base font-medium text-[#5E5E5E]">
                      {item.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-[#222222]"
                        >
                          <Check className="w-4 h-4 text-[#008A05] shrink-0 mt-1" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        href={item.ctaHref}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1A1A1A] border border-neutral-300 text-sm font-semibold hover:border-[#1A1A1A] transition-colors shadow-sm touch-target group"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
