'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Copy, Check, ExternalLink, ArrowRight } from 'lucide-react';
import { BRAND_CONTACT } from './portfolio-data';

export const ContactInfoPanel: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (key: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white border border-[#EDE6DA] divide-y divide-[#F0E9DC] shadow-sm">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E6DEC8] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-[#1E3A24]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#717171]">Call Us</p>
              <a
                href={`tel:${BRAND_CONTACT.phone.replace(/\s+/g, '')}`}
                className="text-sm font-bold text-[#1A1A1A] hover:text-[#E00B41] transition-colors"
              >
                {BRAND_CONTACT.phone}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('phone', BRAND_CONTACT.phone)}
            aria-label="Copy phone number"
            className="p-2 rounded-lg text-[#717171] hover:text-[#1A1A1A] hover:bg-[#FAF7F2] transition-colors touch-target"
          >
            {copiedKey === 'phone' ? (
              <Check className="w-4 h-4 text-[#008A05]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E6DEC8] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-[#1E3A24]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#717171]">Email Us</p>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="text-sm font-bold text-[#1A1A1A] hover:text-[#E00B41] transition-colors break-all"
              >
                {BRAND_CONTACT.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('email', BRAND_CONTACT.email)}
            aria-label="Copy email address"
            className="p-2 rounded-lg text-[#717171] hover:text-[#1A1A1A] hover:bg-[#FAF7F2] transition-colors touch-target"
          >
            {copiedKey === 'email' ? (
              <Check className="w-4 h-4 text-[#008A05]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E6DEC8] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#1E3A24]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#717171]">Our Location</p>
              <p className="text-sm font-bold text-[#1A1A1A]">{BRAND_CONTACT.location}</p>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Jaipur,Rajasthan,India"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Jaipur on Google Maps"
            className="p-2 rounded-lg text-[#717171] hover:text-[#1A1A1A] hover:bg-[#FAF7F2] transition-colors touch-target"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* List Your Property Promo Card */}
      <div className="relative rounded-2xl overflow-hidden border border-[#E6DEC8] shadow-sm min-h-[188px] flex items-end">
        <Image
          src="/images/portfolio-pool-villa.jpg"
          alt="List your property with Experience Stays"
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/95 via-[#FAF7F2]/55 via-55% to-transparent"
        />
        <div className="relative z-10 p-6 max-w-xs">
          <h3 className="text-xl font-bold text-[#1A1A1A] leading-snug">
            List Your Property with Experience Stays
          </h3>
          <p className="mt-1.5 text-xs text-[#484848] leading-relaxed">
            Reach more guests, simplify management, and grow your earnings.
          </p>
          <Link
            href="/become-a-host"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E3A24] text-white text-xs font-semibold hover:bg-[#152B1A] transition-colors"
          >
            <span>List Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
