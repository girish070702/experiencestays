'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ShieldCheck } from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { getAdminToken } from '@/lib/admin-auth';

type RuleCategory =
  | 'All'
  | 'Account & Fraud'
  | 'Listing & Media'
  | 'Auth & Access'
  | 'Privacy & Payments';

interface SecurityRuleItem {
  id: string;
  title: string;
  category: Exclude<RuleCategory, 'All'>;
  rule: string;
  example: string;
}

const SECURITY_RULES: readonly SecurityRuleItem[] = [
  {
    id: 'RULE-01',
    title: '2-Strike Automatic Account Ban',
    category: 'Account & Fraud',
    rule: 'Every host account gets 1 warning on their first invalid or policy-violating listing upload. On the 2nd violation, the system automatically suspends the account.',
    example:
      'If a host uploads an AI-generated room photo on Monday, they receive Warning 1 and stay active. If they upload another fake photo on Wednesday, Strike 2 triggers and their account is suspended immediately.',
  },
  {
    id: 'RULE-02',
    title: 'Strike Reset When Admin Unbans an Account',
    category: 'Account & Fraud',
    rule: 'When a Super Admin unbans a suspended user (via Users, Appeals, or Blocked IPs), their fraud strike counter resets to 0. They will not be banned immediately on their next single mistake.',
    example:
      'A host had 2 strikes and was suspended, then unbanned by Super Admin. If they accidentally make 1 mistake later, it counts as Warning 1 again instead of an instant re-ban.',
  },
  {
    id: 'RULE-03',
    title: 'Same-IP Multi-Account Block (7-Day Window)',
    category: 'Account & Fraud',
    rule: 'If two or more different accounts upload auto-blocked listings from the exact same IP address within 7 days, that IP is permanently blocked and all non-admin accounts tied to it are suspended.',
    example:
      'If Account A and Account B both submit fake listings from IP 203.0.113.10 within 7 days, that IP is added to Blocked IPs and both accounts are suspended.',
  },
  {
    id: 'RULE-04',
    title: 'Account Ban & Unban Syncs Listings Automatically',
    category: 'Account & Fraud',
    rule: 'When an account is suspended, all of its Approved and Pending Review listings are automatically hidden/marked as security-blocked. When the account is unbanned, those listings return to their previous status (never touching unrelated manual rejections).',
    example:
      'A host with 3 approved villas is suspended: all 3 villas are hidden from guests. Once Super Admin unbans the host, all 3 villas become Approved again automatically.',
  },
  {
    id: 'RULE-05',
    title: 'Super Admin & Sub-Admin Immunity',
    category: 'Account & Fraud',
    rule: 'Super Admin and Sub-Admin accounts can never be auto-suspended by IP blocks or automated fraud strike rules, ensuring admins never get locked out during moderation.',
    example:
      'If an admin tests listing moderation from the same office Wi-Fi where a fraudulent user was blocked, the admin account stays Active.',
  },
  {
    id: 'RULE-06',
    title: 'AI-Generated & Fake Image Detection',
    category: 'Listing & Media',
    rule: 'Every uploaded listing photo is scanned for AI-generated artifacts and manipulation before going live. Flagged listings are auto-blocked at Tier 1.',
    example:
      'If a host uploads a Midjourney-generated luxury villa image instead of real property photos, the system rejects the upload and logs Strike 1.',
  },
  {
    id: 'RULE-07',
    title: 'Cross-Host Duplicate Photo Detection',
    category: 'Listing & Media',
    rule: 'The system computes perceptual image hashes for every listing photo. If a photo matches another host’s existing listing (90%+ structural similarity), it is flagged as a duplicate upload.',
    example:
      'If Host B downloads photos from Host A’s Jaipur listing and tries to publish a new listing with them, the duplicate check blocks the submission.',
  },
  {
    id: 'RULE-08',
    title: 'Minimum Photo & Re-Approval Guard',
    category: 'Listing & Media',
    rule: 'A listing requires at least 5 verified photos to be submitted. Changing critical property identity/location details on an approved listing triggers re-verification if required by moderation policy.',
    example:
      'Trying to publish a new listing with only 3 photos is rejected with a 400 Bad Request until 5 photos are uploaded.',
  },
  {
    id: 'RULE-09',
    title: 'OTP & Login Brute-Force Protection',
    category: 'Auth & Access',
    rule: 'OTPs are 6 cryptographically random digits valid for 120 seconds, with a 60-second resend cooldown, max 3 wrong attempts, max 5 OTPs per phone/hour, and max 20 OTPs per IP/hour. Passwords are hashed with Argon2id.',
    example:
      'If someone enters the wrong OTP 3 times in a row, that OTP is permanently invalidated and they must wait for the cooldown to request a new one.',
  },
  {
    id: 'RULE-10',
    title: 'JWT Session Rotation & Instant Revocation',
    category: 'Auth & Access',
    rule: 'Access tokens expire every 15 minutes and refresh tokens rotate on every use inside HttpOnly cookies. Reusing an old refresh token or suspending a user revokes all active sessions immediately.',
    example:
      'If a user’s refresh token is stolen and replayed after rotation, the backend detects the reuse and logs out all devices for that account.',
  },
  {
    id: 'RULE-11',
    title: 'Object-Level Ownership (IDOR) & Co-Host Redaction',
    category: 'Auth & Access',
    rule: 'Every edit or view endpoint checks that the logged-in user actually owns the listing or booking. Co-hosts can never access a host’s bank account, PAN, GSTIN, or payout ledger.',
    example:
      'If Host A tries to send a PATCH request to Host B’s listing ID, the backend immediately blocks it with 403 Forbidden.',
  },
  {
    id: 'RULE-12',
    title: 'Pre-Booking Address & Chat Privacy + Payout Holds',
    category: 'Privacy & Payments',
    rule: 'Exact street addresses, house numbers, and phone/email contacts in chat are hidden until a booking is confirmed and paid. All money is stored in integer Paise, payouts initiate on checkout date, and refunds above ₹25,000 require dual admin approval.',
    example:
      'Before booking, a guest only sees the approximate area on the map; once payment succeeds, the exact address and host check-in instructions unlock.',
  },
];

