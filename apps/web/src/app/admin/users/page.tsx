'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';
import {
  Users,
  Search,
  ShieldCheck,
  CheckCircle2,
  Clock,
  RefreshCw,
  Mail,
  Phone,
  UserCheck,
  Loader2,
} from 'lucide-react';

interface PlatformUser {
  id: string;
  email: string;
  phone: string | null;
  firstName: string;
  lastName: string;
  status: string;
  roles: string[];
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: string;
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchUsers = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (!token) {
      router.push('/admin/login');
      return;
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/admin/users`, {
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
        throw new Error(json.message || 'Failed to fetch platform users');
      }

      setUsers(Array.isArray(json.data) ? json.data : []);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load users list.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) => {
    const term = searchTerm.toLowerCase();
    const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();
    return (
      fullName.includes(term) ||
      u.email.toLowerCase().includes(term) ||
      (u.phone && u.phone.includes(term)) ||
      u.roles.some((r) => r.toLowerCase().includes(term))
    );
  });

  const totalUsers = users.length;
  const guestCount = users.filter((u) => u.roles.includes('GUEST')).length;
  const hostCount = users.filter((u) => u.roles.includes('HOST')).length;
  const adminCount = users.filter((u) => u.roles.includes('SUPER_ADMIN')).length;

  return (
    <div className="min-h-screen bg-neutral-100 flex text-neutral-900">
      {/* Persistent Left Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-neutral-200 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-neutral-900">Registered Users</h2>
            <p className="text-xs text-neutral-500">
              Manage travelers, hosts, and administrative accounts
            </p>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-7xl w-full mx-auto space-y-6">
          
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Total Users
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-neutral-900">{totalUsers}</span>
                <span className="text-xs text-neutral-400 font-medium">accounts</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Guests
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-rose-600">{guestCount}</span>
                <span className="text-xs text-neutral-400 font-medium">travelers</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Hosts
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-amber-600">{hostCount}</span>
                <span className="text-xs text-neutral-400 font-medium">partners</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Super Admins
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-neutral-800">{adminCount}</span>
                <span className="text-xs text-neutral-400 font-medium">governors</span>
              </div>
            </div>
          </div>

          {/* Search Box */}
          <div className="bg-white rounded-2xl p-4 border border-neutral-200 shadow-sm flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, email, phone or role..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
              />
            </div>
            <span className="text-xs text-neutral-500">
              Showing {filteredUsers.length} of {totalUsers} accounts
            </span>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
              {errorMsg}
            </div>
          )}

          {/* Users Table */}
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
            {isLoading ? (
              <div className="py-20 flex flex-col items-center justify-center text-neutral-400 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-rose-600" />
                <p className="text-sm font-medium">Loading registered users...</p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="py-20 text-center text-neutral-400 space-y-2">
                <Users className="w-10 h-10 mx-auto text-neutral-300" />
                <p className="text-base font-semibold text-neutral-700">No users found</p>
                <p className="text-xs text-neutral-400">
                  Try adjusting your search criteria or create a new account in the Explore hub.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-500 uppercase text-[11px] font-semibold tracking-wider">
                    <tr>
                      <th className="py-3.5 px-6">User</th>
                      <th className="py-3.5 px-6">Contact</th>
                      <th className="py-3.5 px-6">Roles</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6">Registered Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-neutral-50/70 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center font-bold text-neutral-700 text-xs uppercase">
                              {user.firstName ? user.firstName.charAt(0) : 'U'}
                            </div>
                            <div>
                              <p className="font-semibold text-neutral-900">
                                {user.firstName} {user.lastName}
                              </p>
                              <span className="text-[10px] text-neutral-400 font-mono">
                                ID: {user.id.slice(0, 8)}...
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-neutral-700">
                            <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                            <span>{user.email}</span>
                          </div>
                          {user.phone ? (
                            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                              <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                              <span>{user.phone}</span>
                            </div>
                          ) : (
                            <span className="text-[11px] text-neutral-400 italic">
                              No mobile added
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex flex-wrap gap-1">
                            {user.roles.map((role) => (
                              <span
                                key={role}
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                                  role === 'SUPER_ADMIN'
                                    ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                    : role === 'HOST'
                                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                    : 'bg-rose-50 text-rose-700 border border-rose-100'
                                }`}
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            {user.status}
                          </span>
                        </td>

                        <td className="py-4 px-6 text-xs text-neutral-500">
                          {new Date(user.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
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
    </div>
  );
}
