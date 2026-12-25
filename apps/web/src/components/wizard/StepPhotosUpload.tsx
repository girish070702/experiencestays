'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ImagePlus, Plus, Trash2, Upload, AlertCircle } from 'lucide-react';
import { PartialMediaUploadError, uploadMediaImages } from '@/lib/media-upload';
import { ExperienceStaysLoader } from '../common/ExperienceStaysLoader';
import { HostListingDraft } from './wizard-types';

type DraftPhoto = HostListingDraft['photos'][number];

interface StepPhotosUploadProps {
  category: string;
  photos: DraftPhoto[];
  onChange: (photos: DraftPhoto[]) => void;
}

function normalizePhotoOrder(items: DraftPhoto[]): DraftPhoto[] {
  return items.map((item, idx) => ({
    ...item,
    isCover: idx === 0,
    orderIndex: idx,
  }));
}

export const StepPhotosUpload: React.FC<StepPhotosUploadProps> = ({
  category,
  photos,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const remainingSlots = 10 - photos.length;
    if (remainingSlots <= 0) {
      setUploadError('You can upload a maximum of 10 photos.');
      return;
    }

    const files = Array.from(fileList).slice(0, remainingSlots);
    setUploadError(null);
    setIsUploading(true);

    try {
      const uploaded = await uploadMediaImages(files, 'listings');
      const nextPhotos = normalizePhotoOrder([
        ...photos,
        ...uploaded.slice(0, remainingSlots).map((item, idx) => ({
          url: item.url,
          isCover: photos.length === 0 && idx === 0,
          orderIndex: photos.length + idx,
        })),
      ]);
      onChange(nextPhotos);
    } catch (err) {
      if (err instanceof PartialMediaUploadError && err.uploadedItems.length > 0) {
        const nextPhotos = normalizePhotoOrder([
          ...photos,
          ...err.uploadedItems.slice(0, remainingSlots).map((item, idx) => ({
            url: item.url,
            isCover: photos.length === 0 && idx === 0,
            orderIndex: photos.length + idx,
          })),
        ]);
        onChange(nextPhotos);
      }
      setUploadError(err instanceof Error ? err.message : 'Unable to upload selected photos.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemovePhoto = (removeIndex: number) => {
    const remaining = photos.filter((_, idx) => idx !== removeIndex);
    onChange(normalizePhotoOrder(remaining));
  };

  const handleSetAsCover = (targetIndex: number) => {
    const selected = photos[targetIndex];
    if (!selected) return;
    const reordered = [selected, ...photos.filter((_, idx) => idx !== targetIndex)];
    onChange(normalizePhotoOrder(reordered));
  };

  const openFilePicker = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full max-w-2xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
      <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
        Add some photos of your {category ? category.toLowerCase() : 'house'}
      </h2>
      <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
        You&apos;ll need at least 5 photos to get started. ({photos.length} added)
      </p>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => handleFilesSelected(e.target.files)}
        className="hidden"
      />

      {uploadError && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}

      {photos.length === 0 ? (
        <div
          role="button"
          tabIndex={0}
          onClick={openFilePicker}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openFilePicker();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFilesSelected(e.dataTransfer.files);
          }}
          className={`mt-8 rounded-2xl border-2 border-dashed p-10 sm:p-14 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${
            isDragging
              ? 'border-neutral-900 bg-neutral-50'
              : 'border-neutral-300 hover:border-neutral-900 bg-white'
          }`}
        >
          {isUploading ? (
            <ExperienceStaysLoader size="md" text="Uploading photos..." />
          ) : (
            <>
              <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-900 mb-4">
                <ImagePlus className="w-7 h-7" />
              </div>
              <p className="text-base sm:text-lg font-semibold text-neutral-900">
                Drag your photos here or browse from PC
              </p>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1.5">
                Choose at least 5 photos (JPG, PNG, or WEBP, up to 10 MB each)
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white">
                <Upload className="w-4 h-4" />
                Upload from your device
              </span>
            </>
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {photos[0] && (
            <div className="relative rounded-2xl overflow-hidden border-2 border-neutral-900 aspect-video shadow-sm group bg-neutral-100">
              <Image
                src={photos[0].url}
                alt="Cover Photo"
                fill
                className="object-contain"
              />
              <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded-full text-xs font-semibold text-neutral-900 shadow-sm">
                Cover Photo
              </div>
              <button
                type="button"
                aria-label="Remove cover photo"
                onClick={() => handleRemovePhoto(0)}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/65 text-white hover:bg-black transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {photos.slice(1).map((photo, idx) => {
              const actualIndex = idx + 1;
              return (
                <div
                  key={`${photo.url}-${actualIndex}`}
                  className="relative rounded-xl overflow-hidden border border-neutral-200 aspect-video group bg-neutral-100"
                >
                  <Image
                    src={photo.url}
                    alt={`Property photo ${actualIndex + 1}`}
                    fill
                    className="object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => handleSetAsCover(actualIndex)}
                    className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-white/95 text-[11px] font-semibold text-neutral-900 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 focus:opacity-100 transition-opacity cursor-pointer shadow-sm"
                  >
                    Make cover
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove photo ${actualIndex + 1}`}
                    onClick={() => handleRemovePhoto(actualIndex)}
                    className="absolute top-2 right-2 p-2 rounded-full bg-black/65 text-white hover:bg-black opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

            <button
              type="button"
              onClick={openFilePicker}
              disabled={isUploading || photos.length >= 10}
              className="rounded-xl border-2 border-dashed border-neutral-300 hover:border-neutral-900 p-4 aspect-video flex flex-col items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isUploading ? (
                <ExperienceStaysLoader size="sm" text="Uploading..." />
              ) : (
                <>
                  <Plus className="w-6 h-6 mb-1" />
                  <span className="text-xs font-semibold">Add more</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
