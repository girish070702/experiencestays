'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle, Eye, EyeOff, Loader2, Lock, Trash2, X, XCircle } from 'lucide-react';
import { getAdminToken } from '@/lib/admin-auth';

export type AdminListingActionMode = 'approve' | 'reject' | 'delete';

interface AdminActionConfirmModalProps {
  isOpen: boolean;
  mode: AdminListingActionMode;
  application: { id: string; propertyTitle?: string; applicationNumber?: string } | null;
  onClose: () => void;
  onSuccess: (mode: AdminListingActionMode, id: string, updated?: any) => void;
}

export const AdminActionConfirmModal: React.FC<AdminActionConfirmModalProps> = ({
  isOpen,
  mode,
  application,
  onClose,
  onSuccess,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setReason('');
      setError(null);
      setIsSubmitting(false);
    }
  }, [isOpen, mode, application?.id]);

  if (!isOpen || !application) return null;

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'reject' && !reason.trim()) {
      setError('Please enter a rejection reason.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your Super Admin password to confirm.');
      return;
    }

    setIsSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const token = getAdminToken();

      const endpoint =
        mode === 'delete'
          ? `${apiUrl}/host-applications/admin/${application.id}/hard-delete`
          : mode === 'approve'
            ? `${apiUrl}/host-applications/admin/queries/${application.id}/approve`
            : `${apiUrl}/host-applications/admin/queries/${application.id}/reject`;

      const method = mode === 'delete' ? 'POST' : 'PATCH';
      const body =
        mode === 'reject'
          ? { reason: reason.trim(), password }
          : { password };

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.message || `Failed to ${mode} listing.`);
      }

      onSuccess(mode, application.id, json?.data);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Action failed. Please check your password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const title =
    mode === 'approve'
      ? 'Confirm Listing Approval'
      : mode === 'reject'
        ? 'Confirm Listing Rejection'
        : 'Permanent Hard Delete';

  const buttonClass =
    mode === 'approve'
      ? 'bg-emerald-600 hover:bg-emerald-700'
      : mode === 'reject'
        ? 'bg-amber-600 hover:bg-amber-700'
        : 'bg-rose-600 hover:bg-rose-700';

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm text-neutral-900">
            {mode === 'approve' && <CheckCircle className="w-4 h-4 text-emerald-600" />}
            {mode === 'reject' && <XCircle className="w-4 h-4 text-amber-600" />}
            {mode === 'delete' && <AlertTriangle className="w-4 h-4 text-rose-600" />}
            <span>{title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleConfirm} className="p-5 space-y-4">
          <p className="text-xs text-neutral-600 leading-relaxed">
            Target listing:{' '}
            <strong className="text-neutral-900">{application.propertyTitle || application.applicationNumber}</strong>
          </p>

          {mode === 'reject' && (
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Rejection Reason
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain why this listing is being rejected..."
                className="w-full p-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-neutral-900"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Enter Super Admin Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your admin password"
                autoFocus={mode !== 'reject'}
                className="w-full h-10 pl-9 pr-10 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-neutral-900"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-neutral-200 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60 cursor-pointer ${buttonClass}`}
            >
              {isSubmitting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : mode === 'delete' ? (
                <Trash2 className="w-3.5 h-3.5" />
              ) : mode === 'approve' ? (
                <CheckCircle className="w-3.5 h-3.5" />
              ) : (
                <XCircle className="w-3.5 h-3.5" />
              )}
              <span>Confirm</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
