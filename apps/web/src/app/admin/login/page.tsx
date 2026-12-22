'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Lock, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { setAdminSession } from '@/lib/admin-auth';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: email.trim(), password }),
      });

      const json = await res.json();
      if (!res.ok) {
        const errorMsg = Array.isArray(json.message) ? json.message.join(', ') : json.message;
        throw new Error(errorMsg || 'Invalid administrator credentials');
      }

      const userRoles: string[] = json.data?.user?.roles || [];
      const adminPermissions: string[] = json.data?.user?.adminPermissions || [];
      const isSubAdmin = Array.isArray(adminPermissions) && adminPermissions.length > 0;
      if (!userRoles.includes('SUPER_ADMIN') && !isSubAdmin) {
        throw new Error('Access denied. Only Super Administrators or Sub-Admins can log in to this portal.');
      }

      if (json.data?.accessToken) {
        setAdminSession(json.data.accessToken, json.data.user, rememberMe);
      }

      if (!userRoles.includes('SUPER_ADMIN') && isSubAdmin) {
        router.push(`/admin/${adminPermissions[0]}`);
      } else {
        router.push('/admin/host-queries');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Unable to connect to authentication server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: "url('/images/superadminbackground.png')",
      }}
    >
      {/* Subtle overlay to enhance card focus */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-xs" />

      {/* Superadmin Login Card (Matching Reference Image 2) */}
      <div className="relative z-10 w-full max-w-[420px] bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-neutral-100 animate-scale-up">
        {/* Half Logo */}
        <div className="flex justify-center mb-5">
          <Image
            src="/images/half-logo.png"
            alt="Experience Stays Logo"
            width={60}
            height={60}
            className="w-14 h-14 object-contain"
            priority
          />
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 text-center tracking-tight mb-2">
          Superadmin Login
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 text-center mb-6 leading-relaxed">
          Welcome back! Please login to your account.
        </p>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5 animate-fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span className="font-medium leading-relaxed">{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email Address */}
          <div className="relative">
            <Mail className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-neutral-200 text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 bg-white transition-all"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-11 pr-11 py-3.5 rounded-xl border border-neutral-200 text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 bg-white transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 transition-colors"
              tabIndex={-1}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Remember me */}
          <div className="flex items-center text-xs text-neutral-600 pt-1 pb-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-neutral-300 text-[#ff5a5f] focus:ring-[#ff5a5f] accent-[#ff5a5f]"
              />
              <span className="text-neutral-600">Remember me</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !email.trim() || !password.trim()}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-[#ff5a5f] hover:bg-[#e0484d] text-white shadow-md shadow-rose-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 touch-target mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Logging in...</span>
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
