'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RoomDetailPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-2xl font-semibold text-neutral-900">Under Development</h1>
      <p className="text-sm text-neutral-500 mt-2">
        Guest Listing View is currently being rebuilt step-by-step.
      </p>
      <Link
        href="/explore"
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-900 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Explore
      </Link>
    </div>
  );
}
