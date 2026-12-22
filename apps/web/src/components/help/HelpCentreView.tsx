'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getValidAccessToken, logoutSession } from '@/lib/auth-session';
import {
  Search,
  User as UserIcon,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  HelpCircle,
  Send,
  MessageSquare,
  ArrowDown,
  Compass,
  LogOut,
} from 'lucide-react';

type HelpCategory = 'GUEST' | 'HOME_HOST' | 'EXPERIENCE_HOST' | 'SERVICE_HOST' | 'TRAVEL_ADMIN';

interface HelpArticle {
  id: string;
  title: string;
  slug: string;
  category: HelpCategory;
  coverImage: string;
  excerpt: string;
  content: string;
  readingTime: number;
  isPublished: boolean;
  displayOrder: number;
  viewsCount: number;
  createdAt: string;
}

const CATEGORIES: { id: HelpCategory; label: string; sectionTitle: string }[] = [
  { id: 'GUEST', label: 'Guest', sectionTitle: 'Guides for Guests' },
  { id: 'HOME_HOST', label: 'Home host', sectionTitle: 'Guides for Hosts' },
  { id: 'EXPERIENCE_HOST', label: 'Experience host', sectionTitle: 'Guides for Experience Hosts' },
  { id: 'SERVICE_HOST', label: 'Service host', sectionTitle: 'Guides for Service Hosts' },
  { id: 'TRAVEL_ADMIN', label: 'Travel admin', sectionTitle: 'Guides for Travel Admins' },
];

