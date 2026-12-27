export interface SpecializedIndustryItem {
  id: string;
  name: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  chips: string[];
  recommendedLabel: string;
  recommendedSlug: 'sales-leads' | 'sales-generation-services';
}

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServicePackageItem {
  slug: 'sales-leads' | 'sales-generation-services';
  badge: string;
  eyebrow: string;
  name: string;
  heroTitle: string;
  summary: string;
  priceInr: string;
  priceUsd: string;
  splitNote: string;
  onboardingNote: string;
  timelineNote: string;
  proofHighlight: string;
  cardBullets: string[];
  packageHighlights: string[];
  deliverables: string[];
  builtFor: string[];
  exclusions: string[];
  workflowSteps: ServiceWorkflowStep[];
  highlightDeskIds: string[];
  terms: string[];
  faqs: { q: string; a: string }[];
  complementarySlug: 'sales-leads' | 'sales-generation-services';
  complementaryName: string;
  complementaryPrice: string;
}

export interface CapabilityDeskItem {
  id: string;
  category: 'edge' | 'recovery';
  tag: string;
  title: string;
  description: string;
  image: string;
}

export interface DivisionProofItem {
  id: string;
  category: 'roas' | 'leads' | 'india';
  market: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
}

export interface CourseModuleItem {
  number: string;
  duration: string;
  title: string;
  lessons: string[];
}

export interface CourseTrackCard {
  badge: string;
  title: string;
  description: string;
  image: string;
}

export interface BrandTestimonialItem {
  initials: string;
  name: string;
  role: string;
  metricBadge: string;
  quote: string;
  label: string;
  bg: string;
  color: string;
}

