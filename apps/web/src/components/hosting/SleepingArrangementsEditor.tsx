'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BedDouble, Minus, Pencil, Plus, Sofa } from 'lucide-react';
import { SafeImage } from '@/components/common/SafeImage';
import {
  BED_TYPES,
  BedTypeKey,
  formatRoomBedSummary,
  getAvailablePhotosForRoom,
  SleepingArrangementsMap,
  SleepingRoomArrangement,
} from './sleeping-arrangements.types';

interface SleepingArrangementsEditorProps {
  rooms: SleepingRoomArrangement[];
  photoTour: Record<string, string[]>;
  selectedRoomId: string | null;
  onSelectRoom: (roomId: string | null) => void;
  onSave: (nextArrangements: SleepingArrangementsMap) => Promise<void>;
  onNavigateToPhotoTour: () => void;
  resolvePhotoUrl: (url: unknown) => string;
}

export const SleepingArrangementsEditor: React.FC<SleepingArrangementsEditorProps> = ({
  rooms,
  photoTour,
  selectedRoomId,
  onSelectRoom,
  onSave,
  onNavigateToPhotoTour,
  resolvePhotoUrl,
}) => {
  const [draftBeds, setDraftBeds] = useState<Partial<Record<BedTypeKey, number>>>({});
  const [draftPhotoUrl, setDraftPhotoUrl] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);

  const selectedRoom = useMemo(
    () => rooms.find((r) => r.roomId === selectedRoomId) ?? null,
    [rooms, selectedRoomId],
  );

  useEffect(() => {
    if (selectedRoom) {
      setDraftBeds({ ...selectedRoom.beds });
      setDraftPhotoUrl(selectedRoom.photoUrl ?? null);
      setShowPhotoPicker(false);
    }
  }, [selectedRoom]);

  const isDirty = useMemo(() => {
    if (!selectedRoom) return false;
    if ((draftPhotoUrl ?? null) !== (selectedRoom.photoUrl ?? null)) return true;
    return BED_TYPES.some(
      (b) => Number(draftBeds[b.key] ?? 0) !== Number(selectedRoom.beds?.[b.key] ?? 0),
    );
  }, [draftBeds, draftPhotoUrl, selectedRoom]);

  const handleStep = (key: BedTypeKey, delta: number) => {
    setDraftBeds((prev) => {
      const current = Number(prev[key] ?? 0);
      const next = Math.max(0, Math.min(20, current + delta));
      return { ...prev, [key]: next };
    });
  };

  const handleDone = async () => {
    if (!selectedRoom || isSaving) return;
    setIsSaving(true);
    try {
      const nextMap: SleepingArrangementsMap = {};
      for (const room of rooms) {
        if (room.roomId === selectedRoom.roomId) {
          const cleanBeds: Partial<Record<BedTypeKey, number>> = {};
          for (const meta of BED_TYPES) {
            const c = Number(draftBeds[meta.key] ?? 0);
            if (c > 0) cleanBeds[meta.key] = c;
          }
          nextMap[room.roomId] = {
            roomId: room.roomId,
            label: room.label,
            photoUrl: draftPhotoUrl,
            beds: cleanBeds,
          };
        } else {
          nextMap[room.roomId] = {
            roomId: room.roomId,
            label: room.label,
            photoUrl: room.photoUrl ?? null,
            beds: { ...room.beds },
          };
        }
      }
      await onSave(nextMap);
      onSelectRoom(null);
    } finally {
      setIsSaving(false);
    }
  };

  // Mode A — Overview List (Image 4)
  if (!selectedRoom) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
          Add sleeping arrangements
        </h2>
        <p className="text-sm text-neutral-500 mt-1.5">
          Make it clear to guests which type of bed is in each room.
        </p>

        <div className="mt-8 space-y-3.5">
          {rooms.map((room) => (
            <button
              key={room.roomId}
              type="button"
              onClick={() => onSelectRoom(room.roomId)}
              className="w-full text-left rounded-2xl border border-neutral-200 hover:border-neutral-400 bg-white p-4 flex items-center gap-4 transition-colors cursor-pointer min-h-[76px]"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                {room.photoUrl ? (
                  <SafeImage
                    src={resolvePhotoUrl(room.photoUrl)}
                    alt={room.label}
                    className="w-full h-full object-cover"
                    iconClassName="w-5 h-5"
                  />
                ) : null}
              </div>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-semibold text-neutral-900 truncate">
                  {room.label}
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 truncate">
                  {formatRoomBedSummary(room.beds)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Mode B — Split Room Editor (Image 5)
  const roomPhotoChoices = getAvailablePhotosForRoom(selectedRoom.roomId, photoTour);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-h-[calc(100vh-5rem)]">
      {/* Left Column: Back arrow + Room Selector */}
      <div className="lg:col-span-5 flex flex-col">
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={() => onSelectRoom(null)}
            aria-label="Back to sleeping arrangements"
            className="w-10 h-10 rounded-full border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-800 shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 tracking-tight">
              Add sleeping arrangements
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              Make it clear to guests which type of bed is in each room.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {rooms.map((room) => {
            const active = room.roomId === selectedRoom.roomId;
            return (
              <button
                key={room.roomId}
                type="button"
                onClick={() => onSelectRoom(room.roomId)}
                className={`w-full text-left rounded-2xl bg-white p-4 flex items-center gap-4 transition-all cursor-pointer min-h-[76px] ${
                  active
                    ? 'border-2 border-neutral-900'
                    : 'border border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                  {room.photoUrl ? (
                    <SafeImage
                      src={resolvePhotoUrl(room.photoUrl)}
                      alt={room.label}
                      className="w-full h-full object-cover"
                      iconClassName="w-5 h-5"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900 truncate">{room.label}</p>
                  <p className="text-xs text-neutral-500 mt-0.5 truncate">
                    {formatRoomBedSummary(active ? draftBeds : room.beds)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Room Photo + 14 Bed Type Steppers + Sticky Cancel/Done */}
      <div className="lg:col-span-7 lg:border-l lg:border-neutral-200 lg:pl-10 flex flex-col">
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-neutral-900">{selectedRoom.label}</h3>

          {/* Centered Room Thumbnail with Edit Pencil */}
          <div className="mt-6 flex flex-col items-center">
            <div className="relative w-28 h-28">
              <div className="w-28 h-28 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
                {draftPhotoUrl ? (
                  <SafeImage
                    src={resolvePhotoUrl(draftPhotoUrl)}
                    alt={selectedRoom.label}
                    className="w-full h-full object-cover"
                  />
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setShowPhotoPicker((prev) => !prev)}
                aria-label={`Change ${selectedRoom.label} photo`}
                className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-neutral-900 hover:bg-black text-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>

            {showPhotoPicker && (
              <div className="mt-4 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-3 shadow-md">
                <p className="text-xs font-semibold text-neutral-700 mb-2">
                  Choose cover photo for {selectedRoom.label}
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {roomPhotoChoices.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => {
                        setDraftPhotoUrl(url);
                        setShowPhotoPicker(false);
                      }}
                      className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer ${
                        draftPhotoUrl === url ? 'border-neutral-900' : 'border-transparent'
                      }`}
                    >
                      <SafeImage
                        src={resolvePhotoUrl(url)}
                        alt="Room option"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onNavigateToPhotoTour}
                  className="mt-3 text-xs font-semibold text-neutral-900 underline cursor-pointer"
                >
                  Manage photos in Photo tour
                </button>
              </div>
            )}
          </div>

          <h4 className="text-base font-semibold text-neutral-900 mt-8 mb-2">
            Choose bed types
          </h4>

          <div className="divide-y divide-neutral-100">
            {BED_TYPES.map((bed) => {
              const count = Number(draftBeds[bed.key] ?? 0);
              const IconComp = bed.key === 'sofa' || bed.key === 'sofa_bed' ? Sofa : BedDouble;
              return (
                <div
                  key={bed.key}
                  className="min-h-[56px] py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <IconComp className="w-5 h-5 text-neutral-700 shrink-0" strokeWidth={1.6} />
                    <span className="text-sm sm:text-base text-neutral-800 truncate">
                      {bed.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      disabled={count <= 0}
                      onClick={() => handleStep(bed.key, -1)}
                      aria-label={`Decrease ${bed.label}`}
                      className="w-9 h-9 min-w-[36px] rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium text-neutral-900 tabular-nums">
                      {count}
                    </span>
                    <button
                      type="button"
                      disabled={count >= 20}
                      onClick={() => handleStep(bed.key, 1)}
                      aria-label={`Increase ${bed.label}`}
                      className="w-9 h-9 min-w-[36px] rounded-full border border-neutral-400 hover:border-neutral-900 flex items-center justify-center text-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sticky Bottom Footer (Cancel / Done) */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-200 pt-4 pb-2 mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setDraftBeds({ ...selectedRoom.beds });
              setDraftPhotoUrl(selectedRoom.photoUrl ?? null);
              onSelectRoom(null);
            }}
            className="min-h-[44px] px-3 text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!isDirty || isSaving}
            onClick={handleDone}
            className="min-h-[44px] px-6 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            {isSaving ? 'Saving...' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
