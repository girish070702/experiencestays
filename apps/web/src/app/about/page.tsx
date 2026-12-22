import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, Compass, HeartHandshake } from 'lucide-react';
import '../../styles/portfolio.css';
import { PortfolioHeader } from '../../components/portfolio/PortfolioHeader';
import { PortfolioFooter } from '../../components/portfolio/PortfolioFooter';
import { PageHero } from '../../components/portfolio/PageHero';
import { Reveal } from '../../components/portfolio/Reveal';
import { BRAND_CONTACT } from '../../components/portfolio/portfolio-data';
import MetroHero from '../../components/ui/scroll-locked-video-hero';

export const metadata: Metadata = {
  title: 'About Us — Experience Stays',
  description:
    'Discover the story, mission, vision, and hospitality philosophy behind Experience Stays.',
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Verified Integrity',
    desc: 'Every property and host profile undergoes structured screening before going live.',
    tint: 'bg-[#FFF5F6] border-[#FCD9DF]',
  },
  {
    icon: Sparkles,
    title: 'Design-Led Comfort',
    desc: 'We curate homes and villas that celebrate architecture, warmth, and local character.',
    tint: 'bg-[#FDF4EC] border-[#F4DFC8]',
  },
  {
    icon: Compass,
    title: 'Transparent Operations',
    desc: 'Clear pricing, honest photography, and predictable workflows for guests and hosts.',
    tint: 'bg-[#F3F8F4] border-[#D3E6D7]',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Stewardship',
    desc: 'Technology built to empower homeowners and co-hosts—never replace human hospitality.',
    tint: 'bg-[#F3F8F4] border-[#D3E6D7]',
  },
];

export default function AboutPage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <PortfolioHeader autoHideOnScroll />
      <main className="flex-1">
        <PageHero
          eyebrow="About Experience Stays"
          title="Hospitality Built on Trust, Craft & Calm Technology."
          subtitle="Born in Jaipur, Experience Stays connects discerning travelers, dedicated property owners, and future-ready living into one verified ecosystem."
          imageSrc="/images/portfolio-heritage-arch.jpg"
          imageAlt="Sunlit Indian heritage haveli veranda"
          primaryCta={{ label: 'Explore Stays', href: '/explore' }}
          secondaryCta={{ label: 'Become a Host', href: '/become-a-host' }}
        />

        {/* Who We Are & Our Story */}
        <section className="py-20 sm:py-24 bg-[#FAF7F2] border-b border-[#EDE6DA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
                Reimagining How India Stays, Hosts &amp; Lives
              </h2>
              <p className="text-base sm:text-lg text-[#484848] leading-relaxed">
                Experience Stays began with a simple observation: travelers deserve
                authentic, accurately represented spaces, while homeowners deserve
                software that makes hosting effortless and accountable.
              </p>
              <p className="text-base text-[#5E5E5E] leading-relaxed">
                Today, under the architecture and leadership of{' '}
                <strong className="text-[#1A1A1A]">{BRAND_CONTACT.leadArchitect}</strong>,
                the platform unites curated short-term stays, structured host
                management, and an expanding roadmap for verified long-term rentals.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/portfolio-intro.jpg"
                    alt="Boutique homestay interior"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg mt-8">
                  <Image
                    src="/images/portfolio-courtyard-dining.jpg"
                    alt="Boutique villa courtyard dining"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <MetroHero
          title="WHERE INDIA STAYS"
          tagline="Every stay, thoughtfully verified."
          scrollHint="SCROLL"
          signature={false}
          scrubDistance={4200}
        />

        {/* Mission, Vision & Philosophy */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal className="rounded-3xl bg-[#FFF5F6] border border-[#FCD9DF] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E00B41]">
                Our Mission
              </p>
              <h3 className="mt-3 text-2xl font-bold text-[#1A1A1A]">
                Reliable, Verified Stays
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#484848] leading-relaxed">
                Build India&apos;s most reliable, secure, and thoughtful
                multi-vertical rental and stays ecosystem—where quality is
                verified before publication.
              </p>
            </Reveal>

            <Reveal delayMs={80} className="rounded-3xl bg-[#F3F8F4] border border-[#D3E6D7] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A1A1A]">
                Our Vision
              </p>
              <h3 className="mt-3 text-2xl font-bold text-[#1A1A1A]">
                One Connected Standard
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#484848] leading-relaxed">
                Unite short-term getaways, channel &amp; property management, and
                long-term residential living under one trusted brand experience.
              </p>
            </Reveal>

            <Reveal delayMs={160} className="rounded-3xl bg-[#FDF4EC] border border-[#F4DFC8] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A94708]">
                Our Philosophy &amp; Approach
              </p>
              <h3 className="mt-3 text-2xl font-bold text-[#1A1A1A]">
                Human Warmth First
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#484848] leading-relaxed">
                Software should remove friction—from KYC and photo moderation to
                pricing and payouts—so hosts can focus on memorable hospitality.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Brand Values */}
        <section className="py-20 sm:py-24 bg-[#FAF7F2] border-t border-[#EDE6DA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                Values That Guide Every Listing
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {VALUES.map((val, i) => {
                const Icon = val.icon;
                return (
                  <Reveal key={val.title} delayMs={i * 70}>
                    <div
                      className={`h-full min-h-[170px] sm:min-h-0 rounded-2xl sm:rounded-3xl border p-4 sm:p-6 flex flex-col justify-between ${val.tint}`}
                    >
                      <div>
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center shadow-sm">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#1A1A1A]" />
                        </div>
                        <h3 className="mt-3 sm:mt-5 text-sm sm:text-lg font-bold text-[#1A1A1A] leading-snug">
                          {val.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-[#484848] leading-relaxed line-clamp-4 sm:line-clamp-none">
                        {val.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-14 rounded-3xl bg-[#1A1A1A] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  Ready to Experience or Host With Us?
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/80">
                  Explore curated stays or start your guided host onboarding today.
                </p>
              </div>
              <Link
                href="/become-a-host"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF385C] text-white font-semibold text-sm hover:bg-[#E00B41] transition-colors shrink-0 touch-target"
              >
                <span>Apply as a Host</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  );
}