export const specializedIndustries: SpecializedIndustryItem[] = [
  {
    id: 'sexual-wellness',
    name: 'Sexual Wellness',
    subtitle: 'Age-Gated & Compliant',
    eyebrow: 'WELLNESS · D2C · LEADS',
    description:
      'Policy-safe pre-landers, discreet messaging & Server CAPI purchase/lead scaling for personal wellness brands.',
    chips: ['Age-Gated Pre-Landers', 'Server CAPI'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'health-industry',
    name: 'Health Industry',
    subtitle: 'Clinics & Supplements',
    eyebrow: 'MEDICAL · HEALTH · CARE',
    description:
      'Personal-attribute safe copy, clinic appointment funnels, 180 Forms qualification & HIPAA/DPDP privacy hygiene.',
    chips: ['Clinics', 'Supplements', '180 Forms'],
    recommendedLabel: 'Lead Gen (₹16,000)',
    recommendedSlug: 'sales-leads',
  },
  {
    id: 'ayurvedic-herbal',
    name: 'Ayurvedic & Herbal',
    subtitle: 'AYUSH & Herbal D2C',
    eyebrow: 'AYURVEDIC · SAFE CLAIMS',
    description:
      'Compliant herbal benefit framing, ASCI/AYUSH aligned landing pages & Hinglish UGC hooks driving high-intent D2C purchases.',
    chips: ['Ayurvedic', 'UGC Hooks', 'D2C Scale'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'stock-market',
    name: 'Stock Market',
    subtitle: 'Trading & Advisory',
    eyebrow: 'FINANCE · WEBINARS · LEADS',
    description:
      'High-intent webinar & financial education pipelines replacing banned ROI promises with verified 180 Forms leads.',
    chips: ['Webinars', 'Fintech Ed', 'Lead Quality'],
    recommendedLabel: 'Lead Gen (₹16,000)',
    recommendedSlug: 'sales-leads',
  },
  {
    id: 'gambling-gaming',
    name: 'Gambling & Gaming',
    subtitle: 'Betting & Skill Gaming',
    eyebrow: 'DEPOSIT · APP · ELIGIBLE',
    description:
      'First-deposit Server CAPI tracking, geo-restricted routing & multi-market conversion scaling across permitted regions.',
    chips: ['First-Deposit', 'Geo Routing', 'Server CAPI'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'black-hat-world',
    name: 'High-Scrutiny Niches',
    subtitle: 'Strict & Sensitive Verticals',
    eyebrow: 'COMPLIANCE · AUDIT · SAFE',
    description:
      'Hardened edge bot shielding, safe review-path architecture, creative rotation & strict-vertical recovery workflows.',
    chips: ['Edge Shield', 'Bot Filter', 'High-Scrutiny'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'cbd-hemp',
    name: 'CBD & Hemp',
    subtitle: 'Botanical & Wellness',
    eyebrow: 'RESTRICTED · COMPLIANT',
    description:
      'Eligible hemp/topical positioning, editorial pre-landers & non-flagged creative angles for restricted wellness brands.',
    chips: ['Topicals', 'Safe Angles', 'Approval Fix'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'adult-sex-toys',
    name: 'Adult & Sex Toys',
    subtitle: 'Intimate Retail D2C',
    eyebrow: 'DISCREET · AGE-GATED · CAPI',
    description:
      'Discreet adult-wellness store funnels, policy-safe static framing & server-side checkout attribution for intimate products.',
    chips: ['Discreet CRO', 'Safe Creatives', 'S2S CAPI'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'bitcoin-crypto',
    name: 'Bitcoin & Crypto',
    subtitle: 'Web3 & Exchanges',
    eyebrow: 'CRYPTO · FINTECH · ED',
    description:
      'Platform-aligned Web3 tooling, exchange signup funnels & crypto education lead capture across compliant ad channels.',
    chips: ['Web3 Tools', 'Education', 'Global Leads'],
    recommendedLabel: 'Lead Gen (₹16,000)',
    recommendedSlug: 'sales-leads',
  },
  {
    id: 'digital-ebooks',
    name: 'Digital E-Books',
    subtitle: 'Info Products & Guides',
    eyebrow: 'INSTANT CHECKOUT · ROAS',
    description:
      'Instant Razorpay/Stripe checkout Purchase CAPI, UPI closed-tab recovery & direct-response creatives for e-books.',
    chips: ['E-Books', 'UPI Webhook', 'High ROAS'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'ecommerce-d2c',
    name: 'E-Commerce & D2C',
    subtitle: 'Online Stores & Brands',
    eyebrow: 'CATALOGS · SHOPPING · ROAS',
    description:
      'Full-funnel Advantage+ & catalog retargeting, Shopify/Razorpay Server CAPI Purchase webhooks & high-AOV CRO scaling.',
    chips: ['Advantage+', 'Shopify CAPI', 'High ROAS'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    subtitle: 'Projects & Property Leads',
    eyebrow: 'SITE VISITS · BUYERS · CRM',
    description:
      'Qualified buyer & investor lead pipelines, 180 Forms budget filtering, location radius targeting & instant WhatsApp routing.',
    chips: ['Site Visits', '180 Forms', 'CRM Sync'],
    recommendedLabel: 'Lead Gen (₹16,000)',
    recommendedSlug: 'sales-leads',
  },
  {
    id: 'skincare',
    name: 'Skincare & Derma',
    subtitle: 'Routine & Treatment D2C',
    eyebrow: 'SKINCARE · UGC · SAFE CLAIMS',
    description:
      'Policy-safe before/after alternatives, ingredient-education UGC hooks & repeat-purchase funnels for skincare brands.',
    chips: ['UGC Hooks', 'Safe Claims', 'Repeat D2C'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
  {
    id: 'doctors-clinics',
    name: 'Doctors & Clinics',
    subtitle: 'Appointments & Local Care',
    eyebrow: 'PATIENTS · BOOKINGS · LOCAL',
    description:
      'Doctor-led trust reels, personal-attribute safe copy, hyper-local radius ads & direct WhatsApp appointment booking desks.',
    chips: ['Bookings', 'Local Radius', 'Patient Trust'],
    recommendedLabel: 'Lead Gen (₹16,000)',
    recommendedSlug: 'sales-leads',
  },
  {
    id: 'beauty-products',
    name: 'Beauty Products',
    subtitle: 'Cosmetics & Personal Care',
    eyebrow: 'BEAUTY · REELS · CATALOGS',
    description:
      'Scroll-stopping Reels & creator hooks, bundle AOV offers, dynamic product ads & Purchase CAPI scaling for beauty stores.',
    chips: ['Reels Ads', 'Bundle AOV', 'S2S CAPI'],
    recommendedLabel: 'Sales Gen (₹21,000)',
    recommendedSlug: 'sales-generation-services',
  },
];

export const servicePackages: ServicePackageItem[] = [
  {
    slug: 'sales-leads',
    badge: 'Qualified Pipeline Engine',
    eyebrow: 'Lead Funnel · Server CAPI · Account Protection',
    name: 'Lead Generation',
    heroTitle:
      'Done-For-You High-Intent Lead Generation with Managed Meta & Google Ads, CRO Lead Funnels, Hinglish Creative Scripting & Server-Side CAPI Included',
    summary:
      'Built for service businesses, high-ticket clinics, EdTech/coaching funnels, real estate, SaaS, and B2B teams that want qualified buyer inquiries instead of cheap junk clicks. Every service & server tracking layer is included in one retainer: full campaign management, mobile CRO lead pages, 180 Forms routing, Hinglish creative scripts, policy-safe compliance audits, and dual Browser + Server CAPI Lead/Schedule deduplication.',
    priceInr: '₹16,000',
    priceUsd: '$189',
    splitNote: '50% Before Starting (₹8,000) · 50% After 15 Days (₹8,000)',
    onboardingNote:
      'Flexible 50/50 split: Pay ₹8,000 (50%) before starting for Week 1 audit, Server CAPI & launch — remaining ₹8,000 (50%) after 15 days. Zero hidden fees (excl. ad spend).',
    timelineNote:
      'Forensic audit in 48 hours · Server CAPI, lead funnel & live ads deployed in 4–6 business days',
    proofHighlight: '€2.00 – €2.33 Cost Per Qualified Lead Proof',
    cardBullets: [
      'Full Meta & Google Ads campaign management engineered for qualified Lead, CompleteRegistration & Booked-Call intent',
      'All Server-Side Tracking included: Async Tag + dual Browser Pixel & Meta CAPI with event_id deduplication & _td_eid matching',
      'High-converting mobile-first Lead Funnel + embedded 180 Forms qualification with WhatsApp/email & CRM webhook sync',
    ],
    packageHighlights: [
      'Dedicated Senior Lead-Gen Buyer + Server Tracking Engineer + Conversion Copywriter',
      'Full CRM / Zapier / Webhook / WhatsApp lead routing with live Meta Test Event Code proof',
      'Automated click-fraud & datacenter bot filtering protecting lead form budgets',
      'Sensitive-category claim screening & ongoing policy health monitoring included',
    ],
    deliverables: [
      'Full Meta & Google Ads campaign management engineered for qualified Lead, CompleteRegistration & Booked-Call intent',
      'All Server-Side Tracking included: 180 Async Tag + dual Browser Pixel & Meta CAPI with event_id deduplication & _td_eid matching',
      'High-converting mobile-first Lead Funnel + embedded 180 Forms qualification with WhatsApp/email & CRM webhook sync',
      'Hinglish & English direct-response video scripts, static lead-magnet creatives & compliant ad copy variations included',
      '48-hour Ad Account & Business Manager forensic audit + policy-safe landing disclosures & DPDP Act 2025 compliance review',
      'Dynamic UTM taxonomy, custom Cloudflare CNAME routing, bot click shielding & weekly cost-per-qualified-lead reporting',
    ],
    builtFor: [
      'High-ticket service brands, B2B teams, clinics & agencies needing sales-ready calls and WhatsApp/CRM leads',
      'Coaches, EdTech, SaaS & consulting teams filtering out low-intent clicks with multi-step budget qualification',
      'Advertisers in strict/sensitive categories needing compliant pre-landers, safe-word copywriting & clean attribution',
    ],
    exclusions: [
      'Direct Meta/Google ad spend budget (paid directly from your own ad account billing card)',
      'On-location physical studio shoots (scripted founder/UGC teleprompter briefs & static creatives are included)',
      'Automated platform approval promises (we engineer strict policy alignment while platform systems govern final review)',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Forensic Lead-Funnel & CAPI Audit',
        detail:
          'Diagnose ad account quality, Business Manager hygiene, Events Manager warnings, and lead-quality bottlenecks within 48 hours.',
      },
      {
        step: '02',
        title: 'Server CAPI, 180 Forms & CRO Build',
        detail:
          'Deploy first-party CNAME domain tracking, AES-encrypted Server CAPI tokens, event_id dedup, and high-intent 180 Lead Forms.',
      },
      {
        step: '03',
        title: 'Hinglish Creative Drop & Lead Launch',
        detail:
          'Launch scroll-stopping hooks, static concepts, and policy-compliant lead-gen campaigns with dynamic UTM attribution.',
      },
      {
        step: '04',
        title: 'SQL Quality Optimization & Scale',
        detail:
          'Feed qualified CRM lead signals back to Meta/Google algorithms weekly to push cost-per-booked-call steadily downward.',
      },
    ],
    highlightDeskIds: ['account-protection', 'rejection-fix', 'bm-recovery'],
    terms: [
      'All ad accounts, pixels, domains, creatives, and lead databases remain 100% owned by the client.',
      'Milestone billing split: 50% (₹8,000) due before starting onboarding, and remaining 50% (₹8,000) payable after 15 days of live execution.',
      'Package covers all campaign execution, CRO funnel/form setup, creative scripting, compliance reviews, and server CAPI engineering (excluding ad spend).',
      'Credentials and Meta CAPI tokens are stored AES-256-GCM encrypted at rest and never used for deceptive bait-and-switch.',
    ],
    faqs: [
      {
        q: 'Is Server-Side CAPI, funnel building, and creative scripting really included in Lead Generation?',
        a: 'Yes! Instead of charging extra for Server CAPI setup, 180 Forms integration, or landing-page copy/CRO, Lead Generation (₹16,000 / $189 — 50% upfront, 50% after 15 days) bundles media buying, mobile lead funnel setup, Hinglish ad scripts, compliance review, and Server CAPI deduplication into one transparent package.',
      },
      {
        q: 'How do you stop fake bots or low-intent users from flooding our sales team?',
        a: 'We combine edge bot shielding on your landing URLs with multi-step budget/intent questions inside 180 Forms and Server CAPI filtering so your sales reps only speak with verified prospects.',
      },
    ],
    complementarySlug: 'sales-generation-services',
    complementaryName: 'Sales Generation',
    complementaryPrice: '₹21,000 / $249',
  },
  {
    slug: 'sales-generation-services',
    badge: 'All-Inclusive Growth Flagship',
    eyebrow: 'D2C Sales · Purchase CAPI · Edge Protection',
    name: 'Sales Generation',
    heroTitle:
      'Complete End-to-End Revenue Scaling: Managed Meta & Google Ads, Server-Side Purchase CAPI & Checkout Webhooks, CRO Stores, UGC Creatives & High-Scrutiny Compliance Included',
    summary:
      'Our flagship all-in-one revenue engine uniting everything needed to scale D2C stores, digital products, and high-scrutiny verticals (Ayurvedic, wellness, skincare, fintech education, skill gaming). One engagement covers full-funnel media buying, complete Server-Side CAPI + Razorpay/Stripe/Shopify Purchase webhooks, conversion-engineered landing/checkout CRO, Hinglish UGC creative packs, and 48-hour forensic policy audits.',
    priceInr: '₹21,000',
    priceUsd: '$249',
    splitNote: '50% Before Starting (₹10,500) · 50% After 15 Days (₹10,500)',
    onboardingNote:
      'Flexible 50/50 split: Pay ₹10,500 (50%) before starting for Week 1 CAPI, webhook & creative build — remaining ₹10,500 (50%) after 15 days (excl. ad spend).',
    timelineNote:
      'Account & CAPI audit within 48 hours · Live revenue stack, creatives & server webhooks in 5–7 business days',
    proofHighlight: '$345,156 Tracked Meta Revenue (15.51x ROAS)',
    cardBullets: [
      'End-to-end Meta, Instagram & Google Ads scaling (Advantage+, CBO, ABO & retargeting architecture)',
      'All Server-Side Tracking included: Dual Browser Pixel + Server CAPI + Razorpay / Stripe / Cashfree / Shopify S2S Purchase webhooks',
      'High-speed mobile CRO product/checkout landing pages + Hinglish UGC video scripts & 1:1 / 4:5 / 9:16 static creative packs included',
    ],
    packageHighlights: [
      'Dedicated Senior Growth Strategist + Server CAPI Engineer + Creative/CRO Specialist',
      'Unlimited CAPI Test Event Code QA & Purchase deduplication reconciliation',
      'Up to 4 concurrent revenue funnels / product lines managed under one retainer',
      'Real-time attribution & click-fraud shielding included',
    ],
    deliverables: [
      'End-to-end Meta, Instagram & Google Ads scaling (Advantage+, CBO, ABO & retargeting architecture)',
      'All Server-Side Tracking included: Dual Browser Pixel + Server CAPI + Razorpay / Stripe / Cashfree / Shopify S2S Purchase webhooks',
      'High-speed mobile CRO product/checkout landing pages + Hinglish UGC video scripts & 1:1 / 4:5 / 9:16 static creative packs included',
      'High-scrutiny ad policy screening, pre-landing editorial copy, privacy-safe CAPI parameter filtering & DPDP Act 2025 disclosures included',
      'Deep 48-hour Ad Account & Business Manager forensic audit + ongoing EMQ (9.0+) & Customer Feedback Score protection',
      'Custom Cloudflare CNAME edge routing, Visitor Journey scroll/drop diagnostics & weekly MER/contribution-margin reporting',
    ],
    builtFor: [
      'D2C e-commerce & digital product brands losing 30–50% of Purchase attribution to Safari ITP, ad blockers & UPI checkout drops',
      'Ayurvedic, nutraceutical, beauty, financial-education & permitted gaming brands needing strict policy-aligned scaling',
      'Founders replacing fragmented 3-agency retainers (media buyer + tracking freelancer + CRO/creative team) with one execution partner',
    ],
    exclusions: [
      'Direct ad network spend budget (billed directly by Meta/Google to client payment method)',
      'Physical actor/inventory shipping or studio rental (complete creative scripts & static/ad concepts included)',
      'Deceptive cloaking or policy-circumvention hacks (100% policy-aligned, client-owned long-term assets)',
    ],
    workflowSteps: [
      {
        step: '01',
        title: '48-Hour Forensic Account & Revenue Audit',
        detail:
          'Audit Events Manager EMQ scores, checkout drop-offs, creative fatigue curves, and compliance trigger risks across active assets.',
      },
      {
        step: '02',
        title: 'Full Server CAPI & Payment Webhook Wiring',
        detail:
          'Deploy first-party CNAME domain routing, hashed PII enrichment (_td_eid, _fbp, _fbc), and S2S Purchase webhooks for 100% order recovery.',
      },
      {
        step: '03',
        title: 'CRO Funnel, UGC Hooks & Compliance Launch',
        detail:
          'Ship fast mobile product/checkout landing experience, compliant copy rewrites, and fresh Hinglish creative test matrices.',
      },
      {
        step: '04',
        title: 'Compounding Revenue & MER Scaling',
        detail:
          'Scale profitable winning creative-offer clusters horizontally and vertically while protecting ROAS, EMQ health, and BM longevity.',
      },
    ],
    highlightDeskIds: ['edge-shield', 'edge-architecture', 'high-scrutiny'],
    terms: [
      'Client retains 100% legal ownership of Business Managers, ad accounts, pixels, payment webhooks, domains, and custom landing code.',
      'Milestone billing split: 50% (₹10,500) due before starting setup, and remaining 50% (₹10,500) payable after 15 days of delivery.',
      'All services—ads management, server CAPI/webhook engineering, CRO landing optimization, creative scripting, and compliance audits—are included inside the package (excluding ad spend).',
      'Clients remain responsible for statutory product compliance (FSSAI, AYUSH, ASCI, SEBI, DPDP Act 2025).',
    ],
    faqs: [
      {
        q: 'How does Sales Generation differ from Lead Generation?',
        a: 'Lead Generation (₹16,000 / $189 — 50% upfront, 50% after 15 days) is optimized for service businesses, B2B teams, clinics, and lead-form/WhatsApp pipelines, whereas Sales Generation (₹21,000 / $249 — 50% upfront, 50% after 15 days) is built for direct online purchases, D2C carts, Razorpay/Shopify S2S Purchase webhooks, CRO storefronts, and high-scrutiny revenue scaling. Both include all core services and Server CAPI tracking.',
      },
      {
        q: 'Does this cover Razorpay/UPI checkout redirects and regulated wellness/fintech verticals?',
        a: 'Yes! Full server-to-server Purchase webhook attribution (so closed UPI tabs still fire verified CAPI purchases), compliant copy/pre-landers, and privacy-safe parameter sanitization are all included at zero extra setup cost.',
      },
    ],
    complementarySlug: 'sales-leads',
    complementaryName: 'Lead Generation',
    complementaryPrice: '₹16,000 / $189',
  },
];

export const serviceCapabilityDesks: CapabilityDeskItem[] = [
  {
    id: 'edge-shield',
    category: 'edge',
    tag: 'Edge Shield',
    title: 'Traffic Shield & Ad Protection Suite',
    description: 'Edge filtering, clean review paths & compliant campaign delivery setup.',
    image: '/media/promo/service2_banner1.webp',
  },
  {
    id: 'account-protection',
    category: 'edge',
    tag: 'Account Protection',
    title: 'Confident Campaign Approval Desk',
    description: 'Protect ad account standing while delivering conversion funnels cleanly.',
    image: '/media/promo/service1_banner1.webp',
  },
  {
    id: 'edge-architecture',
    category: 'edge',
    tag: 'Edge Architecture',
    title: 'Dedicated Edge & Routing Architecture',
    description: 'Custom traffic rules engineered for strict verticals and multi-geo buyers.',
    image: '/media/promo/service2_banner2.webp',
  },
  {
    id: 'rejection-fix',
    category: 'recovery',
    tag: 'Rejection Fix',
    title: 'Rejected Ads Recovery & Funnel Fix',
    description: 'Resolve policy flags, align landing disclosures & restore lead/sales flow.',
    image: '/media/promo/service1_banner2.webp',
  },
  {
    id: 'bm-recovery',
    category: 'recovery',
    tag: 'BM Recovery',
    title: 'Disabled Ad Account & BM Support',
    description: 'Structured audit checklists for restricted Business Managers and campaigns.',
    image: '/media/promo/service1_banner3.webp',
  },
  {
    id: 'high-scrutiny',
    category: 'recovery',
    tag: 'High-Scrutiny',
    title: 'Restricted Industry Growth Desk',
    description: 'Managed execution built around Ayurvedic, Wellness, Skill Gaming & Fintech rules.',
    image: '/media/promo/service2_banner3.webp',
  },
];

export const serviceExecutionPillars = [
  {
    label: '01 · Unit Economics & Scale',
    text: 'Performance marketing unites policy discipline with aggressive unit economics. Backed by 6+ years across D2C, e-commerce, and B2B brands spanning 15+ industries in USD, EUR & INR—including US lead-gen accounts exceeding $90,739 spend and $345,156 tracked Meta revenue.',
  },
  {
    label: '02 · Approvals & Recovery',
    text: 'Where most campaigns stall—rejected ads, disabled ad accounts, and strict-vertical blocks—we re-work creatives, pre-landers, and funnels across Sexual Wellness, Health Industry, Ayurvedic, Stock Market, Gambling, Black Hat World Ads, CBD, Adult Toys, Bitcoin/Crypto & Digital E-Books.',
  },
  {
    label: '03 · CAPI, Branding & Systems',
    text: 'Alongside paid media buying, we deploy high-converting landing pages, Hinglish AI creative workflows, Server-Side Meta CAPI + event_id deduplication, and 180 Forms WhatsApp/CRM automation—handled end-to-end from 48-hour audit to scale.',
  },
];

export const divisionProofCards: DivisionProofItem[] = [
  {
    id: 'd1',
    category: 'roas',
    market: 'Global E-Com · USD',
    title: '$345,156 Tracked Ad Revenue',
    subtitle: '15.51x ROAS · $0.31 CPC · $7 CPM · $6.69 CPA',
    badge: '+23.72% Growth',
    image: '/media/proof/roas-345k-dashboard.webp',
  },
  {
    id: 'd2',
    category: 'roas',
    market: 'US Market · USD',
    title: '12,537 First-Deposit Conversions',
    subtitle: '$90,739.28 Spend · $7.24 CPA · 9.96M Impr.',
    badge: '3.1M+ Reach',
    image: '/media/proof/us-first-deposit.webp',
  },
  {
    id: 'd3',
    category: 'roas',
    market: 'D2C Growth · USD',
    title: '+975% YoY Website Purchases',
    subtitle: 'Year-over-Year · 16 → 172 · 210,806 Reach',
    badge: 'Server CAPI Scale',
    image: '/media/proof/yoy-purchases-975.webp',
  },
  {
    id: 'd4',
    category: 'leads',
    market: 'International · USD',
    title: '2,083 Website Leads ($1.15 Avg CPL)',
    subtitle: '$1.15 Avg CPL · Top Adset $0.35 CPL',
    badge: '$2,394.15 Spend',
    image: '/media/proof/twelve-campaigns-2083.webp',
  },
  {
    id: 'd10',
    category: 'india',
    market: 'India · INR',
    title: 'India D2C Purchases @ ₹39.39 CPA',
    subtitle: '18 Live Website Purchases · 7-Day Click',
    badge: '₹708.92 Spend',
    image: '/media/proof/india-d2c-purchases.jpg',
  },
  {
    id: 'd5',
    category: 'leads',
    market: 'Performance Lead Gen · USD',
    title: '823 Website Leads at $0.54 CPL',
    subtitle: '$0.54 Avg CPL · $443.16 Spend · 125K Impr.',
    badge: '$0.37 Best Creative',
    image: '/media/proof/leads-823-054cpl.webp',
  },
  {
    id: 'd6',
    category: 'leads',
    market: 'Europe · EUR',
    title: '256 European Leads at €2.00 CPL',
    subtitle: '€2.00 Avg CPL · 340K Impressions',
    badge: '€512.81 Spend',
    image: '/media/proof/eu-leads-256.webp',
  },
  {
    id: 'd7',
    category: 'leads',
    market: 'Europe · EUR',
    title: '325 European Leads at €2.33 CPL',
    subtitle: '€2.33 Avg CPL · 379K Impressions',
    badge: '€756.24 Spend',
    image: '/media/proof/eu-leads-325.webp',
  },
  {
    id: 'd8',
    category: 'leads',
    market: 'International · USD',
    title: '480 Website Leads at $1.78 CPL',
    subtitle: '$1.78 Avg CPL · 115K Reach',
    badge: '$853.29 Spend',
    image: '/media/proof/intl-leads-480.webp',
  },
  {
    id: 'd9',
    category: 'leads',
    market: 'High-Volume Forms · USD',
    title: 'Mobile Lead Forms ($0.05–$0.13 CPL)',
    subtitle: '$0.0503 – $0.13 Cost Per Lead · $40.03 Test',
    badge: 'Rapid Split Test',
    image: '/media/proof/mobile-zenz-leads.webp',
  },
  {
    id: 'd11',
    category: 'india',
    market: 'India D2C · INR',
    title: '78,556 India Brand Reach at ₹2.00 CPM',
    subtitle: '₹1.80 – ₹2.00 Per 1,000 Reached',
    badge: '₹156.78 Spend',
    image: '/media/proof/india-brand-reach.jpg',
  },
];

export const supportedAdPlatforms = [
  'Meta Ads / Instagram',
  'Google Ads (Search · PMax · YouTube)',
  'TikTok Ads',
  'LinkedIn Ads',
  'Snapchat Ads',
  'X (Twitter) Ads',
  'Microsoft / Bing Ads',
  'Taboola & Outbrain Native',
  'Pinterest & Reddit Ads',
  'WhatsApp & Telegram Direct Funnels',
];

export const servicesClientTestimonials: BrandTestimonialItem[] = [
  {
    initials: 'EC',
    name: 'E-Commerce Founder',
    role: 'Meta Ads Revenue Scale',
    metricBadge: '15.51x ROAS',
    quote:
      '“RahulAdsFixer cut our CPC down to $0.31 and pushed tracked Meta Ads revenue to $345,156 at 15.51x ROAS—completely transforming our unit economics.”',
    label: 'Services Client',
    bg: 'rgba(29, 78, 216, 0.12)',
    color: '#1D4ED8',
  },
  {
    initials: 'AA',
    name: 'Ayurvedic Wellness Team',
    role: 'Nutra & Wellness Promotion',
    metricBadge: 'Zero BM Blocks',
    quote:
      '“In strict Ayurvedic & supplement categories where reckless claims get rejected fast, RahulAdsFixer rebuilt our creatives and funnels for steady daily approvals.”',
    label: 'Services Client',
    bg: 'rgba(15, 118, 110, 0.12)',
    color: '#0F766E',
  },
  {
    initials: 'B2',
    name: 'B2B Services Founder',
    role: 'B2B Branding & Lead Gen',
    metricBadge: 'CRM + WhatsApp Sync',
    quote:
      '“From positioning and fast mobile landing pages to 180 Forms WhatsApp lead automation, our entire B2B pipeline was built end-to-end without agency delays.”',
    label: 'Services Client',
    bg: 'rgba(109, 40, 217, 0.12)',
    color: '#6D28D9',
  },
  {
    initials: 'EU',
    name: 'European D2C Client',
    role: 'EUR Market Campaigns',
    metricBadge: '€2.00–€2.33 CPL',
    quote:
      '“Consistent €2.00 to €2.33 website leads across multiple European countries with transparent daily reporting, structured ABO-to-CBO scaling, and zero wasted spend.”',
    label: 'Services Client',
    bg: 'rgba(3, 105, 161, 0.12)',
    color: '#0369A1',
  },
  {
    initials: 'US',
    name: 'US Acquisition Partner',
    role: 'Lead Gen · $90,739 Spend',
    metricBadge: '12,537 Conversions',
    quote:
      '“Scaled our US conversion campaigns to 12,537 tracked actions while holding a rock-solid $7.24 average CPA across 9.96M+ impressions.”',
    label: 'Services Client',
    bg: 'rgba(180, 83, 9, 0.12)',
    color: '#B45309',
  },
  {
    initials: 'ID',
    name: 'Indian D2C Brand',
    role: 'Domestic INR Sales Scale',
    metricBadge: 'Profitable D2C Scale',
    quote:
      '“Once dual Browser + Server CAPI deduplication went live with Hinglish hooks, our live Indian website purchases stabilized and scaled profitably.”',
    label: 'Services Client',
    bg: 'rgba(190, 24, 93, 0.12)',
    color: '#BE185D',
  },
];

export const masterclassCourse = {
  eyebrow: '6 Hours · English & Hindi Course · 10 Modules · Lifetime Access',
  title: 'Website Cloaking & Lead/Sales Generation Masterclass',
  fullTitle:
    'Complete Ad Approvals, Image & Video Creatives, Website Cloaking & Lead/Sales Generation Masterclass',
  heroSubtitle:
    'Focused 6-hour step-by-step English & Hindi training covering everything needed to get ads approved, shield landing funnels at the edge, craft winning creatives, and scale Leads & Sales cleanly.',
  fullDescription:
    'Every ad buying, creative, technical edge-routing, and campaign scaling skill merged into one accessible ₹799 English & Hindi masterclass. Learn step-by-step how ad approvals work, craft winning image & video creatives, configure website edge cloaking and bot/spy-tool shields, structure high-scrutiny campaigns for Nutraceutical, Sexual Wellness & Health verticals cleanly, and scale Lead Generation and Sales Generation campaigns with Server-Side CAPI.',
  priceInr: '₹799',
  priceUsd: '$9',
  duration: '6 Hours',
  moduleSummary: '10 Modules · 65 Lessons · English & Hindi',
  audienceLine: 'Beginners, D2C Founders, Performance Buyers & Agencies',
  passTitle: 'Basics to Advanced Mastery (₹799)',
  passHighlights: [
    'Ad Approvals & Safe Appeals',
    'Website Edge Cloaking Setup',
    'Nutra, Wellness & Health Rules',
    'Lead & Sales Server CAPI',
  ],
  enrollmentIncludes: [
    'Lifetime access to all 65 HD English & Hindi lessons covering Ad Approvals, Image/Video Creatives & Edge Routing',
    '50+ tested Image & Video Creative hooks, UGC scripts, typography hierarchy & Metadata hygiene SOPs',
    'Website Edge Cloaking, Bot/Spy-Tool Filtering, HTTP 200 Reverse Proxy & Cloudflare CNAME setup walkthroughs',
    'High-Scrutiny Vertical Playbooks for Health, Nutraceuticals & Wellness (Compliant claims + 40-point approval checklist)',
    'Lead Generation + Sales Generation Campaign Templates, Server CAPI EMQ 9.0+ QA & Checkout Webhook Blueprints',
  ],
  topicPills: [
    { label: 'Website Cloaking', sub: 'Edge Shields & Bot Filters' },
    { label: 'Ad Approvals', sub: 'Compliance & Appeals' },
    { label: 'Lead Generation', sub: '180 Forms & CRM' },
    { label: 'Sales Generation', sub: 'D2C ROAS & Webhooks' },
    { label: 'Rejected Ads Running', sub: 'Strict Niche Recovery' },
    { label: 'Sexual Wellness & Health Ads', sub: 'Policy-Safe Copy & Pre-Landers' },
    { label: 'Image & Video Creatives', sub: 'UGC Hooks & Metadata Clean' },
    { label: 'Server-Side Meta CAPI', sub: 'EMQ 9.0+ & Dedup' },
  ],
  trackCards: [
    {
      badge: 'Core Track',
      title: 'Complete Meta Ads & Edge Training Program',
      description:
        'Learn edge setup, approval strategy, creative hooks & scaling systems step by step.',
      image: '/media/promo/service3_banner1.webp',
    },
    {
      badge: 'Operator Skills',
      title: 'Operator Blueprint + Support Community',
      description:
        'Master account safety, ad setup, creative compliance & conversion diagnostics.',
      image: '/media/promo/service3_banner2.webp',
    },
    {
      badge: '₹799 Lifetime',
      title: 'Basics to Advanced Mastery (₹799)',
      description:
        'Policy-safe frameworks, Server CAPI attribution & sales scaling walkthroughs.',
      image: '/media/promo/service3_banner3.webp',
    },
  ] as CourseTrackCard[],
  modules: [
    {
      number: '01',
      duration: '35m',
      title: 'Ad Approvals, Automated Policy Scanners & Business Manager Hygiene',
      lessons: [
        'How Meta & Google OCR, audio transcription, landing DOM checks & risk scoring actually work',
        'Bulletproof Business Manager, Domain Verification, Pages & billing resilience to avoid false rejections',
        'Pre-launch 40-point ad approval checklist & safe appeal protocols',
      ],
    },
    {
      number: '02',
      duration: '35m',
      title: 'High-Converting Image Creatives & Static Design Systems',
      lessons: [
        '5 proven static image ad layouts (Before/After-safe comparison, Us-vs-Them, Native UI & Social Proof)',
        'Ad-safe visual hierarchy, headline contrast, safe-zone ratios (1:1, 4:5, 9:16) & policy-safe framing',
        'Removing EXIF/XMP/C2PA traces & refreshing asset variants cleanly via metadata hygiene workflows',
      ],
    },
    {
      number: '03',
      duration: '40m',
      title: 'Scroll-Stopping Video Creatives, Hooks & UGC Scripting',
      lessons: [
        'Engineering 40%+ 3-Second Hook Rates, pattern interrupts & retention pacing',
        'Teleprompter-ready UGC, founder-led & problem-solution video scripts without prohibited claims',
        'Batching 10 image + video creative variations from one shoot cleanly',
      ],
    },
    {
      number: '04',
      duration: '40m',
      title: 'Website Cloaking, Edge Traffic Filtering & HTTP 200 Routing Architecture',
      lessons: [
        'Configuring Smart Links, IPv4/IPv6 CIDR & ASN datacenter/bot/spy-tool shields on 180 Traffic Director',
        'Serving clean HTTP 200 In-Place Reverse Proxy & Cloudflare Worker edge routes on first-party domains',
        'Safe-page compliance, zero redirect-chain hygiene & why deceptive bait-and-switch violates platform policy',
      ],
    },
    {
      number: '05',
      duration: '40m',
      title: 'Running High-Scrutiny Campaigns: Nutra, Sexual Wellness & Health Industry',
      lessons: [
        'Structuring compliant campaigns in sensitive health, nutraceutical, wellness & personal-care verticals',
        'Safe-word claim rewrites: turning flagged medical/personal-attribute copy into approved educational angles',
        'Building editorial pre-sell landing pages with FSSAI/AYUSH/DPDP disclosures & privacy-safe CAPI filtering',
      ],
    },
    {
      number: '06',
      duration: '35m',
      title: 'Lead Generation Campaigns: High-Intent Funnels & CRM Qualification',
      lessons: [
        'Structuring Lead Campaigns for services, clinics, coaching, B2B & high-ticket bookings',
        'Filtering junk leads with multi-step 180 Forms qualification, WhatsApp verification & instant CRM webhooks',
        'Optimizing Cost Per Qualified Lead (CPQL) and feeding SQL signals back into Meta/Google',
      ],
    },
    {
      number: '07',
      duration: '35m',
      title: 'Sales Generation Campaigns: D2C Funnel Architecture & Scaling Math',
      lessons: [
        'Advantage+ Shopping, ABO creative testing sandboxes vs. CBO scaling budgets cleanly',
        'CRO product/offer landing pages engineered for Meta & Instagram in-app mobile browsers',
        'Calculating break-even ROAS, Blended MER & vertical vs. horizontal scaling thresholds',
      ],
    },
    {
      number: '08',
      duration: '35m',
      title: 'Server-Side Meta CAPI, EMQ 9.0+ & S2S Checkout Webhooks',
      lessons: [
        'Why browser pixels drop UPI/iOS conversions & wiring first-party _td_eid, _fbp & _fbc cookies',
        'Dual Browser + Server CAPI deduplication (event_id) & SHA-256 PII matching verified via Test Event Code',
        'Connecting Razorpay, Stripe & Shopify S2S webhooks so 100% of closed-tab purchases attribute accurately',
      ],
    },
    {
      number: '09',
      duration: '30m',
      title: 'Dynamic UTMs, Visitor Journey Telemetry & Post-Click Diagnostics',
      lessons: [
        'Dynamic Meta/Google/TikTok UTM governance & reading real Visitor Journey scroll/drop heatmaps',
        'Diagnosing why good-CTR ads fail to convert on the landing page and fixing drop-offs fast',
      ],
    },
    {
      number: '10',
      duration: '35m',
      title: 'Live Account Teardowns, Offer Packaging & Profitable Growth Systems',
      lessons: [
        'End-to-end live walkthroughs across Health/Wellness, Lead-Gen & D2C Sales accounts',
        'Daily optimization checklist for protecting CPA, Customer Feedback Score & account longevity',
      ],
    },
  ] as CourseModuleItem[],
  whoShouldJoin: [
    'Media buyers and founders wanting one complete blueprint for ad approvals, creatives, edge routing & scaling at ₹799',
    'Health, Nutraceutical, Ayurvedic, Cosmetic & Sexual Wellness brands navigating strict automated ad policies',
    'Performance teams running both high-intent Lead Generation campaigns and direct Sales Generation (D2C) funnels',
  ],
  prerequisites:
    'Zero prior coding or advanced media-buying experience required — everything is demonstrated step-by-step in English & Hindi.',
  terms: [
    'One-time ₹799 ($9) enrollment grants lifetime personal educational access to all 10 modules and future updates.',
    'Edge traffic filtering and website cloaking modules teach technical bot/spy-tool defense, HTTP 200 edge architecture, and policy-safe compliance frameworks; learners remain solely responsible for adhering to ad platform policies and statutory laws.',
    '7-day transparent refund eligibility if under 20% of course modules have been consumed.',
  ],
  studentTestimonials: [
    {
      initials: 'AM',
      name: 'Arjun M.',
      role: 'D2C Founder · Sales Generation Track',
      metricBadge: 'Server CAPI Fixed',
      quote:
        '“For ₹799 this covered things agency courses charge ₹25K for—the Server CAPI deduplication module alone fixed our dropped UPI purchases and stabilized our 4.2x ROAS scale.”',
      label: 'Verified Student',
      bg: 'rgba(29, 78, 216, 0.12)',
      color: '#1D4ED8',
    },
    {
      initials: 'PS',
      name: 'Priya S.',
      role: 'Health & Nutra Marketer',
      metricBadge: 'First-Try Approvals',
      quote:
        '“Our wellness ads kept getting rejected for vague policy flags. After applying Module 4 & 5 claim rewrites and compliant landing structures, our new ad sets approved on the first review.”',
      label: 'Verified Student',
      bg: 'rgba(15, 118, 110, 0.12)',
      color: '#0F766E',
    },
    {
      initials: 'RK',
      name: 'Rohan K.',
      role: 'Freelance Media Buyer',
      metricBadge: '2x Lower CPL',
      quote:
        '“The Hinglish/English 3-second hook breakdown and static creative hierarchy helped me cut a clinic client lead cost by half within 10 days of finishing the videos.”',
      label: 'Verified Student',
      bg: 'rgba(109, 40, 217, 0.12)',
      color: '#6D28D9',
    },
    {
      initials: 'NJ',
      name: 'Nikhil J.',
      role: 'Performance Lead-Gen Buyer',
      metricBadge: 'Cleaner Click Traffic',
      quote:
        '“Clear English walkthroughs with zero fluff. Configuring edge bot filtering stopped scrapers from cloning our winning landing pages while keeping real mobile visitors fast.”',
      label: 'Verified Student',
      bg: 'rgba(3, 105, 161, 0.12)',
      color: '#0369A1',
    },
    {
      initials: 'VK',
      name: 'Vikram K.',
      role: 'Agency Owner · Team Training',
      metricBadge: 'Team Onboarding SOP',
      quote:
        '“Every junior buyer on my team completed the 10 modules in one weekend. Having SOPs for ABO-to-CBO scaling, UTMs, and CAPI events saved weeks of live ad spend mistakes.”',
      label: 'Verified Student',
      bg: 'rgba(180, 83, 9, 0.12)',
      color: '#B45309',
    },
    {
      initials: 'SD',
      name: 'Sneha D.',
      role: 'E-Commerce Brand Builder',
      metricBadge: '9.0+ EMQ Setup',
      quote:
        '“Best ₹799 investment I made this year. The step-by-step creative testing matrix and pixel match quality checklist gave me full confidence running ads in-house.”',
      label: 'Verified Student',
      bg: 'rgba(190, 24, 93, 0.12)',
      color: '#BE185D',
    },
  ] as BrandTestimonialItem[],
  faqs: [
    {
      q: 'Is everything really included in one ₹799 English & Hindi course?',
      a: 'Yes! Every advertising, creative, edge-routing, and campaign-scaling track has been merged into one complete ₹799 ($9) English & Hindi course covering Ad Approvals, Image & Video Creatives, Website Edge Cloaking & Bot Shields, Nutra/Sexual Wellness/Health vertical rules, Lead Generation, Sales Generation, and Server-Side CAPI.',
    },
    {
      q: 'Does this cover sensitive health, nutra, and wellness verticals responsibly?',
      a: 'Yes. Module 05 specifically covers how strict/sensitive categories (Nutraceutical, Sexual Wellness, Skincare, Health) get flagged, how to rewrite risky claims into compliant educational pre-landers, how to isolate bot/scraper traffic safely, and how to sanitize sensitive parameters inside Server CAPI calls.',
    },
    {
      q: 'What languages is the course taught in?',
      a: 'The curriculum is available in both English and Hindi with clear step-by-step screen recordings, copy templates, and real campaign examples.',
    },
  ],
};
