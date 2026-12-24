'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin } from 'lucide-react';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { getValidAccessToken } from '../../lib/auth-session';
import { fetchWishlistListings, toggleWishlistItem } from '../../lib/wishlist-api';

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');
const resolvePhoto = (raw: unknown) => {
  const s = typeof raw === 'string' ? raw.trim() : typeof (raw as any)?.url === 'string' ? (raw as any).url.trim() : '';
  if (!s) return '';
  if (/^https?:\/\//i.test(s) || s.startsWith('/images/')) return s;
  return s.startsWith('/') ? `${API_ORIGIN}${s}` : `${API_ORIGIN}/${s}`;
};

export default function WishlistsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  useEffect(() => {
    void getValidAccessToken().then(async (token) => {
      if (!token) {
        setIsLoggedIn(false);
        setLoading(false);
        return;
      }
      const data = await fetchWishlistListings();
      setItems(data);
      setLoading(false);
    });
  }, []);

  const handleRemove = async (id: string) => {
    try {
      const res = await toggleWishlistItem(id);
      if (!res.saved) {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-6">Wishlists</h1>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((k) => (
              <div key={k} className="h-72 rounded-2xl bg-neutral-200" />
            ))}
          </div>
        ) : !isLoggedIn ? (
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-10 text-center max-w-md mx-auto my-8">
            <Heart className="w-8 h-8 text-[#FF385C] mx-auto" />
            <h2 className="mt-4 text-lg font-semibold text-neutral-900">Log in to view your wishlists</h2>
            <p className="mt-1 text-sm text-neutral-500">Save stays you love and find them here anytime.</p>
            <Link
              href="/login?redirect_url=/wishlists"
              className="mt-5 inline-flex px-6 py-3 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41]"
            >
              Log in
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-neutral-300 p-12 text-center">
            <Heart className="w-8 h-8 text-neutral-400 mx-auto" />
            <h2 className="mt-3 text-lg font-semibold text-neutral-900">No saved stays yet</h2>
            <p className="mt-1 text-sm text-neutral-500">Click the heart icon on any listing to save it here.</p>
            <Link
              href="/explore"
              className="mt-5 inline-flex px-6 py-2.5 rounded-full bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800"
            >
              Explore stays
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const photos = Array.isArray(item.photos) ? item.photos : [];
              const coverRaw = photos.find((p: any) => typeof p === 'object' && p?.isCover)?.url || photos[0];
              const cover = resolvePhoto(coverRaw);
              const price = Math.round(item.basePriceRupees || (item.basePricePaise || 0) / 100);
              return (
                <div
                  key={item.id}
                  className="group rounded-2xl border border-neutral-200 overflow-hidden bg-white shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-[4/3] bg-neutral-100">
                    <Link href={`/rooms/${item.id}`} className="block w-full h-full">
                      {cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={cover} alt={item.propertyTitle} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">
                          No photo
                        </div>
                      )}
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleRemove(item.id)}
                      aria-label="Remove from wishlist"
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-[#FF385C] text-[#FF385C]" />
                    </button>
                  </div>
                  <Link href={`/rooms/${item.id}`} className="block p-4 space-y-1">
                    <h3 className="font-semibold text-neutral-900 truncate">{item.propertyTitle}</h3>
                    <p className="text-xs text-neutral-500 flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {item.city}, {item.state}
                    </p>
                    <p className="text-sm font-semibold text-neutral-900 pt-1">
                      &#8377;{price.toLocaleString('en-IN')}{' '}
                      <span className="font-normal text-neutral-500">night</span>
                    </p>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
