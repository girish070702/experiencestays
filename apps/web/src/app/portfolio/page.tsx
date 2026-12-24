import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import '../../styles/portfolio.css';
import { PortfolioHeader } from '../../components/portfolio/PortfolioHeader';
import { PortfolioFooter } from '../../components/portfolio/PortfolioFooter';
import { PageHero } from '../../components/portfolio/PageHero';
import { PropertyPortfolioSection } from '../../components/portfolio/PropertyPortfolioSection';
import { Reveal } from '../../components/portfolio/Reveal';

export const metadata: Metadata = {
  title: 'Our Portfolio & Properties — Experience Stays',
  description:
    'Browse the Experience Stays editorial hospitality portfolio—curated villas, heritage homes, boutique suites, and retreats across India.',
};

const PUZZLE_PIECES = [
  {
    src: '/images/portfolio-modern-flat.jpg',
    title: 'Modern 2BHK Flats',
    caption: 'Sunlit open-plan living rooms & breezy balconies',
    span: 'col-span-2 row-span-2 md:col-span-3 md:row-span-2',
  },
  {
    src: '/images/portfolio-loft-studio.jpg',
    title: 'Boutique Loft Studios',
    caption: 'Warm wood interiors with compact kitchenettes',
    span: 'col-span-1 row-span-2 md:col-span-2 md:row-span-1',
  },
  {
    src: '/images/portfolio-short-stay-suite.jpg',
    title: 'Short-Stay Suites',
    caption: 'Serviced bedrooms for 1–30 night escapes',
    span: 'col-span-1 row-span-1 md:col-span-1 md:row-span-2',
  },
  {
    src: '/images/portfolio-apartment.jpg',
    title: 'Urban Apartments',
    caption: 'Contemporary metro residences with workspace',
    span: 'col-span-1 row-span-1 md:col-span-2 md:row-span-1',
  },
  {
    src: '/images/portfolio-pool-villa.jpg',
    title: 'Private Pool Villas',
    caption: 'Sunlit infinity decks & courtyard lounges',
    span: 'col-span-2 row-span-1 md:col-span-2 md:row-span-2',
  },
  {
    src: '/images/portfolio-cozy-studio.jpg',
    title: 'Cozy Studio Nooks',
    caption: 'Intimate warm-lit spaces for solo & couple stays',
    span: 'col-span-1 row-span-1 md:col-span-2 md:row-span-1',
  },
  {
    src: '/images/portfolio-bedroom.jpg',
    title: 'Boutique Bedrooms',
    caption: 'Crisp natural linens & serene mornings',
    span: 'col-span-1 row-span-2 md:col-span-2 md:row-span-1',
  },
  {
    src: '/images/portfolio-hills-cabin.jpg',
    title: 'Hillside Retreats',
    caption: 'Glass-and-stone cabins over misty valleys',
    span: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1',
  },
  {
    src: '/images/portfolio-intro.jpg',
    title: 'Sunlit Homestays',
    caption: 'Warm teak & handcrafted hospitality interiors',
    span: 'col-span-2 row-span-1 md:col-span-3 md:row-span-1',
  },
];

export default function PortfolioPage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <PortfolioHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Our Portfolio"
          title="Spaces Chosen for Character, Light & Hospitality."
          subtitle="Explore our visual collection of architectural styles alongside live, Super-Admin-approved properties across India."
          imageSrc="/images/portfolio-hero.jpg"
          imageAlt="Experience Stays heritage courtyard villa"
          primaryCta={{ label: 'Open Live Explore', href: '/explore' }}
          secondaryCta={{ label: 'Submit Your Property', href: '/become-a-host' }}
        />

        {/* Interlocking 9-Piece Puzzle Lookbook */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
                A Visual Tour of Experience Stays Spaces
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-6 grid-flow-dense auto-rows-[135px] sm:auto-rows-[175px] lg:auto-rows-[205px] gap-2.5 sm:gap-3">
              {PUZZLE_PIECES.map((item, i) => (
                <Reveal key={item.title} delayMs={i * 45} className={item.span}>
                  <div className="group relative h-full w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-neutral-200/70">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E140F]/80 via-[#1E140F]/15 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold leading-tight">
                        {item.title}
                      </h3>
                      <p className="hidden sm:block text-xs text-white/85 mt-0.5 line-clamp-1">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Live Approved Properties from Existing Public API */}
        <PropertyPortfolioSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}
