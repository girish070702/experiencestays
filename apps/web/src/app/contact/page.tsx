import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Home, HeartHandshake } from 'lucide-react';
import '../../styles/portfolio.css';
import { PortfolioHeader } from '../../components/portfolio/PortfolioHeader';
import { PortfolioFooter } from '../../components/portfolio/PortfolioFooter';
import { ContactEnquiryForm } from '../../components/portfolio/ContactEnquiryForm';
import { ContactInfoPanel } from '../../components/portfolio/ContactInfoPanel';
import { Reveal } from '../../components/portfolio/Reveal';

export const metadata: Metadata = {
  title: 'Contact & Partnerships — Experience Stays',
  description:
    'Connect with Experience Stays in Jaipur for property partnerships, host onboarding support, and stay enquiries.',
};

const QUICK_ACTIONS = [
  { href: '/explore', label: 'Book a Stay', mobileLabel: 'Book a Stay', Icon: BedDouble },
  {
    href: '/become-a-host',
    label: 'List Your Property',
    mobileLabel: 'List Property',
    Icon: Home,
  },
  {
    href: '#send-message',
    label: 'Partner With Us',
    mobileLabel: 'Partner',
    Icon: HeartHandshake,
  },
] as const;

export default function ContactPage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1A1A]">
      <PortfolioHeader solid />

      <main className="flex-1">
        {/* Warm Blended Editorial Hero */}
        <section className="relative overflow-hidden bg-[#FAF7F2] pt-10 pb-24 sm:pt-16 sm:pb-32">
          <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] pointer-events-none">
            <Image
              src="/images/portfolio-courtyard-dining.jpg"
              alt="Sunlit terrace and hospitality seating"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="object-cover object-center opacity-70 lg:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/45 via-45% to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent via-25% to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#1A1A1A] tracking-tight leading-[1.08]">
                Let&apos;s Create Better Stay Experiences Together
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#484848] max-w-xl leading-relaxed">
                Whether you&apos;re a traveler, property owner, host or business
                partner — we&apos;re here to help you get the most from Experience Stays.
              </p>

              <div className="mt-7 grid grid-cols-3 sm:flex sm:flex-wrap gap-2 sm:gap-3">
                {QUICK_ACTIONS.map(({ href, label, mobileLabel, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    className="inline-flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-2.5 py-2.5 sm:px-5 sm:py-3 rounded-2xl sm:rounded-full bg-white/95 border border-[#E6DEC8] text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:border-[#1E3A24] transition-colors shadow-sm text-center touch-target"
                  >
                    <Icon className="w-4 h-4 text-[#1E3A24] shrink-0" />
                    <span className="sm:hidden">{mobileLabel}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Overlapping Main Contact & Info Card */}
        <section id="send-message" className="relative z-20 -mt-14 sm:-mt-20 pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="rounded-3xl bg-[#FBF9F5]/95 backdrop-blur-md border border-[#E6DEC8] shadow-xl p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                  Send Us a Message
                </h2>
                <p className="mt-1.5 text-sm text-[#5E5E5E] mb-6">
                  Have a question, proposal or need assistance? Fill out the form
                  and our team will get back to you shortly.
                </p>
                <ContactEnquiryForm />
              </div>

              <div className="lg:col-span-5">
                <ContactInfoPanel />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <PortfolioFooter />
    </div>
  );
}
