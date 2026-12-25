'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AdminSidebar } from '../../../../components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '../../../../components/common/ExperienceStaysLoader';
import { showAppAlert } from '../../../../components/common/AppDialogProvider';
import {
  Inbox,
  Search,
  RefreshCw,
  Eye,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  X,
  Loader2,
  FileText,
  Save,
} from 'lucide-react';

interface QueryItem {
  id: string;
  referenceNumber: string;
  userId: string | null;
  name: string;
  email: string;
  phone: string | null;
  category: string;
  subject: string;
  message: string;
  status: 'UNREAD' | 'READ' | 'RESOLVED' | 'ARCHIVED';
  internalNotes: string | null;
  createdAt: string;
  resolvedAt: string | null;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
  } | null;
}

const STATUS_TABS = [
  { id: 'ALL', label: 'All Queries' },
  { id: 'UNREAD', label: 'Unread' },
  { id: 'READ', label: 'Read' },
  { id: 'RESOLVED', label: 'Resolved' },
];

export default function AdminQueriesDeskPage() {
  const router = useRouter();
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Inspection Drawer/Modal State
  const [activeQuery, setActiveQuery] = useState<QueryItem | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [internalNoteText, setInternalNoteText] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [noteSuccess, setNoteSuccess] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  // Fetch queries
  const fetchQueries = async () => {
    setIsLoading(true);
    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
      if (!token) {
        router.push('/admin/login');
        return;
      }
      const res = await fetch(`${apiUrl}/help/admin/queries`, {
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
        throw new Error(json?.message || 'Failed to load queries.');
      }
      setFetchError(null);
      setQueries(json.data || []);
    } catch (err: any) {
      setFetchError(err?.message || 'Failed to load queries.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  // Filtered queries
  const filteredQueries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return queries.filter((item) => {
      const matchesStatus = selectedStatus === 'ALL' || item.status === selectedStatus;
      const matchesSearch =
        !q ||
        item.referenceNumber.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [queries, selectedStatus, searchQuery]);

  // Open Inspection Drawer
  const handleInspectQuery = (item: QueryItem) => {
    setActiveQuery(item);
    setInternalNoteText(item.internalNotes || '');
    setNoteSuccess(false);

    // Auto mark as READ if currently UNREAD
    if (item.status === 'UNREAD') {
      updateStatus(item.id, 'READ', item.internalNotes || undefined);
    }
  };

  // Update Status Handler
  const updateStatus = async (id: string, newStatus: 'UNREAD' | 'READ' | 'RESOLVED', notes?: string) => {
    setIsUpdatingStatus(true);
    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
      const res = await fetch(`${apiUrl}/help/admin/queries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: newStatus,
          internalNotes: notes,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to update status.');
      }

      // Update local state
      setQueries((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status: newStatus, internalNotes: notes ?? q.internalNotes } : q))
      );
      setActiveQuery((prev) =>
        prev && prev.id === id
          ? { ...prev, status: newStatus, internalNotes: notes ?? prev.internalNotes }
          : prev
      );
    } catch (err: any) {
      await showAppAlert({
        variant: 'error',
        title: 'Status update failed',
        message: err.message || 'Failed to update status.',
      });
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Save Internal Notes
  const handleSaveNotes = async () => {
    if (!activeQuery) return;
    setIsSavingNote(true);
    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
      const res = await fetch(`${apiUrl}/help/admin/queries/${activeQuery.id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: activeQuery.status,
          internalNotes: internalNoteText.trim(),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to save note.');
      }

      setQueries((prev) =>
        prev.map((q) => (q.id === activeQuery.id ? { ...q, internalNotes: internalNoteText.trim() } : q))
      );
      if (activeQuery) {
        setActiveQuery((prev) => (prev ? { ...prev, internalNotes: internalNoteText.trim() } : null));
      }
      setNoteSuccess(true);
      setTimeout(() => setNoteSuccess(false), 3000);
    } catch (err: any) {
      await showAppAlert({
        variant: 'error',
        title: 'Save failed',
        message: err.message || 'Failed to save note.',
      });
    } finally {
      setIsSavingNote(false);
    }
  };

  // Metrics
  const totalCount = queries.length;
  const unreadCount = queries.filter((q) => q.status === 'UNREAD').length;
  const readCount = queries.filter((q) => q.status === 'READ').length;
  const resolvedCount = queries.filter((q) => q.status === 'RESOLVED').length;

  return (
    <div className="h-screen overflow-hidden bg-[#f8fafc] flex text-neutral-900 font-sans antialiased">
      {/* Persistent Left Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 h-screen overflow-y-auto flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-18 bg-white border-b border-neutral-200/80 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight flex items-center gap-2.5">
              <Inbox className="w-6 h-6 text-rose-500" />
              <span>Inbound Queries Desk</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Review, inspect and track user support inquiries (Internal Status Tracking Only)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchQueries}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-2xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] w-full mx-auto space-y-6 flex-1 flex flex-col">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Total Queries */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Total Queries
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {totalCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">all inquiries logged</span>
              </div>
            </div>

            {/* Unread */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Unread
                </span>
                <span className="text-2xl font-extrabold text-blue-600 mt-0.5 block leading-tight">
                  {unreadCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">awaiting first review</span>
              </div>
            </div>

            {/* Read / In Review */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Read / In Review
                </span>
                <span className="text-2xl font-extrabold text-neutral-800 mt-0.5 block leading-tight">
                  {readCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">reviewed internally</span>
              </div>
            </div>

            {/* Resolved */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Resolved
                </span>
                <span className="text-2xl font-extrabold text-emerald-600 mt-0.5 block leading-tight">
                  {resolvedCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">handled & closed</span>
              </div>
            </div>
          </div>

          {/* Filter Bar & Search */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {STATUS_TABS.map((tab) => {
                const isActive = selectedStatus === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedStatus(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ref number, email, subject..."
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-9 pr-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-rose-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Queries Table */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Reference #</th>
                    <th className="px-5 py-3.5 font-bold">Date & Time</th>
                    <th className="px-5 py-3.5 font-bold">Submitter</th>
                    <th className="px-5 py-3.5 font-bold">Category</th>
                    <th className="px-5 py-3.5 font-bold">Subject & Message</th>
                    <th className="px-5 py-3.5 font-bold">Status</th>
                    <th className="px-5 py-3.5 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200/80 text-neutral-700">
                  {isLoading && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center text-neutral-400">
                        <ExperienceStaysLoader size="sm" text="Loading queries..." />
                      </td>
                    </tr>
                  )}

                  {!isLoading && fetchError && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center text-red-600">
                        <p className="font-medium">{fetchError}</p>
                        <button
                          type="button"
                          onClick={fetchQueries}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          Retry
                        </button>
                      </td>
                    </tr>
                  )}

                  {!isLoading && !fetchError && filteredQueries.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center text-neutral-400">
                        <Inbox className="w-8 h-8 mx-auto mb-2 text-neutral-300" />
                        <span>No inbound queries in this view.</span>
                      </td>
                    </tr>
                  )}

                  {!isLoading &&
                    !fetchError &&
                    filteredQueries.map((item) => (
                      <tr key={item.id} className="hover:bg-neutral-50/60 transition-colors">
                        {/* Reference Number */}
                        <td className="px-5 py-4 font-mono font-bold text-neutral-900 whitespace-nowrap">
                          {item.referenceNumber}
                        </td>

                        {/* Date & Time */}
                        <td className="px-5 py-4 whitespace-nowrap text-neutral-500">
                          {new Date(item.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                          <span className="block text-[10px] text-neutral-400">
                            {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>

                        {/* Submitter */}
                        <td className="px-5 py-4">
                          <p className="font-semibold text-neutral-900 truncate">{item.name}</p>
                          <p className="text-[11px] text-neutral-500 truncate flex items-center gap-1 mt-0.5">
                            <Mail className="w-3 h-3 text-neutral-400 shrink-0" />
                            <span>{item.email}</span>
                          </p>
                          {item.phone && (
                            <p className="text-[10px] text-neutral-400 flex items-center gap-1">
                              <Phone className="w-2.5 h-2.5" />
                              <span>{item.phone}</span>
                            </p>
                          )}
                        </td>

                        {/* Category */}
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-neutral-100 text-neutral-700 border border-neutral-200 whitespace-nowrap">
                            {item.category.replace('_', ' ')}
                          </span>
                        </td>

                        {/* Subject & Preview */}
                        <td className="px-5 py-4 max-w-xs">
                          <p className="font-semibold text-neutral-900 truncate">{item.subject}</p>
                          <p className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                            {item.message}
                          </p>
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4 whitespace-nowrap">
                          {item.status === 'UNREAD' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                              <span>UNREAD</span>
                            </span>
                          )}
                          {item.status === 'READ' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium bg-neutral-100 text-neutral-700 border border-neutral-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                              <span>READ</span>
                            </span>
                          )}
                          {item.status === 'RESOLVED' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                              <span>RESOLVED</span>
                            </span>
                          )}
                        </td>

                        {/* Action */}
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleInspectQuery(item)}
                            className="px-3 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold flex items-center gap-1.5 ml-auto transition-colors shadow-2xs"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Details</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Query Detail Inspection Modal (Light Mode) */}
      {activeQuery && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 rounded-3xl max-w-2xl w-full p-6 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-neutral-900">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-xl bg-neutral-100 text-neutral-800 font-mono text-xs font-bold border border-neutral-200">
                  {activeQuery.referenceNumber}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-rose-50 text-rose-600 border border-rose-200">
                  {activeQuery.category.replace('_', ' ')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveQuery(null)}
                className="text-neutral-400 hover:text-neutral-700 p-1 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto py-5 space-y-5 pr-1">
              {/* Submitter Box */}
              <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-2">
                <p className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                  Submitter Details
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-neutral-500">Name: </span>
                    <span className="font-semibold text-neutral-900">{activeQuery.name}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500">Email: </span>
                    <a href={`mailto:${activeQuery.email}`} className="text-rose-600 underline font-medium">
                      {activeQuery.email}
                    </a>
                  </div>
                  {activeQuery.phone && (
                    <div>
                      <span className="text-neutral-500">Phone: </span>
                      <span className="text-neutral-800">{activeQuery.phone}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-neutral-500">Submitted: </span>
                    <span className="text-neutral-800">
                      {new Date(activeQuery.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Subject & Query Statement */}
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 mb-1.5">
                  Subject Line
                </p>
                <h4 className="text-base font-bold text-neutral-900 bg-neutral-50 px-3.5 py-2.5 rounded-xl border border-neutral-200">
                  {activeQuery.subject}
                </h4>
              </div>

              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 mb-1.5">
                  Detailed Query Message
                </p>
                <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 text-sm text-neutral-800 leading-relaxed whitespace-pre-wrap">
                  {activeQuery.message}
                </div>
              </div>

              {/* Private Admin Notes (For Self-Reference Only) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                    Internal Admin Notes (Private reference only)
                  </p>
                  {noteSuccess && (
                    <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Note saved!</span>
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <textarea
                    rows={3}
                    value={internalNoteText}
                    onChange={(e) => setInternalNoteText(e.target.value)}
                    placeholder="Type internal tracking notes (e.g. Checked booking #8912, resolved on Razorpay portal)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent resize-none transition-all"
                  />
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      disabled={isSavingNote}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors disabled:opacity-50 shadow-2xs"
                    >
                      {isSavingNote ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                      <span>Save Note</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer: Status Action Toggles (Strictly no outbound reply flow) */}
            <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500">Current Status:</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-neutral-100 text-neutral-800 border border-neutral-200">
                  {activeQuery.status}
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                {activeQuery.status !== 'RESOLVED' ? (
                  <button
                    type="button"
                    disabled={isUpdatingStatus}
                    onClick={() => updateStatus(activeQuery.id, 'RESOLVED', internalNoteText)}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all active:scale-95 flex items-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark as Resolved</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isUpdatingStatus}
                    onClick={() => updateStatus(activeQuery.id, 'READ', internalNoteText)}
                    className="px-4 py-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors"
                  >
                    <span>Revert to In Review</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveQuery(null)}
                  className="px-4 py-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
