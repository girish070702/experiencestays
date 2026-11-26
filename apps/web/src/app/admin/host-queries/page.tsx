'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ApplicationDetailModal } from '../../../components/admin/ApplicationDetailModal';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';
import {
  Home,
  ShieldCheck,
  Search,
  Eye,
  LogOut,
  Clock,
  CheckCircle,
  FileText,
  Loader2,
  RefreshCw,
  Building,
  MapPin,
} from 'lucide-react';

export default function RequestedHostQueriesPage() {
  const router = useRouter();
  const [queries, setQueries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedApplication, setSelectedApplication] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchQueries = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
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
        localStorage.removeItem('accessToken');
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

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('adminUser');
    router.push('/admin/login');
  };

  const filteredQueries = queries.filter((q) => {
    const term = searchFilter.toLowerCase();
    return (
      (q.propertyTitle && q.propertyTitle.toLowerCase().includes(term)) ||
      (q.applicantName && q.applicantName.toLowerCase().includes(term)) ||
      (q.city && q.city.toLowerCase().includes(term)) ||
      (q.applicationNumber && q.applicationNumber.toLowerCase().includes(term))
    );
  });

  const pendingCount = queries.filter((q) => q.status === 'PENDING_REVIEW').length;
  const approvedCount = queries.filter((q) => q.status === 'APPROVED').length;

  return (
    <div className="min-h-screen bg-neutral-100 flex text-neutral-900">
      {/* Persistent Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content Body */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-neutral-200 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-neutral-900">Requested Host Query</h2>
            <p className="text-xs text-neutral-500">
              Review and verify property listing queries submitted by prospective hosts
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
              Super Admin
            </span>
            <button
              type="button"
              onClick={fetchQueries}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-7xl w-full mx-auto space-y-6 flex-1 flex flex-col">
          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-neutral-400 block font-medium">Total Inquiries</span>
                <span className="text-2xl font-extrabold text-neutral-900">{queries.length}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-neutral-400 block font-medium">Pending Review</span>
                <span className="text-2xl font-extrabold text-amber-700">{pendingCount}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-neutral-400 block font-medium">Approved Stays</span>
                <span className="text-2xl font-extrabold text-emerald-700">{approvedCount}</span>
              </div>
            </div>
          </div>

        {/* Filter Bar */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search by title, host, city, ref..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-900 shadow-xs"
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="mt-4 bg-white rounded-2xl border border-neutral-200 shadow-xs overflow-hidden flex-1">
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center text-neutral-400 gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-neutral-600" />
              <span className="text-sm">Loading requested host queries...</span>
            </div>
          ) : filteredQueries.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-neutral-400 text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3">
                <FileText className="w-8 h-8" />
              </div>
              <p className="font-bold text-neutral-700 text-base">No Host Queries Found</p>
              <p className="text-xs text-neutral-400 mt-1 max-w-sm">
                No host listing submissions have been received yet. Once a user completes the &ldquo;Apply For Host&rdquo; wizard, it will appear here.
              </p>
              <Link
                href="/become-a-host"
                className="mt-4 px-4 py-2 rounded-xl bg-neutral-900 text-white text-xs font-semibold hover:bg-black transition-colors"
              >
                Open Host Wizard to Submit Test Application
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-neutral-600">
                <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-500 uppercase tracking-wider font-semibold text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Ref Number</th>
                    <th className="py-3.5 px-4">Date &amp; Time</th>
                    <th className="py-3.5 px-4">Property Title</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4">Host Details</th>
                    <th className="py-3.5 px-4 text-right">Nightly Price</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {filteredQueries.map((app) => (
                    <tr key={app.id} className="hover:bg-neutral-50/60 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-neutral-900">
                        {app.applicationNumber}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-500 whitespace-nowrap">
                        {new Date(app.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-neutral-900 max-w-[200px] truncate">
                        {app.propertyTitle}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-700">
                        {app.category} ({app.placeType})
                      </td>
                      <td className="py-3.5 px-4 text-neutral-700 whitespace-nowrap">
                        {app.city}, {app.state}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-neutral-900">{app.applicantName}</div>
                        <div className="text-[11px] text-neutral-400">{app.applicantEmail}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-extrabold text-neutral-900">
                        ₹{((Number(app.basePricePaise) || 0) / 100).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                          {app.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedApplication(app);
                            setIsModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-black text-white font-semibold text-xs shadow-xs transition-colors"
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
          )}
        </div>
      </main>
      </div>

      {/* View Details Modal */}
      <ApplicationDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        application={selectedApplication}
      />
    </div>
  );
}
