'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { getAdminToken } from '@/lib/admin-auth';
import { Trash2, UserPlus } from 'lucide-react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

const AVAILABLE_TABS = [
  { key: 'host-queries', label: 'Listing Reviews' },
  { key: 'users', label: 'Users' },
  { key: 'user-appeals', label: 'Users Appeals' },
  { key: 'blocked-ips', label: 'Blocked IPs' },
  { key: 'help-centre', label: 'Help Centre' },
];

export default function SubAdminsPage() {
  const [subAdmins, setSubAdmins] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [permissions, setPermissions] = useState<string[]>(['host-queries']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchSubAdmins = async () => {
    const token = getAdminToken();
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE}/host-applications/admin/sub-admins`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (json?.data) setSubAdmins(json.data);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchSubAdmins();
  }, []);

  const togglePermission = (key: string) => {
    setPermissions((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key],
    );
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const token = getAdminToken();
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/host-applications/admin/sub-admins`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email, password, permissions }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.message || 'Failed to create Sub-Admin');
      } else {
        setName('');
        setEmail('');
        setPassword('');
        setPermissions(['host-queries']);
        await fetchSubAdmins();
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const token = getAdminToken();
    if (!token) return;
    await fetch(`${API_BASE}/host-applications/admin/sub-admins/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await fetchSubAdmins();
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-neutral-900">Sub-Admin Management</h1>
        <p className="text-sm text-neutral-500 mt-1">
          Create Sub-Admin accounts and control which admin tabs they can access.
        </p>

        <form
          onSubmit={handleCreate}
          className="mt-6 bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2 text-base font-semibold text-neutral-900">
            <UserPlus className="w-5 h-5" />
            <span>Create New Sub-Admin</span>
          </div>
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
            />
          </div>

          <div>
            <p className="text-xs font-semibold text-neutral-700 mb-2">Allowed Admin Tabs:</p>
            <div className="flex flex-wrap gap-3">
              {AVAILABLE_TABS.map((tab) => (
                <label
                  key={tab.key}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-200 bg-neutral-50 text-xs font-medium cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={permissions.includes(tab.key)}
                    onChange={() => togglePermission(tab.key)}
                  />
                  {tab.label}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Sub-Admin'}
          </button>
        </form>

        <div className="mt-8 bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs uppercase text-neutral-500">
              <tr>
                <th className="py-3.5 px-4">Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Permissions</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {subAdmins.map((sa) => (
                <tr key={sa.id}>
                  <td className="py-3.5 px-4 font-medium text-neutral-900">
                    {[sa.firstName, sa.lastName].filter(Boolean).join(' ')}
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600">{sa.email}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {(Array.isArray(sa.adminPermissions) ? sa.adminPermissions : []).map(
                        (p: string) => (
                          <span
                            key={p}
                            className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 text-[10px] font-semibold"
                          >
                            {p}
                          </span>
                        ),
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold">{sa.status}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(sa.id)}
                      className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      title="Deactivate Sub-Admin"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {subAdmins.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-neutral-400 text-sm">
                    No Sub-Admins created yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
