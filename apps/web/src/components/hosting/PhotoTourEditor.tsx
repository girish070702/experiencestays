'use client';

import React, { useState, useRef } from 'react';
import { Plus, Images, Upload, X, Check, ArrowLeft, Loader2, GripVertical, Trash2 } from 'lucide-react';
import { PartialMediaUploadError, uploadMediaImages } from '@/lib/media-upload';
import { SessionExpiredError } from '@/lib/auth-session';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import { ALL_SPACE_OPTIONS, getSpaceLabel } from './photo-tour-presets';

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');
const resolvePhotoUrl = (url: unknown) => {
  const str = typeof url === 'string' ? url : (url as any)?.url || '';
  return str.startsWith('/') ? `${API_ORIGIN}${str}` : str;
};

interface PhotoTourEditorProps {
  allPhotos: string[];
  photoTour: Record<string, string[]>;
  activeSpaces: string[];
  allowUpload?: boolean;
  listingStatus?: string;
  onUpdate: (nextPhotos: string[], nextTour: Record<string, string[]>, nextSpaces: string[]) => void;
}

export const PhotoTourEditor: React.FC<PhotoTourEditorProps> = ({
  allPhotos,
  photoTour,
  activeSpaces,
  allowUpload = true,
  listingStatus = '',
  onUpdate,
}) => {
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showSpaceModal, setShowSpaceModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [draggedPhoto, setDraggedPhoto] = useState<{ url: string; fromSpace: string } | null>(null);
  const [dragOverSpace, setDragOverSpace] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Photos not assigned to any active space belong to "additional"
  const assignedSet = new Set<string>();
  activeSpaces.forEach((spaceId) => {
    (photoTour[spaceId] || []).forEach((url) => assignedSet.add(url));
  });
  const additionalPhotos = allPhotos.filter((url) => !assignedSet.has(url));

  const getPhotosForSpace = (spaceId: string): string[] => {
    if (spaceId === 'additional') return additionalPhotos;
    return photoTour[spaceId] || [];
  };

  const movePhotoToSpace = (url: string, fromSpace: string, toSpace: string) => {
    if (fromSpace === toSpace) return;
    const nextTour: Record<string, string[]> = { ...photoTour };
    if (fromSpace !== 'additional') {
      nextTour[fromSpace] = (nextTour[fromSpace] || []).filter((p) => p !== url);
    }
    if (toSpace !== 'additional') {
      const targetList = nextTour[toSpace] || [];
      if (!targetList.includes(url)) {
        nextTour[toSpace] = [...targetList, url];
      }
    }
    onUpdate(allPhotos, nextTour, activeSpaces);
  };

  const handleUploadFiles = async (files: FileList | null, targetSpace: string | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    try {
      const uploaded = await uploadMediaImages(Array.from(files));
      const uploadedUrls = uploaded.map((item) => item.url).filter(Boolean);
      if (uploadedUrls.length > 0) {
        const nextPhotos = Array.from(new Set([...allPhotos, ...uploadedUrls]));
        const nextTour = { ...photoTour };
        if (targetSpace && targetSpace !== 'additional') {
          nextTour[targetSpace] = Array.from(
            new Set([...(nextTour[targetSpace] || []), ...uploadedUrls]),
          );
        }
        onUpdate(nextPhotos, nextTour, activeSpaces);
      }
    } catch (err: any) {
      if (err instanceof PartialMediaUploadError && err.uploadedItems.length > 0) {
        const uploadedUrls = err.uploadedItems.map((item) => item.url).filter(Boolean);
        if (uploadedUrls.length > 0) {
          const nextPhotos = Array.from(new Set([...allPhotos, ...uploadedUrls]));
          const nextTour = { ...photoTour };
          if (targetSpace && targetSpace !== 'additional') {
            nextTour[targetSpace] = Array.from(
              new Set([...(nextTour[targetSpace] || []), ...uploadedUrls]),
            );
          }
          onUpdate(nextPhotos, nextTour, activeSpaces);
        }
      }
      if (err instanceof SessionExpiredError) {
        await showAppAlert({
          variant: 'session_expired',
          title: 'Session expired',
          message: err.message,
        });
      } else {
        await showAppAlert({
          variant: 'error',
          title: 'Photo upload failed',
          message: err?.message || 'Failed to upload photo.',
        });
      }
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const deletePhoto = (url: string) => {
    const nextPhotos = allPhotos.filter((p) => p !== url);
    const nextTour: Record<string, string[]> = {};
    Object.entries(photoTour).forEach(([key, list]) => {
      nextTour[key] = (list || []).filter((p) => p !== url);
    });
    onUpdate(nextPhotos, nextTour, activeSpaces);
  };

  const setAsCover = (url: string) => {
    const nextPhotos = [url, ...allPhotos.filter((p) => p !== url)];
    onUpdate(nextPhotos, photoTour, activeSpaces);
  };

  const toggleSpace = (spaceId: string) => {
    const exists = activeSpaces.includes(spaceId);
    const nextSpaces = exists
      ? activeSpaces.filter((s) => s !== spaceId)
      : [...activeSpaces, spaceId];
    const nextTour = { ...photoTour };
    if (exists) {
      delete nextTour[spaceId];
    }
    onUpdate(allPhotos, nextTour, nextSpaces);
  };

  const segmentsToRender = [...activeSpaces, 'additional'];

  // Detail view for a specific space/segment
  if (selectedSpace) {
    const spacePhotos = getPhotosForSpace(selectedSpace);
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedSpace(null)}
              className="w-9 h-9 rounded-full border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Back to Photo tour"
            >
              <ArrowLeft className="w-4 h-4 text-neutral-800" />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">
                {getSpaceLabel(selectedSpace)}
              </h2>
              <p className="text-sm text-neutral-500">
                {spacePhotos.length} {spacePhotos.length === 1 ? 'photo' : 'photos'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedSpace !== 'additional' && (
              <button
                type="button"
                onClick={() => {
                  const toDelete = selectedSpace;
                  setSelectedSpace(null);
                  toggleSpace(toDelete);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-medium transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Delete section
              </button>
            )}
            {allowUpload && (
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
              >
                {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                Add photos
              </button>
            )}
          </div>
          {allowUpload && (
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleUploadFiles(e.target.files, selectedSpace)}
            />
          )}
        </div>

        {spacePhotos.length === 0 ? (
          <div className="border-2 border-dashed border-neutral-200 rounded-2xl p-10 text-center">
            <p className="text-sm text-neutral-600 mb-3">
              No photos in {getSpaceLabel(selectedSpace)} yet.
            </p>
            {allowUpload && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-xl border border-neutral-300 text-sm font-medium text-neutral-800 hover:bg-neutral-50 cursor-pointer"
              >
                Upload photos
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {spacePhotos.map((url) => {
              const isCover = allPhotos[0] === url;
              return (
              <div
                key={url}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100"
              >
                <img src={resolvePhotoUrl(url)} alt={getSpaceLabel(selectedSpace)} className="w-full h-full object-cover" />
                {isCover && (
                  <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-neutral-900 text-white text-[11px] font-semibold">
                    Cover
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between gap-2">
                  <select
                    value={selectedSpace}
                    onChange={(e) => movePhotoToSpace(url, selectedSpace, e.target.value)}
                    className="text-xs bg-white text-neutral-900 rounded-lg px-2 py-1 font-medium cursor-pointer"
                    aria-label="Move photo to space"
                  >
                    {segmentsToRender.map((s) => (
                      <option key={s} value={s}>
                        {getSpaceLabel(s)}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-1.5">
                    {!isCover && (
                      <button
                        type="button"
                        onClick={() => setAsCover(url)}
                        className="px-2 py-1 rounded-lg bg-white text-neutral-900 text-[11px] font-semibold hover:bg-neutral-100 cursor-pointer"
                      >
                        Set cover
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        selectedSpace !== 'additional'
                          ? movePhotoToSpace(url, selectedSpace, 'additional')
                          : deletePhoto(url)
                      }
                      title={selectedSpace !== 'additional' ? 'Unassign from space' : 'Delete photo'}
                      aria-label={selectedSpace !== 'additional' ? 'Unassign from space' : 'Delete photo'}
                      className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        )}

        {selectedSpace !== 'additional' && additionalPhotos.length > 0 && (
          <div className="pt-6 border-t border-neutral-200">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">
              Assign from Additional photos ({additionalPhotos.length})
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {additionalPhotos.map((url) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => movePhotoToSpace(url, 'additional', selectedSpace)}
                  className="group relative aspect-square rounded-xl overflow-hidden border border-neutral-200 hover:border-neutral-900 transition-all cursor-pointer"
                  title={`Add to ${getSpaceLabel(selectedSpace)}`}
                >
                  <img src={resolvePhotoUrl(url)} alt="Unassigned" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-2 py-1 rounded-full bg-white text-neutral-900 text-xs font-semibold">
                      + Add
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!allowUpload && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
          New photo uploads are locked on {listingStatus ? listingStatus.toLowerCase() : 'approved'} listings. You can still organize existing photos across spaces.
        </div>
      )}
      {/* Header matching Reference Image 1 */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Photo tour</h1>
          <p className="text-sm text-neutral-500 mt-1 max-w-md">
            Manage photos and add details. Drag and drop photos into spaces, or configure which spaces your property has.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowAllPhotos(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 text-sm font-medium text-neutral-800 transition-colors cursor-pointer"
          >
            <Images className="w-4 h-4" />
            All photos
          </button>
          <button
            type="button"
            onClick={() => setShowSpaceModal(true)}
            title="Configure spaces"
            aria-label="Configure spaces"
            className="w-9 h-9 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 flex items-center justify-center text-neutral-800 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Photo Tour Segment Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {segmentsToRender.map((spaceId) => {
          const photos = getPhotosForSpace(spaceId);
          const cover = photos[0];
          const isOver = dragOverSpace === spaceId;

          return (
            <div
              key={spaceId}
              role="button"
              tabIndex={0}
              aria-label={`Open ${getSpaceLabel(spaceId)}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverSpace(spaceId);
              }}
              onDragLeave={() => setDragOverSpace(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverSpace(null);
                if (draggedPhoto) {
                  movePhotoToSpace(draggedPhoto.url, draggedPhoto.fromSpace, spaceId);
                  setDraggedPhoto(null);
                }
              }}
              onClick={() => setSelectedSpace(spaceId)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedSpace(spaceId);
                }
              }}
              className={`group cursor-pointer rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                isOver ? 'ring-2 ring-neutral-900 scale-[1.02]' : ''
              }`}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center">
                {spaceId !== 'additional' && (
                  <button
                    type="button"
                    onKeyDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSpace(spaceId);
                    }}
                    title={`Delete ${getSpaceLabel(spaceId)}`}
                    aria-label={`Delete ${getSpaceLabel(spaceId)}`}
                    className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/90 hover:bg-rose-50 text-neutral-700 hover:text-rose-600 shadow-xs opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                {cover ? (
                  <img
                    src={resolvePhotoUrl(cover)}
                    alt={getSpaceLabel(spaceId)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-neutral-400">
                    <Upload className="w-5 h-5" />
                    <span className="text-xs font-medium">Add photos</span>
                  </div>
                )}
              </div>
              <div className="mt-2">
                <p className="text-sm font-medium text-neutral-900">{getSpaceLabel(spaceId)}</p>
                <p className="text-xs text-neutral-500">
                  {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Drag-and-Drop Strip for Unassigned Photos */}
      {additionalPhotos.length > 0 && (
        <div className="pt-5 border-t border-neutral-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
            Drag photos onto any space above to organize ({additionalPhotos.length} unassigned)
          </p>
          <div className="flex flex-wrap gap-3">
            {additionalPhotos.map((url) => (
              <div
                key={url}
                draggable
                onDragStart={() => setDraggedPhoto({ url, fromSpace: 'additional' })}
                onDragEnd={() => {
                  setDraggedPhoto(null);
                  setDragOverSpace(null);
                }}
                className="relative w-20 h-20 rounded-xl overflow-hidden border border-neutral-200 cursor-grab active:cursor-grabbing hover:border-neutral-900 transition-colors"
              >
                <img src={resolvePhotoUrl(url)} alt="Draggable" className="w-full h-full object-cover" />
                <div className="absolute top-1 left-1 bg-black/50 text-white rounded p-0.5">
                  <GripVertical className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Configure Spaces Modal */}
      {showSpaceModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">Configure available spaces</h3>
              <button
                type="button"
                onClick={() => setShowSpaceModal(false)}
                className="p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-neutral-500">
              Select only the spaces that exist in your property (e.g. skip Kitchen or Balcony for a Cave or Tent).
            </p>
            <div className="grid grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
              {ALL_SPACE_OPTIONS.map((opt) => {
                const selected = activeSpaces.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleSpace(opt.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'border-neutral-900 bg-neutral-900 text-white'
                        : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowSpaceModal(false)}
                className="px-5 py-2 rounded-xl bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Photos Modal */}
      {showAllPhotos && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">
                All photos ({allPhotos.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowAllPhotos(false)}
                className="p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 overflow-y-auto pr-1">
              {allPhotos.map((url) => (
                <div key={url} className="group relative aspect-square rounded-xl overflow-hidden border border-neutral-200">
                  <img src={resolvePhotoUrl(url)} alt="Listing photo" className="w-full h-full object-cover" />
                  {allowUpload && (
                    <button
                      type="button"
                      onClick={() => deletePhoto(url)}
                      title="Delete photo"
                      aria-label="Delete photo"
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
