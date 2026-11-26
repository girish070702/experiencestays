'use client';

import React from 'react';
import Image from 'next/image';
import {
  X,
  MapPin,
  Home,
  CheckCircle,
  Calendar,
  Clock,
  Phone,
  Mail,
  User,
  Shield,
  Eye,
  IndianRupee,
  Lock,
  Building,
} from 'lucide-react';

interface ApplicationDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: any;
}

export const ApplicationDetailModal: React.FC<ApplicationDetailModalProps> = ({
  isOpen,
  onClose,
  application,
}) => {
  if (!isOpen || !application) return null;

  const photos = Array.isArray(application.photos) ? application.photos : [];
  const highlights = Array.isArray(application.highlights) ? application.highlights : [];
  const amenityIds = Array.isArray(application.amenityIds) ? application.amenityIds : [];
  const resAddr = application.residentialAddress || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col relative max-h-[92vh] overflow-y-auto">
        {/* Header Bar */}
        <div className="flex items-start justify-between pb-4 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-md">
                {application.applicationNumber}
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                {application.status}
              </span>
              <span className="text-xs text-neutral-400">
                Submitted on {new Date(application.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-neutral-900 mt-2">
              {application.propertyTitle}
            </h2>
            <div className="flex items-center gap-2 text-xs text-neutral-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-rose-600" />
              <span>{application.formattedAddress}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-6 space-y-8 text-neutral-800">
          {/* Photos Gallery */}
          <div>
            <h3 className="font-bold text-sm text-neutral-900 uppercase tracking-wider mb-3">
              Submitted Photographs ({photos.length})
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {photos.map((p: any, idx: number) => (
                <div
                  key={idx}
                  className="relative rounded-xl overflow-hidden aspect-video border border-neutral-200 shadow-xs"
                >
                  <Image src={p.url} alt={`Property ${idx + 1}`} fill className="object-cover" />
                  {p.isCover && (
                    <span className="absolute bottom-1.5 left-1.5 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-center">
            <div>
              <span className="text-xs text-neutral-400 block">Category</span>
              <span className="font-bold text-sm text-neutral-900">{application.category}</span>
            </div>
            <div>
              <span className="text-xs text-neutral-400 block">Place Type</span>
              <span className="font-bold text-sm text-neutral-900">{application.placeType}</span>
            </div>
            <div>
              <span className="text-xs text-neutral-400 block">Capacity</span>
              <span className="font-bold text-sm text-neutral-900">
                {application.guestCapacity} Guests &bull; {application.bedrooms} Beds
              </span>
            </div>
            <div>
              <span className="text-xs text-neutral-400 block">Base Price</span>
              <span className="font-extrabold text-sm text-emerald-700">
                ₹{((Number(application.basePricePaise) || 0) / 100).toLocaleString('en-IN')} / night
              </span>
            </div>
          </div>

          {/* Description & Highlights */}
          <div>
            <h3 className="font-bold text-sm text-neutral-900 uppercase tracking-wider mb-2">
              Property Description &amp; Highlights
            </h3>
            {highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {highlights.map((h: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold"
                  >
                    {h}
                  </span>
                ))}
              </div>
            )}
            <p className="text-sm text-neutral-700 leading-relaxed bg-neutral-50 p-4 rounded-xl border border-neutral-200">
              {application.propertyDescription || 'No description provided.'}
            </p>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-bold text-sm text-neutral-900 uppercase tracking-wider mb-2">
              Amenities Declared ({amenityIds.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {amenityIds.map((am: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200"
                >
                  &check; {am}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Commercial Rules */}
          <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50/50">
            <h3 className="font-bold text-sm text-neutral-900 uppercase tracking-wider mb-3">
              Commercial &amp; Booking Configuration
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-neutral-400 block">Booking Flow:</span>
                <span className="font-bold text-neutral-900">{application.bookingType}</span>
              </div>
              <div>
                <span className="text-neutral-400 block">Weekend Surcharge:</span>
                <span className="font-bold text-neutral-900">
                  {application.hasWeekendSurcharge ? `Enabled (+${application.weekendSurchargeRate}%)` : 'Disabled'}
                </span>
              </div>
              <div>
                <span className="text-neutral-400 block">Location Precision:</span>
                <span className="font-bold text-neutral-900">
                  {application.isPreciseLocation ? 'Exact Pin' : 'Approximate Zone'}
                </span>
              </div>
            </div>
          </div>

          {/* Residential Address (Private Regulatory Data) */}
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/60">
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-4 h-4 text-amber-800" />
              <h3 className="font-bold text-sm text-amber-900 uppercase tracking-wider">
                Confidential Residential &amp; Regulatory Information
              </h3>
            </div>
            <p className="text-xs text-amber-800 mb-3">
              This data is strictly private for tax and regulatory verification. Not exposed to guests.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-neutral-500 block">Residential Address:</span>
                <span className="font-semibold text-neutral-900">
                  {resAddr.flatHouse ? `${resAddr.flatHouse}, ` : ''}
                  {resAddr.streetAddress || 'N/A'}, {resAddr.city || ''}, {resAddr.state || ''} &ndash;{' '}
                  <span className="font-mono font-bold">{resAddr.pinCode || 'N/A'}</span>
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block">Hosting as Registered Business:</span>
                <span className="font-bold text-neutral-900">
                  {application.isBusinessEntity ? 'Yes (Registered Business Entity)' : 'No (Individual Host)'}
                </span>
              </div>
            </div>
          </div>

          {/* Applicant Contact */}
          <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-neutral-400 block">Host Contact Details</span>
              <span className="font-bold text-base text-neutral-900">{application.applicantName}</span>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 mt-1">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  {application.applicantEmail}
                </span>
                {application.applicantPhone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    {application.applicantPhone}
                  </span>
                )}
              </div>
            </div>

            <div className="shrink-0 text-xs text-neutral-400 italic">
              View-only mode (No action buttons per design specification)
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-neutral-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white font-semibold text-sm hover:bg-black transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
