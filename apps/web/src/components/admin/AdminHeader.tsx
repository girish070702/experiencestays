'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, LogOut, Search, ShieldCheck } from 'lucide-react';

interface AdminNotification {
  id: string;
  title: string;
  subtitle: string;
  href: string;
}

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [isBellOpen, setIsBellOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
  } | null>(null);

  const bellRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage || typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem('adminUser');
      if (raw) setAdminUser(JSON.parse(raw));
    } catch {
      // Ignore malformed storage
    }

    const token =
      localStorage.getItem('adminAccessToken') ||
      localStorage.getItem('accessToken');
    if (!token) return;

    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

    const loadAlerts = async () => {
      const items: AdminNotification[] = [];
      try {
        const res = await fetch(`${apiUrl}/host-applications/admin/queries`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json().catch(() => null);
          const pending = Array.isArray(json?.data)
            ? json.data.filter((a: any) => a.status === 'PENDING_REVIEW')
            : [];
          if (pending.length > 0) {
            items.push({
              id: 'pending-listings',
              title: `${pending.length} Listing${pending.length > 1 ? 's' : ''} Pending Review`,
              subtitle: 'Requires Super Admin evaluation',
              href: '/admin/host-applications',
            });
          }
        }
      } catch {
        // Ignore transient network errors
      }

      try {
        const res = await fetch(`${apiUrl}/help/admin/queries`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json().catch(() => null);
          const unread = Array.isArray(json?.data)
            ? json.data.filter((q: any) => q.status === 'UNREAD')
            : [];
          if (unread.length > 0) {
            items.push({
              id: 'unread-queries',
              title: `${unread.length} Unread Help Quer${unread.length > 1 ? 'ies' : 'y'}`,
              subtitle: 'Inbound support requests',
              href: '/admin/help-center/queries',
            });
          }
        }
      } catch {
        // Ignore transient network errors
      }

      setNotifications(items);
    };

    loadAlerts();
  }, [isLoginPage, pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setIsBellOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  if (isLoginPage) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;
    router.push(`/admin/host-applications?search=${encodeURIComponent(q)}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAccessToken');
    localStorage.removeItem('adminUser');
    router.push('/admin/login');
  };

  const initials =
    `${adminUser?.firstName?.[0] || 'S'}${adminUser?.lastName?.[0] || 'A'}`.toUpperCase();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-neutral-200 px-4 sm:px-6 flex items-center justify-between gap-4">
      <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md pl-10 md:pl-0">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search listings, hosts, or queries..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-neutral-200 bg-neutral-50 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-neutral-400"
          />
        </div>
      </form>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Working Bell Notifications */}
        <div className="relative" ref={bellRef}>
          <button
            type="button"
            aria-label="Admin notifications"
            onClick={() => setIsBellOpen((prev) => !prev)}
            className="relative min-w-[44px] min-h-[44px] rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 flex items-center justify-center text-neutral-700 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {notifications.length > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-rose-600 ring-2 ring-white" />
            )}
          </button>

          {isBellOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-neutral-200 bg-white shadow-xl p-2 z-50">
              <div className="px-3 py-2 border-b border-neutral-100 text-xs font-bold uppercase tracking-wider text-neutral-500">
                Notifications
              </div>
              {notifications.length === 0 ? (
                <div className="px-3 py-5 text-center text-xs text-neutral-400">
                  All caught up! No pending alerts.
                </div>
              ) : (
                <div className="py-1 space-y-1">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setIsBellOpen(false);
                        router.push(n.href);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-50 transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-neutral-900">
                        {n.title}
                      </div>
                      <div className="text-xs text-neutral-500">{n.subtitle}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Super Admin Profile */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            aria-label="Super Admin profile"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] px-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 flex items-center gap-2 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
              {initials}
            </span>
            <span className="hidden sm:block text-left">
              <span className="block text-xs font-semibold text-neutral-900 leading-tight">
                {adminUser?.firstName || 'Super Admin'}
              </span>
              <span className="block text-[10px] text-neutral-500 leading-tight">
                Governance
              </span>
            </span>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-neutral-200 bg-white shadow-xl p-2 z-50">
              <div className="px-3 py-2.5 border-b border-neutral-100">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  SUPER ADMIN
                </div>
                <div className="text-sm font-semibold text-neutral-900 mt-0.5 truncate">
                  {adminUser?.firstName || 'Super'} {adminUser?.lastName || 'Admin'}
                </div>
                {adminUser?.email && (
                  <div className="text-xs text-neutral-500 truncate">
                    {adminUser.email}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full mt-1 px-3 py-2.5 rounded-xl text-left text-sm font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
