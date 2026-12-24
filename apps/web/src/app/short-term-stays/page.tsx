import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Shield, CalendarCheck } from 'lucide-react';
import '../../styles/portfolio.css';
import { PortfolioHeader } from '../../components/portfolio/PortfolioHeader';
import { PortfolioFooter } from '../../components/portfolio/PortfolioFooter';
import { PageHero } from '../../components/portfolio/PageHero';
import { PropertyPortfolioSection } from '../../components/portfolio/PropertyPortfolioSection';
import { Reveal } from '../../components/portfolio/Reveal';

export const metadata: Metadata = {
  title: 'Short-Term Stays — Experience Stays',
  description:
    'Discover verified private villas, heritage homes, boutique apartments, and retreats for 1–30 night stays across India.',
};

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: 'Curated Aesthetics & Comfort',
    desc: 'Every stay is selected for natural light, thoughtful interiors, and authentic local character.',
    tint: 'bg-[#FFF5F6] border-[#FCD9DF]',
  },
  {
    icon: Shield,
    title: 'Super Admin Screened',
    desc: 'Photos, safety disclosures, and property details undergo multi-tier review before going live.',
    tint: 'bg-[#F3F8F4] border-[#D3E6D7]',
  },
  {
    icon: CalendarCheck,
    title: 'Instant & Request Booking',
    desc: 'Flexible booking modes with transparent nightly rates, weekend pricing, and multi-night discounts.',
    tint: 'bg-[#FDF4EC] border-[#F4DFC8]',
  },
];

export default function ShortTermStaysPage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <PortfolioHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Vertical 01 — Short-Term Stays"
          title="Unforgettable Villas, Heritage Homes & Retreats."
          subtitle="Designed for 1 to 30 night escapes across India—pairing warm hospitality with verified quality and transparent pricing."
          imageSrc="/images/portfolio-pool-villa.jpg"
          imageAlt="Luxury private pool villa deck"
          primaryCta={{ label: 'Explore Live Stays', href: '/explore' }}
          secondaryCta={{ label: 'List Your Villa', href: '/become-a-host' }}
        />

        {/* Editorial Stay Experience Gallery */}
        <section className="py-20 sm:py-24 bg-[#FFF5F6] border-b border-[#FCD9DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <Reveal className="lg:col-span-5 space-y-5 lg:space-y-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1A1A1A] tracking-tight leading-[1.08]">
                  Spaces Designed to Slow Time Down
                </h2>
                <p className="text-base lg:text-xl text-[#484848] leading-relaxed">
                  Whether it is a sunlit courtyard breakfast in Jaipur, a quiet
                  hillside cabin, or a private pool villa for family gatherings,
                  Experience Stays focuses on homes that feel memorable.
                </p>
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 px-6 py-3.5 lg:px-8 lg:py-4 rounded-full bg-[#FF385C] text-white text-sm lg:text-base font-semibold hover:bg-[#E00B41] transition-colors touch-target"
                >
                  <span>Search Available Stays</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>

              <Reveal delayMs={100} className="lg:col-span-7 grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/portfolio-bedroom.jpg"
                    alt="Boutique suite bedroom"
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/portfolio-courtyard-dining.jpg"
                    alt="Al-fresco courtyard dining"
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-2 relative aspect-[16/8] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/portfolio-hills-cabin.jpg"
                    alt="Hillside cabin retreat"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Guest Highlights */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 80}>
                  <div className={`h-full rounded-3xl border p-7 ${item.tint}`}>
                    <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5 text-[#E00B41]" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#484848] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Live Approved Properties */}
        <PropertyPortfolioSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}
