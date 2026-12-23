'use client';

import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  getScenicViewLabel,
  LOCATION_FEATURES_LIST,
  LocationEditorState,
  LocationPanelId,
} from './location-editor.types';
import {
  AdjustPinPanel,
  LocationAddressPanel,
  LocationFeaturesPanel,
  LocationSharingPanel,
  LocationTextPanel,
  ScenicViewsPanel,
} from './LocationPanels';

interface LocationEditorProps {
  location: LocationEditorState;
  amenityIds: string[];
  selectedPanel: LocationPanelId | null;
  onSelectPanel: (panel: LocationPanelId | null) => void;
  onSaveLocation: (patch: Record<string, unknown>) => Promise<boolean>;
}

export const LocationEditor: React.FC<LocationEditorProps> = ({
  location,
  amenityIds,
  selectedPanel,
  onSelectPanel,
  onSaveLocation,
}) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (patch: Record<string, unknown>) => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveLocation(patch);
      if (ok) {
        onSelectPanel(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const activeFeaturesCount = LOCATION_FEATURES_LIST.filter((f) =>
    amenityIds.includes(f.id),
  ).length;

  const rows: Array<{ id: LocationPanelId; title: string; subtitle: string }> = [
    {
      id: 'address',
      title: 'Address',
      subtitle:
        location.formattedAddress ||
        [location.city, location.state].filter(Boolean).join(', ') ||
        'Add details',
    },
    {
      id: 'sharing',
      title: 'Location sharing',
      subtitle: location.isPreciseLocation
        ? "Show listing's specific location"
        : 'Show approximate location',
    },
    {
      id: 'features',
      title: 'Location features',
      subtitle:
        activeFeaturesCount > 0
          ? `${activeFeaturesCount} ${activeFeaturesCount === 1 ? 'feature' : 'features'} enabled`
          : 'Add details',
    },
    {
      id: 'neighbourhood',
      title: 'Neighbourhood description',
      subtitle: location.neighbourhoodDescription.trim() || 'Add details',
    },
    {
      id: 'getting-around',
      title: 'Getting around',
      subtitle: location.gettingAroundText.trim() || 'Add details',
    },
    {
      id: 'scenic-views',
      title: 'Scenic views',
      subtitle:
        location.scenicViews.length > 0
          ? location.scenicViews.map(getScenicViewLabel).join(', ')
          : 'Add details',
    },
  ];

  const renderOverviewList = (isCompact: boolean) => (
    <div className="space-y-4">
      <div className="h-44 rounded-2xl bg-neutral-100 border border-neutral-200 relative overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, #e5e5e5 1px, transparent 1px), linear-gradient(to bottom, #e5e5e5 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="w-24 h-24 rounded-full bg-neutral-900/15 flex items-center justify-center relative z-10">
          <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-md">
            <Home className="w-4 h-4" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSelectPanel('adjust-pin')}
          className="absolute top-3 right-3 px-4 py-1.5 rounded-xl bg-white border border-neutral-200 shadow-xs text-xs font-semibold text-neutral-900 hover:bg-neutral-50 cursor-pointer z-20"
        >
          Adjust
        </button>
      </div>

      <button
        type="button"
        onClick={() =>
          void showAppAlert({
            variant: 'info',
            title: "Verify your listing's location",
            message:
              'Location verification photos/videos are submitted during onboarding or admin review and are never shown to guests.',
          })
        }
        className="w-full rounded-2xl border border-neutral-200 hover:border-neutral-400 bg-white px-5 py-4 flex items-center justify-between text-left cursor-pointer transition-colors"
      >
        <div>
          <p className="text-sm font-semibold text-neutral-900">Verify your listing&apos;s location</p>
          <p className="text-xs text-neutral-500 mt-0.5">
            Take a few photos or short videos that guests won&apos;t see.
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
      </button>

      <div className={isCompact ? 'space-y-1.5' : 'divide-y divide-neutral-100'}>
        {rows.map((row) => {
          const isSelected = selectedPanel === row.id;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => onSelectPanel(row.id)}
              className={`w-full flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                isCompact
                  ? `p-4 rounded-2xl ${isSelected ? 'bg-neutral-100' : 'hover:bg-neutral-50'}`
                  : 'py-4 px-2 -mx-2 rounded-xl hover:bg-neutral-50/80'
              }`}
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-900">{row.title}</p>
                <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2 break-words">
                  {row.subtitle}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );

  if (!selectedPanel) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight mb-6">
          Location
        </h2>
        {renderOverviewList(false)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[75vh]">
      <div className="lg:col-span-5 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => onSelectPanel(null)}
            aria-label="Back to location overview"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">Location</h2>
        </div>
        {renderOverviewList(true)}
      </div>

      <div className="lg:col-span-7">
        {selectedPanel === 'address' && (
          <LocationAddressPanel
            location={location}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'sharing' && (
          <LocationSharingPanel
            isPrecise={location.isPreciseLocation}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'features' && (
          <LocationFeaturesPanel
            amenityIds={amenityIds}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'neighbourhood' && (
          <LocationTextPanel
            title="Neighbourhood description"
            placeholder="Share some highlights about the neighbourhood."
            fieldKey="neighbourhoodDescription"
            savedValue={location.neighbourhoodDescription}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'getting-around' && (
          <LocationTextPanel
            title="Getting around"
            placeholder="Let guests know how they can get around the neighbourhood and what parking is like."
            fieldKey="gettingAroundText"
            savedValue={location.gettingAroundText}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'scenic-views' && (
          <ScenicViewsPanel
            savedViews={location.scenicViews}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'adjust-pin' && (
          <AdjustPinPanel
            latitude={location.latitude}
            longitude={location.longitude}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={handleSave}
          />
        )}
      </div>
    </div>
  );
};
