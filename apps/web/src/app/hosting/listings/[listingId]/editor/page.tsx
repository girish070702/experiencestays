'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Check, Loader2, Pencil, Settings } from 'lucide-react';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';
import { PhotoTourEditor } from '@/components/hosting/PhotoTourEditor';
import { PropertyTypeEditor } from '@/components/hosting/PropertyTypeEditor';
import { getDefaultSpacesForPropertyType } from '@/components/hosting/photo-tour-presets';
import { getValidAccessToken, refreshAccessToken } from '@/lib/auth-session';
import { showAppAlert } from '@/components/common/AppDialogProvider';

interface HostListingData {
  id: string;
  title?: string;
  propertyTitle?: string;
  propertyType?: string;
  placeType?: string;
  category?: string;
  stayCategory?: string;
  bedrooms?: number;
  bedroomCount?: number;
  beds?: number;
  bedCount?: number;
  bathrooms?: number;
  bathroomCount?: number;
  photos: string[];
  payload?: {
    photoTour?: Record<string, string[]>;
    capacity?: { bedrooms?: number; beds?: number; bathrooms?: number };
    [key: string]: unknown;
  };
}

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');
const resolvePhotoUrl = (url: unknown) => {
  const str = typeof url === 'string' ? url : (url as any)?.url || '';
  return str.startsWith('/') ? `${API_ORIGIN}${str}` : str;
};

