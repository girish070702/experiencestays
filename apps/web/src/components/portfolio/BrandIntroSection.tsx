import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export const BrandIntroSection: React.FC = () => {
  return (
    <section
      id="introduction"
      className="py-20 sm:py-28 bg-[#FAF7F2] border-b border-[#EDE6DA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Overlapping Dual-Image Editorial Composition */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative pb-10 sm:pb-12">
              <div className="es-image-clip relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="/images/portfolio-intro.jpg"
                  alt="Sunlit luxury boutique homestay interior at Experience Stays"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="hidden sm:block absolute -bottom-2 -right-4 w-56 aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#FAF7F2] shadow-2xl">
                <Image
                  src="/images/portfolio-bedroom.jpg"
                  alt="Serene boutique suite bedroom"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>

              <div className="hidden sm:flex items-center justify-center absolute -top-4 -left-4 w-16 h-16 rounded-full bg-white border border-[#E6DEC8] shadow-lg p-1">
                <Image
                  src="/assets/circle-logo.png"
                  alt="Experience Stays Official Emblem"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tight leading-[1.12]">
              One Platform.
              <span className="block text-[#1A1A1A] mt-1">
                Endless Possibilities.
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#484848] leading-relaxed">
              Experience Stays brings together India&apos;s most thoughtful private
              stays, structured property management, and verified residential
              living—designed with warmth, clarity, and hospitality craft.
            </p>
            <p className="mt-4 text-base text-[#5E5E5E] leading-relaxed">
              Rooted in Jaipur and built for travelers, property owners, and
              modern hosts across the country, every stay is personally reviewed
              before welcoming guests.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-[#E6DEC8]">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-semibold hover:opacity-95 transition-opacity touch-target"
              >
                <span>Our Story &amp; Vision</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#DDD4C4] text-sm font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors touch-target"
              >
                <span>Browse Live Marketplace</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