const CATEGORIES: readonly RuleCategory[] = [
  'All',
  'Account & Fraud',
  'Listing & Media',
  'Auth & Access',
  'Privacy & Payments',
];

export default function AdminRulesPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<RuleCategory>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  const filteredRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SECURITY_RULES.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.rule.toLowerCase().includes(q) &&
        !item.example.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col lg:flex-row">
      <AdminSidebar />

      <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Platform Security Governance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mt-3 tracking-tight">
              Security Rules &amp; Examples
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              Plain-English summary of every active security, moderation, privacy, and payment rule
              enforced across Experience Stays.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                    active
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search security rules..."
              aria-label="Search security rules"
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-neutral-300 rounded-xl focus:outline-none focus:border-neutral-900"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          {filteredRules.length === 0 ? (
            <div className="rounded-2xl bg-white border border-neutral-200 p-8 text-center text-sm text-neutral-500">
              No security rules match your search.
            </div>
          ) : (
            filteredRules.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-neutral-200 p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold text-neutral-500 bg-neutral-100 px-2.5 py-0.5 rounded-md">
                      {item.id}
                    </span>
                    <h2 className="text-base font-semibold text-neutral-900">{item.title}</h2>
                  </div>
                  <span className="text-xs font-medium text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                <p className="text-sm text-neutral-700 leading-relaxed">{item.rule}</p>

                <div className="rounded-xl bg-neutral-50 border border-neutral-200/80 px-4 py-3">
                  <p className="text-xs font-semibold text-neutral-900 uppercase tracking-wide">
                    Example
                  </p>
                  <p className="text-sm text-neutral-600 mt-0.5 leading-relaxed">{item.example}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
