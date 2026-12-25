import React from 'react';
import type { Metadata } from 'next';
import '../styles/portfolio.css';
import { PortfolioHeader } from '../components/portfolio/PortfolioHeader';
import { HeroSection } from '../components/portfolio/HeroSection';
import { BrandIntroSection } from '../components/portfolio/BrandIntroSection';
import { EcosystemSection } from '../components/portfolio/EcosystemSection';
import { ArrivalPalaceScroll } from '../components/ui/arrival-palace-scroll';
import { PropertyPortfolioSection } from '../components/portfolio/PropertyPortfolioSection';
import { StoryAndWhySection } from '../components/portfolio/StoryAndWhySection';
import { TechnologySection } from '../components/portfolio/TechnologySection';
import { StatementAndContactSection } from '../components/portfolio/StatementAndContactSection';
import { PortfolioFooter } from '../components/portfolio/PortfolioFooter';

export const metadata: Metadata = {
  title: 'Experience Stays — Curated Stays, Host Management & Living',
  description:
    'Discover a smarter world of verified short-stays, property management, and long-term living across India with Experience Stays.',
};

export default function HomePage() {
  return (
    <div className="es-portfolio-root min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <PortfolioHeader />
      <main className="flex-1">
        <HeroSection />
        <BrandIntroSection />
        <EcosystemSection />
        <ArrivalPalaceScroll />
        <PropertyPortfolioSection />
        <StoryAndWhySection />
        <TechnologySection />
        <StatementAndContactSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}
