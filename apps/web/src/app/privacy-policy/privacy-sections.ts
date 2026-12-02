export interface PrivacySubSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string;
}

export interface PrivacySection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string;
  subsections?: PrivacySubSection[];
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    title: '1. Introduction',
    paragraphs: [
      'At Experience Stays, we believe that trust, transparency and privacy are essential to creating a safe and reliable hospitality and rental marketplace.',
      'This Privacy Policy explains how Experience Stays collects, uses, processes, stores, protects and discloses personal information when individuals access or use our websites, mobile applications, property management tools, channel management services and related services, collectively referred to as the "Platform".',
      'This Privacy Policy applies to:',
    ],
    bullets: [
      'Guests and travellers.',
      'Property owners and hosts.',
      'Property managers and authorized representatives.',
      'Long-term tenants and prospective tenants.',
      'Landlords and accommodation providers.',
      'Business partners and service providers.',
      'Visitors and registered users of the Platform.',
    ],
    closing:
      'We process personal information in accordance with applicable laws and the purposes described in this Privacy Policy.',
  },
  {
    title: '2. Who Is Responsible for Your Personal Information?',
    paragraphs: [
      'Experience Stays is operated by Experience Stays, having its office at Jaipur, Rajasthan, India.',
      'References to "Experience Stays", "we", "our" and "us" refer to the legal entity responsible for operating the Platform and determining the purposes and means of processing personal information.',
      'Certain third-party service providers, payment processors, property owners and online travel agencies may independently process your personal information under their respective privacy policies and legal obligations.',
    ],
  },
  {
    title: '3. Personal Information We Collect',
    subsections: [
      {
        title: '3.1 Account and Profile Information',
        paragraphs: ['When you register or create an account, we may collect:'],
        bullets: [
          'Full name.',
          'Email address.',
          'Mobile number.',
          'Date of birth, where necessary.',
          'Residential or correspondence address.',
          'Profile photograph.',
          'Preferred language.',
          'Account preferences.',
          'Authentication and login information.',
        ],
        closing: 'We collect information relevant to the services you request.',
      },
      {
        title: '3.2 Identity Verification and KYC Information',
        paragraphs: [
          'To verify identities, prevent fraud, facilitate secure transactions and comply with applicable laws, we may request:',
        ],
        bullets: [
          'Government-issued identity documents.',
          'PAN information.',
          'Passport or driving licence details.',
          'Address verification documents.',
          'Photographs or selfies for identity verification.',
          'Business registration documents.',
          'GST registration information, where applicable.',
          'Other legally permissible verification information.',
        ],
        closing:
          'Aadhaar information shall be requested or processed only where legally permissible, with appropriate safeguards and alternative verification options where required. Identity verification documents will not ordinarily be displayed on public profiles.',
      },
      {
        title: '3.3 Property Owner and Host Information',
        paragraphs: ['When you register as a host, landlord or property manager, we may collect:'],
        bullets: [
          'Property ownership or management information.',
          'Property addresses and geographical coordinates.',
          'Property photographs and descriptions.',
          'Ownership or authorization documents, where necessary.',
          'Applicable property permits, licences and registration information.',
          'Banking and payout beneficiary details.',
          'PAN, GSTIN and applicable tax information.',
          'Property pricing, availability and booking information.',
          'OTA account connection and listing details.',
          'Subscription and listing entitlement information.',
        ],
      },
      {
        title: '3.4 Guest and Booking Information',
        paragraphs: ['When you search for, reserve or occupy accommodation, we may collect:'],
        bullets: [
          'Reservation details.',
          'Check-in and checkout dates.',
          'Number of guests.',
          'Accommodation preferences.',
          'Guest identification information, where required.',
          'Booking modifications and early checkout requests.',
          'Cancellation and refund information.',
          'Special requests voluntarily submitted by you.',
          'Communication with hosts and customer support.',
          'Reviews, ratings and feedback.',
        ],
      },
      {
        title: '3.5 Long-Term Rental Information',
        paragraphs: ['For long-term rental services, we may collect:'],
        bullets: [
          'Tenant and landlord contact information.',
          'Rental requirements and preferred locations.',
          'Property viewing requests.',
          'Rental applications.',
          'Identity and address verification information.',
          'Employment or income information, where relevant and lawfully requested.',
          'Rental agreements and supporting documents.',
          'Monthly rent and security deposit records.',
          'Maintenance requests.',
          'Lease renewal, notice and move-out information.',
        ],
        closing:
          'Such information shall be used for legitimate rental-related purposes and shall not be made publicly available without an appropriate lawful basis.',
      },
      {
        title: '3.6 Payment and Financial Information',
        paragraphs: [
          'To facilitate payments, refunds, subscriptions, settlements and owner payouts, we may process:',
        ],
        bullets: [
          'Transaction amounts and currencies.',
          'Payment method information.',
          'Payment gateway transaction references.',
          'Bank account and IFSC information.',
          'Verified payout beneficiary details.',
          'Booking charges and platform service fees.',
          'GST, TDS, TCS and other applicable tax records.',
          'Refunds, chargebacks and settlement adjustments.',
          'Payment receipts, invoices and credit notes.',
        ],
        closing:
          'Payment processing may be performed by authorized third-party payment service providers. Experience Stays shall not store card CVV numbers, UPI PINs, banking passwords or other prohibited payment authentication credentials.',
      },
      {
        title: '3.7 Communications and Customer Support',
        paragraphs: ['We may process information contained in:'],
        bullets: [
          'Guest and host messages.',
          'Tenant and landlord communications.',
          'Customer support tickets.',
          'Booking modification requests.',
          'Cancellation and refund discussions.',
          'Complaints and dispute submissions.',
          'Photographs or documents submitted as evidence.',
        ],
        closing:
          'Communications may be reviewed by authorized personnel or appropriate automated systems for customer support, fraud prevention, safety, dispute resolution and compliance purposes. Where support calls are recorded, appropriate notice shall be provided as required by law.',
      },
      {
        title: '3.8 Automatically Collected Information',
        paragraphs: ['When you access or use the Platform, we may collect:'],
        bullets: [
          'IP address.',
          'Device type and operating system.',
          'Browser information.',
          'Device identifiers.',
          'Login timestamps.',
          'Search activity.',
          'Pages and listings viewed.',
          'Booking and interaction history.',
          'Application performance and crash information.',
          'Cookie and session information.',
          'Approximate location derived from your network connection.',
        ],
        closing:
          'Precise device location may be collected when you grant the necessary permissions and use location-based features.',
      },
    ],
  },
  {
    title: '4. Information Received from Third Parties',
    paragraphs: ['We may receive information from authorized third parties, including:'],
    bullets: [
      'Online travel agencies and booking platforms.',
      'Channel management and property management providers.',
      'Payment gateways and banking partners.',
      'Identity verification service providers.',
      'Maps and address verification services.',
      'Social login providers.',
      'Fraud prevention and security service providers.',
      'Government authorities where legally authorized.',
    ],
    closing:
      'Information received from third parties shall be processed subject to applicable laws, authorized permissions and contractual restrictions.',
  },
  {
    title: '5. How We Use Your Personal Information',
    paragraphs: ['We may use personal information for the following purposes.'],
    subsections: [
      {
        title: '5.1 Providing and Managing Platform Services',
        bullets: [
          'Creating and maintaining user accounts.',
          'Facilitating accommodation searches and reservations.',
          'Publishing and managing property listings.',
          'Managing guest check-in and checkout.',
          'Processing booking modifications.',
          'Facilitating long-term rental enquiries and agreements.',
          'Providing customer support.',
          'Managing subscriptions and listing entitlements.',
          'Providing relevant search results and recommendations.',
        ],
      },
      {
        title: '5.2 Payments, Earnings and Settlements',
        bullets: [
          'Processing guest booking payments.',
          'Calculating platform commissions and service charges.',
          'Calculating applicable taxes and statutory deductions.',
          'Managing host earnings.',
          'Initiating eligible short-term owner payouts on the applicable checkout date.',
          'Managing payment holds where refunds, disputes or adjustments remain unresolved.',
          'Processing full and partial refunds.',
          'Reconciling payment gateway and banking transactions.',
          'Issuing invoices, receipts and tax-related documents.',
          'Preventing duplicate or unauthorized transactions.',
        ],
        closing:
          'The financial terms governing these services are described separately in our Payments Terms and applicable Booking and Cancellation Policies.',
      },
      {
        title: '5.3 Identity Verification, Safety and Fraud Prevention',
        bullets: [
          'Verifying guests, hosts, tenants and property managers.',
          'Detecting suspicious account activity.',
          'Preventing fraudulent listings.',
          'Preventing unauthorized access and payment fraud.',
          'Investigating safety complaints.',
          'Resolving disputes and property damage claims.',
          'Enforcing Platform policies.',
          'Protecting users, properties and legitimate business interests, where permitted by law.',
        ],
      },
      {
        title: '5.4 Improving the Platform',
        bullets: [
          'Understanding how users interact with our services.',
          'Identifying technical errors.',
          'Improving search and booking functionality.',
          'Evaluating service performance.',
          'Developing new features.',
          'Preparing aggregated or appropriately de-identified business analytics.',
        ],
      },
      {
        title: '5.5 Communications and Marketing',
        paragraphs: ['We may send:'],
        bullets: [
          'Booking confirmations.',
          'Payment and payout updates.',
          'Check-in and checkout reminders.',
          'Cancellation and refund notifications.',
          'Account security alerts.',
          'Important policy updates.',
          'Promotional offers and marketing communications, subject to applicable consent requirements.',
        ],
        closing:
          'You may opt out of promotional communications. Essential transactional, security and service-related messages may continue where necessary.',
      },
    ],
  },
  {
    title: '6. OTA Integrations and Channel Management',
    paragraphs: [
      'Experience Stays may offer connectivity with authorized online travel agencies and hospitality distribution platforms, including Airbnb, Booking.com, Agoda, Expedia, MakeMyTrip, Goibibo and other supported providers.',
      'These integrations will be available only where the relevant commercial agreements, technical permissions and approvals have been obtained. When a property owner authorizes an OTA connection, we may process:',
    ],
    bullets: [
      'External listing identifiers.',
      'Property and room information.',
      'Availability and calendar information.',
      'Pricing and reservation restrictions.',
      'Reservation details.',
      'Guest information permitted by the connected platform.',
      'Booking modifications and cancellations.',
      'Connection status and synchronization records.',
      'Authorized access tokens and technical identifiers.',
    ],
    closing:
      "This information may be used to synchronize reservations, update availability, manage pricing, prevent double bookings and provide centralized property management services. Experience Stays shall use OTA-sourced information only for authorized purposes and subject to the applicable provider's API agreements and data protection requirements. We shall not knowingly use OTA-sourced guest information for unrelated marketing, resale or unauthorized customer acquisition. Property owners may disconnect supported integrations through their account settings or by contacting support. References to third-party platforms do not imply an existing partnership, endorsement or approved API relationship.",
  },
  {
    title: '7. Legal Grounds for Processing',
    paragraphs: ['We process personal information where authorized under applicable law, including:'],
    bullets: [
      'Where you have provided valid consent for specified purposes.',
      'Where processing qualifies as a permitted legitimate use under applicable law.',
      'Where processing is necessary to comply with statutory or regulatory obligations.',
      'Where processing is otherwise lawfully permitted.',
    ],
    closing:
      'Where consent is required, we shall provide an appropriate notice explaining the information requested and its intended purpose. You may withdraw consent through available account controls or by contacting our privacy team. Withdrawal shall not affect the lawfulness of processing undertaken before withdrawal.',
  },
  {
    title: '8. How We Share Personal Information',
    subsections: [
      {
        title: '8.1 Sharing Between Guests and Hosts',
        paragraphs: [
          'When necessary to facilitate accommodation services, relevant booking information may be shared with the applicable host or guest, including:',
        ],
        bullets: [
          'Name and relevant profile information.',
          'Contact details where necessary.',
          'Reservation dates and guest count.',
          'Check-in and checkout information.',
          'Special requests.',
          'Relevant booking and payment status.',
        ],
        closing:
          'Sensitive financial information and identity documents shall not ordinarily be disclosed to other users unless legally required or necessary for an authorized purpose with appropriate safeguards.',
      },
      {
        title: '8.2 Sharing Between Tenants and Landlords',
        paragraphs: [
          'Relevant rental application information may be shared with the applicable landlord or authorized property manager for property viewings, application assessment, rental agreement execution and tenancy management. Information shall be limited to what is reasonably necessary for the relevant purpose.',
        ],
      },
      {
        title: '8.3 Service Providers',
        paragraphs: ['We may disclose information to authorized service providers that assist us with:'],
        bullets: [
          'Payment processing.',
          'Identity and bank account verification.',
          'Cloud hosting and technical infrastructure.',
          'Communication and notification delivery.',
          'Channel management and OTA integration.',
          'Customer support.',
          'Analytics and application monitoring.',
          'Fraud prevention and security.',
          'Electronic signatures and document management.',
          'Accounting and tax compliance.',
        ],
        closing:
          'Service providers shall be subject to appropriate contractual confidentiality, security and data protection requirements.',
      },
      {
        title: '8.4 Government and Regulatory Authorities',
        paragraphs: ['We may disclose information when required or lawfully authorized by:'],
        bullets: [
          'Income Tax Department.',
          'GST authorities.',
          'Courts and tribunals.',
          'Law enforcement agencies.',
          'Other competent government and regulatory authorities.',
        ],
        closing:
          'Such disclosures may be made to satisfy statutory reporting requirements, lawful requests, investigations or other legally recognized purposes.',
      },
      {
        title: '8.5 Business Transfers',
        paragraphs: [
          'If Experience Stays undergoes a lawful merger, acquisition, restructuring, financing transaction or transfer of business assets, relevant personal information may be transferred subject to applicable confidentiality and data protection requirements. Users shall receive appropriate notice where required by law.',
        ],
      },
    ],
  },
  {
    title: '9. Public Profiles, Reviews and Ratings',
    paragraphs: ['Certain information may be publicly visible depending on how you use the Platform:'],
    bullets: [
      'Display name and profile photograph.',
      'Public property listings and host profile information.',
      'Property photographs.',
      'Ratings, reviews, and responses to reviews.',
      'Verification or performance badges.',
    ],
    closing:
      "Experience Stays may operate a two-way guest and host review system. Review submissions may be held until both parties submit their reviews or the applicable review period expires. Users should not include identity document numbers, banking information, private contact details or other confidential information in public reviews.",
  },
  {
    title: '10. Cookies and Similar Technologies',
    paragraphs: ['Experience Stays may use cookies, software development kits and similar technologies for:'],
    bullets: [
      'Account authentication and session management.',
      'Security and fraud prevention.',
      'Saving user preferences.',
      'Platform functionality, analytics and performance measurement.',
      'Personalized recommendations and advertising, where applicable and lawfully permitted.',
    ],
    closing:
      'Users may manage cookie preferences through available consent controls, browser settings and device permissions. Disabling essential cookies may affect Platform functionality.',
  },
  {
    title: '11. Location Information and Device Permissions',
    paragraphs: ['Experience Stays may request access to certain device features, including:'],
    bullets: [
      'Location, for nearby property searches and navigation.',
      'Camera, for property photographs and identity verification.',
      'Photos and files, for uploading requested documents.',
      'Notifications, for booking and account updates.',
    ],
    closing:
      'Users may manage or revoke permissions through their device settings. Certain services may become unavailable if a necessary permission is disabled.',
  },
  {
    title: '12. Data Storage and Retention',
    paragraphs: [
      'We retain personal information for as long as reasonably necessary to fulfil the stated processing purposes or as required or permitted by applicable law. Retention periods may depend on:',
    ],
    bullets: [
      'The duration of your account relationship.',
      'Active reservations and rental agreements.',
      'Outstanding payments and settlements.',
      'Accounting, taxation and statutory reporting obligations.',
      'Fraud prevention and security requirements.',
      'Pending complaints, disputes or legal proceedings.',
      'Applicable contractual requirements.',
    ],
    closing:
      'When personal information is no longer required, it shall be securely deleted or appropriately anonymized, subject to applicable legal retention requirements. Limited residual copies may remain in protected backup systems until the applicable backup retention cycle is completed.',
  },
  {
    title: '13. Account Deletion and Withdrawal',
    paragraphs: [
      'Users may submit an account deletion request through the Platform (Profile -> Delete account with OTP verification) or by contacting our designated privacy contact. Before completing account deletion, we verify your identity to prevent unauthorized account removal.',
    ],
    bullets: [
      'Termination of access to the Platform.',
      'Removal of associated personal profile information.',
      'Deactivation of property listings.',
      'Revocation of authorized third-party integrations.',
    ],
    closing:
      'Necessary records may be retained where legally required or otherwise lawfully permitted. Account deletion does not automatically cancel reservations or waive existing contractual obligations.',
  },
  {
    title: '14. Data Security',
    paragraphs: [
      'Experience Stays shall maintain reasonable and appropriate technical and organizational safeguards designed to protect personal information against unauthorized access, disclosure, alteration, loss and destruction:',
    ],
    bullets: [
      'Encryption of data during transmission and storage, as appropriate.',
      'Secure authentication and role-based access controls.',
      'Restricted access to identity and financial documents.',
      'Secure payment integrations, activity and audit logs.',
      'Security monitoring, vulnerability assessments, and protected backups.',
    ],
    closing:
      'Access to personal information shall be limited to persons and systems requiring such access for authorized purposes. Although reasonable security measures are maintained, no electronic system can guarantee absolute security.',
  },
  {
    title: '15. Personal Data Breach Management',
    paragraphs: ['If Experience Stays becomes aware of a personal data breach, we shall take appropriate steps to:'],
    bullets: [
      'Investigate and contain the incident.',
      'Assess the nature and impact of the breach.',
      'Protect affected information and reduce potential harm.',
      'Notify affected individuals and competent authorities where required by applicable law.',
      'Implement corrective measures.',
    ],
  },
  {
    title: '16. International Processing and Data Transfers',
    paragraphs: [
      'Certain authorized service providers or technology partners may process information outside India. Where international processing occurs, Experience Stays shall comply with applicable cross-border data transfer restrictions, contractual safeguards and sector-specific requirements. Payment and financial information shall be handled in accordance with applicable regulatory requirements.',
    ],
  },
  {
    title: '17. Your Privacy Rights',
    paragraphs: ['Subject to applicable laws, you may exercise rights relating to your personal information, including:'],
    bullets: [
      'Requesting access to information concerning the processing of your personal data.',
      'Requesting correction, completion or updating of personal information.',
      'Requesting erasure of personal information where applicable.',
      'Withdrawing consent and managing promotional communication preferences.',
      'Raising privacy-related grievances or nominating another individual in the event of death or incapacity.',
    ],
    closing:
      'We may request reasonable identity verification before fulfilling a privacy request. Requests shall be addressed within applicable statutory timelines.',
  },
  {
    title: "18. Children's Privacy",
    paragraphs: [
      'Experience Stays is intended for individuals who are at least 18 years of age. Individuals under 18 are not permitted to independently register, enter rental agreements or make reservations through the Platform. Where information about accompanying children is necessary for accommodation services, it should be provided by an authorized parent or lawful guardian.',
    ],
  },
  {
    title: '19. Information About Other Individuals',
    paragraphs: [
      'If you provide information about another person, including a co-traveller, family member, tenant, guest or authorized representative, you are responsible for ensuring that you have appropriate authorization to provide such information.',
    ],
  },
  {
    title: '20. Third-Party Websites and Services',
    paragraphs: [
      'The Platform may contain links or connections to third-party websites, payment gateways, online travel agencies and other independent services. Third-party services may process personal information under their own privacy policies.',
    ],
  },
  {
    title: '21. Sale and Unauthorized Use of Personal Information',
    paragraphs: [
      'Experience Stays does not intend to sell personal identity documents, private booking information or confidential financial information to data brokers. We shall not disclose personal information for unauthorized purposes or permit staff and service providers to misuse such information.',
    ],
  },
  {
    title: '22. Grievance Redressal and Privacy Contact',
    paragraphs: [
      'If you have questions, complaints or requests concerning personal information, you may contact our designated privacy and grievance representative:',
    ],
    bullets: [
      'Company: Experience Stays',
      'Brand: Experience Stays',
      'Grievance Officer: Girish Goswami',
      'Designation: Grievance & Privacy Officer',
      'Privacy Email: support@experiencestays.com',
      'Support Email: support@experiencestays.com',
      'Contact Number: +91 9358002691',
      'Registered Address: Jaipur, Rajasthan, India',
    ],
    closing:
      'Privacy-related complaints shall be acknowledged and addressed within the timelines prescribed by applicable law.',
  },
  {
    title: '23. Applicable Data Protection Laws',
    paragraphs: [
      'This Privacy Policy is intended to operate in accordance with applicable Indian laws, including, to the extent relevant and in force:',
    ],
    bullets: [
      'Digital Personal Data Protection Act, 2023.',
      'Digital Personal Data Protection Rules, 2025.',
      'Information Technology Act, 2000.',
      'Applicable information security and personal data protection rules.',
      'Consumer Protection Act, 2019 & Consumer Protection (E-Commerce) Rules, 2020.',
      'Applicable payment, taxation and financial regulations.',
    ],
  },
  {
    title: '24. Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy to reflect changes to Platform functionality, new services, third-party integrations, information processing practices, or legal and regulatory requirements. The revised Privacy Policy shall be published with an updated revision date.',
    ],
  },
  {
    title: '25. Contact Us',
    paragraphs: [
      'For privacy-related enquiries, data access requests, account deletion, correction requests or complaints, please contact the designated privacy representative using the details provided in Section 22.',
      'Experience Stays — Your Privacy. Your Trust. Your Experience.',
    ],
  },
];
