'use client';

import React, { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { showAppAlert } from '../common/AppDialogProvider';

const COUNTRY_CODES = ['+91', '+1', '+44', '+971', '+65'];

const SUBJECT_OPTIONS = [
  { label: 'Property Partnership', category: 'HOME_HOST' },
  { label: 'Book a Stay', category: 'GUEST' },
  { label: 'Host Onboarding Support', category: 'HOME_HOST' },
  { label: 'Long-Term Rental Inquiry', category: 'HOME_HOST' },
  { label: 'General Business Inquiry', category: 'TRAVEL_ADMIN' },
] as const;

export const ContactEnquiryForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0].label);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      void showAppAlert({
        title: 'Missing Details',
        message: 'Please fill in your Full Name, Email Address, and Message.',
        variant: 'info',
      });
      return;
    }

    if (message.trim().length < 20) {
      void showAppAlert({
        title: 'Message Too Short',
        message: 'Please write at least 20 characters so our team has enough context to help.',
        variant: 'info',
      });
      return;
    }

    const selectedOption =
      SUBJECT_OPTIONS.find((opt) => opt.label === subject) ?? SUBJECT_OPTIONS[0];
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

    setIsSubmitting(true);
    try {
      const res = await fetch(`${apiUrl}/help/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() ? `${countryCode} ${phone.trim()}` : undefined,
          category: selectedOption.category,
          subject: selectedOption.label,
          message: message.trim(),
        }),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const errMsg = Array.isArray(json.message)
          ? json.message.join(', ')
          : json.message || 'Unable to send your message right now.';
        throw new Error(errMsg);
      }

      const refNum = json?.data?.referenceNumber;
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');

      void showAppAlert({
        title: 'Message Sent',
        message: refNum
          ? `Your enquiry has been received (Ref: ${refNum}). Our team will review it shortly.`
          : 'Your enquiry has been received. Our team will review it shortly.',
        variant: 'success',
      });
    } catch (err: any) {
      void showAppAlert({
        title: 'Submission Failed',
        message: err?.message || 'Unable to send your message. Please try again.',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name *"
          aria-label="Full Name"
          className="w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-sm text-[#1A1A1A] placeholder:text-[#717171] focus:outline-none focus:border-[#1E3A24]"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address *"
          aria-label="Email Address"
          className="w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-sm text-[#1A1A1A] placeholder:text-[#717171] focus:outline-none focus:border-[#1E3A24]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="flex rounded-xl border border-[#E6DEC8] bg-white overflow-hidden focus-within:border-[#1E3A24]">
          <select
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            aria-label="Country code"
            className="px-3 py-3 bg-[#FAF7F2] border-r border-[#E6DEC8] text-sm font-medium text-[#1A1A1A] focus:outline-none"
          >
            {COUNTRY_CODES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            aria-label="Phone Number"
            className="w-full px-3.5 py-3 text-sm text-[#1A1A1A] placeholder:text-[#717171] focus:outline-none"
          />
        </div>

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-label="Subject"
          className="w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1E3A24]"
        >
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.label}>
              Subject: {opt.label} *
            </option>
          ))}
        </select>
      </div>

      <textarea
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Your Message * (minimum 20 characters)"
        aria-label="Your Message"
        className="w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-sm text-[#1A1A1A] placeholder:text-[#717171] focus:outline-none focus:border-[#1E3A24]"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#1E3A24] text-white text-sm font-semibold hover:bg-[#152B1A] disabled:opacity-60 transition-colors shadow-sm touch-target"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
};
