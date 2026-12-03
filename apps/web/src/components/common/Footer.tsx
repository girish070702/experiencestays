import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-neutral-200 bg-neutral-50 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <p className="text-sm font-medium text-neutral-800">
              Experience Stays &copy; {new Date().getFullYear()} — Multi-Vertical Hospitality &amp; Rental Platform.
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Crafted with precision. Site under mantaination of Girish Goswami.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-500">
            <Link href="/" className="hover:text-neutral-900 transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-neutral-900 transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-neutral-900 transition-colors">
              Contact Us
            </Link>
            <Link href="/deletion-guide" className="hover:text-neutral-900 transition-colors">
              Deletion Guide
            </Link>
            <Link href="/privacy-policy" className="hover:text-neutral-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-neutral-900 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/become-a-host" className="text-rose-600 font-semibold hover:underline">
              Become a Host
            </Link>
            <Link href="/admin/login" className="hover:text-neutral-900 transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
