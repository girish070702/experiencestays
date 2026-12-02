import React from 'react';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import {
  ShieldCheck,
  Smartphone,
  UserCheck,
  KeyRound,
  Trash2,
  Database,
} from 'lucide-react';

const STEPS = [
  {
    step: 'Step 1',
    title: 'Open the Experience Stays App & Sign In',
    desc: 'Launch the Experience Stays mobile app on your Android or iOS device and make sure you are logged into the account you want to delete.',
    icon: Smartphone,
  },
  {
    step: 'Step 2',
    title: 'Navigate to Your Profile Tab',
    desc: 'Tap the Profile icon in the bottom navigation bar to open your account hub.',
    icon: UserCheck,
  },
  {
    step: 'Step 3',
    title: 'Tap "Delete account"',
    desc: 'Scroll down below the "Log out" option and tap "Delete account" to open the verification prompt.',
    icon: Trash2,
  },
  {
    step: 'Step 4',
    title: 'Verify with 6-Digit OTP',
    desc: 'Tap "Send verification OTP" to receive a 6-digit code on your registered email or phone number, enter the code, and tap "Verify & Delete Account".',
    icon: KeyRound,
  },
];

export default function DeletionGuidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold mb-6">
            <ShieldCheck className="w-4 h-4 text-rose-600" />
            <span>Google Play Data Safety &amp; Account Deletion Policy</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Account Deletion Guide
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
            Follow these simple steps inside the <strong>Experience Stays</strong> mobile app to request and confirm deletion of your account at any time.
          </p>
        </div>

        {/* Step-by-step cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                    {item.step}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-neutral-900 text-white flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h2 className="text-base font-bold text-neutral-900">{item.title}</h2>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Data retention & soft-delete transparency */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-neutral-200 bg-white shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-neutral-900" />
            <h2 className="text-lg font-bold text-neutral-900">
              What Happens After You Confirm Deletion?
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-neutral-600 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Immediate Deactivation &amp; Sign-Out:</strong> Your account status is immediately marked as <code className="px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-900 text-xs font-semibold">DELETED</code>, all active mobile and web sessions are revoked, and you are returned to the login screen.
            </li>
            <li>
              <strong>Profile &amp; Access Removal:</strong> You will no longer be able to log in, book stays, or manage listings using the deleted account.
            </li>
            <li>
              <strong>Regulatory &amp; Audit Retention:</strong> In compliance with financial, tax, and fraud-prevention regulations, historical transaction, compliance, and audit records are securely retained in restricted administrative records and are not publicly visible.
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
}
