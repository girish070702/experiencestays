'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

interface ShowcaseProperty {
  id: string;
  title: string;
  location: string;
  host: string;
  price: string;
  rating: string;
  image: string;
}

const SHOWCASE_PROPERTIES: ShowcaseProperty[] = [
  {
    id: 'prop-1',
    title: 'Lake Pichola Luxury Villa',
    location: 'Udaipur, Rajasthan',
    host: 'Hosted by Priya • Superhost',
    price: '₹24,500 / night',
    rating: '4.98',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-2',
    title: 'The Glass Courtyard Haveli',
    location: 'Jaipur, Rajasthan',
    host: 'Hosted by Vikram • Superhost',
    price: '₹19,000 / night',
    rating: '4.96',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-3',
    title: 'Whispering Pines Alpine Chalet',
    location: 'Manali, Himachal Pradesh',
    host: 'Hosted by Aakash • Superhost',
    price: '₹16,500 / night',
    rating: '4.95',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-4',
    title: 'Oceanfront Sunset Sanctuary',
    location: 'Candolim, Goa',
    host: 'Hosted by Maria • Superhost',
    price: '₹28,000 / night',
    rating: '4.99',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-5',
    title: 'Colonial Tea Estate Bungalow',
    location: 'Munnar, Kerala',
    host: 'Hosted by George • Superhost',
    price: '₹18,200 / night',
    rating: '4.97',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
];

type AnimationState =
  | 'CARD_VIEW'
  | 'EXPANDING'
  | 'SHOWCASE_EXPANDED'
  | 'COLLAPSING'
  | 'TRANSITION_NEXT';

export const BecomeAHostHeroShowcase: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animState, setAnimState] = useState<AnimationState>('CARD_VIEW');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 1. Preload all showcase images on initial mount to prevent blank frames
  useEffect(() => {
    if (typeof window !== 'undefined') {
      SHOWCASE_PROPERTIES.forEach((prop) => {
        const img = new window.Image();
        img.src = prop.image;
      });
    }
  }, []);

  // 2. Continuous 5-phase animation loop with precise timings
  useEffect(() => {
    let timeoutMs = 1500;

    switch (animState) {
      case 'CARD_VIEW':
        // Display initial listing card for 1.5 seconds
        timeoutMs = 1500;
        timerRef.current = setTimeout(() => {
          setAnimState('EXPANDING');
        }, timeoutMs);
        break;

      case 'EXPANDING':
        // Smooth image expansion transition runs for 1.0s
        timeoutMs = 1000;
        timerRef.current = setTimeout(() => {
          setAnimState('SHOWCASE_EXPANDED');
        }, timeoutMs);
        break;

      case 'SHOWCASE_EXPANDED':
        // Display the grand expanded property showcase for 2.0s
        timeoutMs = 2000;
        timerRef.current = setTimeout(() => {
          setAnimState('COLLAPSING');
        }, timeoutMs);
        break;

      case 'COLLAPSING':
        // Smooth return back to smaller listing card layout (0.9s)
        timeoutMs = 900;
        timerRef.current = setTimeout(() => {
          setAnimState('TRANSITION_NEXT');
        }, timeoutMs);
        break;

      case 'TRANSITION_NEXT':
        // Crossfade / subtle blur transition to the next property (0.8s)
        timeoutMs = 800;
        timerRef.current = setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % SHOWCASE_PROPERTIES.length);
          setAnimState('CARD_VIEW');
        }, timeoutMs);
        break;
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [animState]);

  const currentProperty = SHOWCASE_PROPERTIES[currentIndex] ?? SHOWCASE_PROPERTIES[0]!;

  // Visual state flags
  const isExpanded = animState === 'EXPANDING' || animState === 'SHOWCASE_EXPANDED';
  const isTransitioning = animState === 'TRANSITION_NEXT';

  return (
    <div
      className="relative w-full h-full overflow-hidden rounded-3xl flex items-center justify-center p-4 sm:p-6 md:p-8 select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 40%, #f6f2fe 0%, #f0e9fc 60%, #e8ddf8 100%)',
      }}
    >
      {/* Decorative luxury ambience glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-200/20 via-transparent to-rose-100/25 pointer-events-none" />

      {/* Main Animated Card / Showcase Container */}
      <div
        className={`relative transition-all ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col items-center justify-center ${
          isExpanded
            ? 'w-[94%] h-[94%] p-0 shadow-[0_24px_50px_rgba(20,10,40,0.18)] rounded-[26px] duration-1000'
            : 'w-[88%] sm:w-[84%] max-w-[400px] bg-white p-4 sm:p-4.5 shadow-[0_16px_38px_rgba(30,10,60,0.10)] border border-purple-100/70 rounded-3xl duration-900'
        } ${
          isTransitioning
            ? 'opacity-40 scale-[0.97] blur-[4px] duration-500'
            : 'opacity-100 scale-100 blur-0'
        }`}
      >
        {/* Property Image Shell */}
        <div
          className={`relative overflow-hidden transition-all ease-[cubic-bezier(0.16,1,0.3,1)] w-full ${
            isExpanded
              ? 'h-full rounded-[26px] duration-1000'
              : 'aspect-[4/3] rounded-2xl duration-900'
          }`}
        >
          <Image
            src={currentProperty.image}
            alt={currentProperty.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
            className={`object-cover transition-transform ease-out duration-1000 ${
              isExpanded ? 'scale-105' : 'scale-100'
            }`}
            priority
          />

          {/* Luxury subtle gradient scrim in expanded showcase */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 transition-opacity duration-700 pointer-events-none ${
              isExpanded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Elegant pill overlay in Expanded State */}
          <div
            className={`absolute bottom-4 left-4 right-4 flex items-center justify-between text-white transition-all duration-700 pointer-events-none ${
              isExpanded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3'
            }`}
          >
            <div className="backdrop-blur-md bg-black/40 px-3.5 py-1.5 rounded-full border border-white/20 shadow-md">
              <span className="text-xs font-semibold text-white tracking-wide">
                {currentProperty.location}
              </span>
            </div>
            <div className="backdrop-blur-md bg-white/90 text-neutral-900 px-3 py-1.5 rounded-full border border-white/40 shadow-md text-xs font-bold">
              {currentProperty.price}
            </div>
          </div>
        </div>

        {/* Card Text Content (Smoothly slides/fades out upon expansion) */}
        <div
          className={`w-full overflow-hidden transition-all ease-in-out duration-700 ${
            isExpanded
              ? 'max-h-0 opacity-0 -translate-y-2 pt-0 pb-0 pointer-events-none'
              : 'max-h-36 opacity-100 translate-y-0 pt-3 pb-1 px-1'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-sm sm:text-[15px] text-neutral-900 truncate tracking-tight">
              {currentProperty.title}
            </h3>
            <span className="text-[11px] font-bold text-neutral-800 bg-neutral-100 px-2 py-0.5 rounded-md shrink-0">
              ★ {currentProperty.rating}
            </span>
          </div>

          <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
            {currentProperty.host}
          </p>

          <div className="mt-2 pt-2 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-xs text-neutral-400 font-medium">
              {currentProperty.location}
            </span>
            <span className="text-xs font-bold text-rose-600">
              {currentProperty.price}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Indicators for Continuous Infinite Loop */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 pointer-events-none">
        {SHOWCASE_PROPERTIES.map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === currentIndex
                ? 'w-5 bg-rose-500'
                : 'w-1.5 bg-neutral-400/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
