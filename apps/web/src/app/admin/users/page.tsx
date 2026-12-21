'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAdminToken, clearAdminSession } from '@/lib/admin-auth';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '../../../components/common/ExperienceStaysLoader';
import {
  Users,
  Search,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Mail,
  Phone,
  User as UserIcon,
  Home,
  Loader2,
  Ban,
  Trash2,
  AlertTriangle,
  X,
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
  isIdentityVerified?: boolean;
  hasDateOfBirth?: boolean;
  createdAt: string;
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Action Confirmation Modal State
  const [actionModal, setActionModal] = useState<{
    type: 'BLOCK' | 'UNBLOCK' | 'DELETE';
    user: PlatformUser;
  } | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const fetchUsers = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    const token = getAdminToken();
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
        clearAdminSession();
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

  const handleToggleBlock = async (user: PlatformUser) => {
    const newStatus = user.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';
    setIsActionLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const token = getAdminToken();
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/admin/users/${user.id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to update user status.');
      }

      setSuccessMsg(
        `User ${user.firstName} ${user.lastName} has been ${newStatus === 'SUSPENDED' ? 'blocked' : 'unblocked'} successfully.`
      );
      setTimeout(() => setSuccessMsg(null), 5000);
      setActionModal(null);
      await fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message || 'Action failed.');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleDeleteUser = async (user: PlatformUser) => {
    setIsActionLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const token = getAdminToken();
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/admin/users/${user.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to delete user.');
      }

      setSuccessMsg(`User ${user.firstName} ${user.lastName} has been deleted successfully.`);
      setTimeout(() => setSuccessMsg(null), 5000);
      setActionModal(null);
      await fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message || 'Delete failed.');
    } finally {
      setIsActionLoading(false);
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

  const formatRegisteredDate = (dateStr?: string) => {
    if (!dateStr) return '26 Nov 2026, 16:20';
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
        hour12: false,
      });
      return `${date}, ${time}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#f8fafc] flex text-neutral-900 font-sans antialiased">
      {/* Persistent Left Sidebar (Permanently Fixed) */}
      <AdminSidebar />

      {/* Main Content Area (Scrolls independently) */}
      <div className="flex-1 h-screen overflow-y-auto flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-18 bg-white border-b border-neutral-200/80 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
              Registered Users
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Manage travelers, hosts, and administrative accounts
            </p>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] w-full mx-auto space-y-6 flex-1 flex flex-col">
          {/* Summary Metric Cards (4 Cards in a row) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Card 1: Total Users */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Total Users
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {totalUsers}
                </span>
                <span className="text-[11px] text-neutral-400 block">accounts</span>
              </div>
            </div>

            {/* Card 2: Guests */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                <UserIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Guests
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {guestCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">travelers</span>
              </div>
            </div>

            {/* Card 3: Hosts */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Home className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Hosts
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {hostCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">partners</span>
              </div>
            </div>

            {/* Card 4: Super Admins */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Super Admins
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {adminCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">governors</span>
              </div>
            </div>
          </div>

          {/* Search Box & Accounts Count Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, email, phone or role..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-900 shadow-2xs placeholder:text-neutral-400"
              />
            </div>

            <span className="text-xs text-neutral-400 font-medium self-end sm:self-center">
              Showing {filteredUsers.length} of {totalUsers} accounts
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

          {/* Users Table */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs overflow-hidden flex-1 flex flex-col">
            {isLoading ? (
              <div className="py-24 flex flex-col items-center justify-center">
                <ExperienceStaysLoader size="md" text="Loading registered users..." />
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="py-24 text-center text-neutral-400 space-y-2">
                <Users className="w-10 h-10 mx-auto text-neutral-300" />
                <p className="text-base font-semibold text-neutral-700">No users found</p>
                <p className="text-xs text-neutral-400">
                  Try adjusting your search criteria or create a new account in the Explore hub.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-xs text-neutral-600">
                  <thead className="bg-white border-b border-neutral-100 text-neutral-400 uppercase tracking-wider font-semibold text-[10px]">
                    <tr>
                      <th className="py-4 px-6 font-semibold">User</th>
                      <th className="py-4 px-6 font-semibold">Contact</th>
                      <th className="py-4 px-6 font-semibold">Roles</th>
                      <th className="py-4 px-6 font-semibold">Status</th>
                      <th className="py-4 px-6 font-semibold">Registered Date</th>
                      <th className="py-4 px-6 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredUsers.map((user) => {
                      const isBlocked = user.status === 'SUSPENDED';
                      const isDeleted = user.status === 'DELETED';
                      const initial = user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U';

                      return (
                        <tr key={user.id} className="hover:bg-neutral-50/80 transition-colors">
                          {/* User Avatar & Name */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-700 font-bold text-xs flex items-center justify-center shrink-0">
                                {initial}
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <p className="font-bold text-xs text-neutral-900">
                                    {user.firstName} {user.lastName}
                                  </p>
                                  {(user.roles.includes('HOST')
                                    ? Boolean(user.isIdentityVerified && user.isPhoneVerified)
                                    : Boolean(user.hasDateOfBirth)) && (
                                    <span
                                      title={
                                        user.roles.includes('HOST')
                                          ? 'Verified Host (Identity & Phone)'
                                          : 'Verified Guest (Date of Birth confirmed)'
                                      }
                                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    >
                                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                      Verified
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] text-neutral-400 font-mono">
                                  ID: {user.id.slice(0, 8)}...
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Contact Info */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 text-xs text-neutral-700">
                                <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                <span>{user.email}</span>
                              </div>
                              {user.phone ? (
                                <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                                  <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                  <span>{user.phone}</span>
                                </div>
                              ) : (
                                <div className="text-[11px] text-neutral-400 italic">
                                  No mobile added
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Roles Badge */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {user.roles.map((role) => (
                                <span
                                  key={role}
                                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wide uppercase border ${
                                    role === 'SUPER_ADMIN'
                                      ? 'bg-purple-50 text-purple-600 border-purple-100'
                                      : role === 'HOST'
                                      ? 'bg-amber-50 text-amber-600 border-amber-100'
                                      : 'bg-rose-50 text-rose-600 border-rose-100'
                                  }`}
                                >
                                  {role}
                                </span>
                              ))}
                            </div>
                          </td>

                          {/* Status Badge */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            {isDeleted ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-neutral-200 text-neutral-700 border border-neutral-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-neutral-600"></span>
                                <span>DELETED</span>
                              </span>
                            ) : isBlocked ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-red-50 text-red-600 border border-red-100">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                <span>BLOCKED</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-50 text-emerald-600 border border-emerald-100">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span>ACTIVE</span>
                              </span>
                            )}
                          </td>

                          {/* Registered Date */}
                          <td className="py-4 px-6 whitespace-nowrap text-xs text-neutral-600">
                            {formatRegisteredDate(user.createdAt)}
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-6 whitespace-nowrap text-right">
                            {isDeleted ? (
                              <span className="text-[11px] font-medium text-neutral-400 italic">
                                Account Deleted
                              </span>
                            ) : (
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setActionModal({
                                    type: isBlocked ? 'UNBLOCK' : 'BLOCK',
                                    user,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-amber-200/90 bg-amber-50/50 hover:bg-amber-100/70 text-amber-800 text-[11px] font-semibold transition-colors"
                              >
                                <Ban className="w-3.5 h-3.5 text-amber-600" />
                                <span>{isBlocked ? 'Unblock' : 'Block'}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setActionModal({ type: 'DELETE', user })}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-rose-200/90 bg-rose-50/50 hover:bg-rose-100/70 text-rose-700 text-[11px] font-semibold transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                <span>Delete</span>
                              </button>
                            </div>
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

      {/* Action Confirmation Modal */}
      {actionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-scale-in">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    actionModal.type === 'DELETE'
                      ? 'bg-rose-100 text-rose-600'
                      : 'bg-amber-100 text-amber-600'
                  }`}
                >
                  {actionModal.type === 'DELETE' ? (
                    <Trash2 className="w-5 h-5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 text-base">
                    {actionModal.type === 'DELETE'
                      ? 'Delete User Account'
                      : actionModal.type === 'BLOCK'
                      ? 'Block User Account'
                      : 'Unblock User Account'}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Target: {actionModal.user.firstName} {actionModal.user.lastName} (
                    {actionModal.user.email})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActionModal(null)}
                className="text-neutral-400 hover:text-neutral-700 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed">
              {actionModal.type === 'DELETE'
                ? 'Are you sure you want to permanently delete this user? This will soft-delete their account and revoke all authentication tokens.'
                : actionModal.type === 'BLOCK'
                ? 'Are you sure you want to block this user? They will be immediately prevented from logging into the platform until unblocked.'
                : 'Are you sure you want to unblock this user? Their account will be restored to active status.'}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActionModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isActionLoading}
                onClick={() => {
                  if (actionModal.type === 'DELETE') {
                    handleDeleteUser(actionModal.user);
                  } else {
                    handleToggleBlock(actionModal.user);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-colors ${
                  actionModal.type === 'DELETE'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-amber-600 hover:bg-amber-700'
                }`}
              >
                {isActionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>
                  {actionModal.type === 'DELETE'
                    ? 'Confirm Delete'
                    : actionModal.type === 'BLOCK'
                    ? 'Confirm Block'
                    : 'Confirm Unblock'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}