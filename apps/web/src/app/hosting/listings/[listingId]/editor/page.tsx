'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';
import { PhotoTourEditor } from '@/components/hosting/PhotoTourEditor';
import { PropertyTypeEditor } from '@/components/hosting/PropertyTypeEditor';
import { getDefaultSpacesForPropertyType } from '@/components/hosting/photo-tour-presets';
import {
  EditorSection,
  ListingEditorSidebar,
} from '@/components/hosting/ListingEditorSidebar';
import { SleepingArrangementsEditor } from '@/components/hosting/SleepingArrangementsEditor';
import {
  deriveSleepingRooms,
  isSleepingArrangementsVisible,
  SleepingArrangementsMap,
} from '@/components/hosting/sleeping-arrangements.types';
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
  photoTour?: Record<string, string[]>;
  sleepingArrangements?: SleepingArrangementsMap;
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
  const [activeSection, setActiveSection] = useState<EditorSection>('photo-tour');
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [allPhotos, setAllPhotos] = useState<string[]>([]);
  const [photoTour, setPhotoTour] = useState<Record<string, string[]>>({});
  const [sleepingArrangements, setSleepingArrangements] = useState<SleepingArrangementsMap>({});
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

        const savedTour = found.photoTour || found.payload?.photoTour || {};
        setPhotoTour(savedTour);
        setSleepingArrangements(found.sleepingArrangements || {});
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

  const bedrooms = listing?.bedroomCount ?? listing?.bedrooms ?? listing?.payload?.capacity?.bedrooms ?? 1;
  const beds = listing?.bedCount ?? listing?.beds ?? listing?.payload?.capacity?.beds ?? 1;
  const bathrooms = listing?.bathroomCount ?? listing?.bathrooms ?? listing?.payload?.capacity?.bathrooms ?? 1;

  const showSleepingCard = useMemo(() => isSleepingArrangementsVisible(photoTour), [photoTour]);
  const sleepingRooms = useMemo(
    () => deriveSleepingRooms(photoTour, bedrooms, sleepingArrangements),
    [photoTour, bedrooms, sleepingArrangements],
  );

  useEffect(() => {
    if (!showSleepingCard && activeSection === 'sleeping-arrangements') {
      setSelectedRoomId(null);
      setActiveSection('photo-tour');
    }
  }, [showSleepingCard, activeSection]);

  const patchEditor = async (payload: Record<string, unknown>): Promise<boolean> => {
    if (!listing) return false;
    setSaveState('saving');
    try {
      let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
      if (!token) {
        setSaveState('idle');
        await showAppAlert({
          variant: 'session_expired',
          message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
        });
        return false;
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const sendPatch = (bearer: string) =>
        fetch(`${apiUrl}/host-applications/${listing.id}/editor`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearer}`,
          },
          body: JSON.stringify(payload),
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
          return false;
        }
      }

      if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        setSaveState('idle');
        await showAppAlert({
          variant: 'error',
          message: errJson?.message || 'Could not save listing changes. Please try again.',
        });
        return false;
      }

      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2000);
      return true;
    } catch {
      setSaveState('idle');
      await showAppAlert({
        variant: 'error',
        message: 'Network error while saving changes. Please try again.',
      });
      return false;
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
    void patchEditor({ title, photos: nextPhotos, photoTour: nextTour });
  };

  const handleTitleSave = () => {
    setIsEditingTitle(false);
    void patchEditor({ title, photos: allPhotos, photoTour });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <ExperienceStaysLoader />
      </div>
    );
  }

  if (!listing) return null;

  const isFocusedSleepingRoomSplit =
    activeTab === 'space' && activeSection === 'sleeping-arrangements' && selectedRoomId !== null;

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {!isFocusedSleepingRoomSplit && (
        <ListingEditorSidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSelectedRoomId(null);
          }}
          activeSection={activeSection}
          onSelectSection={(sec) => {
            setActiveSection(sec);
            setSelectedRoomId(null);
          }}
          saveState={saveState}
          bedrooms={bedrooms}
          beds={beds}
          bathrooms={bathrooms}
          allPhotos={allPhotos}
          title={title}
          onTitleChange={setTitle}
          isEditingTitle={isEditingTitle}
          onToggleEditTitle={() => setIsEditingTitle((prev) => !prev)}
          onSaveTitle={handleTitleSave}
          placeType={listing.placeType || listing.stayCategory}
          category={listing.category || listing.propertyType}
          showSleepingCard={showSleepingCard}
          sleepingRooms={sleepingRooms}
          resolvePhotoUrl={resolvePhotoUrl}
        />
      )}

      <main className={`flex-1 p-6 sm:p-10 lg:p-12 ${isFocusedSleepingRoomSplit ? 'max-w-7xl mx-auto w-full' : 'max-w-5xl'}`}>
        {activeTab === 'space' ? (
          activeSection === 'sleeping-arrangements' && showSleepingCard ? (
            <SleepingArrangementsEditor
              rooms={sleepingRooms}
              photoTour={photoTour}
              selectedRoomId={selectedRoomId}
              onSelectRoom={setSelectedRoomId}
              onNavigateToPhotoTour={() => {
                setSelectedRoomId(null);
                setActiveSection('photo-tour');
              }}
              onSave={async (nextArrangements) => {
                const ok = await patchEditor({ sleepingArrangements: nextArrangements });
                if (ok) {
                  setSleepingArrangements(nextArrangements);
                }
              }}
              resolvePhotoUrl={resolvePhotoUrl}
            />
          ) : activeSection === 'property-type' ? (
            <PropertyTypeEditor
              initialCategory={listing.category || listing.propertyType}
              initialPlaceType={listing.placeType || listing.stayCategory}
              onSave={async ({ category, placeType }) => {
                const ok = await patchEditor({ category, placeType });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, category, placeType } : prev));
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
