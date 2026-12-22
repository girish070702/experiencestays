'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { showAppPrompt } from '@/components/common/AppDialogProvider';

interface VerificationItem {
  id: string;
  docType: string;
  aadhaarNumber: string | null;
  legalFirstName: string | null;
  legalLastName: string | null;
  preferredName: string | null;
  dateOfBirth: string | null;
  frontImage: string | null;
  backImage: string | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejectionReason: string | null;
  createdAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    isPhoneVerified: boolean;
    isIdentityVerified: boolean;
    roles: { role: { name: string } }[];
  };
}

export default function AdminUserVerificationPage() {
  const [items, setItems] = useState<VerificationItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [loading, setLoading] = useState<boolean>(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const getToken = () =>
    typeof window !== 'undefined'
      ? localStorage.getItem('adminAccessToken') ||
        localStorage.getItem('accessToken')
      : null;

  const fetchVerifications = useCallback(async () => {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch(
        `${apiUrl}/user-verifications/admin?status=${statusFilter}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (res.ok) {
        const json = await res.json().catch(() => null);
        setItems(Array.isArray(json?.data) ? json.data : []);
      }
    } catch {
      // Ignore transient network errors
    } finally {
      setLoading(false);
    }
  }, [apiUrl, statusFilter]);

  useEffect(() => {
    fetchVerifications();
  }, [fetchVerifications]);

  const handleReview = async (
    id: string,
    decision: 'APPROVED' | 'REJECTED',
  ) => {
    const token = getToken();
    if (!token) return;
    let rejectionReason: string | undefined;
    if (decision === 'REJECTED') {
      const input = await showAppPrompt({
        title: 'Reject verification',
        message: 'Enter rejection reason (optional):',
        defaultValue: 'Document details did not match.',
        confirmLabel: 'Reject',
      });
      if (input === null) return;
      rejectionReason = input;
    }

    setBusyId(id);
    try {
      const res = await fetch(
        `${apiUrl}/user-verifications/admin/${id}/review`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ decision, rejectionReason }),
        },
      );
      if (res.ok) {
        await fetchVerifications();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <AdminSidebar />
      <div className="p-6 w-full max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 flex items-center gap-2.5">
              <FileCheck2 className="w-6 h-6 text-rose-600" />
              User Verification
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              Review submitted identity documents, legal name &amp; DOB details,
              and approve or reject user verification.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchVerifications}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'PENDING', 'APPROVED', 'REJECTED'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                statusFilter === st
                  ? 'bg-neutral-900 text-white'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
            Loading verification requests...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
            No user verification submissions found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-neutral-900">
                        {item.user.firstName} {item.user.lastName}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.status === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-700'
                            : item.status === 'REJECTED'
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status}
                      </span>
                      {item.user.isIdentityVerified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <ShieldCheck className="w-3 h-3" />
                          Verified Profile
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">
                      {item.user.email} • {item.user.phone || 'No phone'} • Doc:{' '}
                      <span className="font-semibold text-neutral-800">
                        {item.docType}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === item.id || item.status === 'APPROVED'}
                      onClick={() => handleReview(item.id, 'APPROVED')}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={busyId === item.id || item.status === 'REJECTED'}
                      onClick={() => handleReview(item.id, 'REJECTED')}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  </div>
                </div>

                {/* Legal Details */}
                {(item.aadhaarNumber ||
                  item.legalFirstName ||
                  item.legalLastName ||
                  item.preferredName ||
                  item.dateOfBirth) && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-xl bg-neutral-50 border border-neutral-100 p-3.5 text-xs">
                    {item.aadhaarNumber && (
                      <div>
                        <div className="text-neutral-400">Aadhaar Number</div>
                        <div className="font-semibold font-mono text-neutral-900 mt-0.5">
                          {item.aadhaarNumber}
                        </div>
                      </div>
                    )}
                    <div>
                      <div className="text-neutral-400">Legal First Name</div>
                      <div className="font-semibold text-neutral-900 mt-0.5">
                        {item.legalFirstName || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-400">Legal Last Name</div>
                      <div className="font-semibold text-neutral-900 mt-0.5">
                        {item.legalLastName || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-400">Preferred Name</div>
                      <div className="font-semibold text-neutral-900 mt-0.5">
                        {item.preferredName || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-400">Date of Birth</div>
                      <div className="font-semibold text-neutral-900 mt-0.5">
                        {item.dateOfBirth || '—'}
                      </div>
                    </div>
                  </div>
                )}

                {/* Document Images */}
                {(item.frontImage || item.backImage) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {item.frontImage && (
                      <div className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50">
                        <div className="px-3 py-1.5 text-[11px] font-semibold text-neutral-600 border-b border-neutral-200 bg-white">
                          Front Image
                        </div>
                        <img
                          src={item.frontImage}
                          alt="Document front"
                          className="w-full h-52 object-contain bg-neutral-100"
                        />
                      </div>
                    )}
                    {item.backImage && (
                      <div className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50">
                        <div className="px-3 py-1.5 text-[11px] font-semibold text-neutral-600 border-b border-neutral-200 bg-white">
                          Back Image
                        </div>
                        <img
                          src={item.backImage}
                          alt="Document back"
                          className="w-full h-52 object-contain bg-neutral-100"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
