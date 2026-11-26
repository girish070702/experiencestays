'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const WizardHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-neutral-100 px-6 sm:px-10 h-20 flex items-center justify-between">
      {/* Brand Logo Only - No "Questions?" or "Save & exit" per strict user prohibition */}
      <Link href="/" className="flex items-center group">
        <Image
          src="/images/full-logo.png"
          alt="Experience Stays"
          width={180}
          height={44}
          className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
          priority
        />
      </Link>
    </header>
  );
};
