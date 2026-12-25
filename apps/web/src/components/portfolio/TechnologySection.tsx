'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TECH_SHOWCASES } from './portfolio-data';
import { Reveal } from './Reveal';

export const TechnologySection: React.FC = () => {
  const [activeId, setActiveId] = useState(TECH_SHOWCASES[0]?.id ?? 'onboarding');
  const current =
    TECH_SHOWCASES.find((item) => item.id === activeId) ?? TECH_SHOWCASES[0];

  if (!current) return null;

  return (
    <section
      id="technology"
      className="py-20 sm:py-28 bg-[#F3F8F4] border-b border-[#D3E6D7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
              Purpose-Built Software for Modern Hospitality
            </h2>
          </div>

          <Link
            href="/channel-manager"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#B8D4BE] text-sm font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors self-start md:self-auto touch-target"
          >
            <span>Explore Channel Manager</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div
          role="tablist"
          aria-label="Platform technology modules"
          className="mt-9 grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5 sm:gap-2.5"
        >
          {TECH_SHOWCASES.map((tab) => {
            const active = tab.id === current.id;
            const mobileLabel =
              tab.id === 'onboarding'
                ? 'Onboarding'
                : tab.id === 'host-pms'
                  ? 'Host Suite'
                  : 'Governance';
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`px-2 py-2.5 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold text-center transition-all touch-target ${
                  active
                    ? 'bg-[#1A1A1A] text-white shadow-sm'
                    : 'bg-white text-neutral-700 border border-[#D3E6D7] hover:border-[#1A1A1A]'
                }`}
              >
                <span className="sm:hidden">{mobileLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#D3E6D7] bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] tracking-tight">
              {current.headline}
            </h3>
            <p className="text-base text-[#5E5E5E] leading-relaxed">
              {current.summary}
            </p>
            <ul className="space-y-3 pt-2">
              {current.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#1A1A1A]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF385C] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41] transition-colors touch-target"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#FAF7F2] shadow-md aspect-[4/3] flex items-center justify-center">
              {current.videoSrc && (
                <video
                  key={current.videoSrc}
                  src={current.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={current.label}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
