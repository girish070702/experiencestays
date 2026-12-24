'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

const PRIMARY_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/portfolio', label: 'Our Portfolio' },
  { href: '/contact', label: 'Contact' },
];

const VERTICAL_LINKS = [
  {
    href: '/short-term-stays',
    label: 'Short-Term Stays',
    desc: 'Curated villas, heritage homes & retreats (1–30 nights)',
  },
  {
    href: '/channel-manager',
    label: 'Channel Manager',
    desc: 'Host PMS, onboarding & calendar governance',
  },
  {
    href: '/long-term-rentals',
    label: 'Long-Term Rentals',
    desc: 'Verified residential living & extended stays',
  },
];

interface PortfolioHeaderProps {
  solid?: boolean;
  autoHideOnScroll?: boolean;
}

export const PortfolioHeader: React.FC<PortfolioHeaderProps> = ({
  solid = false,
  autoHideOnScroll = false,
}) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [verticalsOpen, setVerticalsOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      if (autoHideOnScroll && !mobileOpen) {
        if (y <= 32) {
          setHidden(false);
        } else if (y > lastY + 6) {
          setHidden(true);
        } else if (y < lastY - 6) {
          setHidden(false);
        }
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [autoHideOnScroll, mobileOpen]);

  const isSolid = solid || scrolled;
  const isVerticalActive = VERTICAL_LINKS.some((v) => pathname === v.href);

  return (
    <header
      className={`${solid ? 'sticky top-0' : 'fixed top-0 inset-x-0'} z-50 transition-all duration-300 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        isSolid
          ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200/80 shadow-sm'
          : 'bg-gradient-to-b from-[#1E140F]/75 via-[#1E140F]/35 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className={`flex items-center gap-2.5 shrink-0 transition-all ${
            isSolid ? '' : 'bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm'
          }`}
        >
          <Image
            src="/assets/full-logo.png"
            alt="Experience Stays"
            width={260}
            height={68}
            className={`h-12 sm:h-14 w-auto object-contain ${isSolid ? 'mix-blend-multiply' : ''}`}
            priority
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {PRIMARY_LINKS.slice(0, 2).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? isSolid
                      ? 'bg-[#FFF1F2] text-[#E00B41] font-semibold'
                      : 'bg-white/20 text-white font-semibold'
                    : isSolid
                      ? 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Ecosystem Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setVerticalsOpen(true)}
            onMouseLeave={() => setVerticalsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setVerticalsOpen((p) => !p)}
              className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                isVerticalActive
                  ? isSolid
                    ? 'bg-[#FFF1F2] text-[#E00B41] font-semibold'
                    : 'bg-white/20 text-white font-semibold'
                  : isSolid
                    ? 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>Ecosystem</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  verticalsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {verticalsOpen && (
              <div className="absolute left-0 top-full pt-2 w-80">
                <div className="rounded-2xl bg-white border border-neutral-200 shadow-xl p-2">
                  {VERTICAL_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setVerticalsOpen(false)}
                      className={`block rounded-xl p-3 transition-colors ${
                        pathname === item.href
                          ? 'bg-[#FFF5F6] text-[#E00B41]'
                          : 'hover:bg-[#FAF7F2] text-neutral-900'
                      }`}
                    >
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {PRIMARY_LINKS.slice(2).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? isSolid
                      ? 'bg-[#FFF1F2] text-[#E00B41] font-semibold'
                      : 'bg-white/20 text-white font-semibold'
                    : isSolid
                      ? 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/become-a-host"
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors touch-target ${
              isSolid
                ? 'text-[#1A1A1A] hover:bg-[#F3F8F4]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            List Property
          </Link>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#FF385C] text-white hover:bg-[#E00B41] transition-all shadow-sm touch-target"
          >
            <span>Explore Stays</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden p-2 rounded-full touch-target transition-colors ${
            isSolid ? 'text-neutral-900 hover:bg-neutral-100' : 'text-white hover:bg-white/15'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 px-4 py-5 shadow-xl max-h-[82vh] overflow-y-auto">
          <nav className="flex flex-col gap-1">
            {[...PRIMARY_LINKS.slice(0, 2), ...VERTICAL_LINKS, ...PRIMARY_LINKS.slice(2)].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold ${
                    pathname === item.href
                      ? 'bg-[#FFF5F6] text-[#E00B41]'
                      : 'text-neutral-800 hover:bg-[#FAF7F2]'
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-col gap-2.5">
            <Link
              href="/explore"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-full bg-[#FF385C] text-white text-sm font-semibold text-center"
            >
              Explore Stays
            </Link>
            <Link
              href="/become-a-host"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-full border border-neutral-300 text-[#1A1A1A] text-sm font-semibold text-center"
            >
              List Your Property
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
