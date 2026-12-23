'use client';

import React, { useEffect, useState } from 'react';
import { Check, Home, MapPin } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  composeFormattedAddress,
  LOCATION_FEATURES_LIST,
  LocationEditorState,
  PublicAddressParts,
  SCENIC_VIEWS_LIST,
} from './location-editor.types';

const PanelFooter: React.FC<{
  canSave: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
}> = ({ canSave, isSaving, onCancel, onSave }) => (
  <div className="pt-4 mt-8 border-t border-neutral-200 flex items-center justify-between">
    <button
      type="button"
      onClick={onCancel}
      disabled={isSaving}
      className="min-h-[44px] px-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer"
    >
      Cancel
    </button>
    <button
      type="button"
      disabled={!canSave || isSaving}
      onClick={onSave}
      className="min-h-[44px] px-6 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
    >
      {isSaving ? 'Saving...' : 'Save'}
    </button>
  </div>
);

export const LocationAddressPanel: React.FC<{
  location: LocationEditorState;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ location, isSaving, onCancel, onSave }) => {
  const [parts, setParts] = useState<PublicAddressParts>(location.publicAddressParts);

  useEffect(() => {
    setParts(location.publicAddressParts);
  }, [location.publicAddressParts]);

  const isDirty = JSON.stringify(parts) !== JSON.stringify(location.publicAddressParts);
  const fields: Array<{ key: keyof PublicAddressParts; label: string }> = [
    { key: 'flatHouse', label: 'Flat, house, etc. (if applicable)' },
    { key: 'streetAddress', label: 'Street address' },
    { key: 'landmark', label: 'Nearby landmark (if applicable)' },
    { key: 'locality', label: 'District/locality (if applicable)' },
    { key: 'city', label: 'City/town' },
    { key: 'state', label: 'State/union territory' },
    { key: 'postalCode', label: 'PIN code' },
  ];

  const handleSave = () => {
    const composed = composeFormattedAddress(parts);
    void onSave({
      publicAddressParts: parts,
      ...(composed ? { formattedAddress: composed } : {}),
      ...(parts.city.trim() ? { city: parts.city.trim() } : {}),
      ...(parts.state.trim() ? { state: parts.state.trim() } : {}),
      postalCode: parts.postalCode.trim(),
    });
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Address</h3>
        <div className="mt-6 rounded-2xl border border-neutral-300 divide-y divide-neutral-200 overflow-hidden bg-white">
          {fields.map((f) => (
            <label key={f.key} className="block px-4 py-2.5 focus-within:bg-neutral-50/70">
              <span className="block text-[11px] font-medium text-neutral-500">{f.label}</span>
              <input
                type="text"
                maxLength={200}
                value={parts[f.key]}
                onChange={(e) => setParts((prev) => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full text-sm text-neutral-900 bg-transparent focus:outline-none mt-0.5"
              />
            </label>
          ))}
        </div>
      </div>
      <PanelFooter canSave={isDirty} isSaving={isSaving} onCancel={onCancel} onSave={handleSave} />
    </div>
  );
};

export const LocationSharingPanel: React.FC<{
  isPrecise: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ isPrecise, isSaving, onCancel, onSave }) => {
  const [draft, setDraft] = useState(isPrecise);
  useEffect(() => setDraft(isPrecise), [isPrecise]);

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Location sharing</h3>
        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              Show your home&apos;s specific location
            </p>
            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
              Help guests understand where they&apos;ll stay by showing your home&apos;s precise
              location on the map. Turning this on won&apos;t make your address public. Guests only
              receive your address after a reservation is confirmed.{' '}
              <button
                type="button"
                onClick={() =>
                  void showAppAlert({
                    variant: 'info',
                    title: 'Location privacy',
                    message:
                      'Before a booking is confirmed, guests only see the general area or approximate map circle. Your exact street address and house number are shared only after payment confirmation.',
                  })
                }
                className="underline font-medium text-neutral-800 cursor-pointer"
              >
                Learn more
              </button>
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={draft}
            onClick={() => setDraft((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-end cursor-pointer shrink-0"
          >
            <span
              className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                draft ? 'bg-neutral-900' : 'bg-neutral-300'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  draft ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>

        <div className="mt-6 h-52 rounded-2xl bg-neutral-100 border border-neutral-200 relative overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, #e5e5e5 1px, transparent 1px), linear-gradient(to bottom, #e5e5e5 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          {draft ? (
            <div className="w-11 h-11 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg relative z-10">
              <Home className="w-5 h-5" />
            </div>
          ) : (
            <div className="w-28 h-28 rounded-full bg-neutral-900/15 flex items-center justify-center relative z-10">
              <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-md">
                <Home className="w-4 h-4" />
              </div>
            </div>
          )}
        </div>
      </div>
      <PanelFooter
        canSave={draft !== isPrecise}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ isPreciseLocation: draft })}
      />
    </div>
  );
};

