'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, RefreshCw, ShieldAlert, ShieldCheck, Unlock, X } from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';
import { clearAdminSession, getAdminToken } from '@/lib/admin-auth';

interface BlockedIpItem {
  id: string;
  ipAddress: string;
  reason: string;
  isPermanent: boolean;
  expiresAt: string | null;
  createdAt: string;
}

function formatIpAddress(ip: string): string {
  if (ip === '::1' || ip === '::ffff:127.0.0.1' || ip === '127.0.0.1') {
    return '127.0.0.1 (Localhost)';
  }
  return ip.replace(/^::ffff:/, '');
}

export default function AdminBlockedIpsPage() {
  const router = useRouter();
  const [ips, setIps] = useState<BlockedIpItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unblockTarget, setUnblockTarget] = useState<BlockedIpItem | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const fetchBlockedIps = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const token = getAdminToken();
      if (!token) {
        router.push('/admin/login');
        return;
      }
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/moderation/blocked-ips`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        clearAdminSession();
        router.push('/admin/login');
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.message || 'Failed to load blocked IPs.');
      }
      setIps(Array.isArray(json?.data) ? json.data : []);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to load blocked IPs.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlockedIps();
  }, []);

  const handleConfirmUnblock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unblockTarget) return;
    setModalError(null);
    if (!password.trim()) {
      setModalError('Please enter your Super Admin password.');
      return;
    }
    setIsLoading(true);
    try {
      const token = getAdminToken();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/moderation/blocked-ips/${unblockTarget.id}/unblock`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ password }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.message || 'Failed to unblock IP.');
      }
      setIps((prev) => prev.filter((item) => item.id !== unblockTarget.id));
      setUnblockTarget(null);
      setPassword('');
    } catch (err: any) {
      setModalError(err?.message || 'Invalid password or unblock failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-8 max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-rose-600 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>Network Security</span>
            </div>
            <h1 className="text-2xl font-bold text-neutral-900">Blocked IPs</h1>
            <p className="text-sm text-neutral-500">
              View and unblock network IP addresses blocked for repeated fraud activity.
            </p>
          </div>
          <button
            type="button"
            onClick={fetchBlockedIps}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer self-start"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMsg}
          </div>
        )}

        <div className="rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  <th className="py-3.5 px-4">IP Address</th>
                  <th className="py-3.5 px-4">Reason</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Accounts</th>
                  <th className="py-3.5 px-4">Listings</th>
                  <th className="py-3.5 px-4">Blocked At</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/80">
                {isLoading && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-neutral-400">
                      <ExperienceStaysLoader size="sm" text="Loading blocked IPs..." />
                    </td>
                  </tr>
                )}
                {!isLoading && ips.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-neutral-400">
                      <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
                      <span>No blocked IP addresses right now.</span>
                    </td>
                  </tr>
                )}
                {!isLoading &&
                  ips.map((item) => (
                    <tr key={item.id} className="hover:bg-neutral-50/60">
                      <td className="py-4 px-4 font-mono font-bold text-neutral-900 whitespace-nowrap">
                        {formatIpAddress(item.ipAddress)}
                      </td>
                      <td className="py-4 px-4 text-neutral-600 max-w-md">{item.reason}</td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                          {item.isPermanent ? 'Permanent' : 'Temporary'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs font-semibold text-neutral-700">
                        {(item as any).accountsCount ?? 0}
                      </td>
                      <td className="py-4 px-4 text-xs font-semibold text-neutral-700">
                        {(item as any).listingsCount ?? 0}
                      </td>
                      <td className="py-4 px-4 text-neutral-500 whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleString('en-IN')}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setUnblockTarget(item);
                            setPassword('');
                            setModalError(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold cursor-pointer"
                        >
                          <Unlock className="w-3.5 h-3.5" />
                          <span>Unblock</span>
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {unblockTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-neutral-900">
                <Unlock className="w-4 h-4 text-emerald-600" />
                <span>Confirm Unblock IP</span>
              </div>
              <button
                type="button"
                onClick={() => setUnblockTarget(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleConfirmUnblock} className="p-5 space-y-4">
              <p className="text-xs text-neutral-600">
                Unblock network IP <strong className="text-neutral-900">{formatIpAddress(unblockTarget.ipAddress)}</strong>?
              </p>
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
                    autoFocus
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
              {modalError && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {modalError}
                </p>
              )}
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setUnblockTarget(null)}
                  className="px-4 py-2 rounded-xl border border-neutral-200 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Unblock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
