import React from 'react';
import Link from 'next/link';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { ArrowRight, UserCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center text-center">
        {/* Maintenance Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>Site under mantaination of Girish Goswami</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
          About Experience Stays
        </h1>

        <p className="mt-4 text-base sm:text-lg text-neutral-600 max-w-2xl leading-relaxed">
          Experience Stays is a curated hospitality and accommodation platform designed to connect discerning travelers with verified, high-quality stays across India.
        </p>

        {/* Lead Developer Card */}
        <div className="mt-12 p-8 rounded-2xl border border-neutral-200 bg-neutral-50/60 max-w-xl w-full text-left">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xl shadow-md">
              GG
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-900">Girish Goswami</h2>
              <p className="text-sm text-neutral-500">Sole Lead Developer &amp; System Architect</p>
            </div>
          </div>

          <div className="mt-6 border-t border-neutral-200 pt-6 text-sm text-neutral-600 space-y-3">
            <p>
              <strong>Mission:</strong> Building India&apos;s most reliable, secure, and beautiful multi-vertical rental and stays ecosystem.
            </p>
            <p>
              <strong>Status:</strong> Currently in active Phase 2 development. All listing applications are actively screened and curated for excellence.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/become-a-host"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-neutral-900 text-white font-semibold text-sm hover:bg-black transition-all hover:scale-105"
          >
            <span>Apply For Host Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