export const LocationFeaturesPanel: React.FC<{
  amenityIds: string[];
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ amenityIds, isSaving, onCancel, onSave }) => {
  const featureIdSet = new Set(LOCATION_FEATURES_LIST.map((f) => f.id));
  const [selected, setSelected] = useState<string[]>(() =>
    amenityIds.filter((id) => featureIdSet.has(id)),
  );

  useEffect(() => {
    setSelected(amenityIds.filter((id) => featureIdSet.has(id)));
  }, [amenityIds]);

  const savedSelected = amenityIds.filter((id) => featureIdSet.has(id));
  const isDirty =
    selected.length !== savedSelected.length ||
    selected.some((id) => !savedSelected.includes(id));

  const handleSave = () => {
    const otherAmenities = amenityIds.filter((id) => !featureIdSet.has(id));
    void onSave({ amenityIds: [...otherAmenities, ...selected] });
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Location features</h3>
        <div className="mt-5 divide-y divide-neutral-100">
          {LOCATION_FEATURES_LIST.map((feat) => {
            const on = selected.includes(feat.id);
            return (
              <div key={feat.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-neutral-900">{feat.title}</p>
                  {feat.description && (
                    <p className="text-xs text-neutral-500 mt-0.5">{feat.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() =>
                    setSelected((prev) =>
                      prev.includes(feat.id)
                        ? prev.filter((id) => id !== feat.id)
                        : [...prev, feat.id],
                    )
                  }
                  className="min-w-[44px] min-h-[44px] flex items-center justify-end cursor-pointer shrink-0"
                >
                  <span
                    className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                      on ? 'bg-neutral-900' : 'bg-neutral-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                        on ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <PanelFooter canSave={isDirty} isSaving={isSaving} onCancel={onCancel} onSave={handleSave} />
    </div>
  );
};

export const LocationTextPanel: React.FC<{
  title: string;
  placeholder: string;
  fieldKey: 'neighbourhoodDescription' | 'gettingAroundText';
  savedValue: string;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ title, placeholder, fieldKey, savedValue, isSaving, onCancel, onSave }) => {
  const [draft, setDraft] = useState(savedValue);
  useEffect(() => setDraft(savedValue), [savedValue]);

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">{title}</h3>
        <textarea
          rows={10}
          maxLength={2000}
          value={draft}
          onChange={(e) => setDraft(e.target.value.slice(0, 2000))}
          placeholder={placeholder}
          aria-label={title}
          className="mt-4 w-full text-sm sm:text-base text-neutral-800 placeholder:text-neutral-400 leading-relaxed resize-y border border-transparent focus:border-neutral-200 rounded-xl p-2 -ml-2 focus:outline-none"
        />
      </div>
      <PanelFooter
        canSave={draft.trim() !== savedValue.trim()}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ [fieldKey]: draft })}
      />
    </div>
  );
};

export const ScenicViewsPanel: React.FC<{
  savedViews: string[];
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ savedViews, isSaving, onCancel, onSave }) => {
  const [draft, setDraft] = useState<string[]>(savedViews);
  useEffect(() => setDraft(savedViews), [savedViews]);

  const isDirty =
    draft.length !== savedViews.length || draft.some((v) => !savedViews.includes(v));

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Scenic views</h3>
        <div className="mt-5 max-h-[54vh] overflow-y-auto divide-y divide-neutral-100 pr-1">
          {SCENIC_VIEWS_LIST.map((view) => {
            const checked = draft.includes(view.id);
            return (
              <button
                key={view.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() =>
                  setDraft((prev) =>
                    prev.includes(view.id)
                      ? prev.filter((id) => id !== view.id)
                      : [...prev, view.id],
                  )
                }
                className="w-full min-h-[48px] py-3 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-neutral-50/70 px-1 rounded-lg transition-colors"
              >
                <span className="text-sm text-neutral-900">{view.label}</span>
                <span
                  className={`w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                    checked
                      ? 'bg-neutral-900 border-neutral-900 text-white'
                      : 'border-neutral-400 bg-white'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ scenicViews: draft })}
      />
    </div>
  );
};

export const AdjustPinPanel: React.FC<{
  latitude: number | null;
  longitude: number | null;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ latitude, longitude, isSaving, onCancel, onSave }) => {
  const [lat, setLat] = useState(latitude !== null ? String(latitude) : '');
  const [lng, setLng] = useState(longitude !== null ? String(longitude) : '');

  const parsedLat = Number(lat);
  const parsedLng = Number(lng);
  const valid =
    lat.trim() !== '' &&
    lng.trim() !== '' &&
    !Number.isNaN(parsedLat) &&
    !Number.isNaN(parsedLng) &&
    parsedLat >= -90 &&
    parsedLat <= 90 &&
    parsedLng >= -180 &&
    parsedLng <= 180;
  const isDirty = parsedLat !== latitude || parsedLng !== longitude;

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Adjust map pin</h3>
        <p className="text-xs text-neutral-500 mt-1">
          Fine-tune the latitude and longitude coordinates for your property pin.
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block rounded-xl border border-neutral-300 px-4 py-2.5">
            <span className="block text-[11px] font-medium text-neutral-500">Latitude</span>
            <input
              type="number"
              step="any"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              className="w-full text-sm text-neutral-900 bg-transparent focus:outline-none mt-0.5"
            />
          </label>
          <label className="block rounded-xl border border-neutral-300 px-4 py-2.5">
            <span className="block text-[11px] font-medium text-neutral-500">Longitude</span>
            <input
              type="number"
              step="any"
              value={lng}
              onChange={(e) => setLng(e.target.value)}
              className="w-full text-sm text-neutral-900 bg-transparent focus:outline-none mt-0.5"
            />
          </label>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
          <MapPin className="w-4 h-4 text-rose-600" />
          <span>Coordinates must be within valid GPS bounds (-90..90, -180..180).</span>
        </div>
      </div>
      <PanelFooter
        canSave={valid && isDirty}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ latitude: parsedLat, longitude: parsedLng })}
      />
    </div>
  );
};
