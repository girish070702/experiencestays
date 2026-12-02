import React from 'react';
import Link from 'next/link';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function ContactPage() {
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
          Contact Us
        </h1>

        <p className="mt-4 text-base sm:text-lg text-neutral-600 max-w-2xl leading-relaxed">
          Have queries about partnering with Experience Stays, listing your home, or need technical assistance? Reach out to our lead team.
        </p>

        {/* Contact Info Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-neutral-900">Email Inquiries</h2>
            <p className="text-xs text-neutral-500 mt-1">Direct inquiries &amp; applications</p>
            <p className="text-sm font-semibold text-neutral-900 mt-3">support@experiencestays.com</p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-neutral-900">Developer Support</h2>
            <p className="text-xs text-neutral-500 mt-1">Platform development contact</p>
            <p className="text-sm font-semibold text-neutral-900 mt-3">+91 9358002691</p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-neutral-900">Headquarters</h2>
            <p className="text-xs text-neutral-500 mt-1">Jaipur Operations Base</p>
            <p className="text-sm font-semibold text-neutral-900 mt-3">Jaipur, Rajasthan, India</p>
          </div>
        </div>

        <div className="mt-14 p-8 rounded-2xl border border-neutral-200 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-xl font-bold">Ready to list your stay?</h3>
            <p className="text-xs text-neutral-300 mt-1">
              Join Experience Stays as a verified host and welcome premium travelers.
            </p>
          </div>
          <Link
            href="/become-a-host"
            className="px-6 py-3 rounded-full bg-white text-neutral-900 font-bold text-sm hover:bg-neutral-100 transition-colors shrink-0 flex items-center gap-2"
          >
            <span>Apply For Host</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
