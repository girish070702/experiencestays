import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Home, ShieldCheck } from 'lucide-react';
import '../../styles/portfolio.css';
import { PortfolioHeader } from '../../components/portfolio/PortfolioHeader';
import { PortfolioFooter } from '../../components/portfolio/PortfolioFooter';
import { PageHero } from '../../components/portfolio/PageHero';
import { Reveal } from '../../components/portfolio/Reveal';

export const metadata: Metadata = {
  title: 'Long-Term Rentals — Experience Stays',
  description:
    'Discover Experience Stays verified residential living and extended stay ecosystem built on owner and tenant accountability.',
};

const OWNER_BENEFITS = [
  'Verified resident identity and KYC onboarding foundations',
  'Structured property & residential address verification checks',
  'Unified portfolio visibility alongside your short-stay assets',
  'Transparent fee and agreement readiness',
];

const TENANT_BENEFITS = [
  'Verified homes inspected for accurate photography & safety disclosures',
  'Clear property specifications—rooms, beds, amenities & location',
  'Direct, accountable communication with verified owners & co-hosts',
  'Designed for 11-month+ residential living standards',
];

export default function LongTermRentalsPage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <PortfolioHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Vertical 03 — Long-Term Rentals"
          title="Thoughtful Residential Living, Built on Verified Trust."
          subtitle="Extending Experience Stays beyond short getaways into dependable 11-month+ residential living for homeowners and residents."
          imageSrc="/images/portfolio-apartment.jpg"
          imageAlt="Sunlit modern urban apartment for long-term living"
          primaryCta={{ label: 'Partner With Us', href: '/contact' }}
          secondaryCta={{ label: 'List Your Property', href: '/become-a-host' }}
        />

        {/* Editorial Intro */}
        <section className="py-20 sm:py-24 bg-[#FDF4EC] border-b border-[#F4DFC8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
                From Weekend Escapes to Everyday Homes
              </h2>
              <p className="text-base sm:text-lg text-[#484848] leading-relaxed">
                Our long-term rental vertical builds directly on Experience
                Stays&apos; existing KYC, residential address verification, and
                property moderation workflows—bringing hospitality-grade trust to
                extended residential living.
              </p>
              <p className="text-base text-[#5E5E5E] leading-relaxed">
                Whether you own a modern metro apartment or a serene family
                residence, manage your property standards from one ecosystem.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="/images/portfolio-intro.jpg"
                  alt="Warm sunlit living space"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Owner & Tenant Benefits Split */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="rounded-3xl bg-[#F3F8F4] border border-[#D3E6D7] p-8 sm:p-10">
              <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] text-white flex items-center justify-center">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#1A1A1A]">
                For Homeowners &amp; Landlords
              </h3>
              <ul className="mt-6 space-y-3.5">
                {OWNER_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#222222]">
                    <CheckCircle2 className="w-5 h-5 text-[#1A1A1A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delayMs={90} className="rounded-3xl bg-[#F3F8F4] border border-[#D3E6D7] p-8 sm:p-10">
              <div className="w-12 h-12 rounded-2xl bg-[#008A05] text-white flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#1A1A1A]">
                For Residents &amp; Tenants
              </h3>
              <ul className="mt-6 space-y-3.5">
                {TENANT_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#222222]">
                    <CheckCircle2 className="w-5 h-5 text-[#008A05] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
            <div className="rounded-3xl bg-[#1A1A1A] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  Interested in Long-Term Residential Partnerships?
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/80">
                  Connect with our Jaipur operations team or start onboarding your property.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41] transition-colors shrink-0 touch-target"
              >
                <span>Get in Touch</span>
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
