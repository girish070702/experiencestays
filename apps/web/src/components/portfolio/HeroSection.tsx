'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronDown, Building2 } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => setOffsetY(Math.min(window.scrollY * 0.2, 110));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      aria-label="Experience Stays Hero"
      className="relative min-h-[94vh] sm:min-h-screen w-full overflow-hidden flex items-end bg-[#2A1E17]"
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offsetY}px, 0) scale(1.06)` }}
      >
        <Image
          src="/images/portfolio-hero.jpg"
          alt="Experience Stays luxury heritage private villa courtyard at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Warm Golden-Hour Espresso Scrim (zero blue tint) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E140F]/85 via-[#1E140F]/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E140F]/65 via-[#1E140F]/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pb-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold text-white tracking-tight leading-[1.06]">
            More Than a Stay.
            <span className="block mt-2 text-[#FFE4E6] font-light">
              A Better Way to Experience Living.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Discover verified private villas, boutique homestays, modern property
            technology, and future-ready residential living across India.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FF385C] text-white font-semibold text-sm sm:text-base hover:bg-[#E00B41] transition-all shadow-lg touch-target"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/become-a-host"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#1A1A1A] font-semibold text-sm sm:text-base hover:bg-[#FAF7F2] transition-all shadow-md touch-target"
            >
              <Building2 className="w-4 h-4 text-[#A94708]" />
              <span>Partner as a Host</span>
            </Link>
          </div>
        </div>

        <a
          href="#introduction"
          className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/85 hover:text-white mt-12 transition-colors"
        >
          <span>Scroll to discover</span>
          <ChevronDown className="w-4 h-4 es-scroll-cue" />
        </a>
      </div>
    </section>
  );
};
