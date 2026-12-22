'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, MapPin } from 'lucide-react';
import { BRAND_CONTACT } from './portfolio-data';

const FOOTER_GROUPS = [
  {
    id: 'ecosystem',
    title: 'Ecosystem',
    titleColor: 'text-[#E00B41]',
    colSpan: 'md:col-span-3',
    links: [
      { href: '/short-term-stays', label: 'Short-Term Stays' },
      { href: '/channel-manager', label: 'Channel Manager & PMS' },
      { href: '/long-term-rentals', label: 'Long-Term Rentals' },
      { href: '/portfolio', label: 'Property Portfolio' },
    ],
  },
  {
    id: 'company',
    title: 'Company',
    titleColor: 'text-[#A94708]',
    colSpan: 'md:col-span-2',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Partnerships' },
      { href: '/explore', label: 'Live Marketplace' },
      { href: '/become-a-host', label: 'Become a Host' },
    ],
  },
  {
    id: 'legal',
    title: 'Platform & Legal',
    titleColor: 'text-[#1A1A1A]',
    colSpan: 'md:col-span-3',
    links: [
      { href: '/hosting/listings', label: 'Host Workspace' },
      { href: '/admin/login', label: 'Admin Portal' },
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms-and-conditions', label: 'Terms & Conditions' },
      { href: '/deletion-guide', label: 'Account Deletion Guide' },
    ],
  },
] as const;

export const PortfolioFooter: React.FC = () => {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const toggleGroup = (id: string) => {
    setOpenGroup((prev) => (prev === id ? null : id));
  };

  return (
    <footer className="relative w-full shrink-0 overflow-hidden border-t border-[#E6DEC8] text-[#1A1A1A]">
      <Image
        src="/images/portfolio-cozy-studio.jpg"
        alt="Cozy sunlit boutique studio apartment interior"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/20 via-transparent to-[#FAF7F2]/25"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:py-16">
        <div className="rounded-3xl bg-white/45 backdrop-blur-sm border border-white/60 p-5 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pb-6 md:pb-10 border-b border-[#E6DEC8]">
            {/* Brand Summary */}
            <div className="md:col-span-4 space-y-3 sm:space-y-4">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/assets/full-logo.png"
                  alt="Experience Stays"
                  width={280}
                  height={72}
                  className="h-14 sm:h-16 w-auto object-contain mix-blend-multiply"
                />
              </Link>
              <p className="text-xs sm:text-sm text-[#3A3530] max-w-sm leading-relaxed font-medium">
                Multi-vertical hospitality and property technology platform for curated
                short-term stays, host management, and long-term living.
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E554B]">
                <MapPin className="w-3.5 h-3.5 text-[#E00B41] shrink-0" />
                <span>{BRAND_CONTACT.location}</span>
              </p>
            </div>

            {/* Mobile Collapsible Dropdowns (< md) */}
            <div className="md:hidden divide-y divide-[#E6DEC8] border-t border-[#E6DEC8] pt-2">
              {FOOTER_GROUPS.map((group) => {
                const isOpen = openGroup === group.id;
                return (
                  <div key={group.id}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isOpen}
                      className="w-full py-3 flex items-center justify-between text-left touch-target"
                    >
                      <span
                        className={`text-xs font-bold uppercase tracking-[0.16em] ${group.titleColor}`}
                      >
                        {group.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5E5E5E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="pb-3 space-y-2 text-sm font-medium text-[#2A2622]">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="block py-1 hover:text-[#FF385C] transition-colors"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Open Columns (>= md) */}
            {FOOTER_GROUPS.map((group) => (
              <div key={group.id} className={`hidden md:block ${group.colSpan} space-y-3`}>
                <h3
                  className={`text-xs font-bold uppercase tracking-[0.18em] ${group.titleColor}`}
                >
                  {group.title}
                </h3>
                <ul className="space-y-2.5 text-sm font-medium text-[#2A2622]">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-[#FF385C] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-5 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-xs font-medium text-[#48423B] text-center sm:text-left">
            <p>Experience Stays &copy; {new Date().getFullYear()}. All rights reserved.</p>
            <p>
              {BRAND_CONTACT.email} &bull; {BRAND_CONTACT.phone}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
