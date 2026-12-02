import React from 'react';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { PRIVACY_SECTIONS } from './privacy-sections';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <header className="pb-8 border-b border-neutral-200">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-rose-600" />
            <span>Experience Stays Legal &amp; Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Privacy Policy
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm text-neutral-500">
            <span><strong>Version:</strong> 1.0</span>
            <span><strong>Last Updated:</strong> 2 December 2026</span>
            <span><strong>Effective Date:</strong> 2 December 2026</span>
          </div>
        </header>

        <div className="mt-10 space-y-10 text-neutral-700">
          {PRIVACY_SECTIONS.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">{section.title}</h2>

              {section.paragraphs?.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                  {p}
                </p>
              ))}

              {section.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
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
                      {sub.paragraphs?.map((p, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-neutral-600">
                          {p}
                        </p>
                      ))}
                      {sub.bullets && (
                        <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-600 leading-relaxed">
                          {sub.bullets.map((b, idx) => (
                            <li key={idx}>{b}</li>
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
      </main>

      <Footer />
    </div>
  );
}
