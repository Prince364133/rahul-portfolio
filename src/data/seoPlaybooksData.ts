export interface ServicePlaybookPage {
  slug: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroSub: string;
  proofBadge: string;
  problemTitle: string;
  problemPoints: string[];
  solutionSteps: { step: string; title: string; detail: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
  relatedCaseStudyId: string;
}

export interface IndustryPlaybookPage {
  slug: string;
  name: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  badgeText: string;
  policyTriggers: { trigger: string; safeFix: string }[];
  funnelBlueprint: string[];
  benchmarkProof: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
  relatedCaseStudyId: string;
}

export const SITE_URL = 'https://rahuladsfixer.online';

export const servicePlaybooks: ServicePlaybookPage[] = [
  {
    slug: 'meta-ads-consultant-usa',
    titleTag: 'Meta Ads Consultant USA (USD) | RahulAdsFixer',
    metaDescription:
      'Hire Rahul Mishra (RahulAdsFixer) for US Meta Ads scaling, disabled ad account recovery & Server CAPI. Proven $90,739 US spend (12,537 FTDs @ $7.24 CPA).',
    h1: 'Meta Ads Consultant for US Businesses & D2C Brands',
    eyebrow: 'United States · USD Billing · Remote Senior Consultant',
    heroSub:
      'Work directly with Rahul Mishra (@RahulAdsFixer) on US Meta Ads acquisition, rejected ad compliance, disabled Business Manager recovery, and Server-Side CAPI tracking. Proven on a $90,739.28 US account delivering 12,537 first-deposit conversions at $7.24 CPA across 9.96M+ impressions.',
    proofBadge: '$90,739.28 US Spend · $7.24 Avg CPA',
    problemTitle: 'Why US Advertisers Need Compliance-First Media Buying',
    problemPoints: [
      'US CPMs spike fast when creative fatigue or personal-attribute flags throttle delivery inside Advantage+ campaigns.',
      'iOS/Safari ITP privacy restrictions drop 30–50% of browser-only Purchase events without Server-Side CAPI.',
      'Automated account restrictions stall revenue when generic agencies lack structured Business Manager forensics.',
    ],
    solutionSteps: [
      { step: '01', title: 'US Account & Policy Audit (48h)', detail: 'Review Account Quality, pixel EMQ, domain verification, and FTC/Meta claim compliance.' },
      { step: '02', title: 'First-Party CAPI & Stripe/Shopify Sync', detail: 'Deploy dual Browser + Server CAPI (event_id) and S2S Purchase webhooks for accurate US attribution.' },
      { step: '03', title: 'Direct-Response Creative Testing', detail: 'Launch compliant static and UGC video angles tailored to US buyer skepticism and high CPMs.' },
      { step: '04', title: 'Profitable USD Budget Scaling', detail: 'Scale winning ad sets via +15–20% pacing rules without resetting learning or triggering velocity bans.' },
    ],
    deliverables: [
      'Lead Generation: $189 / ₹16,000 (50% upfront · 50% after 15 days)',
      'Sales Generation: $249 / ₹21,000 (50% upfront · 50% after 15 days)',
      'Direct US-timezone async communication & weekly performance reporting',
      'Full Server-Side Meta CAPI & Stripe/Shopify webhook setup included',
    ],
    faqs: [
      {
        q: 'How is billing handled for US clients?',
        a: 'US engagements are billed transparently in USD ($189 Lead Generation / $249 Sales Generation on a 50/50 split). Direct Meta ad spend stays on your own US business card.',
      },
      {
        q: 'Do you support US high-scrutiny niches like Nutra, CBD topicals, or fintech?',
        a: 'Yes — compliant creative framing, editorial pre-landers, and Server CAPI sanitization help navigate stricter Meta review rules without deceptive bait-and-switch.',
      },
    ],
    relatedCaseStudyId: 'us-first-deposit',
  },
  {
    slug: 'meta-ads-consultant-uk',
    titleTag: 'Meta Ads Consultant UK & Europe | RahulAdsFixer',
    metaDescription:
      'UK & European Meta Ads consultant (GBP/EUR). Proven €2.00–€2.33 EU lead CPL, GDPR-aware Server CAPI, rejected ad fixes & D2C ROAS scaling.',
    h1: 'Meta Ads Consultant for UK & European Businesses',
    eyebrow: 'United Kingdom & Europe · GBP / EUR Billing',
    heroSub:
      'Independent Meta Ads consulting for UK and European brands needing GDPR-aware Server-Side CAPI tracking, policy-safe ad approvals, and steady lead generation. Proven across European campaigns delivering 256 leads at €2.00 CPL and 325 leads at €2.33 CPL.',
    proofBadge: '€2.00–€2.33 Verified EU Lead CPL',
    problemTitle: 'Common Meta Ads Challenges in UK & EU Markets',
    problemPoints: [
      'GDPR/cookie consent banners reduce client-side Meta Pixel signals unless paired with clean server-side tracking.',
      'Higher scrutiny on health, finance, and wellness claims leads to sudden ad rejections across UK and EU zones.',
      'Fragmented freelancers leave tracking, landing page CRO, and media buying disconnected.',
    ],
    solutionSteps: [
      { step: '01', title: 'GDPR-Aware Tracking & Account Audit', detail: 'Check consent-aligned Server CAPI firing, EMQ scores, and Account Quality flags within 48 hours.' },
      { step: '02', title: 'Compliant UK/EU Creative & Funnel Build', detail: 'Craft clear value-first ad copy and fast mobile landing pages meeting UK/EU ad transparency norms.' },
      { step: '03', title: 'Lead & Purchase CAPI Integration', detail: 'Connect CRM/WhatsApp leads or Shopify/Stripe Purchase webhooks with event_id deduplication.' },
      { step: '04', title: 'Steady EUR/GBP Scaling', detail: 'Scale profitable campaigns horizontally across regions while holding stable CPL and ROAS.' },
    ],
    deliverables: [
      'Lead Generation: $189 / ₹16,000 equiv. (50/50 milestone split)',
      'Sales Generation: $249 / ₹21,000 equiv. (50/50 milestone split)',
      'Consent-aware Server-Side Meta CAPI & CRM webhook engineering',
      'Direct collaboration with Rahul Mishra (@RahulAdsFixer)',
    ],
    faqs: [
      {
        q: 'Do you have proven European Meta Ads results?',
        a: 'Yes — verified European campaigns include 256 website leads at €2.00 CPL (€512.81 spend) and 325 website leads at €2.33 CPL (€756.24 spend).',
      },
      {
        q: 'Can you fix rejected UK/EU Meta ads?',
        a: 'Yes — we audit ad copy, visual text overlays, and landing page disclosures to re-submit policy-aligned ads cleanly.',
      },
    ],
    relatedCaseStudyId: 'european-leads',
  },
  {
    slug: 'meta-ads-specialist-india',
    titleTag: 'Meta Ads Specialist India | Rahul Mishra (RahulAdsFixer)',
    metaDescription:
      'Hire Rahul Mishra (RahulAdsFixer), a Meta Ads specialist in India for Lead Gen (₹16K), Sales Gen (₹21K), rejected ad fixes & Server CAPI tracking.',
    h1: 'Meta Ads Specialist in India for Indian & Global Brands',
    eyebrow: 'India · US · UK · Europe · Global',
    heroSub:
      'I help Indian D2C brands, B2B companies, and international advertisers across the US, UK, and Europe launch compliant Meta Ads, fix rejected creatives, recover disabled Business Managers, deploy Server-Side CAPI, and scale budgets profitably across INR, USD, and EUR accounts.',
    proofBadge: '4+ Yrs · 12,537 FTDs · 15.51x Peak ROAS',
    problemTitle: 'Why Most Meta Ads Freelancers Stall at Scale',
    problemPoints: [
      'Relying on basic Ads Manager clicks without Server-Side Meta CAPI drops 30–50% of UPI and iOS Purchase conversions.',
      'Copy-pasting generic hooks triggers personal-attribute rejections and Business Manager restrictions in sensitive verticals.',
      'Doubling daily spend abruptly resets learning and inflates CPA instead of pacing budgets horizontally and vertically.',
    ],
    solutionSteps: [
      { step: '01', title: '48-Hour Forensic Account Audit', detail: 'Review Account Quality, Events Manager EMQ scores, pixel dedup, creative fatigue, and funnel leaks.' },
      { step: '02', title: 'Compliance & Tracking Engineering', detail: 'Deploy first-party Cloudflare CNAME, dual Browser + Server CAPI (event_id), and payment/CRM webhooks.' },
      { step: '03', title: 'Creative & Offer Execution', detail: 'Write English & Hinglish direct-response hooks, static concepts, and fast mobile-first CRO landing pages.' },
      { step: '04', title: 'Disciplined Multi-Market Scaling', detail: 'Scale winning campaigns cleanly across India (INR), US (USD), and Europe (EUR) with transparent reporting.' },
    ],
    deliverables: [
      'Lead Generation package: ₹16,000 / $189 (50/50 milestone split)',
      'Sales Generation package: ₹21,000 / $249 (50/50 milestone split)',
      'Server-Side Meta CAPI & Razorpay/Stripe/Shopify S2S webhook setup included',
      '48-hour Business Manager & ad policy forensic audit',
      'Direct access to Rahul Mishra (@RahulAdsFixer) with 100% client account ownership',
    ],
    faqs: [
      {
        q: 'Do you work with international clients outside India?',
        a: 'Yes — campaigns have been managed across US (USD), European (EUR), and Indian (INR) ad accounts, including $90,739.28 in US spend and €2.00–€2.33 CPL European lead funnels.',
      },
      {
        q: 'How are management fees structured?',
        a: 'Both Lead Generation (₹16,000 / $189) and Sales Generation (₹21,000 / $249) use a transparent 50/50 milestone split: 50% before starting and 50% after 15 days (direct ad spend is billed to your own card).',
      },
    ],
    relatedCaseStudyId: 'roas-ecommerce',
  },
  {
    slug: 'server-capi-setup',
    titleTag: 'Server CAPI Setup Service India (Meta) | RahulAdsFixer',
    metaDescription:
      'Server-side Meta CAPI setup service in India with event_id deduplication, EMQ 9.0+, Cloudflare CNAME & Razorpay/Shopify S2S Purchase webhooks.',
    h1: 'Server-Side Meta CAPI Setup & Tracking Engineering',
    eyebrow: 'Technical Tracking · EMQ 9.0+ · S2S Webhooks',
    heroSub:
      'Browser pixels lose 30–50% of conversions to iOS privacy, ad blockers, and UPI closed-tab redirects. I engineer first-party Cloudflare CNAME routing, dual Browser + Server CAPI deduplication (event_id), and Razorpay/Stripe/Shopify S2S Purchase webhooks so every lead and sale trains Meta accurately.',
    proofBadge: 'EMQ 9.0+ & UPI Closed-Tab Recovery',
    problemTitle: 'Why Your Meta Pixel Is Dropping Conversions',
    problemPoints: [
      'Safari ITP, iOS ATT, and ad blockers erase client-side _fbp/_fbc cookies before checkout completes.',
      'Indian UPI / Razorpay / Cashfree redirect flows lose Purchase events when buyers close the tab right after paying.',
      'Missing event_id deduplication either double-counts sales or drops Event Match Quality (EMQ) below 6.0, inflating CPA.',
    ],
    solutionSteps: [
      {
        step: '01',
        title: 'Events Manager & Funnel Tracking Audit',
        detail:
          'Inspect existing pixel fires, EMQ scores, duplicate events, and checkout drop-offs within 48 hours.',
      },
      {
        step: '02',
        title: 'First-Party CNAME & Cookie Persistence',
        detail:
          'Deploy first-party Cloudflare CNAME tracking endpoints and persist _fbp, _fbc, and _td_eid identifiers server-side.',
      },
      {
        step: '03',
        title: 'Dual Deduplication & SHA-256 PII Hashing',
        detail:
          'Send matched event_id across Browser Pixel and Server CAPI with hashed email, phone, IP, and user-agent for EMQ 9.0+.',
      },
      {
        step: '04',
        title: 'Payment Webhook & Test Event Code QA',
        detail:
          'Connect Razorpay, Cashfree, Stripe, or Shopify S2S webhooks and verify live green Deduplicated status in Meta Test Events.',
      },
    ],
    deliverables: [
      'Dual Browser Pixel + Server-Side Meta CAPI with event_id deduplication',
      'First-party Cloudflare CNAME routing & _fbp / _fbc / _td_eid enrichment',
      'Razorpay / Cashfree / Stripe / Shopify S2S Purchase webhook integration',
      'CRM / WhatsApp / 180 Forms Lead & Schedule CAPI event forwarding',
      'Live Meta Events Manager Test Event Code verification report',
    ],
    faqs: [
      {
        q: 'Is Server-Side Meta CAPI included in your Lead & Sales Generation packages?',
        a: 'Yes! Full Server-Side Meta CAPI setup, event_id deduplication, and payment/CRM webhook sync are included inside both Lead Generation (₹16,000 / $189) and Sales Generation (₹21,000 / $249) at zero extra setup fee.',
      },
      {
        q: 'Does Server CAPI recover dropped UPI / Razorpay purchases?',
        a: 'Yes. Because webhooks fire directly from the payment gateway server to Meta CAPI after payment confirmation, closed mobile tabs still record verified Purchase events.',
      },
    ],
    relatedCaseStudyId: 'roas-ecommerce',
  },
  {
    slug: 'meta-rejected-ad-approval',
    titleTag: 'Meta Rejected Ad Approval Service | RahulAdsFixer',
    metaDescription:
      'Get Meta-rejected Facebook & Instagram ads approved without losing conversion intent. Compliant copy, creatives & landing bridges by RahulAdsFixer.',
    h1: 'Meta Rejected Ad Approval & Compliance Fixing',
    eyebrow: 'Service 01 · RahulAdsFixer Specialty',
    heroSub:
      'When automated Meta policy bots reject winning ads or throttle reach, generic copy edits fail. I audit ad text, creative frames, domain trust, and landing page compliance so rejected ads pass review cleanly.',
    proofBadge: '$90,739+ Managed in Strict Niches',
    problemTitle: 'Why Meta Keeps Rejecting Your Best Ads',
    problemPoints: [
      'Direct personal-attribute claims ("Are you overweight?", "Struggling with hair loss?") trigger instant automated disapprovals.',
      'Misaligned landing page headlines, missing disclaimers, or pop-up blocks fail Meta destination crawler checks.',
      'Repeatedly re-submitting identical rejected ads lowers your Business Manager Page Quality score and risks account restriction.',
    ],
    solutionSteps: [
      {
        step: '01',
        title: 'Policy Trigger & Asset Audit',
        detail:
          'Inspect primary text, headlines, visual text overlays, destination URLs, and pixel events to pinpoint the exact Meta Advertising Standard flagged.',
      },
      {
        step: '02',
        title: 'Compliance-First Creative & Copy Rewrite',
        detail:
          'Shift from flagged outcome claims to story-driven, symptom-educational, and compliant social-proof hooks that maintain high CTR.',
      },
      {
        step: '03',
        title: 'Bridge & Landing Page Alignment',
        detail:
          'Clean destination copy, clear pricing/disclaimers, fast load speed, and policy-safe pre-sell bridges where direct offers face scrutiny.',
      },
      {
        step: '04',
        title: 'Clean Re-Submission & Delivery Stabilization',
        detail:
          'Publish fresh ad IDs with controlled initial spend and monitor Account Quality so impressions scale without repeat flags.',
      },
    ],
    deliverables: [
      'Complete creative, copy & landing page rejection diagnosis',
      'Policy-safe ad copy variations written for high CTR',
      'Compliant landing bridge structure & disclaimer checklist',
      'Direct WhatsApp coordination during review & ramp-up',
    ],
    faqs: [
      {
        q: 'Do you use blackhat cloaking to approve Meta ads?',
        a: 'No. All setups use cloaking-free policy-aligned messaging, compliant bridge pages, and Business Manager hygiene so campaigns stay approved long-term at scale.',
      },
      {
        q: 'How fast can rejected campaigns get back live?',
        a: 'Initial creative, copy, and landing page diagnosis typically starts the same day after reviewing your Ads Manager rejections and Account Quality tab.',
      },
    ],
    relatedCaseStudyId: 'us-first-deposit',
  },
  {
    slug: 'disabled-ad-account-recovery',
    titleTag: 'Disabled Meta Ad Account Recovery | RahulAdsFixer',
    metaDescription:
      'Recover restricted Meta Business Managers and disabled Facebook ad accounts with structured audits, asset cleanup, and compliant appeal workflows.',
    h1: 'Disabled Meta Ad Account & Business Manager Recovery',
    eyebrow: 'Service 02 · Account Restoration',
    heroSub:
      'Recovering a disabled ad account takes more than clicking "Request Review." I clean violating assets, fix BM verification gaps, and structure resilient ad-account setups so campaigns resume safely.',
    proofBadge: '4+ Years High-Compliance Execution',
    problemTitle: 'What Triggers Permanent Restriction Loops',
    problemPoints: [
      'Submitting appeals while old rejected ads or flagged domains remain active inside the same ad account.',
      'Running high daily spend immediately on cold pixels, unverified domains, or mismatched payment billing details.',
      'Single-point-of-failure Business Managers with no backup pages, pixels, or clean billing hierarchy.',
    ],
    solutionSteps: [
      {
        step: '01',
        title: 'BM & Account Quality Forensics',
        detail:
          'Review Business Manager assets, domain verification, admin history, payment thresholds, and past policy strike logs.',
      },
      {
        step: '02',
        title: 'Violation Cleanup & Hygiene',
        detail:
          'Purge poisoned ad sets, fix destination triggers, and align business info before touching any appeal form.',
      },
      {
        step: '03',
        title: 'Structured Policy Appeal & Backup Architecture',
        detail:
          'Prepare clear policy-focused appeal messaging and build compliant backup campaign architecture to prevent future single-account lockouts.',
      },
    ],
    deliverables: [
      'Full Business Manager, Page, Pixel & Domain audit',
      'Asset cleanup list before appeal submission',
      'Written appeal brief aligned to Meta review guidelines',
      'Multi-asset backup blueprint for uninterrupted scaling',
    ],
    faqs: [
      {
        q: 'Can you work directly with international US and EU ad accounts?',
        a: 'Yes. I manage and troubleshoot USD, EUR, and INR Meta ad accounts across US, European, and Indian agencies and brands.',
      },
    ],
    relatedCaseStudyId: 'international-cpl',
  },
  {
    slug: 'safe-meta-ads-scaling',
    titleTag: 'Safe Meta Ads Scaling | 15.51x ROAS | RahulAdsFixer',
    metaDescription:
      'Scale Meta Ads daily budgets without triggering bans or CPA spikes. Proven 15.51x ROAS ($345,156 rev) & 12,537 FTD conversions @ $7.24 CPA.',
    h1: 'Safe Meta Ads Scaling Without Bans or CPA Collapse',
    eyebrow: 'Service 03 · High-Volume Media Buying',
    heroSub:
      'Scaling spend in strict or competitive niches breaks accounts that jumped budget too fast. I pace CBO/ABO tiers, rotate high-CTR creatives early, and defend CPA/ROAS across $90K+ ad accounts.',
    proofBadge: '15.51x Peak ROAS · 12,537 FTDs',
    problemTitle: 'Why Campaigns Break When You Double Budget',
    problemPoints: [
      'Aggressive vertical budget spikes force campaigns back into learning while increasing policy review frequency.',
      'Creative fatigue inflates CPM and CPC before teams swap hooks, wiping out net margin.',
      'Weak 1-day vs 7-day click attribution setups misallocate spend toward low-intent placements.',
    ],
    solutionSteps: [
      {
        step: '01',
        title: 'Parallel Creative Split Testing',
        detail:
          'Test 7+ creative angles at disciplined spend (proven down to $0.37–$0.54 CPL) to isolate true winners before scaling.',
      },
      {
        step: '02',
        title: 'Horizontal + Controlled CBO Scaling',
        detail:
          'Scale proven hooks horizontally across Reels, Feeds, and broad/stacked audiences while keeping CPA steady.',
      },
      {
        step: '03',
        title: 'Daily Pacing & Margin Guardrails',
        detail:
          'Monitor CPA, ROAS, frequency, and CPC daily so budgets ramp only on profitable closed attribution windows.',
      },
    ],
    deliverables: [
      'CBO/ABO campaign & attribution architecture',
      'Weekly multi-angle creative testing pipeline',
      'Daily unit-economic reporting (ROAS, CPA, CPL, CPC, CPM)',
      'Safe budget-scaling schedule engineered for zero bans',
    ],
    faqs: [
      {
        q: 'What scale have you proven on live Meta Ads accounts?',
        a: 'Verified results include $90,739.28 US spend yielding 12,537 first-deposit conversions at $7.24 CPA, $345,156 tracked revenue at 15.51x ROAS, and +975% YoY purchase growth.',
      },
    ],
    relatedCaseStudyId: 'roas-ecommerce',
  },
  {
    slug: 'b2b-brand-marketing',
    titleTag: 'B2B Branding & Performance Marketing | RahulAdsFixer',
    metaDescription:
      'End-to-end B2B company branding, high-converting landing pages, Meta lead funnels & WhatsApp automation to turn ad clicks into booked calls.',
    h1: 'B2B Brand Building, Funnels & WhatsApp Automation',
    eyebrow: 'Service 04 · Brand & Lead Infrastructure',
    heroSub:
      'Ads only scale when the brand and landing funnel convert. I combine B2B positioning, custom conversion web pages, AI creative production, and automated WhatsApp follow-ups.',
    proofBadge: 'Full-Funnel B2B Execution',
    problemTitle: 'Where Most B2B Ad Campaigns Leak Pipeline',
    problemPoints: [
      'Sending paid Meta traffic to generic homepages instead of promise-matched landing funnels.',
      'Slow manual follow-up after a prospect submits an Instant Form, letting high-intent leads go cold.',
      'Generic agency creatives that fail to establish executive trust or clear differentiation.',
    ],
    solutionSteps: [
      {
        step: '01',
        title: 'B2B Brand Positioning & Messaging',
        detail:
          'Sharpen your offer, category framing, and proof assets so decision-makers trust your company immediately.',
      },
      {
        step: '02',
        title: 'Conversion Landing Pages & Lead Forms',
        detail:
          'Build fast, mobile-first landing pages and high-intent qualification forms aligned directly to each ad angle.',
      },
      {
        step: '03',
        title: 'AI Creative Production & WhatsApp Automation',
        detail:
          'Produce rapid creative variations and connect instant WhatsApp sequences so every lead hears back in seconds.',
      },
    ],
    deliverables: [
      'B2B positioning & ad messaging matrix',
      'Custom high-converting landing page design',
      'Instant Form + CRM / WhatsApp lead automation setup',
      'Ongoing Meta demand-gen optimization',
    ],
    faqs: [
      {
        q: 'Do you handle both the ad campaigns and the landing page/WhatsApp setup?',
        a: 'Yes. Everything from B2B brand positioning and ad creative to landing page build and WhatsApp lead follow-up is executed under one workflow.',
      },
    ],
    relatedCaseStudyId: 'european-leads',
  },
];

export const industryPlaybooks: IndustryPlaybookPage[] = [
  {
    slug: 'digital-ebooks-meta-ads',
    name: 'Digital E-Books',
    titleTag: 'Digital E-Books Meta Ads & CAPI Scaling | RahulAdsFixer',
    metaDescription:
      'Scale digital e-books & info-products with Meta Ads, instant Razorpay/Stripe Purchase CAPI, UPI closed-tab recovery & direct-response creative hooks.',
    h1: 'Digital E-Books & Info-Product Meta Ads Scaling',
    heroSummary:
      'Selling ₹99–₹999 e-books and guides on Meta breaks when UPI redirects drop Purchase attribution or hype claims trigger policy flags. I pair direct-response creatives with Razorpay/Stripe S2S Purchase CAPI so every order feeds Advantage+ and scales profitably.',
    badgeText: 'Info Products · Instant Checkout',
    policyTriggers: [
      {
        trigger: 'Unrealistic "Guaranteed Income" or "Instant Fix" headline claims',
        safeFix: 'Lead with specific frameworks, page counts, templates, and realistic skill outcomes backed by reader takeaways.',
      },
      {
        trigger: 'Lost Purchase events on UPI / Razorpay mobile browser redirects',
        safeFix: 'Fire server-to-server Purchase webhooks straight into Meta CAPI with event_id deduplication.',
      },
    ],
    funnelBlueprint: [
      'Hook-driven static & reel creatives testing problem-solution angles in English & Hinglish',
      'Ultra-fast mobile checkout landing page with transparent table of contents & refund clarity',
      'Razorpay / Stripe / Cashfree S2S Purchase webhook feeding Server CAPI for 100% order recovery',
      'Horizontal CBO scaling with automated order-bump & upsell revenue lifts',
    ],
    benchmarkProof: [
      { label: 'Tracked E-Com Scale', value: '$345,156 Rev' },
      { label: 'Peak ROAS', value: '15.51x ROAS' },
      { label: 'Payment Tracking', value: 'S2S UPI CAPI' },
    ],
    faqs: [
      {
        q: 'Which package fits digital e-book sellers best?',
        a: 'Sales Generation (₹21,000 / $249 — 50% upfront, 50% after 15 days) includes full Meta & Google Ads scaling, Razorpay/Stripe S2S Purchase webhooks, CRO checkout pages, and Hinglish creative packs.',
      },
      {
        q: 'Can you help reduce dropped UPI Purchase tracking on Meta?',
        a: 'Yes — server-side webhook attribution ensures even buyers who close the browser immediately after paying via UPI still register as verified Meta Purchase events.',
      },
    ],
    relatedCaseStudyId: 'roas-ecommerce',
  },
  {
    slug: 'black-hat-world-meta-ads',
    name: 'High-Scrutiny Niches',
    titleTag: 'High-Scrutiny & Edge Shield Meta Ads | RahulAdsFixer',
    metaDescription:
      'Hardened edge bot shielding, clean review-path architecture, creative rotation & policy-safe recovery for strict & high-scrutiny Meta Ads verticals.',
    h1: 'High-Scrutiny & Edge Shield Meta Ads Architecture',
    heroSummary:
      'High-scrutiny advertisers face aggressive bot scrapers, spy tools, and repeated automated false-positive rejections. I deploy technical Cloudflare CNAME edge bot filtering, HTTP 200 routing hygiene, clean landing disclosures, and disciplined creative rotation to protect Business Managers.',
    badgeText: 'Edge Shield · Bot Filtering',
    policyTriggers: [
      {
        trigger: 'Datacenter scrapers and spy tools draining budget and cloning winning funnels',
        safeFix: 'Apply IPv4/IPv6 CIDR and ASN bot filtering at the edge while keeping real human mobile visitors fast.',
      },
      {
        trigger: 'Redirect chains and domain mismatch flags inside automated crawler checks',
        safeFix: 'Serve clean HTTP 200 first-party CNAME domains with transparent disclosures and policy-aligned copy.',
      },
    ],
    funnelBlueprint: [
      '48-hour Business Manager, domain, and Account Quality forensic review',
      'First-party Cloudflare CNAME edge routing & bot/scraper filtering setup',
      'Policy-aligned creative rotation matrix avoiding repetitive trigger phrases',
      'Server-Side CAPI event sanitization & steady horizontal scaling across approved ad IDs',
    ],
    benchmarkProof: [
      { label: 'US Strict-Niche Spend', value: '$90,739.28' },
      { label: 'Verified Conversions', value: '12,537 FTDs' },
      { label: 'Average CPA', value: '$7.24 CPA' },
    ],
    faqs: [
      {
        q: 'Do you teach deceptive bait-and-switch cloaking?',
        a: 'No. Both our services and ₹999 Masterclass Module 04 focus on technical bot/spy-tool defense, HTTP 200 Cloudflare CNAME architecture, and policy-aligned compliance frameworks—never deceptive bait-and-switch.',
      },
      {
        q: 'Which service covers high-scrutiny vertical scaling?',
        a: 'Sales Generation (₹21,000 / $249 — 50/50 split) covers full-funnel scaling, edge shielding, Server-Side CAPI, and ongoing policy health protection.',
      },
    ],
    relatedCaseStudyId: 'us-first-deposit',
  },
  {
    slug: 'nutra-meta-ads',
    name: 'Nutra & Supplements',
    titleTag: 'Nutra Meta Ads Approval & Scaling | RahulAdsFixer',
    metaDescription:
      'Approve rejected Nutra & dietary supplement ads on Meta and scale profitably. Policy-safe hooks, compliant pre-sell bridges & clean scaling.',
    h1: 'Nutra & Supplement Meta Ads Approval & Safe Scaling',
    heroSummary:
      'Nutra and supplement brands get hit hard by Meta personal-health and unrealistic-results rejections. I restructure ad hooks, creative overlays, and advertorial bridge pages so supplement campaigns approve cleanly and scale across USD, EUR, and INR markets.',
    badgeText: 'Compliance + Pre-Sell Bridges',
    policyTriggers: [
      {
        trigger: '"Lose 10kg in 14 days" / timeframe body-transformation claims',
        safeFix: 'Mechanism-first storytelling focused on daily routine support, ingredient sourcing, and verified customer lifestyles.',
      },
      {
        trigger: 'Split "before & after" imagery or zoomed-in body flaws',
        safeFix: 'Editorial UGC demonstration videos, doctor/nutritionist education framing, and routine-based product demos.',
      },
      {
        trigger: 'Direct sales page with aggressive pop-ups and missing FDA/standard disclaimers',
        safeFix: 'Fast educational advertorial bridge page with transparent ingredient labels and clear compliance footer.',
      },
    ],
    funnelBlueprint: [
      'Native educational reel/UGC hook focused on curiosity and daily habit',
      'Clean advertorial or quiz pre-lander warming up intent before checkout',
      '7-day click conversion optimization with multi-angle creative rotation',
    ],
    benchmarkProof: [
      { label: 'Peak Revenue Case', value: '$345,156 (15.51x ROAS)' },
      { label: 'YoY Purchase Lift', value: '+975.00%' },
      { label: 'Split Test CPL', value: '$0.54 Avg' },
    ],
    faqs: [
      {
        q: 'Why do supplement Facebook ads get rejected even without dramatic claims?',
        a: 'Meta scans both the visual frame text and the destination URL. Implied body-shaming questions ("Tired of belly fat?") or unsubstantiated clinical phrasing triggers automated rejections.',
      },
      {
        q: 'Can existing rejected Nutra accounts be recovered and scaled?',
        a: 'Yes, after cleaning flagged ads and replacing them with policy-safe creative variations and a compliant landing funnel.',
      },
    ],
    relatedCaseStudyId: 'roas-ecommerce',
  },
  {
    slug: 'ayurvedic-meta-ads',
    name: 'Ayurvedic & Herbal',
    titleTag: 'Ayurvedic Meta Ads Compliance & Growth | RahulAdsFixer',
    metaDescription:
      'Proven Ayurvedic & herbal Meta Ads specialist (ex-Aadhi Ayurveda). Fix rejected herbal ads and scale D2C wellness brands safely.',
    h1: 'Ayurvedic & Herbal Product Meta Ads Approval & Growth',
    heroSummary:
      'With direct hands-on experience leading digital marketing for Aadhi Ayurveda and D2C herbal brands, I translate traditional wellness benefits into Meta-compliant video hooks, trustworthy landing pages, and profitable acquisition campaigns.',
    badgeText: 'Proven @ Aadhi Ayurveda',
    policyTriggers: [
      {
        trigger: '"Cures diabetes / arthritis / disease" medical cure assertions',
        safeFix: 'Educational wellness support framing grounded in traditional Ayurvedic formulation, herbs, and daily vitality.',
      },
      {
        trigger: '"You" + chronic condition targeting in ad headlines',
        safeFix: 'First-person customer routine stories and ingredient origin breakdowns.',
      },
    ],
    funnelBlueprint: [
      'Regional & bilingual video/UGC hooks tailored for high trust (Hindi/English)',
      'WhatsApp consultation or COD-ready landing page with transparent herb profiles',
      'Retargeting sequences pairing social proof with formulation credibility',
    ],
    benchmarkProof: [
      { label: 'Domain Background', value: 'Aadhi Ayurveda Lead' },
      { label: 'Lead Split Tests', value: '$0.37 – $0.54 CPL' },
      { label: 'E-Com ROAS Peak', value: '15.51x ROAS' },
    ],
    faqs: [
      {
        q: 'How do Ayurvedic brands sell effectively on Meta without cure claims?',
        a: 'By anchoring creatives in heritage formulation storytelling, customer satisfaction routines, and fast WhatsApp advisory funnels.',
      },
    ],
    relatedCaseStudyId: 'split-test-leads',
  },
  {
    slug: 'gambling-igaming-meta-ads',
    name: 'Gambling & iGaming',
    titleTag: 'Gambling & iGaming Meta Ads Expert | RahulAdsFixer',
    metaDescription:
      'Scale iGaming & online gaming Meta Ads profitably. Proven 12,537 firstDepositArrival conversions on $90,739.28 spend at $7.24 CPA.',
    h1: 'iGaming & High-Compliance Acquisition Meta Ads Scaling',
    heroSummary:
      'High-compliance iGaming and first-deposit campaigns demand strict policy navigation and relentless CPA control. I scaled a US acquisition account to 12,537 verified firstDepositArrival events on $90,739.28 spend at $7.24 average CPA without account shutdowns.',
    badgeText: '12,537 FTDs @ $7.24 CPA',
    policyTriggers: [
      {
        trigger: '"Guaranteed wins / get rich playing" prohibited financial promises',
        safeFix: 'Entertainment-first, bonus-mechanic, and platform UX creatives aligned with regional licensing rules.',
      },
      {
        trigger: 'Unverified pixel conversion events & sudden high-budget launches',
        safeFix: 'Clean 7-day click firstDepositArrival tracking and phased CBO/ABO ramp pacing.',
      },
    ],
    funnelBlueprint: [
      'Compliant high-engagement creative hooks tested across broad/interest stacks',
      'Fast mobile onboarding funnel optimized around firstDepositArrival ($7.05–$7.40 CPA)',
      'Frequency monitoring across multi-million impression delivery (9.96M+ proven)',
    ],
    benchmarkProof: [
      { label: 'Verified FTDs', value: '12,537' },
      { label: 'Blended CPA', value: '$7.24' },
      { label: 'Managed Spend', value: '$90,739.28' },
    ],
    faqs: [
      {
        q: 'What conversion event was optimized in your US acquisition case?',
        a: 'Campaigns optimized on 7-day click firstDepositArrival, achieving 5,405 conversions at $7.05 CPA and 5,147 conversions at $7.33 CPA across top ad sets.',
      },
    ],
    relatedCaseStudyId: 'us-first-deposit',
  },
  {
    slug: 'cbd-hemp-meta-ads',
    name: 'CBD & Hemp Wellness',
    titleTag: 'CBD & Hemp Meta Ads Approval | RahulAdsFixer',
    metaDescription:
      'Navigate Meta restricted-substances policies for hemp & topical CBD wellness products with compliant funnels, safe copy & brand-led scaling.',
    h1: 'CBD & Hemp Wellness Meta Ads Compliance & Scaling',
    heroSummary:
      'Hemp seed, topicals, and wellness SKUs face immediate false-positive blocks when copy resembles restricted ingestibles. I structure compliant brand messaging, clean landing destinations, and safe scaling tiers.',
    badgeText: 'Restricted Category Approvals',
    policyTriggers: [
      {
        trigger: 'Prohibited cannabinoid phrasing & ingestible drug claims on landing pages',
        safeFix: 'Allowed topical/hemp-derived positioning with compliant product taxonomy and transparent COA documentation.',
      },
      {
        trigger: 'Botanical imagery triggering automated substance classifiers',
        safeFix: 'Clean studio packaging, lifestyle relief rituals, and editorial wellness creatives.',
      },
    ],
    funnelBlueprint: [
      'Content-first educational funnel building retargeting pools cleanly',
      'Policy-reviewed landing page architecture avoiding restricted keywords',
      'Multi-creative testing matrix protecting account trust score',
    ],
    benchmarkProof: [
      { label: 'Creative Testing', value: '823 Leads @ $0.54' },
      { label: 'Multi-Market', value: 'USD & EUR Ready' },
      { label: 'Approach', value: 'Zero Cloaking' },
    ],
    faqs: [
      {
        q: 'Which hemp and CBD products are eligible under Meta policy frameworks?',
        a: 'Eligibility depends on jurisdiction, ingestible vs. legal topical classification, and exact Meta policy rules; every campaign starts with a landing-page and creative audit.',
      },
    ],
    relatedCaseStudyId: 'international-cpl',
  },
  {
    slug: 'crypto-stock-market-meta-ads',
    name: 'Crypto, Bitcoin & Stock Market',
    titleTag: 'Crypto & Stock Market Meta Ads Expert | RahulAdsFixer',
    metaDescription:
      'Approve & scale Stock Market education, Trading & Crypto/Web3 Meta Ads without "Get Rich Quick" policy rejections.',
    h1: 'Bitcoin, Crypto & Stock Market Meta Ads Specialist',
    heroSummary:
      'Financial education, trading communities, and Web3/crypto projects are frequently rejected under Meta financial-services and unrealistic-returns policies. I rebuild copy, webinar funnels, and disclosures so campaigns stay approved.',
    badgeText: 'Finance & Trading Lead Funnels',
    policyTriggers: [
      {
        trigger: '"Make $500/day trading" / unrealistic income screenshots',
        safeFix: 'Skill-building, market framework, and risk-disclosed educational webinar positioning.',
      },
      {
        trigger: 'Missing Special Ad Category or financial product authorization clarity',
        safeFix: 'Education-vs-licensed-product separation and transparent landing page risk disclosures.',
      },
    ],
    funnelBlueprint: [
      'Authority hook highlighting strategy breakdowns & live workshop education',
      'Low-friction webinar registration or WhatsApp community capture ($0.54–$1.78 CPL benchmarks)',
      'Automated WhatsApp reminders driving show-up rates & high-ticket consultations',
    ],
    benchmarkProof: [
      { label: '7-Ad Test CPL', value: '$0.54 Avg' },
      { label: '12-Campaign Scale', value: '2,083 Leads @ $1.15' },
      { label: 'Intl Funnel', value: '480 Leads @ $1.78' },
    ],
    faqs: [
      {
        q: 'Why do stock market and crypto webinar ads get disabled on Meta?',
        a: 'Automated classifiers flag guaranteed-return claims, fake currency screenshots, and deceptive urgency. Rewriting hooks around analytical education and adding clear risk disclaimers resolves most blocks.',
      },
    ],
    relatedCaseStudyId: 'intl-website-leads',
  },
  {
    slug: 'medical-healthcare-meta-ads',
    name: 'Medical & Healthcare',
    titleTag: 'Medical & Clinic Meta Ads Specialist | RahulAdsFixer',
    metaDescription:
      'Compliant Meta Ads for clinics, doctors, diagnostics & health brands. Avoid personal-attribute bans and generate steady patient leads.',
    h1: 'Medical, Clinic & Healthcare Meta Ads Compliance & Lead Gen',
    heroSummary:
      'Healthcare marketers cannot afford personal-health violations or low-quality inquiries. I craft respectful, policy-safe patient education creatives and direct booking / WhatsApp qualification flows.',
    badgeText: 'Patient Trust & Booking Funnels',
    policyTriggers: [
      {
        trigger: '"Do you suffer from [condition]?" personal-attribute rule violation',
        safeFix: 'Third-person service explanations, doctor credentials, and diagnostic clarity ("Learn how X works").',
      },
      {
        trigger: 'Graphic medical imagery rejected by adult/shock filters',
        safeFix: 'Clean clinic walkthroughs, specialist Q&A reels, and patient comfort storytelling.',
      },
    ],
    funnelBlueprint: [
      'Doctor-led video explainers establishing authority in local/regional geo radii',
      'WhatsApp appointment desk or HIPAA/privacy-conscious lead capture form',
      'Remarketing testimonials & FAQ trust builders',
    ],
    benchmarkProof: [
      { label: 'EU Market CPL', value: '€2.00 Avg' },
      { label: 'Form Lead Cost', value: '$0.05 – $0.54' },
      { label: 'Automation', value: 'WhatsApp Desk' },
    ],
    faqs: [
      {
        q: 'How can medical clinics avoid Meta personal-attribute disapprovals?',
        a: 'Never imply you know a viewer has a condition ("Are you diabetic?"). Instead, describe the clinic treatment, consultation process, and doctor expertise objectively.',
      },
    ],
    relatedCaseStudyId: 'european-leads',
  },
  {
    slug: 'real-estate-meta-ads',
    name: 'Real Estate',
    titleTag: 'Real Estate Meta Ads Lead Generation | RahulAdsFixer',
    metaDescription:
      'Generate qualified property buyer & investor leads on Meta under Special Ad Category Housing rules with WhatsApp & funnel qualification.',
    h1: 'Real Estate Meta Ads Lead Generation & Buyer Qualification',
    heroSummary:
      'Real estate campaigns under Meta Housing Special Ad Category often get flooded with junk leads when targeting narrows incorrectly. I use creative-led filtering, high-intent landing pages, and WhatsApp automation to attract serious buyers.',
    badgeText: 'Housing Category Specialist',
    policyTriggers: [
      {
        trigger: 'Skipping Special Ad Category (Housing) causing instant account restriction',
        safeFix: 'Compliant Housing campaign setup using creative hooks & copy to self-qualify investor budgets.',
      },
      {
        trigger: 'Low-intent one-tap Instant Forms with outdated phone numbers',
        safeFix: 'Higher-intent multi-step conditional questions + automated WhatsApp brochure delivery.',
      },
    ],
    funnelBlueprint: [
      'Property walkthrough Reels & ROI-yield investor breakdowns',
      'Qualification landing page or higher-intent lead form with budget/timeline filter',
      'Instant WhatsApp brochure + site-visit scheduler',
    ],
    benchmarkProof: [
      { label: 'EU Leads Scale', value: '325 Leads @ €2.33' },
      { label: '12-Campaign Scale', value: '$1.15 Avg CPL' },
      { label: 'Follow-Up', value: 'Instant WhatsApp' },
    ],
    faqs: [
      {
        q: 'How do you maintain lead quality when Housing Special Ad Category limits targeting?',
        a: 'Creative and copy become your targeting filter: stating transparent ticket sizes, down-payment tiers, and neighborhood specs screens out unqualified clicks.',
      },
    ],
    relatedCaseStudyId: 'eu-scale-325',
  },
  {
    slug: 'ecommerce-roas-scaling',
    name: 'E-Commerce Products',
    titleTag: 'E-Commerce Meta Ads Scaling | 15.51x ROAS',
    metaDescription:
      'Scale D2C e-commerce brands with Meta Ads: $345,156 tracked revenue at 15.51x ROAS, $0.31 CPC, and +975% YoY purchase growth.',
    h1: 'E-Commerce & D2C Meta Ads Revenue Scaling (15.51x ROAS)',
    heroSummary:
      'For e-commerce brands stuck below 3x ROAS or struggling with rising CPMs, I rebuild creative testing velocity, cut CPC/CPM waste, and scale profitable catalog and retargeting systems—proven at $345,156 tracked revenue (15.51x ROAS) and +975% YoY purchase growth.',
    badgeText: '15.51x ROAS · +975% YoY',
    policyTriggers: [
      {
        trigger: 'Rising CPM & high CPC draining margin on stale catalog ads',
        safeFix: 'Fresh UGC/static hook rotation proven to cut CPC by 45.02% ($0.31 avg) and CPM by 24.3% ($7).',
      },
      {
        trigger: 'Unprofitable scaling when pushing past initial retargeting pools',
        safeFix: 'Structured Advantage+ / CBO prospecting paired with multi-window catalog retargeting.',
      },
    ],
    funnelBlueprint: [
      'Weekly creative batch testing (problem/solution, social proof, bundle offer)',
      'Conversion-optimized product & cart pages aligned to ad hooks',
      'Retargeting + YoY peak-season budget pacing',
    ],
    benchmarkProof: [
      { label: 'Tracked Revenue', value: '$345,156 (+23.72%)' },
      { label: 'Peak ROAS', value: '15.51x' },
      { label: 'YoY Purchase Growth', value: '+975.00%' },
    ],
    faqs: [
      {
        q: 'How were CPC and CPM reduced in your $345K e-commerce campaign?',
        a: 'Continuous A/B testing of high-CTR static and video creatives combined with pruning fatigued ad sets cut CPC by 45.02% to $0.31 and CPM by 24.3% to $7.',
      },
    ],
    relatedCaseStudyId: 'roas-ecommerce',
  },
  {
    slug: 'adult-wellness-meta-ads',
    name: 'Adult & Wellness Toys',
    titleTag: 'Adult Wellness Niche Meta Ads | RahulAdsFixer',
    metaDescription:
      'Compliant Meta Ads strategies for adult wellness, intimacy products & competitive Blackhat World niches without cloaking.',
    h1: 'Adult Wellness & High-Scrutiny Niche Meta Ads Strategy',
    heroSummary:
      'Adult wellness and lifestyle brands face strict Meta Adult Products enforcement. I build tasteful relationship, sleep, and self-care angles paired with policy-safe landing experiences so accounts scale steadily without cloaking.',
    badgeText: 'Cloaking-Free Compliance',
    policyTriggers: [
      {
        trigger: 'Explicit product visuals or direct sexual terminology rejected immediately',
        safeFix: 'Tasteful relationship wellness, aesthetic packaging, and lifestyle benefit framing per Meta Adult Wellness policy boundaries.',
      },
      {
        trigger: 'Explicit product descriptions on the direct ad landing URL',
        safeFix: 'Age-gated / wellness-positioned editorial store experience and clean trust signals.',
      },
    ],
    funnelBlueprint: [
      'Tasteful editorial brand storytelling creatives passing automated vision filters',
      'Educational wellness article / quiz warming up audience intent',
      'Direct retargeting & CRM follow-up maximizing customer LTV',
    ],
    benchmarkProof: [
      { label: 'Markets', value: 'USD, EUR & Global' },
      { label: 'Compliance Method', value: 'Zero Cloaking' },
      { label: 'Creative Testing', value: 'Multi-Angle Split' },
    ],
    faqs: [
      {
        q: 'Can intimate wellness brands advertise on Meta without constant bans?',
        a: 'Brands must comply strictly with Meta Adult Products and Health policies (non-explicit wellness/lifestyle framing rather than explicit product sales). Every funnel is audited case-by-case before launch.',
      },
    ],
    relatedCaseStudyId: 'international-cpl',
  },
];

export const comparisonGuide = {
  slug: 'meta-ad-policy-compliance-checklist',
  titleTag: 'Meta Ad Policy Fix Checklist & Guide | RahulAdsFixer',
  metaDescription:
    'Complete checklist for fixing Meta rejected ads, recovering disabled ad accounts, and scaling high-compliance niches without bans.',
  h1: 'Meta Ad Policy Compliance Checklist: Fix Rejections & Scale Safely',
  updatedDate: '2026-12-23',
  summary:
    'Structured compliance playbook covering the exact ad copy, creative, domain, and Business Manager checks used across $90,739+ in restricted-niche spend and 15.51x ROAS accounts.',
  triggerTable: [
    {
      category: 'Personal Attributes',
      flaggedPattern: '"Are you struggling with..." / "Meet other singles" / naming buyer traits directly',
      compliantFix: 'Use product-outcome or general audience framing ("How busy founders support daily energy")',
    },
    {
      category: 'Unrealistic Health / Financial Claims',
      flaggedPattern: '"Lose 15 lbs in 10 days" / "Earn $1,000 daily" / guaranteed timelines',
      compliantFix: 'Show process, mechanism, real verified case numbers with scope, and transparent disclaimers',
    },
    {
      category: 'Misleading Before / After & Visual Overlays',
      flaggedPattern: 'Zoomed skin/body flaws, fake play buttons, exaggerated arrows',
      compliantFix: 'Clean UGC demonstrations, dashboard metrics with context, and authentic storytelling',
    },
    {
      category: 'Destination Mismatch / Bridge Hygiene',
      flaggedPattern: 'Aggressive redirects, missing privacy/terms, broken mobile layout, pop-up traps',
      compliantFix: 'Fast static/clean mobile lander matching the ad promise, clear footer links, no back-button traps',
    },
    {
      category: 'Aggressive Budget Scaling Spikes',
      flaggedPattern: 'Jumping daily budget 3x–5x overnight on newly approved accounts',
      compliantFix: 'Controlled 15–25% vertical increments + horizontal ad-set duplication on verified winners',
    },
  ],
};

export const comparisonVsPage = {
  slug: 'compliance-specialist-vs-generic-media-buyer',
  titleTag: 'RahulAdsFixer vs Generic Meta Media Buyer | Comparison',
  metaDescription:
    'Compare hiring a generic Meta Ads media buyer vs RahulAdsFixer for restricted niches, rejected ad approvals, account recovery, and safe scaling.',
  h1: 'Compliance Meta Ads Specialist vs. Generic Media Buyer',
  updatedDate: '2026-12-23',
  tldr:
    'Generic media buyers optimize inside easy e-commerce accounts but stall when Meta rejects creatives or restricts Business Managers. A compliance-first specialist fixes the policy triggers, landing funnel, and scaling cadence together.',
  rows: [
    {
      dimension: 'Rejected Ad Strategy',
      generic: 'Clicks "Request Review" repeatedly or swaps minor words blindly',
      fixer: 'Audits ad copy, visual frames, pixel, & landing bridge to remove the root policy trigger',
    },
    {
      dimension: 'High-Compliance Niches',
      generic: 'Avoids Nutra, Ayurvedic, Gambling, Crypto, CBD, Medical & Adult Wellness',
      fixer: '4+ years scaling 12+ strict categories safely across USD, EUR & INR',
    },
    {
      dimension: 'Account Safety & Cloaking',
      generic: 'Relies on risky third-party cloakers or churn-and-burn BM setups',
      fixer: 'Cloaking-free policy compliance + structured asset hygiene for long-term delivery',
    },
    {
      dimension: 'Funnels & Lead Automation',
      generic: 'Hands off raw Meta clicks to an unoptimized website',
      fixer: 'Builds conversion landing pages, AI creative variations & instant WhatsApp follow-ups',
    },
    {
      dimension: 'Proven Scale Track Record',
      generic: 'Varies by vertical; often untested in strict-compliance US/EU accounts',
      fixer: '12,537 FTDs @ $7.24 CPA ($90.7K spend) & $345,156 rev @ 15.51x ROAS',
    },
  ],
  bestForFixer: [
    'Brands whose winning Meta ads keep getting rejected or disabled mid-scale',
    'High-compliance categories (Nutra, Ayurvedic, iGaming, Crypto/Stock, Medical, CBD, Real Estate)',
    'Companies wanting one specialist across Meta Ads, landing funnels, B2B branding & WhatsApp automation',
  ],
  bestForGeneric: [
    'Enterprise brands seeking a 20-person traditional agency holding multi-channel TV/OOH retainers',
    'Ultra-simple compliant catalog brands already happy with their internal agency team',
  ],
};
