'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Info, SlidersHorizontal, Zap } from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';
import { clearAdminSession, getAdminToken } from '@/lib/admin-auth';

interface ListingControlsState {
  instantBookEnabled: boolean;
  updatedAt: string | null;
}

export default function AdminListingControlPage() {
  const router = useRouter();
  const [controls, setControls] = useState<ListingControlsState>({
    instantBookEnabled: true,
    updatedAt: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const loadControls = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const token = getAdminToken();
      if (!token) {
        router.push('/admin/login');
        return;
      }
      const res = await fetch(`${apiUrl}/host-applications/admin/listing-controls`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        clearAdminSession();
        router.push('/admin/login');
        return;
      }
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.message || 'Failed to load listing controls.');
      }
      setControls({
        instantBookEnabled: json?.data?.instantBookEnabled !== false,
        updatedAt: json?.data?.updatedAt ?? null,
      });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to load listing controls.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadControls();
  }, []);

  const handleToggleInstantBook = async () => {
    if (isSaving) return;
    const token = getAdminToken();
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const nextValue = !controls.instantBookEnabled;
    setIsSaving(true);
    setErrorMsg(null);
    setStatusBanner(null);

    try {
      const res = await fetch(`${apiUrl}/host-applications/admin/listing-controls`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ instantBookEnabled: nextValue }),
      });

      if (res.status === 401 || res.status === 403) {
        clearAdminSession();
        router.push('/admin/login');
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.message || 'Failed to update Instant Book setting.');
      }

      setControls({
        instantBookEnabled: Boolean(json?.data?.instantBookEnabled),
        updatedAt: json?.data?.updatedAt ?? new Date().toISOString(),
      });
      setStatusBanner(
        nextValue
          ? 'Instant Book is now ON across Onboarding, Listing Editor, and Explore.'
          : 'Instant Book is now OFF portal-wide. Instant Book options are hidden everywhere.',
      );
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to update Instant Book setting.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-neutral-50">
      <AdminSidebar />
      <main className="flex-1 p-6 sm:p-10 max-w-4xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-600">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Super Admin Control</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mt-1 tracking-tight">
              Listing Control
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              Enable or disable global listing features across Host Onboarding, Listing Editor, and Explore.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center justify-between gap-3">
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={loadControls}
              className="text-xs font-semibold underline cursor-pointer shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {statusBanner && (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{statusBanner}</span>
          </div>
        )}

        {isLoading ? (
          <div className="mt-12 flex items-center justify-center py-16 bg-white rounded-2xl border border-neutral-200">
            <ExperienceStaysLoader size="md" text="Loading listing controls..." />
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-900 shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-base sm:text-lg font-semibold text-neutral-900">
                        Instant Book feature
                      </h2>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          controls.instantBookEnabled
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-neutral-100 text-neutral-700 border border-neutral-200'
                        }`}
                      >
                        {controls.instantBookEnabled ? 'ON · Active on portal' : 'OFF · Hidden portal-wide'}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed max-w-xl">
                      Control whether hosts can offer Instant Book on Experience Stays. When turned OFF,
                      Instant Book options are hidden across the Host Wizard &amp; Listing Editor and
                      stays require host approval cleanly without erasing saved host preferences.
                    </p>
                    {controls.updatedAt && (
                      <p className="text-xs text-neutral-400 mt-2">
                        Last updated: {new Date(controls.updatedAt).toLocaleString('en-IN')}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={controls.instantBookEnabled}
                  aria-label="Toggle Instant Book feature portal-wide"
                  disabled={isSaving}
                  onClick={handleToggleInstantBook}
                  className={`min-w-[60px] min-h-[34px] p-1 rounded-full transition-colors cursor-pointer flex items-center shrink-0 disabled:opacity-60 ${
                    controls.instantBookEnabled
                      ? 'bg-neutral-900 justify-end'
                      : 'bg-neutral-300 justify-start'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-white shadow-sm block" />
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-neutral-100 flex items-start gap-2.5 text-xs text-neutral-500">
                <Info className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>
                  Enforced both visually and at the API level: toggling OFF immediately blocks
                  Instant Book creation/editing and sets guest Explore discovery to Request-to-Book.
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