export function HelpCentreView({ isAdminMode = false }: { isAdminMode?: boolean }) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ firstName?: string; lastName?: string; email?: string } | null>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    if (isAdminMode) {
      localStorage.removeItem('adminAccessToken');
      localStorage.removeItem('adminUser');
      sessionStorage.removeItem('adminAccessToken');
      sessionStorage.removeItem('adminUser');
    } else {
      await logoutSession();
    }
    setCurrentUser(null);
    setIsProfileMenuOpen(false);
    router.push(isAdminMode ? '/admin/login' : '/login');
  };

  const [activeTab, setActiveTab] = useState<HelpCategory>('HOME_HOST');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState<HelpArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Custom Inbound Query Form State
  const [queryName, setQueryName] = useState('');
  const [queryEmail, setQueryEmail] = useState('');
  const [queryPhone, setQueryPhone] = useState('');
  const [queryCategory, setQueryCategory] = useState<HelpCategory>('HOME_HOST');
  const [querySubject, setQuerySubject] = useState('');
  const [queryMessage, setQueryMessage] = useState('');
  const [isSubmittingQuery, setIsSubmittingQuery] = useState(false);
  const [querySubmitSuccess, setQuerySubmitSuccess] = useState<{ referenceNumber: string } | null>(null);
  const [querySubmitError, setQuerySubmitError] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  // Read user session cleanly based on mode
  useEffect(() => {
    if (isAdminMode) {
      try {
        const storedAdmin = localStorage.getItem('adminUser');
        if (storedAdmin) {
          const u = JSON.parse(storedAdmin);
          setCurrentUser(u);
          if (u.firstName) setQueryName(`${u.firstName} ${u.lastName || ''}`.trim());
          if (u.email) setQueryEmail(u.email);
        }
      } catch { }
    } else {
      try {
        const stored = localStorage.getItem('currentUser');
        if (stored) {
          const u = JSON.parse(stored);
          if (u.roles?.includes('SUPER_ADMIN')) {
            // Stale Super Admin session in currentUser must be purged from public domain
            localStorage.removeItem('currentUser');
            setCurrentUser(null);
          } else {
            setCurrentUser(u);
            if (u.firstName) setQueryName(`${u.firstName} ${u.lastName || ''}`.trim());
            if (u.email) setQueryEmail(u.email);
          }
        } else {
          getValidAccessToken()
            .then((token) => {
              if (!token) return null;
              return fetch(`${apiUrl}/auth/me`, {
                headers: { Authorization: `Bearer ${token}` },
              });
            })
            .then((res) => (res && res.ok ? res.json() : null))
            .then((data) => {
              if (data?.data && !data.data.roles?.includes('SUPER_ADMIN')) {
                setCurrentUser(data.data);
                localStorage.setItem('currentUser', JSON.stringify(data.data));
                if (data.data.firstName) setQueryName(`${data.data.firstName} ${data.data.lastName || ''}`.trim());
                if (data.data.email) setQueryEmail(data.data.email);
              }
            })
            .catch(() => { });
        }
      } catch {
        setCurrentUser(null);
      }
    }
  }, [apiUrl, isAdminMode]);

  // Fetch articles from backend
  const fetchArticles = async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await fetch(`${apiUrl}/help/articles`);
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to load help guides.');
      }
      setArticles(json.data || []);
    } catch (err: any) {
      setFetchError(err.message || 'Unable to connect to help service.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Filter articles based on active tab and live search keyword
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter((art) => {
      const matchesSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.content.toLowerCase().includes(q);

      // If user typed a search query, show matches across all categories; otherwise filter by activeTab
      if (q) {
        return matchesSearch;
      }
      return art.category === activeTab;
    });
  }, [articles, activeTab, searchQuery]);

  // Handle Query Submission
  const handleQuerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuerySubmitError(null);
    setQuerySubmitSuccess(null);

    if (!queryName.trim()) {
      setQuerySubmitError('Please enter your full name.');
      return;
    }
    if (!queryEmail.trim() || !queryEmail.includes('@')) {
      setQuerySubmitError('Please enter a valid email address.');
      return;
    }
    if (!querySubject.trim() || querySubject.trim().length < 5) {
      setQuerySubmitError('Please provide a subject line (minimum 5 characters).');
      return;
    }
    if (!queryMessage.trim() || queryMessage.trim().length < 20) {
      setQuerySubmitError('Please provide a detailed query message (minimum 20 characters).');
      return;
    }

    setIsSubmittingQuery(true);
    try {
      const res = await fetch(`${apiUrl}/help/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: queryName.trim(),
          email: queryEmail.trim().toLowerCase(),
          phone: queryPhone.trim() || undefined,
          category: queryCategory,
          subject: querySubject.trim(),
          message: queryMessage.trim(),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to submit help query.');
      }

      setQuerySubmitSuccess({ referenceNumber: json.data.referenceNumber });
      setQuerySubject('');
      setQueryMessage('');
    } catch (err: any) {
      setQuerySubmitError(err.message || 'Could not submit your query. Please try again.');
    } finally {
      setIsSubmittingQuery(false);
    }
  };

  const activeCategoryConfig = CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[1]!;

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans">
      {/* Super Admin Help Center Preview Banner (Only in Admin Mode /admin/help) */}
      {isAdminMode && (
        <div className="w-full bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 text-white px-4 sm:px-6 py-2.5 text-xs flex flex-wrap items-center justify-between border-b border-rose-500/30 shadow-xs z-40">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="font-semibold text-rose-400">Admin Mode Active:</span>
            <span className="text-neutral-300">Viewing Help Centre as Super Administrator</span>
          </div>
          <div className="flex items-center gap-3 mt-1 sm:mt-0">
            <Link
              href="/admin/help-center"
              className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
            >
              Manage Guides (CMS)
            </Link>
            <Link
              href="/admin/help-center/queries"
              className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
            >
              Queries Desk
            </Link>
            <Link
              href="/admin/host-queries"
              className="px-2.5 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-medium border border-rose-500/40 transition-colors flex items-center gap-1.5"
            >
              <span>Back to Admin Portal</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href={isAdminMode ? "/admin/host-queries" : "/explore"} className="flex items-center gap-2">
            <Image
              src="/images/full-logo.png"
              alt="Experience Stays"
              width={160}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          {/* Right Nav */}
          <div className="flex items-center gap-4">
            <Link
              href="/become-a-host"
              className="hidden sm:inline-flex text-sm font-semibold text-neutral-800 hover:bg-neutral-100 px-3.5 py-2 rounded-full transition-colors"
            >
              Become a host
            </Link>

            {currentUser ? (
              <div className="relative flex items-center gap-2 pl-2" ref={profileMenuRef}>
                {isAdminMode && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                    Super Admin
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                  className="w-9 h-9 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-bold flex items-center justify-center text-sm shadow-sm uppercase transition-all focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
                  aria-label="User profile menu"
                  aria-expanded={isProfileMenuOpen}
                >
                  {currentUser.firstName ? currentUser.firstName.charAt(0).toUpperCase() : 'U'}
                </button>

                {/* Dropdown Menu (Explore, My account, Logout) */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-xl border border-neutral-200/80 py-2 z-50 animate-fade-in text-sm flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        router.push('/explore');
                      }}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 transition-colors font-medium flex items-center gap-2.5"
                    >
                      <Compass className="w-4 h-4 text-neutral-500" />
                      <span>Explore</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        router.push(isAdminMode ? '/users/profile?from=admin' : '/users/profile');
                      }}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 transition-colors font-medium flex items-center gap-2.5"
                    >
                      <UserIcon className="w-4 h-4 text-neutral-500" />
                      <span>My account</span>
                    </button>

                    <div className="h-px bg-neutral-100 my-1" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-rose-600 hover:bg-rose-50 transition-colors font-medium flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4 text-rose-600" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={isAdminMode ? "/admin/login" : "/login?redirect_url=/help"}
                className="text-sm font-semibold text-neutral-700 hover:text-neutral-900 px-3.5 py-1.5 rounded-full border border-neutral-300 hover:border-neutral-400 transition-all"
              >
                {isAdminMode ? "Admin Login" : "Log in"}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section (Matching Image 2 Parity) */}
      <section className="pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        {/* Dynamic Personalized Greeting */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-neutral-900 tracking-tight">
          {currentUser?.firstName
            ? `Hi ${currentUser.firstName}, how can we help?`
            : 'Hi, user, how can we help?'}
        </h1>

        {/* Big Search Input */}
        <div className="mt-8 max-w-xl mx-auto">
          <div className="relative flex items-center bg-white rounded-full border border-neutral-300 shadow-sm hover:shadow-md focus-within:border-neutral-900 focus-within:shadow-md transition-all p-1.5 pl-5">
            <Search className="w-5 h-5 text-neutral-400 shrink-0 mr-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search how-tos and more"
              className="w-full bg-transparent text-sm sm:text-base text-neutral-900 placeholder-neutral-500 focus:outline-none"
            />
            <button
              type="button"
              className="w-10 h-10 rounded-full bg-[#e51d53] hover:bg-[#d0184b] text-white flex items-center justify-center shrink-0 shadow-sm transition-all active:scale-95 ml-2"
              title="Search"
            >
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Persona Category Tabs (Image 2 Parity) */}
        <div className="mt-10 border-b border-neutral-200">
          <nav className="flex items-center justify-center sm:justify-start gap-6 sm:gap-8 overflow-x-auto no-scrollbar pb-px">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id && !searchQuery.trim();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(cat.id);
                    setSearchQuery('');
                  }}
                  className={`whitespace-nowrap pb-3 text-sm font-medium transition-all relative ${isActive
                    ? 'text-neutral-900 font-semibold border-b-2 border-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Guides Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900">
            {searchQuery.trim() ? `Search Results for "${searchQuery}"` : (activeCategoryConfig?.sectionTitle || 'Guides for Hosts')}
          </h2>

          {!searchQuery.trim() && (
            <button
              type="button"
              className="text-sm font-semibold text-neutral-800 hover:text-neutral-950 flex items-center gap-1 group"
            >
              <span>Browse all topics</span>
              <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="animate-pulse flex flex-col space-y-3">
                <div className="bg-neutral-200 rounded-2xl aspect-[4/3] w-full" />
                <div className="h-5 bg-neutral-200 rounded w-3/4" />
                <div className="h-4 bg-neutral-100 rounded w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {fetchError && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center max-w-lg mx-auto">
            <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-red-800">{fetchError}</p>
            <button
              onClick={fetchArticles}
              className="mt-3 px-4 py-1.5 bg-red-600 text-white rounded-full text-xs font-semibold hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !fetchError && filteredArticles.length === 0 && (
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50/80 p-10 sm:p-12 text-center max-w-lg mx-auto my-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-neutral-100 border border-neutral-200 text-neutral-500 flex items-center justify-center mx-auto mb-3.5">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-neutral-900 text-lg">No guides found</h3>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
              We couldn&apos;t find any articles matching your search. Don&apos;t worry — please fill out the query form below with your question. Our administration team will review your inquiry and get in touch with you shortly.
            </p>
            <div className="mt-5">
              <a
                href="#query-form"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
              >
                <span>Fill Query Form Below</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Article Cards Grid (Image 2 Parity) */}
        {!isLoading && !fetchError && filteredArticles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/help/articles/${article.slug}`}
                className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-2xl"
              >
                {/* Rounded Cover Photography */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-neutral-100 shadow-sm group-hover:shadow-md transition-all">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Article Info */}
                <div className="mt-3.5 flex flex-col">
                  <h3 className="text-base font-semibold text-neutral-900 group-hover:text-rose-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-neutral-500 line-clamp-2 mt-1 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-neutral-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readingTime} min read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Direct Inbound Query Submission Box */}
        <section id="query-form" className="mt-20 pt-10 border-t border-neutral-200 scroll-mt-24">
          <div className="max-w-3xl mx-auto bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="text-center max-w-xl mx-auto">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                Still need help? Send us your query
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1.5">
                Can't find the answer in our guides? Write to our support team and our administrators will log and review your request.
              </p>
            </div>

            {/* Submission Success Message */}
            {querySubmitSuccess && (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-bold text-base text-emerald-900">Query Received Successfully!</h4>
                <p className="text-xs text-emerald-700 mt-1">
                  Your inquiry has been recorded in our administrative docket.
                </p>
                <div className="mt-3 inline-flex items-center px-3.5 py-1.5 bg-white border border-emerald-300 rounded-xl font-mono text-xs font-bold text-emerald-800 shadow-sm">
                  Reference: {querySubmitSuccess.referenceNumber}
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setQuerySubmitSuccess(null)}
                    className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950"
                  >
                    Submit another query
                  </button>
                </div>
              </div>
            )}

            {/* Inbound Query Form */}
            {!querySubmitSuccess && (
              <form onSubmit={handleQuerySubmit} className="mt-8 space-y-4">
                {querySubmitError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 text-center font-medium">
                    {querySubmitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={queryName}
                      onChange={(e) => setQueryName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#e51d53] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={queryEmail}
                      onChange={(e) => setQueryEmail(e.target.value)}
                      placeholder="e.g. rahul@example.com"
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#e51d53] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Phone Number (Optional)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-2.5 text-neutral-400 text-sm font-medium select-none pointer-events-none">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={queryPhone}
                        onChange={(e) => setQueryPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                        placeholder="9876543210"
                        className="w-full pl-12 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#e51d53] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Inquiry Category <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={queryCategory}
                      onChange={(e) => setQueryCategory(e.target.value as HelpCategory)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#e51d53] focus:border-transparent bg-white transition-all"
                    >
                      <option value="GUEST">Guest Inquiry</option>
                      <option value="HOME_HOST">Home Host Inquiry</option>
                      <option value="EXPERIENCE_HOST">Experience Host Inquiry</option>
                      <option value="SERVICE_HOST">Service Host Inquiry</option>
                      <option value="TRAVEL_ADMIN">Travel Admin Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Subject Line <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={querySubject}
                    onChange={(e) => setQuerySubject(e.target.value)}
                    placeholder="Briefly state what your question is about"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#e51d53] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-neutral-700">
                      Query Details <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-[11px] text-neutral-400">
                      {queryMessage.length}/2000 characters
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={queryMessage}
                    onChange={(e) => setQueryMessage(e.target.value)}
                    placeholder="Describe your question or issue in detail so our administration team can review it accurately..."
                    required
                    minLength={20}
                    maxLength={2000}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#e51d53] focus:border-transparent transition-all resize-y"
                  />
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    disabled={isSubmittingQuery}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#e51d53] hover:bg-[#d0184b] text-white font-semibold text-sm shadow-md shadow-rose-600/20 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {isSubmittingQuery ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Query...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Query</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-neutral-50 py-8 px-4 text-center text-xs text-neutral-500 mt-12">
        <p>© 2026 Experience Stays Technologies Pvt. Ltd. All rights reserved.</p>
        <div className="mt-2 flex items-center justify-center gap-6 text-neutral-600 font-medium">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <span>•</span>
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
          <span>•</span>
          <Link href="/explore" className="hover:underline">Explore Stays</Link>
        </div>
      </footer>
    </div>
  );
}
