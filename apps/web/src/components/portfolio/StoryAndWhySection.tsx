import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WHY_PILLARS, BRAND_CONTACT } from './portfolio-data';
import { Reveal } from './Reveal';

const PILLAR_TINTS = [
  'bg-[#FFF5F6] border-[#FCD9DF]',
  'bg-[#F3F8F4] border-[#D3E6D7]',
  'bg-[#FDF4EC] border-[#F4DFC8]',
  'bg-[#F3F8F4] border-[#D3E6D7]',
];

export const StoryAndWhySection: React.FC = () => {
  return (
    <>
      {/* 05. Why Experience Stays (Light Pastel Grid) */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
              Hospitality Warmth Backed by Real Safeguards
            </h2>
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {WHY_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delayMs={index * 70}>
                <div
                  className={`h-full min-h-[175px] sm:min-h-0 rounded-2xl sm:rounded-3xl border p-4 sm:p-7 flex flex-col justify-between hover:shadow-md transition-shadow ${
                    PILLAR_TINTS[index % PILLAR_TINTS.length]
                  }`}
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white text-[#1A1A1A] text-[10px] sm:text-xs font-semibold shadow-sm">
                      {pillar.tag}
                    </span>
                    <h3 className="mt-3 sm:mt-5 text-sm sm:text-lg font-bold text-[#1A1A1A] leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-[#484848] leading-relaxed line-clamp-4 sm:line-clamp-none">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Brand Storytelling Split Section */}
      <section
        id="story"
        className="py-20 sm:py-28 bg-[#FDF4EC] border-y border-[#F3D7C3]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tight leading-tight">
                Crafted in Jaipur.
                <span className="block text-[#A94708] font-normal mt-1">
                  Built for Trustworthy Hospitality.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#484848] leading-relaxed">
                Experience Stays was created to replace fragmented, uncertain
                rentals with a curated ecosystem where every stay feels intentional
                and every host operates with modern clarity.
              </p>
              <p className="text-base text-[#5E5E5E] leading-relaxed">
                Engineered by {BRAND_CONTACT.leadArchitect}, the platform unites
                hospitality sensibility with disciplined identity verification,
                image moderation, and transparent pricing.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-semibold hover:opacity-95 transition-opacity touch-target"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/portfolio-heritage-arch.jpg"
                    alt="Sunlit Indian heritage haveli veranda"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg mt-8">
                  <Image
                    src="/images/portfolio-courtyard-dining.jpg"
                    alt="Al-fresco courtyard breakfast experience"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
