'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '../../../components/common/ExperienceStaysLoader';
import {
  AlertCircle,
  Search,
  CheckCircle2,
  Clock,
  RefreshCw,
  Mail,
  Phone,
  Loader2,
  Ban,
  CheckCircle,
  X,
  FileText,
  Calendar,
  Eye,
} from 'lucide-react';

interface UserAppealItem {
  id: string;
  userId: string;
  statement: string;
  appealNumber: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewNotes: string | null;
  reviewedAt: string | null;
  createdAt: string;
  user: {
    id: string;
    email: string;
    phone: string | null;
    firstName: string;
    lastName: string;
    status: string;
  };
}

export default function AdminUserAppealsPage() {
  const router = useRouter();
  const [appeals, setAppeals] = useState<UserAppealItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAppeal, setSelectedAppeal] = useState<UserAppealItem | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const fetchAppeals = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
    if (!token) {
      router.push('/admin/login');
      return;
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/admin/appeals`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('adminAccessToken');
        localStorage.removeItem('adminUser');
        router.push('/admin/login');
        return;
      }

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to fetch user appeals');
      }

      setAppeals(Array.isArray(json.data) ? json.data : []);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load user appeals list.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReviewAppeal = async (appealId: string, decision: 'APPROVED' | 'REJECTED') => {
    setIsActionLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/admin/appeals/${appealId}/review`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ decision }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to adjudicate appeal.');
      }

      if (decision === 'APPROVED') {
        setSuccessMsg('Appeal ACCEPTED. The user account has been automatically unblocked (ACTIVE).');
      } else {
        setSuccessMsg('Appeal REJECTED. The user account remains blocked (SUSPENDED).');
      }
      setTimeout(() => setSuccessMsg(null), 6000);
      setSelectedAppeal(null);
      await fetchAppeals();
    } catch (err: any) {
      setErrorMsg(err.message || 'Adjudication failed.');
    } finally {
      setIsActionLoading(false);
    }
  };

  useEffect(() => {
    fetchAppeals();
  }, []);

  const filteredAppeals = appeals.filter((a) => {
    const term = searchTerm.toLowerCase();
    const fullName = `${a.user.firstName} ${a.user.lastName}`.toLowerCase();
    return (
      fullName.includes(term) ||
      a.user.email.toLowerCase().includes(term) ||
      (a.user.phone && a.user.phone.includes(term)) ||
      a.statement.toLowerCase().includes(term) ||
      a.status.toLowerCase().includes(term)
    );
  });

  const totalAppeals = appeals.length;
  const pendingCount = appeals.filter((a) => a.status === 'PENDING').length;
  const approvedCount = appeals.filter((a) => a.status === 'APPROVED').length;
  const rejectedCount = appeals.filter((a) => a.status === 'REJECTED').length;

  const formatDateTime = (dateStr?: string) => {
    if (!dateStr) return { date: '26 Nov 2026', time: '16:20' };
    try {
      const d = new Date(dateStr);
      const date = d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const time = d.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      return { date, time };
    } catch {
      return { date: dateStr, time: '' };
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#f8fafc] flex text-neutral-900 font-sans antialiased">
      {/* Fixed Left Sidebar */}
      <AdminSidebar />

      {/* Main Content Area (Scrolls independently) */}
      <div className="flex-1 h-screen overflow-y-auto flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-18 bg-white border-b border-neutral-200/80 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
              Users Appeals
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Review statements and adjudicate suspended account reinstatement requests
            </p>
          </div>

          <button
            type="button"
            onClick={fetchAppeals}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] w-full mx-auto space-y-6 flex-1 flex flex-col">
          {/* KPI Cards Row (4 Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Total Appeals
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {totalAppeals}
                </span>
                <span className="text-[11px] text-neutral-400 block">submissions</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Pending Review
                </span>
                <span className="text-2xl font-extrabold text-amber-600 mt-0.5 block leading-tight">
                  {pendingCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">requires action</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Approved &amp; Unblocked
                </span>
                <span className="text-2xl font-extrabold text-emerald-600 mt-0.5 block leading-tight">
                  {approvedCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">reinstated</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <Ban className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Rejected
                </span>
                <span className="text-2xl font-extrabold text-rose-600 mt-0.5 block leading-tight">
                  {rejectedCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">remains blocked</span>
              </div>
            </div>
          </div>

          {/* Search Box & Counter Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by user, email, statement..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-900 shadow-2xs placeholder:text-neutral-400"
              />
            </div>

            <span className="text-xs text-neutral-400 font-medium self-end sm:self-center">
              Showing {filteredAppeals.length} of {totalAppeals} appeals
            </span>
          </div>

          {/* Success Banner */}
          {successMsg && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setSuccessMsg(null)}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Error Banner */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Appeals Table */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs overflow-hidden flex-1 flex flex-col">
            {isLoading ? (
              <div className="py-24 flex flex-col items-center justify-center">
                <ExperienceStaysLoader size="md" text="Loading user appeals..." />
              </div>
            ) : filteredAppeals.length === 0 ? (
              <div className="py-24 text-center text-neutral-400 space-y-2">
                <AlertCircle className="w-10 h-10 mx-auto text-neutral-300" />
                <p className="text-base font-semibold text-neutral-700">No user appeals found</p>
                <p className="text-xs text-neutral-400">
                  When a suspended user submits an appeal statement, it will appear here for review.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-xs text-neutral-600">
                  <thead className="bg-white border-b border-neutral-100 text-neutral-400 uppercase tracking-wider font-semibold text-[10px]">
                    <tr>
                      <th className="py-4 px-6 font-semibold">User</th>
                      <th className="py-4 px-6 font-semibold">Contact</th>
                      <th className="py-4 px-6 font-semibold">Attempt</th>
                      <th className="py-4 px-6 font-semibold">Statement</th>
                      <th className="py-4 px-6 font-semibold">Date &amp; Time</th>
                      <th className="py-4 px-6 font-semibold text-center">Status</th>
                      <th className="py-4 px-6 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredAppeals.map((appeal) => {
                      const dt = formatDateTime(appeal.createdAt);
                      const initial = appeal.user.firstName
                        ? appeal.user.firstName.charAt(0).toUpperCase()
                        : 'U';
                      const isPending = appeal.status === 'PENDING';
                      const isApproved = appeal.status === 'APPROVED';
                      const isRejected = appeal.status === 'REJECTED';

                      return (
                        <tr key={appeal.id} className="hover:bg-neutral-50/80 transition-colors">
                          {/* User Details */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-700 font-bold text-xs flex items-center justify-center shrink-0">
                                {initial}
                              </div>
                              <div>
                                <p className="font-bold text-xs text-neutral-900">
                                  {appeal.user.firstName} {appeal.user.lastName}
                                </p>
                                <span className="text-[10px] text-neutral-400 font-mono">
                                  ID: {appeal.user.id.slice(0, 8)}...
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Contact Info */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 text-xs text-neutral-700">
                                <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                <span>{appeal.user.email}</span>
                              </div>
                              {appeal.user.phone ? (
                                <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                                  <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                  <span>{appeal.user.phone}</span>
                                </div>
                              ) : (
                                <div className="text-[11px] text-neutral-400 italic">
                                  No mobile added
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Attempt Badge */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wide uppercase border ${
                                appeal.appealNumber === 1
                                  ? 'bg-blue-50 text-blue-700 border-blue-100'
                                  : 'bg-purple-50 text-purple-700 border-purple-100'
                              }`}
                            >
                              {appeal.appealNumber === 1 ? '1st Appeal' : '2nd Appeal'}
                            </span>
                          </td>

                          {/* Statement Preview */}
                          <td className="py-4 px-6 max-w-xs">
                            <div className="text-xs text-neutral-800 line-clamp-2 leading-relaxed">
                              &ldquo;{appeal.statement}&rdquo;
                            </div>
                            <button
                              type="button"
                              onClick={() => setSelectedAppeal(appeal)}
                              className="mt-1 text-[11px] font-semibold text-rose-600 hover:text-rose-800 inline-flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Read statement</span>
                            </button>
                          </td>

                          {/* Date & Time */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 text-neutral-700 text-xs">
                                <Calendar className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                <span>{dt.date}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-neutral-400 text-[11px]">
                                <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                <span>{dt.time}</span>
                              </div>
                            </div>
                          </td>

                          {/* Status */}
                          <td className="py-4 px-6 whitespace-nowrap text-center">
                            {isPending ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-amber-50 text-amber-700 border border-amber-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                <span>PENDING</span>
                              </span>
                            ) : isApproved ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span>APPROVED</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-red-50 text-red-700 border border-red-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                <span>REJECTED</span>
                              </span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-6 whitespace-nowrap text-right">
                            {isPending ? (
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  disabled={isActionLoading}
                                  onClick={() => handleReviewAppeal(appeal.id, 'APPROVED')}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition-colors"
                                >
                                  <CheckCircle className="w-3.5 h-3.5" />
                                  <span>Accept Appeal</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={isActionLoading}
                                  onClick={() => handleReviewAppeal(appeal.id, 'REJECTED')}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50/50 hover:bg-rose-100 text-rose-700 font-semibold text-xs transition-colors"
                                >
                                  <Ban className="w-3.5 h-3.5" />
                                  <span>Reject Appeal</span>
                                </button>
                              </div>
                            ) : isApproved ? (
                              <span className="text-xs font-semibold text-emerald-700">
                                Account Unblocked
                              </span>
                            ) : (
                              <span className="text-xs text-neutral-400 font-medium">
                                Account Blocked
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Full Statement Inspection Modal */}
      {selectedAppeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-scale-in">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-neutral-900 text-base">
                  Appeal Statement (#{selectedAppeal.appealNumber})
                </h3>
                <p className="text-xs text-neutral-500">
                  User: {selectedAppeal.user.firstName} {selectedAppeal.user.lastName} (
                  {selectedAppeal.user.email})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppeal(null)}
                className="text-neutral-400 hover:text-neutral-700 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm text-neutral-800 leading-relaxed max-h-60 overflow-y-auto whitespace-pre-wrap">
              {selectedAppeal.statement}
            </div>

            {selectedAppeal.status === 'PENDING' ? (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={isActionLoading}
                  onClick={() => handleReviewAppeal(selectedAppeal.id, 'REJECTED')}
                  className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors"
                >
                  Reject Appeal
                </button>
                <button
                  type="button"
                  disabled={isActionLoading}
                  onClick={() => handleReviewAppeal(selectedAppeal.id, 'APPROVED')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  {isActionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Accept Appeal &amp; Unblock User</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAppeal(null)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-white text-xs font-semibold hover:bg-black transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}