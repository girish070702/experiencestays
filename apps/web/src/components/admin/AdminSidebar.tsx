'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clearAdminSession } from '@/lib/admin-auth';
import {
  FileText,
  Users,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  Home,
  ChevronRight,
  AlertCircle,
  BookOpen,
  Inbox,
  Menu,
  X,
  Terminal,
  Activity,
  FileCheck2,
  SlidersHorizontal,
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [allowedTabs, setAllowedTabs] = useState<string[] | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [unreadByType, setUnreadByType] = useState<Record<string, number>>({});

  const TAB_NOTIFICATION_TYPES: Record<string, string[]> = {
    '/admin/host-queries': ['NEW_LISTING', 'LISTING_UPDATED'],
    '/admin/users': ['NEW_USER'],
    '/admin/user-appeals': ['NEW_APPEAL'],
    '/admin/blocked-ips': ['NEW_BLOCKED_IP'],
    '/admin/help-center/queries': ['NEW_QUERY'],
    '/admin/user-verification': ['NEW_VERIFICATION'],
  };

  const hasUnreadForTab = (href: string) => {
    const types = TAB_NOTIFICATION_TYPES[href];
    if (!types) return false;
    return types.some((t) => (unreadByType[t] || 0) > 0);
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem('adminUser') || localStorage.getItem('currentUser');
      const user = raw ? JSON.parse(raw) : null;
      const roles: string[] = user?.roles || [];
      if (!roles.includes('SUPER_ADMIN') && Array.isArray(user?.adminPermissions)) {
        const perms: string[] = user.adminPermissions;
        setAllowedTabs(perms);

        // Enforce route-level access: redirect Sub-Admin if current path is not permitted
        if (pathname && pathname !== '/admin/login') {
          const pathKey = pathname.replace('/admin/', '').split('/')[0] || '';
          const isHelpCenter = pathKey === 'help-center' && (perms.includes('help-centre') || perms.includes('help-center'));
          const hasAccess = isHelpCenter || perms.includes(pathKey);
          if (!hasAccess) {
            const firstAllowed = perms[0];
            if (firstAllowed === 'help-centre' || firstAllowed === 'help-center') {
              router.replace('/admin/help-center');
            } else if (firstAllowed) {
              router.replace(`/admin/${firstAllowed}`);
            } else {
              router.replace('/admin/login');
            }
          }
        }
      } else {
        setAllowedTabs(null);
      }
    } catch {
      setAllowedTabs(null);
    } finally {
      setIsLoaded(true);
    }
  }, [pathname, router]);

  useEffect(() => {
    if (pathname === '/admin/login' || typeof window === 'undefined') return;
    const token =
      localStorage.getItem('adminAccessToken') ||
      localStorage.getItem('accessToken');
    if (!token) return;

    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

    const syncTabNotifications = async () => {
      const activeTypes = TAB_NOTIFICATION_TYPES[pathname];
      if (activeTypes && activeTypes.length > 0) {
        try {
          await fetch(`${apiUrl}/admin/notifications/read-by-types`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ types: activeTypes }),
          });
        } catch {
          // Ignore transient network errors
        }
      }

      try {
        const res = await fetch(`${apiUrl}/admin/notifications?limit=1`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json().catch(() => null);
          if (json?.data?.unreadByType) {
            setUnreadByType(json.data.unreadByType);
          }
        }
      } catch {
        // Ignore transient network errors
      }
    };

    syncTabNotifications();
  }, [pathname]);

  const handleLogout = () => {
    clearAdminSession();
    router.push('/admin/login');
  };

  const allGovernanceItems = [
    {
      label: 'Listing Reviews',
      href: '/admin/host-queries',
      icon: FileText,
      description: 'Review property onboarding submissions',
    },
    {
      label: 'Listing Control',
      href: '/admin/listing-control',
      icon: SlidersHorizontal,
      description: 'Manage global listing features like Instant Book',
    },
    {
      label: 'Users',
      href: '/admin/users',
      icon: Users,
      description: 'Manage registered platform accounts',
    },
    {
      label: 'User Verification',
      href: '/admin/user-verification',
      icon: FileCheck2,
      description: 'Review and approve user identity documents & details',
    },
    {
      label: 'Sub-Admins',
      href: '/admin/sub-admins',
      icon: Users,
      description: 'Create and manage Sub-Admin accounts & permissions',
    },
    {
      label: 'Users Appeals',
      href: '/admin/user-appeals',
      icon: AlertCircle,
      description: 'Review and adjudicate suspended user account appeals',
    },
    {
      label: 'Blocked IPs',
      href: '/admin/blocked-ips',
      icon: ShieldAlert,
      description: 'View and unblock blocked network IP addresses',
    },
    {
      label: 'Rules',
      href: '/admin/rules',
      icon: ShieldCheck,
      description: 'Platform security rules and enforcement examples',
    },
    {
      label: 'Backend Logs',
      href: '/admin/backend-logs',
      icon: Terminal,
      description: 'Live API requests, errors, and stack traces',
    },
    {
      label: 'System Health',
      href: '/admin/system-health',
      icon: Activity,
      description: 'Database latency, memory, and runtime diagnostics',
    },
  ];

  const allSupportItems = [
    {
      label: 'Help Center',
      href: '/admin/help-center',
      icon: BookOpen,
      description: 'Manage knowledge base articles and guides',
    },
    {
      label: 'Queries',
      href: '/admin/help-center/queries',
      icon: Inbox,
      description: 'Track inbound user help queries',
    },
  ];

  const isTabAllowed = (href: string) => {
    if (!isLoaded) return false;
    if (allowedTabs === null) return true;
    const key = href.replace('/admin/', '').split('/')[0] || '';
    if (key === 'help-center') return allowedTabs.includes('help-centre') || allowedTabs.includes('help-center');
    return allowedTabs.includes(key);
  };

  const governanceItems = allGovernanceItems.filter((item) => isTabAllowed(item.href));
  const supportItems = allSupportItems.filter((item) => isTabAllowed(item.href));

  return (
    <>
      {/* Mobile Sidebar Toggle Button */}
      <button
        type="button"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open admin navigation"
        className="md:hidden fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-[#0a0f1d] text-white shadow-lg border border-white/15 flex items-center justify-center hover:bg-neutral-900 transition-colors cursor-pointer"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-xs z-40"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-64 h-screen bg-[#0a0f1d] text-white shrink-0 border-r border-neutral-800 flex flex-col justify-between overflow-hidden z-50 md:z-40 select-none transition-transform duration-200 ${
          isMobileOpen ? 'translate-x-0 visible' : '-translate-x-full invisible md:visible md:translate-x-0'
        }`}
      >
      {/* Background Villa Image */}
      <div
        className="absolute inset-0 bg-cover bg-bottom pointer-events-none z-0"
        style={{
          backgroundImage: "url('/images/sidebarbackgroundimage.png')",
          backgroundPosition: 'bottom center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Gradient Overlay for high text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1d] via-[#0a0f1d]/90 to-[#0a0f1d]/50 pointer-events-none z-0" />

      {/* Main Navigation Area */}
      <div className="relative z-10">
        {/* Brand Header */}
        <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm text-white tracking-tight">Admin Portal</h1>
              <p className="text-[10px] text-neutral-400 font-medium">Experience Stays</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close admin navigation"
            className="md:hidden w-8 h-8 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="p-4 space-y-4">
          <div>
            <p className="px-3 text-[10px] uppercase font-bold tracking-wider text-neutral-400 mb-2">
              Governance
            </p>

            <div className="space-y-1.5">
              {governanceItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                      ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-600/30 font-semibold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {!isActive && hasUnreadForTab(item.href) && (
                        <span
                          aria-label="Unread notifications"
                          className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-neutral-900"
                        />
                      )}
                      {isActive && <ChevronRight className="w-4 h-4 text-white" />}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-3 text-[10px] uppercase font-bold tracking-wider text-neutral-400 mb-2">
              Support
            </p>

            <div className="space-y-1.5">
              {supportItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                      ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-600/30 font-semibold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {!isActive && hasUnreadForTab(item.href) && (
                        <span
                          aria-label="Unread notifications"
                          className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-neutral-900"
                        />
                      )}
                      {isActive && <ChevronRight className="w-4 h-4 text-white" />}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info & Logout */}
      <div className="p-4 border-t border-white/10 space-y-2 relative z-10">
        <Link
          href="/explore?from=admin"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          <Home className="w-4 h-4 text-neutral-400" />
          <span>Back to Main Website</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
        >
          <LogOut className="w-4 h-4 text-rose-400" />
          <span>Sign Out</span>
        </button>
      </div>
      </aside>
    </>
  );
};
