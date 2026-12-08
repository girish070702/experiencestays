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
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [allowedTabs, setAllowedTabs] = useState<string[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('adminUser') || localStorage.getItem('currentUser');
      const user = raw ? JSON.parse(raw) : null;
      const roles: string[] = user?.roles || [];
      if (!roles.includes('SUPER_ADMIN') && Array.isArray(user?.adminPermissions)) {
        setAllowedTabs(user.adminPermissions);
      } else {
        setAllowedTabs(null);
      }
    } catch {
      setAllowedTabs(null);
    }
  }, []);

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
      label: 'Users',
      href: '/admin/users',
      icon: Users,
      description: 'Manage registered platform accounts',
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
                    {isActive && <ChevronRight className="w-4 h-4 text-white" />}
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
                    {isActive && <ChevronRight className="w-4 h-4 text-white" />}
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
