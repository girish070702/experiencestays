'use client';

import React, { useState } from 'react';
import { AlertTriangle, Loader2, Lock, Trash2, X } from 'lucide-react';
import { getAdminToken } from '@/lib/admin-auth';

interface DeleteListingModalProps {
  isOpen: boolean;
  application: { id: string; propertyTitle?: string; applicationNumber?: string } | null;
  onClose: () => void;
  onDeleted: (deletedId: string) => void;
}

export const DeleteListingModal: React.FC<DeleteListingModalProps> = ({
  isOpen,
  application,
  onClose,
  onDeleted,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen || !application) return null;

  const handleConfirmDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password.trim()) {
      setError('Please enter your Super Admin password to confirm.');
      return;
    }

    setIsDeleting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const token = getAdminToken();
      const res = await fetch(`${apiUrl}/host-applications/admin/${application.id}/hard-delete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ password }),
      });

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.message || 'Failed to delete listing.');
      }

      setPassword('');
      onDeleted(application.id);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Invalid password or delete failed.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
            <AlertTriangle className="w-4 h-4" />
            <span>Permanent Hard Delete</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleConfirmDelete} className="p-5 space-y-4">
          <p className="text-xs text-neutral-600 leading-relaxed">
            You are about to permanently delete{' '}
            <strong className="text-neutral-900">{application.propertyTitle || application.applicationNumber}</strong>.
            This action cannot be undone.
          </p>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Enter Super Admin Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your admin password"
                autoFocus
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-neutral-900"
              />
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
              disabled={isDeleting}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
            >
              {isDeleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
              <span>Confirm Hard Delete</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
