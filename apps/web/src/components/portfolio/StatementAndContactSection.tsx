import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight, Building2 } from 'lucide-react';
import { BRAND_CONTACT } from './portfolio-data';
import { Reveal } from './Reveal';

export const StatementAndContactSection: React.FC = () => {
  return (
    <>
      {/* Brand Statement — Warm Light Editorial Gradient */}
      <section className="py-24 sm:py-28 bg-gradient-to-br from-[#FFF1F2] via-[#FAF7F2] to-[#FDF4EC] text-[#1A1A1A] text-center border-y border-[#F3D7C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              Stay. Manage. Rent.
              <span className="block text-[#A94708] font-normal mt-2">
                All in One Place.
              </span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#5E5E5E] max-w-2xl mx-auto leading-relaxed">
              From weekend sanctuaries to full property management and verified
              residential living, Experience Stays brings warmth and clarity to
              every stay.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Partnership CTA & Contact */}
      <section id="contact" className="py-20 sm:py-28 bg-[#FFF5F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#FCD9DF] p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
                Ready to Partner With Experience Stays?
              </h2>
              <p className="mt-4 text-base text-[#5E5E5E] leading-relaxed">
                List your distinctive villa, homestay, or apartment online—or
                connect directly with our Jaipur team for property partnerships.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href="/become-a-host"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41] transition-colors touch-target"
                >
                  <Building2 className="w-4 h-4" />
                  <span>List Your Property</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF7F2] border border-[#E6DEC8] text-sm font-semibold text-[#1A1A1A] hover:border-[#A94708] transition-colors touch-target"
                >
                  <span>Visit Contact Page</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={90} className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="rounded-2xl border border-[#EDE6DA] bg-[#FAF7F2] p-4 sm:p-5 min-h-[136px] sm:min-h-0 flex flex-col justify-between hover:border-[#E00B41] transition-colors"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1A1A1A] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="mt-3 sm:mt-4">
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-[#717171]">
                    Email
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-[#1A1A1A] break-all">
                    {BRAND_CONTACT.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${BRAND_CONTACT.phone.replace(/\s+/g, '')}`}
                className="rounded-2xl border border-[#EDE6DA] bg-[#FAF7F2] p-4 sm:p-5 min-h-[136px] sm:min-h-0 flex flex-col justify-between hover:border-[#E00B41] transition-colors"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FF385C] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="mt-3 sm:mt-4">
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-[#717171]">
                    Support Line
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {BRAND_CONTACT.phone}
                  </p>
                </div>
              </a>

              <div className="col-span-2 sm:col-span-1 rounded-2xl border border-[#EDE6DA] bg-[#FAF7F2] p-4 sm:p-5 flex sm:flex-col sm:justify-between items-center sm:items-start gap-3.5 sm:gap-0">
                <div className="w-10 h-10 rounded-xl bg-[#A94708] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="sm:mt-4">
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-[#717171]">
                    Headquarters
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-sm font-bold text-[#1A1A1A]">
                    {BRAND_CONTACT.location}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
