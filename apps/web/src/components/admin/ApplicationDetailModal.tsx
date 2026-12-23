'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  X,
  MapPin,
  CheckCircle,
  XCircle,
  Phone,
  Mail,
  Lock,
  Shield,
  Tag,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { getAdminToken } from '@/lib/admin-auth';
import { ApplicationDetailSections } from './ApplicationDetailSections';

interface ApplicationDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: any;
  onApplicationUpdated?: (updated: any) => void;
}

const STATUS_BADGE: Record<string, string> = {
  APPROVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  REJECTED: 'bg-rose-50 text-rose-700 border-rose-200',
  PENDING_REVIEW: 'bg-amber-50 text-amber-800 border-amber-200',
};

export const ApplicationDetailModal: React.FC<ApplicationDetailModalProps> = ({
  isOpen,
  onClose,
  application,
  onApplicationUpdated,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setShowRejectBox(false);
      setRejectReason('');
      setAdminPassword('');
      setActionError(null);
      setIsSubmitting(false);
    }
  }, [isOpen, application?.id]);

  if (!isOpen || !application) return null;

  const photos = Array.isArray(application.photos) ? application.photos : [];
  const highlights = Array.isArray(application.highlights) ? application.highlights : [];
  const amenityIds = Array.isArray(application.amenityIds) ? application.amenityIds : [];
  const resAddr = application.residentialAddress || {};
  const discounts = application.discounts || {};
  const safety = application.safetyDisclosures || {};

  const discountTags = [
    discounts.newListingPercent ? `New listing: ${discounts.newListingPercent}% off` : null,
    discounts.weeklyPercent ? `Weekly: ${discounts.weeklyPercent}% off` : null,
    discounts.monthlyPercent ? `Monthly: ${discounts.monthlyPercent}% off` : null,
    discounts.lastMinutePercent ? `Last-minute: ${discounts.lastMinutePercent}% off` : null,
    discounts.topRatedPercent ? `Top-rated: ${discounts.topRatedPercent}% off` : null,
  ].filter(Boolean) as string[];
  const safetyFlags = [
    safety.hasExteriorCameras ? 'Exterior security cameras present' : null,
    safety.hasNoiseMonitors ? 'Noise decibel monitors present' : null,
    safety.hasWeaponsOnProperty ? 'Weapons on property' : null,
  ].filter(Boolean) as string[];

  const handleDecision = async (action: 'approve' | 'reject') => {
    setActionError(null);
    if (!adminPassword.trim()) {
      setActionError('Please enter your Admin password to confirm.');
      return;
    }
    if (action === 'reject' && !rejectReason.trim()) {
      setActionError('Please enter a clear rejection reason for the host.');
      return;
    }

    const token = getAdminToken();
    if (!token) {
      setActionError('Admin session expired. Please log in again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const payload = action === 'reject'
        ? { reason: rejectReason.trim(), password: adminPassword }
        : { password: adminPassword };
      const res = await fetch(`${apiUrl}/host-applications/admin/queries/${application.id}/${action}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || `Failed to ${action} application`);
      }

      onApplicationUpdated?.(json.data);
      onClose();
    } catch (err: any) {
      setActionError(err.message || `Unable to ${action} listing.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col relative max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between pb-4 border-b border-neutral-200 gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-md">
                {application.applicationNumber}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${STATUS_BADGE[application.status] || STATUS_BADGE.PENDING_REVIEW}`}>
                {application.status}
              </span>
              <span className="text-xs text-neutral-400">
                Submitted {new Date(application.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-neutral-900 mt-2">{application.propertyTitle}</h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              <span>{application.formattedAddress}</span>
              {application.latitude != null && application.longitude != null && (
                <span className="font-mono text-[11px] bg-neutral-100 px-2 py-0.5 rounded">
                  {Number(application.latitude).toFixed(4)}, {Number(application.longitude).toFixed(4)}
                </span>
              )}
            </div>
          </div>

          <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-neutral-800">
          {(application.status === 'REJECTED' ||
            (application as any).systemStatus === 'REJECTED_BY_SYSTEM') &&
            (application.rejectionReason || (application as any).autoBlockReason) && (
            <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50 text-xs text-rose-800 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">
                  {(application as any).systemStatus === 'REJECTED_BY_SYSTEM' &&
                  application.status !== 'REJECTED'
                    ? 'System Flag / Rejection Reason:'
                    : 'Rejection Reason:'}
                </span>
                <span>{application.rejectionReason || (application as any).autoBlockReason}</span>
              </div>
            </div>
          )}

          {/* Photos Gallery */}
          <div>
            <h3 className="font-bold text-xs text-neutral-500 uppercase tracking-wider mb-3">
              Submitted Photographs ({photos.length})
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {photos.map((p: any, idx: number) => (
                <div key={idx} className="relative rounded-xl overflow-hidden aspect-video border border-neutral-200 bg-neutral-100">
                  <Image src={p.url} alt={`Property ${idx + 1}`} fill className="object-cover" unoptimized />
                  {p.isCover && (
                    <span className="absolute bottom-1.5 left-1.5 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-center">
            <div>
              <span className="text-[11px] text-neutral-400 block">Category</span>
              <span className="font-bold text-sm text-neutral-900">{application.category}</span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Place Type</span>
              <span className="font-bold text-sm text-neutral-900">{application.placeType}</span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Guests / Beds</span>
              <span className="font-bold text-sm text-neutral-900">{application.guestCapacity} Guests • {application.beds} Beds</span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Rooms / Baths</span>
              <span className="font-bold text-sm text-neutral-900">{application.bedrooms} Bedrm • {application.bathrooms} Bath</span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Base Price</span>
              <span className="font-extrabold text-sm text-emerald-700">
                ₹{((Number(application.basePricePaise) || 0) / 100).toLocaleString('en-IN')} / night
              </span>
            </div>
          </div>

          <ApplicationDetailSections application={application} />

          {/* Description & Highlights */}
          <div>
            <h3 className="font-bold text-xs text-neutral-500 uppercase tracking-wider mb-2">Description &amp; Highlights</h3>
            {highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {highlights.map((h: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold">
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
            <h3 className="font-bold text-xs text-neutral-500 uppercase tracking-wider mb-2">
              Amenities Declared ({amenityIds.length})
            </h3>
            {amenityIds.length === 0 ? (
              <p className="text-xs text-neutral-400">No amenities selected.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {amenityIds.map((am: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200">
                    ✓ {am}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Pricing, Discounts & Safety */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50/60 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-neutral-900 uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5" />
                <span>Booking, Pricing &amp; Discounts</span>
              </div>
              <p><span className="text-neutral-500">Booking Type:</span> <span className="font-semibold">{application.bookingType}</span></p>
              <p><span className="text-neutral-500">Weekend Surcharge:</span> <span className="font-semibold">{application.hasWeekendSurcharge ? `+${application.weekendSurchargeRate}%` : 'Disabled'}</span></p>
              <p><span className="text-neutral-500">Location Pin:</span> <span className="font-semibold">{application.isPreciseLocation ? 'Exact Pin' : 'Approximate Zone'}</span></p>
              {application.placeType === 'ROOM' && (
                <p><span className="text-neutral-500">Bedroom Lock:</span> <span className="font-semibold">{application.hasBedroomLock ? 'Yes' : 'No'}</span></p>
              )}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {discountTags.length > 0 ? discountTags.map((d) => (
                  <span key={d} className="px-2 py-0.5 rounded bg-white border border-neutral-200 font-medium">{d}</span>
                )) : <span className="text-neutral-400">No promotional discounts set</span>}
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50/60 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-neutral-900 uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5" />
                <span>Safety Disclosures</span>
              </div>
              {safetyFlags.length > 0 ? (
                <ul className="list-disc pl-4 space-y-1 text-neutral-700 font-medium">
                  {safetyFlags.map((flag) => <li key={flag}>{flag}</li>)}
                </ul>
              ) : (
                <p className="text-neutral-500">No cameras, noise monitors, or weapons declared.</p>
              )}
              {application.queryNotes && (
                <p className="pt-2 border-t border-neutral-200 text-neutral-600">
                  <span className="font-semibold">Notes:</span> {application.queryNotes}
                </p>
              )}
            </div>
          </div>

          {/* Residential Address (Private Regulatory Data) */}
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/60 text-xs">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-amber-800" />
              <h3 className="font-bold text-sm text-amber-900 uppercase tracking-wider">
                Confidential Residential &amp; Regulatory Information
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-neutral-500 block">Residential Address:</span>
                <span className="font-semibold text-neutral-900">
                  {[resAddr.flatHouse, resAddr.streetAddress, resAddr.landmark, resAddr.locality, resAddr.city, resAddr.state, resAddr.pinCode, resAddr.country].filter(Boolean).join(', ') || 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block">Hosting Entity:</span>
                <span className="font-bold text-neutral-900">
                  {application.isBusinessEntity ? 'Registered Business Entity' : 'Individual Host'}
                </span>
              </div>
            </div>
          </div>

          {/* Applicant Contact */}
          <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs text-neutral-400 block">Host Contact Details</span>
              <span className="font-bold text-base text-neutral-900">{application.applicantName}</span>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 mt-1">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-neutral-400" />{application.applicantEmail}</span>
                {application.applicantPhone && (
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-neutral-400" />{application.applicantPhone}</span>
                )}
              </div>
            </div>
          </div>

          {showRejectBox && (
            <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50/60 space-y-2">
              <label className="block text-xs font-bold text-rose-900">Rejection Reason (visible to host)</label>
              <textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Explain what needs to be fixed (e.g. blurry cover photo, incomplete address)..."
                className="w-full rounded-xl border border-rose-200 bg-white p-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
          )}

          {(application.status !== 'APPROVED' || application.status !== 'REJECTED') && (
            <div className="p-3.5 rounded-2xl border border-neutral-200 bg-neutral-50/70 space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800">Admin Password (Required to Approve / Reject)</label>
              <input type="password" value={adminPassword} onChange={(e) => setAdminPassword(e.target.value)} placeholder="Enter Super Admin password..." className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900" />
            </div>
          )}

          {actionError && (
            <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              {actionError}
            </p>
          )}
        </div>

        {/* Action Footer */}
        <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onClose} disabled={isSubmitting} className="px-5 py-2.5 rounded-xl border border-neutral-300 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer">
            Close
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {showRejectBox ? (
              <>
                <button type="button" onClick={() => setShowRejectBox(false)} disabled={isSubmitting} className="px-4 py-2.5 rounded-xl border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer">
                  Cancel
                </button>
                <button type="button" onClick={() => handleDecision('reject')} disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 disabled:opacity-60 cursor-pointer">
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                  Confirm Reject
                </button>
              </>
            ) : (
              <>
                {application.status !== 'REJECTED' && (
                  <button type="button" onClick={() => setShowRejectBox(true)} disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 font-semibold text-sm hover:bg-rose-100 cursor-pointer">
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                )}
                {application.status !== 'APPROVED' && (
                  <button type="button" onClick={() => handleDecision('approve')} disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer shadow-xs">
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    Approve &amp; Publish
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
