'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, Check, CheckCheck, LogOut, Search, ShieldCheck } from 'lucide-react';

interface AdminNotification {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  href: string;
  isRead: boolean;
  createdAt: string;
}

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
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
      try {
        const res = await fetch(`${apiUrl}/admin/notifications?limit=50`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json().catch(() => null);
          const list = Array.isArray(json?.data?.notifications)
            ? json.data.notifications
            : [];
          setNotifications(list);
          setUnreadCount(
            typeof json?.data?.unreadCount === 'number'
              ? json.data.unreadCount
              : list.filter((n: AdminNotification) => !n.isRead).length,
          );
        }
      } catch {
        // Ignore transient network errors
      }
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
    router.push(`/admin/host-queries?search=${encodeURIComponent(q)}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAccessToken');
    localStorage.removeItem('adminUser');
    sessionStorage.removeItem('adminAccessToken');
    sessionStorage.removeItem('adminUser');
    router.push('/admin/login');
  };

  const getAuthHeaders = (): Record<string, string> => {
    const token =
      localStorage.getItem('adminAccessToken') ||
      localStorage.getItem('accessToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleMarkSelectedRead = async () => {
    if (selectedIds.length === 0) return;
    try {
      const res = await fetch(`${apiUrl}/admin/notifications/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ ids: selectedIds }),
      });
      if (res.ok) {
        setNotifications((prev) =>
          prev.map((n) =>
            selectedIds.includes(n.id) ? { ...n, isRead: true } : n,
          ),
        );
        setUnreadCount((prev) =>
          Math.max(
            0,
            prev -
              notifications.filter(
                (n) => selectedIds.includes(n.id) && !n.isRead,
              ).length,
          ),
        );
        setSelectedIds([]);
      }
    } catch {
      // Ignore transient network errors
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const res = await fetch(`${apiUrl}/admin/notifications/read-all`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        setUnreadCount(0);
        setSelectedIds([]);
      }
    } catch {
      // Ignore transient network errors
    }
  };

  const handleNotificationClick = async (n: AdminNotification) => {
    if (!n.isRead) {
      try {
        await fetch(`${apiUrl}/admin/notifications/read`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          body: JSON.stringify({ ids: [n.id] }),
        });
        setNotifications((prev) =>
          prev.map((item) =>
            item.id === n.id ? { ...item, isRead: true } : item,
          ),
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch {
        // Ignore transient network errors
      }
    }
    setIsBellOpen(false);
    router.push(n.href);
  };

  const initials =
    `${adminUser?.firstName?.[0] || 'S'}${adminUser?.lastName?.[0] || 'A'}`.toUpperCase();

  return (
    <header className="sticky top-0 z-30 h-24 bg-white/95 backdrop-blur border-b border-neutral-200 px-6 sm:px-8 py-4 flex items-center justify-between gap-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <form onSubmit={handleSearchSubmit} className="flex-1 max-w-lg pl-10 md:pl-0">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search listings, hosts, or queries..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-neutral-200 bg-neutral-50 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-neutral-400 focus:ring-2 focus:ring-neutral-900/5 transition-all"
          />
        </div>
      </form>

      <div className="flex items-center gap-3">
        {/* Working Bell Notifications */}
        <div className="relative" ref={bellRef}>
          <button
            type="button"
            aria-label="Admin notifications"
            onClick={() => setIsBellOpen((prev) => !prev)}
            className="relative min-w-[44px] min-h-[44px] rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 flex items-center justify-center text-neutral-700 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          {isBellOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-neutral-200 bg-white shadow-xl p-2 z-50">
              <div className="px-3 py-2 border-b border-neutral-100 flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
                </span>
                <div className="flex items-center gap-2">
                  {selectedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkSelectedRead}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-700 hover:text-neutral-900 px-2 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      Mark selected ({selectedIds.length})
                    </button>
                  )}
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 px-2 py-1 rounded-lg hover:bg-rose-50 cursor-pointer"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>
              </div>
              {notifications.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-neutral-400">
                  All caught up! No notifications yet.
                </div>
              ) : (
                <div className="py-1 space-y-1 max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`flex items-start gap-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                        n.isRead
                          ? 'bg-white opacity-65 hover:bg-neutral-50'
                          : 'bg-rose-50/40 hover:bg-rose-50/70'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(n.id)}
                        onChange={() => toggleSelect(n.id)}
                        aria-label={`Select notification ${n.title}`}
                        className="mt-1 h-4 w-4 rounded border-neutral-300 text-rose-600 focus:ring-rose-500 cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => handleNotificationClick(n)}
                        className="flex-1 text-left cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-neutral-900">
                            {n.title}
                          </span>
                          {!n.isRead && (
                            <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-neutral-500">{n.subtitle}</div>
                      </button>
                    </div>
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
