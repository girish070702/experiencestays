'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Clock,
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  ChevronRight,
  Share2,
  Bookmark,
  MessageSquare,
  HelpCircle,
  Loader2,
} from 'lucide-react';

interface ArticleData {
  id: string;
  title: string;
  slug: string;
  category: string;
  coverImage: string;
  excerpt: string;
  content: string;
  readingTime: number;
  viewsCount: number;
  createdAt: string;
}

export default function ArticleReaderPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [article, setArticle] = useState<ArticleData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackGiven, setFeedbackGiven] = useState<'yes' | 'no' | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  useEffect(() => {
    if (!slug) return;
    let isCurrent = true;
    const controller = new AbortController();

    const fetchArticle = async () => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch(`${apiUrl}/help/articles/${slug}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.message || 'Help article not found.');
        }
        if (isCurrent) {
          setArticle(json.data);
        }
      } catch (err: any) {
        if (err?.name === 'AbortError' || !isCurrent) return;
        setErrorMsg(err.message || 'Unable to load article.');
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    };

    fetchArticle();
    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [slug]);

  const categoryLabelMap: Record<string, string> = {
    GUEST: 'Guest',
    HOME_HOST: 'Home host',
    EXPERIENCE_HOST: 'Experience host',
    SERVICE_HOST: 'Service host',
    TRAVEL_ADMIN: 'Travel admin',
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/help" className="flex items-center gap-2">
            <Image
              src="/images/full-logo.png"
              alt="Experience Stays"
              width={160}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          <Link
            href="/help"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-neutral-950 px-3 py-1.5 rounded-full border border-neutral-300 hover:border-neutral-400 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Help Centre Home</span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Loading State */}
        {isLoading && (
          <div className="py-20 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
            <p className="text-sm text-neutral-500">Loading guide...</p>
          </div>
        )}

        {/* Error State */}
        {errorMsg && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-10 text-center max-w-lg mx-auto my-12">
            <HelpCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-red-900">Guide Not Found</h2>
            <p className="text-xs text-red-700 mt-1">{errorMsg}</p>
            <Link
              href="/help"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2 bg-neutral-900 text-white rounded-full text-xs font-semibold hover:bg-neutral-800 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Help Centre</span>
            </Link>
          </div>
        )}

        {/* Loaded Article */}
        {!isLoading && article && (
          <article className="flex flex-col">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs text-neutral-500 mb-6 flex-wrap">
              <Link href="/help" className="hover:text-neutral-900 transition-colors">
                Help Centre
              </Link>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
              <span className="text-neutral-700 font-medium">
                {categoryLabelMap[article.category] || article.category}
              </span>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
              <span className="text-neutral-900 font-semibold truncate max-w-xs sm:max-w-md">
                {article.title}
              </span>
            </nav>

            {/* Title & Metadata */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
              {article.title}
            </h1>

            <div className="mt-4 flex items-center gap-4 text-xs text-neutral-500 pb-6 border-b border-neutral-100 flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-neutral-100 font-semibold text-neutral-800">
                {categoryLabelMap[article.category] || article.category}
              </span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{article.readingTime} min read</span>
              </div>
              <span>•</span>
              <span>Updated November 2026</span>
            </div>

            {/* Cover Image Banner */}
            <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-neutral-100 shadow-sm mt-8">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                priority
                unoptimized
                className="object-cover"
              />
            </div>

            {/* Excerpt Lead */}
            <p className="mt-8 text-lg font-medium text-neutral-700 leading-relaxed italic border-l-4 border-rose-500 pl-4 bg-rose-50/40 py-2 rounded-r-xl">
              {article.excerpt}
            </p>

            {/* Structured Content Body */}
            <div className="mt-8 text-neutral-800 space-y-6 text-base leading-relaxed">
              {article.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h2 key={idx} className="text-2xl font-bold text-neutral-900 pt-4 tracking-tight">
                      {paragraph.replace('### ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('#### ')) {
                  return (
                    <h3 key={idx} className="text-lg font-semibold text-neutral-900 pt-2">
                      {paragraph.replace('#### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ') || paragraph.startsWith('1. ')) {
                  const items = paragraph.split('\n');
                  return (
                    <ul key={idx} className="list-disc list-inside space-y-1.5 pl-2 text-neutral-700">
                      {items.map((it, itemIdx) => (
                        <li key={itemIdx} className="leading-relaxed">
                          {it.replace(/^- /, '').replace(/^\d+\. /, '')}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={idx} className="text-neutral-700">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Was this helpful? Section */}
            <div className="mt-16 pt-8 border-t border-neutral-200">
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-neutral-900 text-sm">Was this article helpful?</h4>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Your feedback helps us improve our customer guides.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {feedbackGiven ? (
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Thank you for your feedback!</span>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setFeedbackGiven('yes')}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 hover:border-neutral-400 bg-white text-xs font-semibold text-neutral-700 hover:text-neutral-900 transition-all active:scale-95 shadow-sm"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Yes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFeedbackGiven('no')}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 hover:border-neutral-400 bg-white text-xs font-semibold text-neutral-700 hover:text-neutral-900 transition-all active:scale-95 shadow-sm"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                        <span>No</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex items-center justify-between pt-4">
              <Link
                href="/help"
                className="inline-flex items-center gap-2 text-xs font-semibold text-rose-600 hover:text-rose-700"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to all guides</span>
              </Link>
            </div>
          </article>
        )}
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
