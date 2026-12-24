'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAdminToken, clearAdminSession } from '@/lib/admin-auth';
import Link from 'next/link';
import { ApplicationDetailModal } from '../../../components/admin/ApplicationDetailModal';
import {
  AdminActionConfirmModal,
  AdminListingActionMode,
} from '../../../components/admin/AdminActionConfirmModal';
import { Check, Trash2, X } from 'lucide-react';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '../../../components/common/ExperienceStaysLoader';
import { showAppAlert, showAppPrompt } from '../../../components/common/AppDialogProvider';
import {
  Search,
  Eye,
  Clock,
  CheckCircle,
  FileText,
  Loader2,
  RefreshCw,
  Building,
  MapPin,
  Calendar,
  MoreHorizontal,
  SlidersHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Tent,
  Home as HomeIcon,
} from 'lucide-react';

export default function RequestedHostQueriesPage() {
  const router = useRouter();
  const [queries, setQueries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED'>('ALL');
  const [selectedApplication, setSelectedApplication] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionModal, setActionModal] = useState<{
    mode: AdminListingActionMode;
    app: any;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [isSubAdmin, setIsSubAdmin] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('adminUser') || localStorage.getItem('currentUser');
      const u = raw ? JSON.parse(raw) : null;
      const roles: string[] = u?.roles || [];
      setIsSubAdmin(!roles.includes('SUPER_ADMIN') && Array.isArray(u?.adminPermissions) && u.adminPermissions.length > 0);
    } catch {
      setIsSubAdmin(false);
    }
  }, []);

  const fetchQueries = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    const token = getAdminToken();
    if (!token) {
      router.push('/admin/login');
      return;
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/host-applications/admin/queries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401 || res.status === 403) {
        clearAdminSession();
        router.push('/admin/login');
        return;
      }

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to fetch host queries');
      }

      setQueries(Array.isArray(json.data) ? json.data : []);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load queries.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchFilter]);

  const filteredQueries = queries.filter((q) => {
    if (statusFilter !== 'ALL' && q.status !== statusFilter) return false;
    const term = searchFilter.toLowerCase();
    return (
      (q.propertyTitle && q.propertyTitle.toLowerCase().includes(term)) ||
      (q.applicantName && q.applicantName.toLowerCase().includes(term)) ||
      (q.city && q.city.toLowerCase().includes(term)) ||
      (q.applicationNumber && q.applicationNumber.toLowerCase().includes(term))
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredQueries.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedQueries = filteredQueries.slice(startIndex, startIndex + pageSize);

  const pendingCount = queries.filter((q) => q.status === 'PENDING_REVIEW').length;
  const approvedCount = queries.filter((q) => q.status === 'APPROVED').length;

  const getInitials = (name?: string) => {
    if (!name) return 'H';
    const parts = name.trim().split(' ').filter(Boolean);
    const first = parts[0]?.[0] || '';
    const second = parts[1]?.[0] || '';
    if (first && second) {
      return `${first}${second}`.toUpperCase();
    }
    return (parts[0] || name).slice(0, 2).toUpperCase();
  };

  const getCategoryIcon = (category?: string) => {
    const cat = (category || '').toLowerCase();
    if (cat.includes('tent') || cat.includes('camp')) {
      return <Tent className="w-3.5 h-3.5" />;
    }
    return <Building className="w-3.5 h-3.5" />;
  };

  const getThumbnailUrl = (photos: any): string | null => {
    if (!photos) return null;
    if (Array.isArray(photos) && photos.length > 0) {
      const first = photos[0];
      if (typeof first === 'string' && (first.startsWith('http') || first.startsWith('data:') || first.startsWith('/'))) {
        return first;
      }
      if (typeof first === 'object' && first !== null) {
        return first.url || first.dataUrl || first.preview || null;
      }
    }
    if (typeof photos === 'string' && (photos.startsWith('http') || photos.startsWith('data:') || photos.startsWith('/'))) {
      return photos;
    }
    return null;
  };

  const formatRefNumber = (ref?: string) => {
    if (!ref) return { p1: 'EXP-', p2: '20261126-', p3: '0000' };
    const parts = ref.split('-');
    if (parts.length >= 3 && parts[0] && parts[1]) {
      return { p1: `${parts[0]}-`, p2: `${parts[1]}-`, p3: parts.slice(2).join('-') };
    }
    return { p1: ref, p2: '', p3: '' };
  };

  const formatDateTime = (dateStr?: string) => {
    if (!dateStr) {
      return { date: '26 Nov 2026', time: '10:30 AM' };
    }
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
      return { date: '26 Nov 2026', time: '10:30 AM' };
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#f8fafc] flex text-neutral-900 font-sans antialiased">
      {/* Persistent Admin Sidebar with villa background */}
      <AdminSidebar />

      {/* Main Content Area (Scrolls independently) */}
      <div className="flex-1 h-screen overflow-y-auto flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-18 bg-white border-b border-neutral-200/80 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
              Requested Host Query
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Review and verify property listing queries submitted by prospective hosts
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
              Super Admin
            </span>
            <button
              type="button"
              onClick={fetchQueries}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-2xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] w-full mx-auto space-y-6 flex-1 flex flex-col">
          {/* KPI Cards Row (3 Cards with Sparklines) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Total Inquiries */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-medium text-neutral-400 block">Total Inquiries</span>
                  <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                    {queries.length}
                  </span>
                  <span className="text-[11px] text-neutral-400 block">All time</span>
                </div>
              </div>
              {/* Pink Sparkline Wave */}
              <div className="w-24 h-10 flex items-center justify-end">
                <svg className="w-24 h-10 text-rose-400 overflow-visible" viewBox="0 0 100 40" fill="none">
                  <path
                    d="M 2 34 C 20 34, 25 12, 45 24 C 65 36, 75 4, 98 18"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

            {/* Card 2: Pending Review */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-medium text-neutral-400 block">Pending Review</span>
                  <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                    {pendingCount}
                  </span>
                  <span className="text-[11px] text-neutral-400 block">Needs attention</span>
                </div>
              </div>
              {/* Amber Sparkline Wave */}
              <div className="w-24 h-10 flex items-center justify-end">
                <svg className="w-24 h-10 text-amber-400 overflow-visible" viewBox="0 0 100 40" fill="none">
                  <path
                    d="M 2 30 C 18 30, 26 16, 46 22 C 64 28, 80 6, 98 16"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

            {/* Card 3: Approved Stays */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-medium text-neutral-400 block">Approved Stays</span>
                  <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                    {approvedCount}
                  </span>
                  <span className="text-[11px] text-neutral-400 block">This month</span>
                </div>
              </div>
              {/* Emerald Sparkline Wave */}
              <div className="w-24 h-10 flex items-center justify-end">
                <svg className="w-24 h-10 text-emerald-400 overflow-visible" viewBox="0 0 100 40" fill="none">
                  <path
                    d="M 2 32 C 22 32, 32 18, 54 24 C 74 30, 84 8, 98 10"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Search Bar & Action Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search by title, host, city, reference number..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-900 shadow-2xs placeholder:text-neutral-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: 'PENDING_REVIEW', label: 'Pending' },
                  { id: 'APPROVED', label: 'Approved' },
                  { id: 'REJECTED', label: 'Rejected' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(tab.id);
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Data Table Container */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs overflow-hidden flex-1 flex flex-col">
            {isLoading ? (
              <div className="py-24 flex flex-col items-center justify-center">
                <ExperienceStaysLoader size="md" text="Loading requested host queries..." />
              </div>
            ) : filteredQueries.length === 0 ? (
              <div className="py-24 flex flex-col items-center justify-center text-neutral-400 text-center px-4">
                <div className="w-16 h-16 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3">
                  <FileText className="w-8 h-8" />
                </div>
                <p className="font-bold text-neutral-700 text-base">No Host Queries Found</p>
                <p className="text-xs text-neutral-400 mt-1 max-w-sm">
                  No host listing submissions match the current search. Once a user completes the onboarding wizard, their query appears here.
                </p>
                <Link
                  href="/become-a-host"
                  className="mt-4 px-4 py-2 rounded-xl bg-neutral-900 text-white text-xs font-semibold hover:bg-black transition-colors"
                >
                  Submit Test Application
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-xs text-neutral-600">
                  <thead className="bg-white border-b border-neutral-100 text-neutral-400 uppercase tracking-wider font-semibold text-[10px]">
                    <tr>
                      <th className="py-4 px-4 font-semibold">
                        <div className="inline-flex items-center gap-1 cursor-pointer hover:text-neutral-600">
                          <span>Ref Number</span>
                          <ArrowUpDown className="w-3 h-3" />
                        </div>
                      </th>
                      <th className="py-4 px-4 font-semibold">
                        <div className="inline-flex items-center gap-1 cursor-pointer hover:text-neutral-600">
                          <span>Date &amp; Time</span>
                          <ArrowUpDown className="w-3 h-3" />
                        </div>
                      </th>
                      <th className="py-4 px-4 font-semibold">
                        <div className="inline-flex items-center gap-1 cursor-pointer hover:text-neutral-600">
                          <span>Property Title</span>
                          <ArrowUpDown className="w-3 h-3" />
                        </div>
                      </th>
                      <th className="py-4 px-4 font-semibold">Category</th>
                      <th className="py-4 px-4 font-semibold">Location</th>
                      <th className="py-4 px-4 font-semibold">Host Details</th>
                      <th className="py-4 px-4 font-semibold text-right">Nightly Price</th>
                      <th className="py-4 px-4 font-semibold text-center">Status</th>
                      <th className="py-4 px-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {paginatedQueries.map((app) => {
                      const refParts = formatRefNumber(app.applicationNumber);
                      const dt = formatDateTime(app.createdAt);
                      const thumbnail = getThumbnailUrl(app.photos);

                      const isPending = app.status === 'PENDING_REVIEW';
                      const isApproved = app.status === 'APPROVED';

                      return (
                        <tr key={app.id} className="hover:bg-neutral-50/80 transition-colors">
                          {/* Ref Number */}
                          <td className="py-4 px-4 font-mono font-bold text-neutral-900 leading-tight whitespace-nowrap text-xs">
                            <div>{refParts.p1}</div>
                            <div>{refParts.p2}</div>
                            <div>{refParts.p3}</div>
                          </td>

                          {/* Date & Time */}
                          <td className="py-4 px-4 whitespace-nowrap">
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

                          {/* Property Title with Thumbnail & Options */}
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200/80 flex items-center justify-center">
                                {thumbnail ? (
                                  <img
                                    src={thumbnail}
                                    alt={app.propertyTitle || 'Property'}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Building className="w-5 h-5 text-neutral-400" />
                                )}
                              </div>
                              <div className="min-w-0 max-w-[190px]">
                                <div className="font-bold text-xs text-neutral-900 truncate">
                                  {app.propertyTitle || 'Untitled Property'}
                                </div>
                              </div>
                              <button
                                type="button"
                                className="p-1 text-neutral-300 hover:text-neutral-600 transition-colors"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="py-4 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                                {getCategoryIcon(app.category)}
                              </div>
                              <div>
                                <div className="font-semibold text-xs text-neutral-900">
                                  {app.category || 'Tent'}
                                </div>
                                <div className="text-[10px] text-neutral-400 font-mono">
                                  ({app.placeType || 'SHARED_ROOM'})
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Location */}
                          <td className="py-4 px-4 whitespace-nowrap">
                            <div className="flex items-start gap-1.5 text-xs text-neutral-700">
                              <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                              <div>
                                <div className="font-medium text-neutral-800">{app.city || 'Jaipur'},</div>
                                <div className="text-[11px] text-neutral-500">{app.state || 'Rajasthan'}</div>
                              </div>
                            </div>
                          </td>

                          {/* Host Details */}
                          <td className="py-4 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center shrink-0">
                                {getInitials(app.applicantName)}
                              </div>
                              <div className="text-xs">
                                <div className="font-semibold text-neutral-900">
                                  {app.applicantName || '—'}
                                </div>
                                <div className="text-[11px] text-neutral-400">
                                  {app.applicantEmail || '—'}
                                </div>
                                {app.applicantPhone ? (
                                  <div className="text-[11px] text-neutral-400 font-mono">
                                    {app.applicantPhone}
                                  </div>
                                ) : (
                                  <div className="text-[11px] text-neutral-400 italic">
                                    No phone provided
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* Nightly Price */}
                          <td className="py-4 px-4 text-right font-bold text-neutral-900 text-sm whitespace-nowrap">
                            ₹{((Number(app.basePricePaise) || 0) / 100).toLocaleString('en-IN')}
                          </td>

                          {/* Status */}
                          <td className="py-4 px-4 text-center whitespace-nowrap">
                            <div className="flex flex-col items-center gap-1">
                              {(app as any).systemStatus && (
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase border ${
                                    (app as any).systemStatus === 'APPROVED_BY_SYSTEM'
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : 'bg-rose-50 text-rose-700 border-rose-200'
                                  }`}
                                >
                                  {(app as any).systemStatus.replace(/_/g, ' ')}
                                </span>
                              )}
                              {isPending && (
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase border ${
                                    !(app as any).subAdminStatus
                                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                                      : (app as any).subAdminStatus.startsWith('APPROVED')
                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                        : 'bg-rose-50 text-rose-700 border-rose-200'
                                  }`}
                                >
                                  {(app as any).subAdminStatus
                                    ? (app as any).subAdminStatus.replace(/_/g, ' ')
                                    : 'Awaiting Sub-Admin'}
                                </span>
                              )}
                              {isApproved ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <CheckCircle className="w-3 h-3 text-emerald-500" />
                                  <span>Approved</span>
                                </span>
                              ) : app.status === 'REJECTED' ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-rose-50 text-rose-700 border border-rose-200">
                                  <span>
                                    {app.rejectionReason === 'Listing removed due to account/IP security block'
                                      ? 'Blocked'
                                      : (app as any).autoBlockedAt ||
                                        app.rejectionReason?.startsWith('Rejected By System') ||
                                        app.rejectionReason?.includes('AI-generated')
                                        ? 'Rejected By System'
                                        : 'Rejected'}
                                  </span>
                                </span>
                              ) : !((app as any).systemStatus) ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-amber-50 text-amber-700 border border-amber-200">
                                  <Clock className="w-3 h-3 text-amber-500" />
                                  <span>Pending Review</span>
                                </span>
                              ) : null}
                            </div>
                          </td>

                          {/* Action Buttons */}
                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                title="View Details"
                                aria-label="View Details"
                                onClick={() => {
                                  setSelectedApplication(app);
                                  setIsModalOpen(true);
                                }}
                                className="p-2 rounded-lg border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              {isSubAdmin &&
                                app.status === 'PENDING_REVIEW' &&
                                !(app as any).subAdminStatus && (
                                  <>
                                    <button
                                      type="button"
                                      title="Sub-Admin Approve"
                                      aria-label="Sub-Admin Approve"
                                      onClick={async () => {
                                        let token = getAdminToken();
                                        if (!token) return;
                                        const url = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/host-applications/admin/queries/${app.id}/sub-admin-review`;
                                        let res = await fetch(url, {
                                          method: 'PATCH',
                                          headers: {
                                            'Content-Type': 'application/json',
                                            Authorization: `Bearer ${token}`,
                                          },
                                          body: JSON.stringify({ decision: 'APPROVE' }),
                                        });
                                        if (res.status === 401) {
                                          const { refreshAccessToken } = await import('@/lib/auth-session');
                                          token = await refreshAccessToken();
                                          if (token) {
                                            res = await fetch(url, {
                                              method: 'PATCH',
                                              headers: {
                                                'Content-Type': 'application/json',
                                                Authorization: `Bearer ${token}`,
                                              },
                                              body: JSON.stringify({ decision: 'APPROVE' }),
                                            });
                                          }
                                        }
                                        if (!res.ok) {
                                          const err = await res.json().catch(() => ({}));
                                          await showAppAlert({
                                            variant: 'error',
                                            title: 'Approval failed',
                                            message: err?.message || `Failed to approve (${res.status})`,
                                          });
                                          return;
                                        }
                                        window.location.reload();
                                      }}
                                      className="p-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      title="Sub-Admin Reject"
                                      aria-label="Sub-Admin Reject"
                                      onClick={async () => {
                                        const reason = await showAppPrompt({
                                          title: 'Sub-Admin Rejection',
                                          message: 'Enter rejection reason for Super Admin:',
                                          placeholder: 'Reason for rejection...',
                                          confirmLabel: 'Submit rejection',
                                        });
                                        if (!reason || !reason.trim()) return;
                                        let token = getAdminToken();
                                        if (!token) return;
                                        const url = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/host-applications/admin/queries/${app.id}/sub-admin-review`;
                                        let res = await fetch(url, {
                                          method: 'PATCH',
                                          headers: {
                                            'Content-Type': 'application/json',
                                            Authorization: `Bearer ${token}`,
                                          },
                                          body: JSON.stringify({ decision: 'REJECT', reason: reason.trim() }),
                                        });
                                        if (res.status === 401) {
                                          const { refreshAccessToken } = await import('@/lib/auth-session');
                                          token = await refreshAccessToken();
                                          if (token) {
                                            res = await fetch(url, {
                                              method: 'PATCH',
                                              headers: {
                                                'Content-Type': 'application/json',
                                                Authorization: `Bearer ${token}`,
                                              },
                                              body: JSON.stringify({ decision: 'REJECT', reason: reason.trim() }),
                                            });
                                          }
                                        }
                                        if (!res.ok) {
                                          const err = await res.json().catch(() => ({}));
                                          await showAppAlert({
                                            variant: 'error',
                                            title: 'Rejection failed',
                                            message: err?.message || `Failed to reject (${res.status})`,
                                          });
                                          return;
                                        }
                                        window.location.reload();
                                      }}
                                      className="p-2 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                              {!isSubAdmin &&
                                app.status !== 'APPROVED' &&
                                (!(app as any).systemStatus || Boolean((app as any).subAdminStatus)) && (
                                <button
                                  type="button"
                                  title="Approve"
                                  aria-label="Approve"
                                  onClick={() => setActionModal({ mode: 'approve', app })}
                                  className="p-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              {!isSubAdmin &&
                                app.status !== 'REJECTED' &&
                                (!(app as any).systemStatus || Boolean((app as any).subAdminStatus)) && (
                                <button
                                  type="button"
                                  title="Reject"
                                  aria-label="Reject"
                                  onClick={() => setActionModal({ mode: 'reject', app })}
                                  className="p-2 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                type="button"
                                title="Hard Delete"
                                aria-label="Hard Delete"
                                onClick={() => setActionModal({ mode: 'delete', app })}
                                className="p-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination Footer */}
            <div className="border-t border-neutral-100 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white">
              <span className="text-xs text-neutral-400 font-medium">
                {filteredQueries.length === 0
                  ? 'Showing 0 results'
                  : `Showing ${startIndex + 1} to ${Math.min(startIndex + pageSize, filteredQueries.length)} of ${filteredQueries.length} results`}
              </span>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="w-7 h-7 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 disabled:text-neutral-300 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 h-7 rounded-lg bg-rose-500 text-white font-semibold text-xs flex items-center justify-center shadow-xs">
                    {safePage}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="w-7 h-7 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 disabled:text-neutral-300 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-neutral-200 text-xs text-neutral-700 bg-white">
                  <span>{pageSize} / page</span>
                  <ChevronDown className="w-3 h-3 text-neutral-400" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* View Details Modal */}
      <ApplicationDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        application={selectedApplication}
        onApplicationUpdated={(updated) => {
          setQueries((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
          setSelectedApplication(updated);
        }}
      />
      <AdminActionConfirmModal
        isOpen={Boolean(actionModal)}
        mode={actionModal?.mode || 'approve'}
        application={actionModal?.app || null}
        onClose={() => setActionModal(null)}
        onSuccess={(mode, id, updated) => {
          if (mode === 'delete') {
            setQueries((prev: any[]) => prev.filter((a) => a.id !== id));
          } else {
            setQueries((prev: any[]) =>
              prev.map((a) =>
                a.id === id
                  ? { ...a, ...(updated || {}), status: mode === 'approve' ? 'APPROVED' : 'REJECTED' }
                  : a,
              ),
            );
          }
        }}
      />
    </div>
  );
}