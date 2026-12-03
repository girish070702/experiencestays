import type { Metadata } from 'next';
import Link from 'next/link';
import { Scale } from 'lucide-react';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { TERMS_SECTIONS_PART_1 } from './terms-sections-part1';
import { TERMS_SECTIONS_PART_2 } from './terms-sections-part2';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Experience Stays',
  description:
    'Read the Terms and Conditions governing guest bookings, host listings, co-host permissions, payments, cancellations, and platform use on Experience Stays.',
};

const ALL_TERMS_SECTIONS = [...TERMS_SECTIONS_PART_1, ...TERMS_SECTIONS_PART_2];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <header className="pb-8 border-b border-neutral-200">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold mb-4">
            <Scale className="w-4 h-4 text-rose-600" aria-hidden="true" />
            <span>Experience Stays Legal &amp; Terms</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Clear rules for Guests, Hosts, and Co-Hosts using the Experience Stays short-stay
            marketplace and property management platform.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm text-neutral-500">
            <span>
              <strong>Version:</strong> 1.0
            </span>
            <span>
              <strong>Last Updated:</strong> 3 December 2026
            </span>
            <span>
              <strong>Effective Date:</strong> 3 December 2026
            </span>
          </div>
        </header>

        <nav
          aria-label="Terms and Conditions table of contents"
          className="mt-8 p-5 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-900 mb-3">
            Quick Navigation
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-600">
            {ALL_TERMS_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="hover:text-neutral-900 hover:underline transition-colors inline-block py-0.5"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-10 text-neutral-700">
          {ALL_TERMS_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="space-y-3 scroll-mt-24">
              <h2 className="text-xl font-bold text-neutral-900">{section.title}</h2>

              {section.paragraphs?.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.closing && (
                <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                  {section.closing}
                </p>
              )}

              {section.subsections && (
                <div className="mt-4 space-y-6 pl-0 sm:pl-4 border-l-0 sm:border-l-2 sm:border-neutral-100">
                  {section.subsections.map((sub) => (
                    <div key={sub.title} className="space-y-2">
                      <h3 className="text-base sm:text-lg font-semibold text-neutral-900">
                        {sub.title}
                      </h3>
                      {sub.paragraphs?.map((paragraph, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-neutral-600">
                          {paragraph}
                        </p>
                      ))}
                      {sub.bullets && (
                        <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-600 leading-relaxed">
                          {sub.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                      {sub.closing && (
                        <p className="text-sm leading-relaxed text-neutral-600">{sub.closing}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <aside className="mt-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-neutral-600">
            Looking for data protection details or account removal steps?
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium">
            <Link href="/privacy-policy" className="text-neutral-900 underline hover:text-rose-600">
              Privacy Policy
            </Link>
            <Link href="/deletion-guide" className="text-neutral-900 underline hover:text-rose-600">
              Deletion Guide
            </Link>
            <Link href="/contact" className="text-neutral-900 underline hover:text-rose-600">
              Contact Us
            </Link>
          </div>
        </aside>
      </main>

      <Footer />
    </div>
  );
}
