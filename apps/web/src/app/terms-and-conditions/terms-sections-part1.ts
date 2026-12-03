import type { TermsSection } from './terms-types';

export const TERMS_SECTIONS_PART_1: TermsSection[] = [
  {
    id: 'acceptance-and-overview',
    title: '1. Acceptance of Terms & Platform Overview',
    paragraphs: [
      'Welcome to Experience Stays. These Terms and Conditions ("Terms") govern your access to and use of the Experience Stays websites, mobile applications, property management tools, and related services (collectively, the "Platform"), operated from Jaipur, Rajasthan, India.',
      'By accessing, browsing, registering an account, listing a property, or completing a booking on the Platform, you agree to be legally bound by these Terms, our Privacy Policy, and any applicable booking or host policies referenced herein. If you do not agree to these Terms, you must not access or use the Platform.',
      'Experience Stays operates as an online hospitality marketplace connecting Guests seeking short-stay accommodations (1 to 30 nights) with Hosts and authorized Co-Hosts offering verified properties. Unless explicitly stated otherwise, Experience Stays does not own, manage, or operate the listed properties itself.',
    ],
  },
  {
    id: 'eligibility-and-accounts',
    title: '2. Eligibility, Account Registration & KYC',
    paragraphs: [
      'To register an account or transact on Experience Stays, you must be at least 18 years of age and legally capable of entering into binding contracts under the Indian Contract Act, 1872.',
    ],
    bullets: [
      'Accurate Information: You agree to provide truthful, current, and complete details during registration, including your legal name, verified mobile number, and email address.',
      'Account Security: You are solely responsible for safeguarding your login credentials and one-time passwords (OTPs). Any activity conducted through your authenticated session is deemed authorized by you.',
      'Identity & Property Verification: Guests, Hosts, and Co-Hosts may be required to complete Know Your Customer (KYC) verification—including government-issued ID, PAN, GSTIN, or property ownership/authorization documents—before publishing listings, receiving payouts, or checking into certain stays.',
      'Account Suspension: Experience Stays reserves the right to suspend or terminate accounts that submit falsified documents, violate community standards, or pose fraud, safety, or compliance risks.',
    ],
  },
  {
    id: 'guest-bookings-and-stays',
    title: '3. Guest Bookings, Short-Stay Rules & Check-In',
    subsections: [
      {
        title: '3.1 Short-Stay Duration & Booking Modes',
        paragraphs: [
          'All short-stay reservations on the Platform are strictly governed by a minimum stay of 1 night and a maximum stay of 30 nights per booking.',
        ],
        bullets: [
          'Instant Booking: Properties enabled for Instant Booking confirm immediately upon successful payment verification.',
          'Request to Book: For listings requiring host approval, the Host has a 24-hour response window to accept or decline the request. Unanswered requests expire automatically without penalty to the Guest.',
          'Temporary Checkout Lock: When you initiate checkout, the Platform places a 15-minute temporary inventory hold to prevent double-booking while payment is completed.',
        ],
      },
      {
        title: '3.2 Guest Responsibilities & House Rules',
        bullets: [
          'Guests must adhere to the property’s published House Rules, maximum occupancy limits, quiet hours, pet policies, and check-in/checkout timings.',
          'Guests must present valid original government-issued photo identification at check-in (and Form C details for foreign nationals, where required by Indian law).',
          'Any damage to property, furnishings, or amenities beyond normal wear and tear may result in a verified damage claim and appropriate financial recovery.',
        ],
      },
    ],
  },
  {
    id: 'pricing-fees-and-taxes',
    title: '4. Pricing, Platform Fees & Indian Tax Compliance',
    paragraphs: [
      'Experience Stays is committed to transparent, all-inclusive pricing before payment confirmation. All monetary calculations are processed authoritatively on our servers in Indian Rupees (INR).',
    ],
    bullets: [
      'Authoritative Price Quote: The total payable amount—comprising nightly tariffs, applicable cleaning or extra-guest fees, platform service fees, and GST—is locked by the server for 15 minutes upon checkout initiation.',
      'Platform Commission: Experience Stays charges a standard 10% platform commission on eligible booking totals in accordance with prevailing host commercial terms.',
      'Goods & Services Tax (GST): Applicable GST on accommodation tariffs and platform commissions is calculated and invoiced in compliance with Indian GST regulations, including e-commerce operator obligations under Section 9(5) of the CGST Act where applicable.',
      'TDS Withholding (Section 194-O): In compliance with Section 194-O of the Income Tax Act, 1961, Experience Stays deducts applicable Tax Deducted at Source (0.1% for PAN-verified resident Hosts, or 1.0% / statutory rate where PAN is not verified) on gross marketplace sales.',
    ],
  },
  {
    id: 'payments-cancellations-refunds',
    title: '5. Payments, Cancellations & Refunds',
    subsections: [
      {
        title: '5.1 Payment Processing',
        paragraphs: [
          'All payments on the Platform are processed exclusively through RBI-regulated payment aggregators (such as Razorpay) supporting UPI, debit/credit cards, and NetBanking. Experience Stays does not store raw card numbers or CVVs and does not operate a closed-loop stored-value wallet.',
          'A booking is marked Confirmed only after server-to-server cryptographic verification of the payment gateway confirmation.',
        ],
      },
      {
        title: '5.2 Cancellations, Modifications & Refunds',
        bullets: [
          'Policy Snapshot: Every reservation is governed by the exact cancellation policy (Flexible, Moderate, Strict, or Non-Refundable) displayed on the listing at the time of booking.',
          'Structured Stay Requests: Requests for date changes, early check-in, late checkout, or special discounts submitted via in-app messaging do not alter a booking until formally accepted and confirmed through an official amended quote.',
          'Refund Processing: Approved refunds are credited back to the original payment method within 5–7 business days, subject to banking partner timelines. High-value discretionary refunds or dispute overrides undergo dual-authorization review.',
        ],
      },
    ],
  },
  {
    id: 'host-and-cohost-obligations',
    title: '6. Host & Co-Host Obligations & Payouts',
    subsections: [
      {
        title: '6.1 Host Listing & Compliance Duties',
        bullets: [
          'Hosts warrant that they hold legal ownership or valid written authorization to list the property for short-term hospitality and possess all required local municipal, tourism, or society permits.',
          'Listing descriptions, photographs, amenities, and calendar availability must be accurate and kept up to date. Hosts must not cancel confirmed bookings without a valid, documented emergency.',
          'Hosts may not book their own listed properties.',
        ],
      },
      {
        title: '6.2 Checkout-Date Payouts & Escrow Holds',
        bullets: [
          'Checkout-Date Initiation: Net host earnings (gross booking minus platform commission, applicable GST, and TDS) are held securely and automatically initiated for disbursement on the Guest’s scheduled checkout date in property-local time.',
          'Payout Holds: Payouts may be placed on hold if there is an open guest dispute, a pending damage investigation, a payment chargeback, or incomplete Host KYC / bank account penny-drop verification.',
        ],
      },
      {
        title: '6.3 Co-Host Delegated Access',
        paragraphs: [
          'Hosts may invite Co-Hosts with property-scoped operational permissions (such as managing calendars, photos, or guest messages). For security and privacy protection, Co-Hosts strictly have zero access to the Host’s bank account details, PAN/GSTIN identifiers, payout ledgers, or property ownership titles, and cannot delete properties or transfer ownership.',
        ],
      },
    ],
  },
];
