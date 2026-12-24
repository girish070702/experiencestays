'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';
import { ExperienceStaysLoader } from '../../../components/common/ExperienceStaysLoader';
import { showAppAlert, showAppConfirm } from '../../../components/common/AppDialogProvider';
import {
  BookOpen,
  Plus,
  Search,
  RefreshCw,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Layers,
  FileText,
  ExternalLink,
  X,
  Loader2,
} from 'lucide-react';

interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  category: 'GUEST' | 'HOME_HOST' | 'EXPERIENCE_HOST' | 'SERVICE_HOST' | 'TRAVEL_ADMIN';
  coverImage: string;
  excerpt: string;
  content: string;
  readingTime: number;
  isPublished: boolean;
  viewsCount: number;
  createdAt: string;
}

const CATEGORY_TABS = [
  { id: 'ALL', label: 'All Categories' },
  { id: 'HOME_HOST', label: 'Home Host' },
  { id: 'GUEST', label: 'Guest' },
  { id: 'EXPERIENCE_HOST', label: 'Experience Host' },
  { id: 'SERVICE_HOST', label: 'Service Host' },
  { id: 'TRAVEL_ADMIN', label: 'Travel Admin' },
];

export default function AdminHelpCenterPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<'GUEST' | 'HOME_HOST' | 'EXPERIENCE_HOST' | 'SERVICE_HOST' | 'TRAVEL_ADMIN'>('HOME_HOST');
  const [formCoverImage, setFormCoverImage] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formReadingTime, setFormReadingTime] = useState(3);
  const [formIsPublished, setFormIsPublished] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  // Fetch admin articles
  const fetchArticles = async () => {
    setIsLoading(true);
    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
      if (!token) {
        router.push('/admin/login');
        return;
      }
      const res = await fetch(`${apiUrl}/help/admin/articles`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('adminAccessToken');
        localStorage.removeItem('adminUser');
        router.push('/admin/login');
        return;
      }

      const json = await res.json();
      setArticles(json.data || []);
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Filtered articles
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter((art) => {
      const matchesCat = selectedCategory === 'ALL' || art.category === selectedCategory;
      const matchesSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.slug.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  // Open Create Modal
  const handleOpenCreateModal = () => {
    setEditingArticle(null);
    setFormTitle('');
    setFormCategory('HOME_HOST');
    setFormCoverImage('https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80');
    setFormExcerpt('');
    setFormContent('');
    setFormReadingTime(3);
    setFormIsPublished(true);
    setModalError(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (article: ArticleItem) => {
    setEditingArticle(article);
    setFormTitle(article.title);
    setFormCategory(article.category);
    setFormCoverImage(article.coverImage);
    setFormExcerpt(article.excerpt);
    setFormContent(article.content);
    setFormReadingTime(article.readingTime);
    setFormIsPublished(article.isPublished);
    setModalError(null);
    setIsModalOpen(true);
  };

  // Save Article (Create or Update)
  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!formTitle.trim()) {
      setModalError('Title is required.');
      return;
    }
    if (!formCoverImage.trim()) {
      setModalError('Cover Image URL is required.');
      return;
    }
    if (!formExcerpt.trim()) {
      setModalError('Excerpt is required.');
      return;
    }
    if (!formContent.trim()) {
      setModalError('Content is required.');
      return;
    }

    setIsSaving(true);
    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
      const payload = {
        title: formTitle.trim(),
        category: formCategory,
        coverImage: formCoverImage.trim(),
        excerpt: formExcerpt.trim(),
        content: formContent.trim(),
        readingTime: Number(formReadingTime) || 3,
        isPublished: formIsPublished,
      };

      const url = editingArticle
        ? `${apiUrl}/help/admin/articles/${editingArticle.id}`
        : `${apiUrl}/help/admin/articles`;
      const method = editingArticle ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to save article.');
      }

      setIsModalOpen(false);
      fetchArticles();
    } catch (err: any) {
      setModalError(err.message || 'Failed to save article.');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Article
  const handleDeleteArticle = async (id: string) => {
    const confirmed = await showAppConfirm({
      title: 'Delete guide',
      message: 'Are you sure you want to delete this guide? This action cannot be undone.',
      confirmLabel: 'Delete guide',
      destructive: true,
    });
    if (!confirmed) {
      return;
    }

    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')) : null;
      const res = await fetch(`${apiUrl}/help/admin/articles/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Failed to delete article.');
      }

      fetchArticles();
    } catch {
      await showAppAlert({
        variant: 'error',
        title: 'Delete failed',
        message: 'Error deleting article.',
      });
    }
  };

  // Toggle Published Status
  const handleTogglePublished = async (article: ArticleItem) => {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
      await fetch(`${apiUrl}/help/admin/articles/${article.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isPublished: !article.isPublished }),
      });
      fetchArticles();
    } catch {
      // ignore
    }
  };

  // Metrics
  const totalCount = articles.length;
  const publishedCount = articles.filter((a) => a.isPublished).length;
  const draftsCount = totalCount - publishedCount;

  return (
    <div className="h-screen overflow-hidden bg-[#f8fafc] flex text-neutral-900 font-sans antialiased">
      {/* Persistent Left Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 h-screen overflow-y-auto flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-18 bg-white border-b border-neutral-200/80 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-rose-500" />
              <span>Help Center Knowledge Base</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Manage how-to guides and documentation across all 5 user roles
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/help"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-2xs"
            >
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
              <span>Preview Live</span>
            </Link>

            <button
              type="button"
              onClick={fetchArticles}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors shadow-2xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create Guide</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] w-full mx-auto space-y-6 flex-1 flex flex-col">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {/* Card 1: Total Guides */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Total Guides
                </span>
                <span className="text-2xl font-extrabold text-neutral-900 mt-0.5 block leading-tight">
                  {totalCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">articles across all roles</span>
              </div>
            </div>

            {/* Card 2: Published Live */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Published Live
                </span>
                <span className="text-2xl font-extrabold text-emerald-600 mt-0.5 block leading-tight">
                  {publishedCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">visible on Help Centre</span>
              </div>
            </div>

            {/* Card 3: Drafts / Inactive */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Drafts / Inactive
                </span>
                <span className="text-2xl font-extrabold text-amber-600 mt-0.5 block leading-tight">
                  {draftsCount}
                </span>
                <span className="text-[11px] text-neutral-400 block">hidden from public view</span>
              </div>
            </div>
          </div>

          {/* Filter Bar & Search */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Box */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides by title..."
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-9 pr-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-rose-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Articles Table */}
          <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Guide / Article</th>
                    <th className="px-5 py-3.5 font-bold">Category</th>
                    <th className="px-5 py-3.5 font-bold">Read Time</th>
                    <th className="px-5 py-3.5 font-bold">Status</th>
                    <th className="px-5 py-3.5 font-bold">Views</th>
                    <th className="px-5 py-3.5 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200/80 text-neutral-700">
                  {isLoading && (
                    <tr>
                      <td colSpan={6} className="px-5 py-12 text-center text-neutral-400">
                        <ExperienceStaysLoader size="sm" text="Loading guides..." />
                      </td>
                    </tr>
                  )}

                  {!isLoading && filteredArticles.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-12 text-center text-neutral-400">
                        <BookOpen className="w-8 h-8 mx-auto mb-2 text-neutral-300" />
                        <span>No articles found matching criteria.</span>
                      </td>
                    </tr>
                  )}

                  {!isLoading &&
                    filteredArticles.map((art) => (
                      <tr key={art.id} className="hover:bg-neutral-50/60 transition-colors">
                        {/* Cover + Title */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-9 rounded-lg overflow-hidden bg-neutral-100 relative shrink-0 border border-neutral-200">
                              <Image
                                src={art.coverImage}
                                alt={art.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="max-w-md">
                              <p className="font-semibold text-neutral-900 truncate">{art.title}</p>
                              <p className="text-[11px] text-neutral-400 truncate mt-0.5 font-mono">
                                /help/articles/{art.slug}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-neutral-100 text-neutral-700 border border-neutral-200">
                            {art.category.replace('_', ' ')}
                          </span>
                        </td>

                        {/* Read Time */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1.5 text-neutral-500">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{art.readingTime} min</span>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => handleTogglePublished(art)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all ${
                              art.isPublished
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                : 'bg-neutral-100 text-neutral-600 border border-neutral-200 hover:bg-neutral-200'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${art.isPublished ? 'bg-emerald-500' : 'bg-neutral-400'}`} />
                            <span>{art.isPublished ? 'Live' : 'Draft'}</span>
                          </button>
                        </td>

                        {/* Views */}
                        <td className="px-5 py-4 font-mono text-neutral-600">
                          {art.viewsCount}
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={`/help/articles/${art.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900 transition-colors shadow-2xs"
                              title="Preview on Public Site"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={() => handleOpenEditModal(art)}
                              className="p-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900 transition-colors shadow-2xs"
                              title="Edit Article"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteArticle(art.id)}
                              className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                              title="Delete Article"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Create / Edit Article Modal (Light Mode) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 rounded-3xl max-w-2xl w-full p-6 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-neutral-900">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="font-bold text-base text-neutral-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-rose-500" />
                <span>{editingArticle ? 'Edit Guide Article' : 'Create New Guide Article'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-neutral-700 p-1 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveArticle} className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
              {modalError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl text-center font-medium">
                  {modalError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Article Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Getting paid as a new host"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Target Persona Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                  >
                    <option value="GUEST">Guest</option>
                    <option value="HOME_HOST">Home Host</option>
                    <option value="EXPERIENCE_HOST">Experience Host</option>
                    <option value="SERVICE_HOST">Service Host</option>
                    <option value="TRAVEL_ADMIN">Travel Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Est. Reading Time (Minutes)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={formReadingTime}
                    onChange={(e) => setFormReadingTime(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Cover Photography URL <span className="text-rose-500">*</span>
                </label>
                <input
                  type="url"
                  value={formCoverImage}
                  onChange={(e) => setFormCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Short Excerpt (Lead summary) <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={formExcerpt}
                  onChange={(e) => setFormExcerpt(e.target.value)}
                  placeholder="A concise 1-2 sentence overview of what this article explains..."
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-neutral-300 text-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Article Body Content (Markdown supported) <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={8}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Write the full guide text. Use ### for subheadings and bullet lists (- item)..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="publishedToggle"
                  checked={formIsPublished}
                  onChange={(e) => setFormIsPublished(e.target.checked)}
                  className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500 border-neutral-300"
                />
                <label htmlFor="publishedToggle" className="text-xs text-neutral-700 font-medium">
                  Publish immediately (visible to all users on the public Help Centre)
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-all disabled:opacity-50 flex items-center gap-2 shadow-sm active:scale-95"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingArticle ? 'Save Changes' : 'Create Guide'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
