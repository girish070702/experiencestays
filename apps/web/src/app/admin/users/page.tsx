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
  Ban,
  Trash2,
  Unlock,
  AlertTriangle,
  X,
  UserX,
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

  const handleToggleBlock = async (user: PlatformUser) => {
    const newStatus = user.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';
    setIsActionLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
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

      setSuccessMsg(`User ${user.firstName} ${user.lastName} has been ${newStatus === 'SUSPENDED' ? 'blocked' : 'unblocked'} successfully.`);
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

    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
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

          {/* Success Notification Banner */}
          {successMsg && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setSuccessMsg(null)}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-900"
              >
                Dismiss
              </button>
            </div>
          )}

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
                      <th className="py-3.5 px-6 text-right">Actions</th>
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
                          {user.status === 'ACTIVE' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              ACTIVE
                            </span>
                          ) : user.status === 'SUSPENDED' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                              <Ban className="w-3 h-3 text-rose-600" />
                              BLOCKED
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 bg-neutral-100 px-2.5 py-0.5 rounded-full border border-neutral-200">
                              <UserX className="w-3 h-3 text-neutral-400" />
                              DELETED
                            </span>
                          )}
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

                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* Block / Unblock Button */}
                            {user.status === 'SUSPENDED' ? (
                              <button
                                type="button"
                                onClick={() => setActionModal({ type: 'UNBLOCK', user })}
                                className="px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
                                title="Unblock user"
                              >
                                <Unlock className="w-3.5 h-3.5" />
                                <span>Unblock</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={user.roles.includes('SUPER_ADMIN')}
                                onClick={() => setActionModal({ type: 'BLOCK', user })}
                                className="px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
                                title={user.roles.includes('SUPER_ADMIN') ? 'Cannot block super admin' : 'Block user'}
                              >
                                <Ban className="w-3.5 h-3.5" />
                                <span>Block</span>
                              </button>
                            )}

                            {/* Delete Button */}
                            <button
                              type="button"
                              disabled={user.roles.includes('SUPER_ADMIN')}
                              onClick={() => setActionModal({ type: 'DELETE', user })}
                              className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
                              title={user.roles.includes('SUPER_ADMIN') ? 'Cannot delete super admin' : 'Delete user'}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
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

      {/* Action Confirmation Modal */}
      {actionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl border border-neutral-100 relative animate-scale-up">
            <button
              type="button"
              onClick={() => setActionModal(null)}
              className="absolute right-5 top-5 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-400 hover:text-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                actionModal.type === 'DELETE'
                  ? 'bg-rose-100 text-rose-600'
                  : actionModal.type === 'BLOCK'
                  ? 'bg-amber-100 text-amber-600'
                  : 'bg-emerald-100 text-emerald-600'
              }`}>
                {actionModal.type === 'DELETE' && <Trash2 className="w-6 h-6" />}
                {actionModal.type === 'BLOCK' && <Ban className="w-6 h-6" />}
                {actionModal.type === 'UNBLOCK' && <Unlock className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-900">
                  {actionModal.type === 'DELETE' && 'Delete User Account'}
                  {actionModal.type === 'BLOCK' && 'Block User Account'}
                  {actionModal.type === 'UNBLOCK' && 'Unblock User Account'}
                </h3>
                <p className="text-xs text-neutral-500">
                  {actionModal.user.firstName} {actionModal.user.lastName} ({actionModal.user.email})
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed mb-6">
              {actionModal.type === 'DELETE' && (
                <>Are you sure you want to delete this user? Their account will be deactivated and permanently removed from active platform directories.</>
              )}
              {actionModal.type === 'BLOCK' && (
                <>Are you sure you want to block this user? They will be immediately prevented from logging in, making bookings, or hosting listings.</>
              )}
              {actionModal.type === 'UNBLOCK' && (
                <>Are you sure you want to unblock this user? Their account will be restored to active standing and they will regain login access.</>
              )}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActionModal(null)}
                className="flex-1 py-3 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-700 font-semibold text-sm transition-colors"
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
                className={`flex-1 py-3 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all ${
                  actionModal.type === 'DELETE'
                    ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/20'
                    : actionModal.type === 'BLOCK'
                    ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20'
                    : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
                }`}
              >
                {isActionLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {actionModal.type === 'DELETE' && 'Yes, Delete'}
                    {actionModal.type === 'BLOCK' && 'Yes, Block'}
                    {actionModal.type === 'UNBLOCK' && 'Yes, Unblock'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
