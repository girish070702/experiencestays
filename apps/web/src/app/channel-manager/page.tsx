import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Layers, Calendar, ShieldCheck, Sliders } from 'lucide-react';
import '../../styles/portfolio.css';
import { PortfolioHeader } from '../../components/portfolio/PortfolioHeader';
import { PortfolioFooter } from '../../components/portfolio/PortfolioFooter';
import { PageHero } from '../../components/portfolio/PageHero';
import { TechnologySection } from '../../components/portfolio/TechnologySection';
import { Reveal } from '../../components/portfolio/Reveal';

export const metadata: Metadata = {
  title: 'Channel Manager & Host PMS — Experience Stays',
  description:
    'Explore Experience Stays property management workflows, guided host onboarding, pricing controls, and multi-tier governance.',
};

const CAPABILITIES = [
  {
    icon: Layers,
    title: 'Guided Property Onboarding',
    desc: 'Structured step-by-step wizard covering category, location, sleeping arrangements, amenities, photos, and pricing.',
    tint: 'bg-[#F3F8F4] border-[#D3E6D7]',
  },
  {
    icon: Sliders,
    title: 'Dynamic Pricing & Discounts',
    desc: 'Configure base nightly rates, weekend surcharges, and weekly or monthly stay discounts directly from your workspace.',
    tint: 'bg-[#FAF7F2] border-[#E6DEC8]',
  },
  {
    icon: ShieldCheck,
    title: 'Co-Host & KYC Governance',
    desc: 'Collaborate with co-hosts using scoped permissions while protecting owner payouts and identity verification.',
    tint: 'bg-[#FFF5F6] border-[#FCD9DF]',
  },
  {
    icon: Calendar,
    title: 'Channel & Calendar Readiness',
    desc: 'Designed to keep availability, instant-book rules, and multi-channel property operations aligned from one hub.',
    tint: 'bg-[#FDF4EC] border-[#F4DFC8]',
  },
];

export default function ChannelManagerPage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <PortfolioHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Vertical 02 — Channel Manager & PMS"
          title="Calm, Structured Software for Hospitality Hosts."
          subtitle="Manage onboarding, sleeping arrangements, media curation, pricing controls, and co-host operations in one unified workspace."
          imageSrc="/images/portfolio-hills-cabin.jpg"
          imageAlt="Modern hillside retreat managed with Experience Stays"
          primaryCta={{ label: 'Start Host Onboarding', href: '/become-a-host' }}
          secondaryCta={{ label: 'Open Host Workspace', href: '/hosting/listings' }}
        />

        {/* Capabilities Grid */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
                Built for Solo Owners &amp; Multi-Stay Operators
              </h2>
            </Reveal>

            <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {CAPABILITIES.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <Reveal key={cap.title} delayMs={idx * 70}>
                    <div
                      className={`h-full min-h-[170px] sm:min-h-0 rounded-2xl sm:rounded-3xl border p-4 sm:p-6 flex flex-col justify-between ${cap.tint}`}
                    >
                      <div>
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center shadow-sm">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#1A1A1A]" />
                        </div>
                        <h3 className="mt-3 sm:mt-5 text-sm sm:text-lg font-bold text-[#1A1A1A] leading-snug">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-[#484848] leading-relaxed line-clamp-4 sm:line-clamp-none">
                        {cap.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Technology Showcase with Real MP4 Previews */}
        <TechnologySection />

        {/* Closing Host CTA */}
        <section className="py-20 bg-[#FAF7F2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                Bring Your Property Into the Experience Stays Suite
              </h2>
              <p className="mt-4 text-base text-[#5E5E5E] max-w-2xl mx-auto">
                Begin a guided listing draft in minutes or manage your existing
                approved properties in the Hosting Workspace.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/become-a-host"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41] transition-colors touch-target"
                >
                  <span>Start Listing Wizard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/hosting/listings"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#DDD4C4] text-[#1A1A1A] text-sm font-semibold hover:border-[#1A1A1A] transition-colors touch-target"
                >
                  <span>Go to Host Listings</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  );
}
