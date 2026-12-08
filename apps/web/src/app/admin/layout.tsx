'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AdminHeader } from '../../components/admin/AdminHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 md:pl-64">
      <AdminHeader />
      <div className="flex-1">{children}</div>
    </div>
  );
}
