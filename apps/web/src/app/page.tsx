import React from 'react';
import Link from 'next/link';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Sparkles, ArrowRight, Home as HomeIcon, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        {/* Maintenance Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-medium mb-8 animate-fade-in shadow-sm">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>Site under mantaination of Girish Goswami</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-neutral-900 tracking-tight max-w-4xl leading-tight">
          Experience Stays <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600">
            Unforgettable Hospitality &amp; Rentals
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-neutral-600 max-w-2xl leading-relaxed">
          Discover verified premium short-stays, heritage villas, and boutique retreats. 
          Are you a property owner? List your property with us today.
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/explore"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-900 text-white font-semibold text-base hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2 touch-target"
          >
            <span>Explore More</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            href="/about"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-neutral-300 text-neutral-700 font-semibold text-base hover:bg-neutral-50 transition-colors flex items-center justify-center touch-target"
          >
            Learn More
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full text-left">
          <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50 hover:bg-white hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
              <HomeIcon className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">Seamless Host Onboarding</h2>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Step-by-step guided onboarding wizard to list your villa, apartment, or retreat with photos and pricing.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50 hover:bg-white hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">Verified Quality Standards</h2>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Every property listing query is personally verified and approved by the Super Admin before publication.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50 hover:bg-white hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">Transparent Pricing</h2>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Instant payout tracking, weekend pricing adjustments, and full compliance with Indian regulatory standards.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