export default function HostListingEditorPage() {
  const params = useParams();
  const router = useRouter();
  const listingId = params?.listingId as string;

  const [listing, setListing] = useState<HostListingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'space' | 'arrival'>('space');
  const [activeSection, setActiveSection] = useState<'photo-tour' | 'property-type'>('photo-tour');
  const [allPhotos, setAllPhotos] = useState<string[]>([]);
  const [photoTour, setPhotoTour] = useState<Record<string, string[]>>({});
  const [activeSpaces, setActiveSpaces] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    const fetchListing = async () => {
      try {
        let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
        if (!token) {
          router.replace(`/login?redirect_url=${encodeURIComponent(`/hosting/listings/${listingId}/editor`)}`);
          return;
        }
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
        let res = await fetch(`${apiUrl}/host-applications/my-listings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          token = await refreshAccessToken({ force: true });
          if (token) {
            res = await fetch(`${apiUrl}/host-applications/my-listings`, {
              headers: { Authorization: `Bearer ${token}` },
            });
          } else {
            router.replace(`/login?redirect_url=${encodeURIComponent(`/hosting/listings/${listingId}/editor`)}`);
            return;
          }
        }
        if (!res.ok) return;
        const json = await res.json();
        const list: HostListingData[] = Array.isArray(json?.data) ? json.data : [];
        const found = list.find((item) => item.id === listingId);
        if (!found) {
          router.replace('/hosting/listings');
          return;
        }
        setListing(found);
        setTitle(found.propertyTitle || found.title || '');
        const normalizedPhotos = (Array.isArray(found.photos) ? found.photos : [])
          .map((p: any) => (typeof p === 'string' ? p : p?.url || p?.path || p?.src || ''))
          .filter(Boolean);
        setAllPhotos(normalizedPhotos);

        const savedTour = found.payload?.photoTour || {};
        setPhotoTour(savedTour);
        const savedKeys = Object.keys(savedTour);
        setActiveSpaces(
          savedKeys.length > 0
            ? savedKeys
            : getDefaultSpacesForPropertyType(found.placeType || found.propertyType || found.category),
        );
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [listingId, router]);

  const persistEditorChanges = async (
    nextTitle: string,
    nextPhotos: string[],
    nextTour: Record<string, string[]>,
  ) => {
    if (!listing) return;
    setSaveState('saving');
    try {
      let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
      if (!token) {
        setSaveState('idle');
        await showAppAlert({
          variant: 'session_expired',
          message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
        });
        return;
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const sendPatch = (bearer: string) =>
        fetch(`${apiUrl}/host-applications/${listing.id}/editor`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearer}`,
          },
          body: JSON.stringify({
            title: nextTitle,
            photos: nextPhotos,
            photoTour: nextTour,
          }),
        });

      let res = await sendPatch(token);
      if (res.status === 401) {
        const freshToken = await refreshAccessToken({ force: true });
        if (freshToken) {
          res = await sendPatch(freshToken);
        } else {
          setSaveState('idle');
          await showAppAlert({
            variant: 'session_expired',
            message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
          });
          return;
        }
      }
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2000);
    } catch {
      setSaveState('idle');
    }
  };

  const handlePhotoTourUpdate = (
    nextPhotos: string[],
    nextTour: Record<string, string[]>,
    nextSpaces: string[],
  ) => {
    setAllPhotos(nextPhotos);
    setPhotoTour(nextTour);
    setActiveSpaces(nextSpaces);
    persistEditorChanges(title, nextPhotos, nextTour);
  };

  const handleTitleSave = () => {
    setIsEditingTitle(false);
    persistEditorChanges(title, allPhotos, photoTour);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <ExperienceStaysLoader />
      </div>
    );
  }

  if (!listing) return null;

  const bedrooms = listing.bedroomCount ?? listing.bedrooms ?? listing.payload?.capacity?.bedrooms ?? 1;
  const beds = listing.bedCount ?? listing.beds ?? listing.payload?.capacity?.beds ?? 1;
  const bathrooms = listing.bathroomCount ?? listing.bathrooms ?? listing.payload?.capacity?.bathrooms ?? 1;

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Left Sidebar (Reference Image 1 Parity) */}
      <aside className="w-full lg:w-[340px] xl:w-[380px] border-b lg:border-b-0 lg:border-r border-neutral-200 p-6 flex flex-col gap-5 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/hosting/listings"
              className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-colors"
              aria-label="Back to listings"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-xl font-semibold text-neutral-900">Listing editor</h1>
          </div>
          <div className="flex items-center gap-2">
            {saveState === 'saving' && (
              <span className="text-xs text-neutral-500 flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" /> Saving
              </span>
            )}
            {saveState === 'saved' && (
              <span className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                <Check className="w-3 h-3" /> Saved
              </span>
            )}
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer"
              aria-label="Listing settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs: Your space / Arrival guide */}
        <div className="bg-neutral-100 p-1 rounded-full grid grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveTab('space')}
            className={`py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
              activeTab === 'space'
                ? 'bg-white text-neutral-900 shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Your space
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('arrival')}
            className={`py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
              activeTab === 'arrival'
                ? 'bg-white text-neutral-900 shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Arrival guide
          </button>
        </div>

        {/* Photo tour summary card */}
        <div
          onClick={() => setActiveSection('photo-tour')}
          className={`rounded-2xl bg-white p-4 shadow-xs cursor-pointer transition-all ${
            activeSection === 'photo-tour'
              ? 'border-2 border-neutral-900'
              : 'border border-neutral-200 hover:border-neutral-400'
          }`}
        >
          <p className="text-sm font-semibold text-neutral-900">Photo tour</p>
          <p className="text-xs text-neutral-500 mt-0.5">
            {bedrooms} {bedrooms === 1 ? 'bedroom' : 'bedrooms'} · {beds}{' '}
            {beds === 1 ? 'bed' : 'beds'} · {bathrooms}{' '}
            {bathrooms === 1 ? 'bath' : 'baths'}
          </p>
          <div className="mt-4 flex items-center justify-center relative h-24">
            {allPhotos.slice(0, 3).map((url, idx) => (
              <div
                key={url}
                className="w-20 h-20 rounded-xl overflow-hidden border-2 border-white shadow-md bg-neutral-100"
                style={{
                  transform:
                    idx === 0
                      ? 'rotate(-6deg) translateX(12px)'
                      : idx === 1
                      ? 'scale(1.08) z-10'
                      : 'rotate(6deg) translateX(-12px)',
                  zIndex: idx === 1 ? 10 : 1,
                }}
              >
                <img src={resolvePhotoUrl(url)} alt="Preview" className="w-full h-full object-cover" />
              </div>
            ))}
            <span className="absolute top-1 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-neutral-900 shadow-xs z-20">
              {allPhotos.length} photos
            </span>
          </div>
        </div>

        {/* Title card */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-neutral-900">Title</p>
            <button
              type="button"
              onClick={() => setIsEditingTitle((prev) => !prev)}
              className="p-1 text-neutral-500 hover:text-neutral-900 cursor-pointer"
              aria-label="Edit title"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
          {isEditingTitle ? (
            <div className="mt-2 space-y-2">
              <input
                type="text"
                maxLength={100}
                value={title}
                onChange={(e) => setTitle(e.target.value.slice(0, 100))}
                className="w-full px-3 py-1.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
              />
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleTitleSave}
                  className="px-3 py-1 rounded-lg bg-neutral-900 text-white text-xs font-medium cursor-pointer"
                >
                  Save title
                </button>
                <span className="text-xs text-neutral-500">{title.length}/100</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{title}</p>
          )}
        </div>

        {/* Property type card */}
        <div
          onClick={() => setActiveSection('property-type')}
          className={`rounded-2xl bg-white p-4 cursor-pointer transition-all ${
            activeSection === 'property-type'
              ? 'border-2 border-neutral-900'
              : 'border border-neutral-200 hover:border-neutral-400'
          }`}
        >
          <p className="text-sm font-semibold text-neutral-900">Property type</p>
          <p className="text-sm text-neutral-500 mt-1 capitalize">
            {(listing.placeType || listing.stayCategory || '').replace('_', ' ')}
            {(listing.placeType || listing.stayCategory) && (listing.category || listing.propertyType) ? ' · ' : ''}
            {listing.category || listing.propertyType || 'Stay'}
          </p>
        </div>
      </aside>

      {/* Right Main Panel */}
      <main className="flex-1 p-6 sm:p-10 lg:p-12 max-w-5xl">
        {activeTab === 'space' ? (
          activeSection === 'property-type' ? (
            <PropertyTypeEditor
              initialCategory={listing.category || listing.propertyType}
              initialPlaceType={listing.placeType || listing.stayCategory}
              onSave={async ({ category, placeType }) => {
                setSaveState('saving');
                try {
                  let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
                  if (!token) {
                    setSaveState('idle');
                    await showAppAlert({
                      variant: 'session_expired',
                      message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
                    });
                    return;
                  }
                  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                  const sendPatch = (bearer: string) =>
                    fetch(`${apiUrl}/host-applications/${listing.id}/editor`, {
                      method: 'PATCH',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${bearer}`,
                      },
                      body: JSON.stringify({ category, placeType }),
                    });
                  let res = await sendPatch(token);
                  if (res.status === 401) {
                    const freshToken = await refreshAccessToken({ force: true });
                    if (freshToken) {
                      res = await sendPatch(freshToken);
                    } else {
                      setSaveState('idle');
                      await showAppAlert({
                        variant: 'session_expired',
                        message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
                      });
                      return;
                    }
                  }
                  setListing((prev) => (prev ? { ...prev, category, placeType } : prev));
                  setSaveState('saved');
                  setTimeout(() => setSaveState('idle'), 2000);
                } catch {
                  setSaveState('idle');
                }
              }}
            />
          ) : (
            <PhotoTourEditor
              allPhotos={allPhotos}
              photoTour={photoTour}
              activeSpaces={activeSpaces}
              onUpdate={handlePhotoTourUpdate}
            />
          )
        ) : (
          <div className="rounded-2xl border border-neutral-200 p-8 text-center text-neutral-500">
            <h2 className="text-lg font-semibold text-neutral-900 mb-1">Arrival guide</h2>
            <p className="text-sm">Check-in instructions and directions will appear here.</p>
          </div>
        )}
      </main>
    </div>
  );
}
