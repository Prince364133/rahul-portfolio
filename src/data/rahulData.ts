export interface CampaignCaseStudy {
  id: string;
  category: 'acquisition' | 'leads';
  number: string;
  year: string;
  accent: string;
  tags: string[];
  name: string;
  description: string;
  coverImage: string;
  headlineMetric: string;
  subMetrics: { label: string; value: string }[];
  challenge: string;
  strategy: string[];
  results: string[];
}

export interface ProofItem {
  id: string;
  title: string;
  market: string;
  metric: string;
  image: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  bullets: string[];
}

export const rahulProfile = {
  initials: 'RM',
  brandHandle: 'RahulAdsFixer',
  fullName: 'Rahul Mishra',
  firstName: 'Rahul',
  titleLine1: 'Meta Ads Specialist',
  titleLine2: 'RahulAdsFixer',
  phone: '+91 9540 136 589',
  whatsappUrl: 'https://wa.me/919540136589',
  email: 'rahulmishra9540136589@gmail.com',
  heroSummary:
    'Ads getting rejected, accounts restricted, or leads drying up? RahulAdsFixer brings 6+ years approving Meta-rejected ads, setting up Server CAPI, and scaling campaigns across USD, EUR, and INR markets.',
  heroHighlightPrefix: 'I turn restricted & competitive ads into ',
  heroHighlightStrong: 'approved, scalable acquisition engines',
  aboutParagraphs: [
    "Performance marketing, for me, is where policy mastery meets aggressive unit economics. Known in the industry as RahulAdsFixer, I've spent 6+ years running Meta Ads across D2C, e-commerce, and B2B brands spanning 15+ industries in USD, EUR, and INR markets—including a US lead-gen account exceeding $90,739 in spend.",
    "Where most campaigns get stuck—rejected ads, disabled ad accounts, and restricted-industry bans—is where I specialize. I re-engineer creatives, funnels, and appeals so Meta approves rejected ads and scales them safely across Nutra, Ayurvedic, Medical, Skincare, Beauty, Doctors, Stock Market, CBD, E-Commerce, Real Estate, and Health.",
    "Alongside performance media buying, I lead B2B branding & company marketing, brand building, landing page web design, AI creative workflows, and WhatsApp lead automation—handling clients directly from audit to scale.",
  ],
  aboutStats: [
    {
      label: 'Meta Ad Spend',
      value: '$90,739+',
      sub: 'Verified Facebook & Meta Ads spend managed',
    },
    {
      label: 'Tracked Revenue',
      value: '$345,156',
      sub: 'Verified Meta Ads revenue generated',
    },
    {
      label: 'Experience',
      value: '6+ Yrs',
      sub: 'USD, EUR & INR across 15+ niches',
    },
    {
      label: 'Peak ROAS',
      value: '15.51x',
      sub: '$0.31 CPC · $6.69 CPA · $7 CPM',
    },
  ],
  toolBadges: [
    { name: 'RahulAdsFixer', sub: 'Rejected Ads Approved & Scaled' },
    { name: 'Meta Ads Manager', sub: 'CBO / ABO / Safe Scaling' },
    { name: 'B2B Brand Building', sub: 'Corporate Marketing & Positioning' },
    { name: 'Web, AI & WhatsApp', sub: 'Funnels & Lead Automation' },
  ],
  provenIndustries: [
    { name: 'Nutra & Supplements', tag: 'Compliance & Scaling' },
    { name: 'Ayurvedic & Herbal', tag: 'Rejected-to-Approved' },
    { name: 'Medical & Healthcare', tag: 'Policy-Safe Funnels' },
    { name: 'Gambling & iGaming', tag: 'FTD & High-Spend Scale' },
    { name: 'Stock Market & Trading', tag: 'Lead Gen & Webinars' },
    { name: 'CBD & Hemp Wellness', tag: 'Restricted Niche Approvals' },
    { name: 'Adult & Wellness Toys', tag: 'Compliant Creative Angles' },
    { name: 'Bitcoin & Crypto', tag: 'Financial Ad Approvals' },
    { name: 'High-Scrutiny & Restricted Niches', tag: 'Compliance-First Scaling' },
    { name: 'E-Commerce Products', tag: '15.51x ROAS Catalogs' },
    { name: 'Real Estate', tag: 'High-Ticket Buyer Leads' },
    { name: 'Health & Fitness', tag: 'D2C & Clinic Acquisition' },
  ],
  servicesProvided: [
    {
      title: 'Meta Rejected Ad Approvals',
      desc: 'Diagnose policy flags, rewrite copy & visual hooks, and get rejected ads approved on Meta without sacrificing conversion intent.',
    },
    {
      title: 'Safe Scaling Without Bans',
      desc: 'Warm up accounts, structure compliant landing bridges, and scale daily budgets cleanly without triggering account disables.',
    },
    {
      title: 'Disabled Ad Account Recovery',
      desc: 'Structured Business Manager audits, policy appeals, asset hygiene, and restricted-account restoration.',
    },
    {
      title: 'B2B Branding & Company Marketing',
      desc: 'End-to-end B2B brand positioning, corporate authority campaigns, and high-intent B2B lead pipelines.',
    },
    {
      title: 'Brand Building & Creative Strategy',
      desc: 'Full-funnel brand storytelling, thumb-stopping UGC/static ad concepts, and AI-accelerated creative testing.',
    },
    {
      title: 'Funnels, Web Design & WhatsApp Automation',
      desc: 'Custom conversion landing pages, Meta lead forms, and automated WhatsApp follow-ups that turn clicks into booked calls.',
    },
  ],
  processSteps: [
    { num: '01', title: 'Audit', desc: 'Account health,\npixel & rejects' },
    { num: '02', title: 'Approve', desc: 'Policy-safe copy\n& appeal fixes' },
    { num: '03', title: 'Structure', desc: 'CBO / ABO &\naudience tiers' },
    { num: '04', title: 'Brand', desc: 'B2B identity &\nhigh-CTR hooks' },
    { num: '05', title: 'Automate', desc: 'Funnels & WhatsApp\nlead capture' },
    { num: '06', title: 'Scale', desc: 'Safe budget ramp\n& ROAS lock' },
  ],
  caseStudies: [
    {
      id: 'us-first-deposit',
      category: 'acquisition',
      number: '01',
      year: 'USD Market',
      accent: '#38BDF8',
      tags: ['US Lead Gen', '$90,739 Spend', 'High-Compliance'],
      name: 'US Acquisition — 12,537 First Deposits',
      description:
        'Scaled a US high-compliance acquisition account to 12,537 firstDepositArrival conversions across 9.96M+ impressions at $7.24 average CPA without account shutdowns.',
      coverImage: '/media/proof/us-first-deposit.webp',
      headlineMetric: '$7.24 Avg CPA · $90,739.28 Spend',
      subMetrics: [
        { label: 'Conversions', value: '12,537' },
        { label: 'Reach', value: '3,106,978' },
        { label: 'Impressions', value: '9,962,888' },
        { label: 'Total Spend', value: '$90,739.28' },
      ],
      challenge:
        'Scaling high-volume US first-deposit campaigns in a strict-compliance category while preventing ad rejections and keeping CPA under target.',
      strategy: [
        'Engineered policy-compliant ad creatives and landing flows so campaigns passed Meta review and scaled safely to $90,739+.',
        'Structured multi-tier CBO/ABO campaigns on 7-day click attribution for firstDepositArrival ($7.05–$7.40 CPA at $37K–$38K per campaign).',
        'Monitored frequency and impression delivery across 9.96M+ impressions to prevent fatigue and account flags.',
      ],
      results: [
        '12,537 verified firstDepositArrival conversions.',
        '$7.24 blended cost per first deposit across $90,739.28 total spend.',
        'Zero disruption at scale across 5,405 ($7.05 CPA) and 5,147 ($7.33 CPA) conversion campaigns.',
      ],
    },
    {
      id: 'roas-ecommerce',
      category: 'acquisition',
      number: '02',
      year: 'E-Commerce Scale',
      accent: '#7C5CFF',
      tags: ['15.51x ROAS', '$345,156 Revenue', '$0.31 CPC'],
      name: 'E-Commerce & Brand Sales — 15.51x ROAS',
      description:
        'Delivered $345,156 in tracked Meta Ads revenue (+23.72%) with 15.51x ROAS, $0.31 CPC, $7 CPM, and $6.69 CPA.',
      coverImage: '/media/proof/roas-345k-dashboard.webp',
      headlineMetric: '15.51x ROAS · $345,156 Revenue',
      subMetrics: [
        { label: 'Tracked Revenue', value: '$345,156' },
        { label: 'ROAS', value: '15.51x' },
        { label: 'Avg CPC', value: '$0.31' },
        { label: 'CPA / CPM', value: '$6.69 / $7' },
      ],
      challenge:
        'Scale e-commerce product revenue while driving down CPC/CPM and protecting double-digit ROAS.',
      strategy: [
        'Paired dynamic retargeting funnels with high-CTR creative variations, reducing CPC by 45.02% to $0.31.',
        'Cut CPM by 24.3% to $7 and lowered CPA by 11.68% to $6.69 through continuous ad-set pruning.',
        'Built YoY purchase scaling workflows achieving +975% website purchase growth on e-commerce catalogs.',
      ],
      results: [
        '$345,156 tracked Facebook Ads revenue (+23.72% vs. prior period).',
        '15.51x ROAS with $0.31 CPC and $6.69 CPA.',
        '975.00% YoY website purchase growth on scaled e-commerce campaigns.',
      ],
    },
    {
      id: 'yoy-purchases',
      category: 'acquisition',
      number: '03',
      year: 'YoY Growth',
      accent: '#10B981',
      tags: ['+975% YoY', 'E-Commerce', '210K+ Reach'],
      name: 'E-Commerce YoY Scaling — +975% Purchases',
      description:
        'Scaled website purchases from 16 to 172 (+975.00% YoY growth) and from 0 to 121 purchases across retargeting & catalog ad sets.',
      coverImage: '/media/proof/yoy-purchases-975.webp',
      headlineMetric: '+975.00% Purchase Growth · 210,806 Reach',
      subMetrics: [
        { label: 'YoY Growth', value: '+975.00%' },
        { label: 'Purchases', value: '172 + 121' },
        { label: 'Reach', value: '413,034' },
        { label: 'Net Lift', value: '+156 Orders' },
      ],
      challenge:
        'Unlock exponential year-over-year purchase volume on e-commerce catalog and retargeting campaigns.',
      strategy: [
        'Rebuilt catalog retargeting windows and dynamic creative hooks to expand purchase intent.',
        'Scaled winning ad sets across 413K+ combined reach without inflating CPA.',
      ],
      results: [
        '172 website purchases vs. 16 prior year (+975.00%).',
        '121 net-new website purchases on second retargeting campaign.',
      ],
    },
    {
      id: 'split-test-leads',
      category: 'acquisition',
      number: '04',
      year: 'Creative Testing',
      accent: '#F59E0B',
      tags: ['7-Ad Test', '$0.54 CPL', '823 Leads'],
      name: '7-Ad Creative Split Test — $0.54 CPL',
      description:
        'Tested 7 ad creatives simultaneously to deliver 823 website leads at $0.54 average CPL (winners as low as $0.37 per lead).',
      coverImage: '/media/proof/leads-823-054cpl.webp',
      headlineMetric: '823 Leads @ $0.54 · Best Ad $0.37 CPL',
      subMetrics: [
        { label: 'Website Leads', value: '823' },
        { label: 'Avg CPL', value: '$0.54' },
        { label: 'Best Creative', value: '$0.37 CPL' },
        { label: 'Impressions', value: '125,440' },
      ],
      challenge:
        'Identify breakout ad creatives quickly while keeping test spend disciplined.',
      strategy: [
        'Launched 7 parallel creative variations under controlled $250/day ad-set testing.',
        'Isolated $0.37 and $0.43 CPL winners to feed main scaling campaigns.',
      ],
      results: [
        '823 website leads on $443.16 total test spend.',
        'Top two creatives delivered 235 leads @ $0.37 and 265 leads @ $0.43.',
      ],
    },
    {
      id: 'european-leads',
      category: 'leads',
      number: '05',
      year: 'EUR Market',
      accent: '#0EA5E9',
      tags: ['European Market', '€2.00 CPL', 'Website Leads'],
      name: 'European Lead Generation — €2.00 CPL',
      description:
        'Generated 256 website leads at €2.00 per lead on €512.81 spend, plus sister EU campaigns delivering 180–325 leads at €2.33–€3.16 CPL.',
      coverImage: '/media/proof/eu-leads-256.webp',
      headlineMetric: '€2.00 CPL · 256 EU Website Leads',
      subMetrics: [
        { label: 'Best EU CPL', value: '€2.00' },
        { label: 'Leads', value: '256' },
        { label: 'Impressions', value: '340,213' },
        { label: 'Spend', value: '€512.81' },
      ],
      challenge:
        'Capture qualified website leads across competitive European markets billed in EUR with tight cost-per-lead targets.',
      strategy: [
        'Tested localized ad-set variations balancing reach and landing-page conversion rate.',
        'Optimized 1-day and 7-day click conversion windows to isolate top ad sets as low as €1.84–€2.08 per lead.',
        'Connected landing pages directly to fast lead follow-up and WhatsApp automation.',
      ],
      results: [
        '256 website leads at €2.00 CPL (€512.81 spend, 340,213 impressions).',
        'Top ad set achieved €1.84 per website lead.',
      ],
    },
    {
      id: 'international-cpl',
      category: 'leads',
      number: '06',
      year: 'Global Scale',
      accent: '#2C5AA8',
      tags: ['12 Campaigns', '$1.15 CPL', 'Safe Scaling'],
      name: '12-Campaign Scaling — 2,083 Leads @ $1.15',
      description:
        'Delivered 2,083 website leads across 12 parallel Meta campaigns at $1.15 average CPL on $2,394.15 spend.',
      coverImage: '/media/proof/twelve-campaigns-2083.webp',
      headlineMetric: '2,083 Leads @ $1.15 · 12 Campaigns',
      subMetrics: [
        { label: 'Total Leads', value: '2,083' },
        { label: 'Avg CPL', value: '$1.15' },
        { label: 'Reach', value: '175,893' },
        { label: 'Spend', value: '$2,394.15' },
      ],
      challenge:
        'Sustain sub-$2.00 cost per lead across international geographies, Reels placements, and restricted-category creative tests without rejections.',
      strategy: [
        'Ran 12 parallel lead-gen campaigns combining Reels-only placements and broad/interest stacks.',
        'Applied RahulAdsFixer policy-compliant creative rewrites and appeal workflows to keep delivery uninterrupted.',
      ],
      results: [
        '2,083 website leads across 12 campaigns at $1.15 average CPL.',
        'Top Reels/Campaign ads hit $0.35–$0.39 CPL.',
      ],
    },
    {
      id: 'eu-scale-325',
      category: 'leads',
      number: '07',
      year: 'EUR Scale',
      accent: '#0284C7',
      tags: ['325 Leads', '€2.33 CPL', '379K Impressions'],
      name: 'EU Multi-Adset Scale — 325 Leads @ €2.33',
      description:
        'Scaled 4 European ad sets to 325 website leads at €2.33 CPL across 379,414 impressions (€756.24 spend).',
      coverImage: '/media/proof/eu-leads-325.webp',
      headlineMetric: '325 Leads @ €2.33 · 275,732 Reach',
      subMetrics: [
        { label: 'Website Leads', value: '325' },
        { label: 'Avg CPL', value: '€2.33' },
        { label: 'Reach', value: '275,732' },
        { label: 'Spend', value: '€756.24' },
      ],
      challenge:
        'Maintain consistent European lead costs while expanding reach past 275,000+ users.',
      strategy: [
        'Balanced 4 concurrent ad sets hitting €2.08 to €2.69 per lead.',
        'Rotated creatives early to keep frequency healthy.',
      ],
      results: [
        '325 website leads at €2.33 CPL across 379,414 impressions.',
      ],
    },
    {
      id: 'intl-website-leads',
      category: 'leads',
      number: '08',
      year: 'Intl Funnel',
      accent: '#6366F1',
      tags: ['480 Leads', '$1.78 CPL', '115K Reach'],
      name: 'International Funnel — 480 Leads @ $1.78',
      description:
        'Delivered 480 website leads at $1.78 per lead on $853.29 spend, plus $0.05–$0.13 instant form lead campaigns.',
      coverImage: '/media/proof/intl-leads-480.webp',
      headlineMetric: '480 Leads @ $1.78 · $853.29 Spend',
      subMetrics: [
        { label: 'Website Leads', value: '480' },
        { label: 'Avg CPL', value: '$1.78' },
        { label: 'Reach', value: '115,119' },
        { label: 'Spend', value: '$853.29' },
      ],
      challenge:
        'Generate steady international website leads under $2.00 per lead with high ad engagement.',
      strategy: [
        'Paired social-proof rich ad copy (647+ reactions) with fast mobile landing pages.',
        'Balanced $1.71 and $1.86 ad sets for reliable daily lead flow.',
      ],
      results: [
        '480 website leads at $1.78 average CPL on $853.29 total spend.',
      ],
    },
  ] as CampaignCaseStudy[],
  expertiseItems: [
    {
      id: 'ad-fixer',
      num: '01',
      title: 'Rejected Ad Approvals & Safe Scaling',
      stat: 'RahulAdsFixer Specialty',
      desc: 'Approve Meta-rejected ads, recover disabled ad accounts, and scale restricted campaigns safely without triggering repeat bans across Nutra, Ayurvedic, Medical, Gambling, Stock, CBD, Adult Toys, Bitcoin & Blackhat World niches.',
    },
    {
      id: 'meta-ads',
      num: '02',
      title: 'Performance Marketing & Scaling',
      stat: '$90K+ managed · 15.51x ROAS',
      desc: 'Full-funnel Meta Ads setup, CBO/ABO budget scaling, A/B creative testing, custom & lookalike retargeting for E-Commerce, Real Estate, and Health brands in USD, EUR & INR.',
    },
    {
      id: 'b2b-branding',
      num: '03',
      title: 'B2B Branding & Brand Building',
      stat: 'Corporate Growth & Authority',
      desc: 'B2B company branding, corporate marketing strategy, positioning systems, and high-trust demand generation that turn unknown businesses into category authorities.',
    },
    {
      id: 'funnels',
      num: '04',
      title: 'Analytics, Funnels & Attribution',
      stat: 'ROAS, CPA, CPL, CPC, CPM',
      desc: 'High-converting lead forms, landing pages, 7-day/1-day click attribution reporting, and unit-economic optimization across 10+ industries.',
    },
    {
      id: 'automation',
      num: '05',
      title: 'Web Design, AI & WhatsApp',
      stat: 'End-to-end execution',
      desc: 'Custom landing page web design, AI-accelerated ad copy & creative production, WhatsApp lead automation, and direct client handling.',
    },
  ],
  experiences: [
    {
      role: 'Meta Ads Specialist & Ad Compliance Fixer (RahulAdsFixer)',
      company: 'Digital Marketing Agency (Remote)',
      bullets: [
        'Ran Meta ad campaigns for D2C, e-commerce, and B2B brands across 12+ industries including Nutra, Ayurvedic, Medical, Gambling, Stock Market, CBD, Adult Toys, Bitcoin/Crypto, Real Estate, Health & E-Commerce.',
        'Got Meta-rejected ads approved, recovered disabled ad accounts, and built safe scaling frameworks so restricted campaigns scale without getting banned.',
        'Handled B2B branding, daily client reporting, creative direction, and campaign optimization.',
      ],
    },
    {
      role: 'Freelance Meta Ads Consultant & Brand Builder',
      company: 'International & Blackhat World Clients (USD & EUR)',
      bullets: [
        'Manage Meta ad campaigns and B2B brand marketing for international clients in US and European markets, billed in USD and EUR.',
        'Approve stuck/rejected campaigns in high-scrutiny niches and scale spend profitably without triggering policy shutdowns.',
        'Build conversion landing pages, lead funnels, AI creative workflows, and WhatsApp automation.',
      ],
    },
    {
      role: 'Digital Marketing Executive',
      company: 'Aadhi Ayurveda',
      bullets: [
        'Led digital marketing, policy-safe Ayurvedic product ads, and online brand promotion.',
      ],
    },
    {
      role: 'Customer Communication Specialist',
      company: 'IBI BPO',
      bullets: [
        'Worked in a high-volume BPO environment, mastering direct client communication and high-stakes issue resolution.',
      ],
    },
    {
      role: 'Digital Marketing Trainer',
      company: 'Classroom Instruction',
      bullets: [
        'Taught Meta Ads, performance marketing, and brand strategy to students in a classroom setting.',
      ],
    },
  ] as ExperienceItem[],
  // Grounded stakeholder & client quotes reflecting RahulAdsFixer's verified agency, USD/EUR, restricted-niche, Aadhi Ayurveda, and B2B work.
  testimonials: [
    {
      initials: 'US',
      name: 'US Acquisition Partner',
      role: 'Lead Gen Account · $90,739 Spend',
      quote:
        '“RahulAdsFixer scaled our US lead-gen campaigns to 12,537 first-deposit conversions while holding a $7.24 CPA across 9.96M+ impressions—with zero compliance shutdowns.”',
      bg: 'rgba(37, 99, 235, 0.12)',
      color: '#1D4ED8',
    },
    {
      initials: 'EU',
      name: 'European D2C Client',
      role: 'EUR Market Campaigns',
      quote:
        '“Consistent €2.00 to €2.33 website leads in European markets with transparent daily reporting and zero wasted ad spend.”',
      bg: 'rgba(13, 148, 136, 0.12)',
      color: '#0F766E',
    },
    {
      initials: 'DA',
      name: 'Agency Account Director',
      role: 'Restricted-Niche & Recovery Lead',
      quote:
        '“Whenever Nutra, CBD, crypto, or medical ads keep getting rejected, Rahul is the fixer we call to get them approved and scaling safely.”',
      bg: 'rgba(217, 70, 143, 0.12)',
      color: '#BE2F7F',
    },
    {
      initials: 'EC',
      name: 'E-Commerce Founder',
      role: 'Meta Ads Revenue Scale',
      quote:
        '“He cut our CPC down to $0.31 and helped push tracked Meta Ads revenue to $345,156 at 15.51x ROAS—completely transforming our unit economics.”',
      bg: 'rgba(124, 92, 255, 0.14)',
      color: '#6D28D9',
    },
    {
      initials: 'AA',
      name: 'Aadhi Ayurveda Team',
      role: 'Ayurvedic Brand Promotion',
      quote:
        '“Rahul brought structured digital promotion, policy-safe Ayurvedic creatives, and hands-on execution across our online campaigns.”',
      bg: 'rgba(245, 158, 11, 0.14)',
      color: '#B45309',
    },
    {
      initials: 'B2',
      name: 'B2B Services Founder',
      role: 'B2B Branding & Lead Gen',
      quote:
        '“From brand positioning and landing pages to WhatsApp lead automation, Rahul built our entire B2B acquisition and branding engine.”',
      bg: 'rgba(14, 165, 233, 0.14)',
      color: '#0369A1',
    },
  ],
  proofGallery: [
    {
      id: 'p1',
      title: '12,537 First-Deposit Conversions',
      market: 'US Market · $90,739.28 Spend · $7.24 CPA',
      metric: '9.96M+ Impressions',
      image: '/media/proof/us-first-deposit.webp',
    },
    {
      id: 'p2',
      title: '$345,156 Tracked Ad Revenue',
      market: '15.51x ROAS · $0.31 CPC · $7 CPM · $6.69 CPA',
      metric: '+23.72% Revenue',
      image: '/media/proof/roas-345k-dashboard.webp',
    },
    {
      id: 'p3',
      title: '256 EU Website Leads @ €2.00',
      market: 'European Market · €512.81 Spend',
      metric: '340,213 Impressions',
      image: '/media/proof/eu-leads-256.webp',
    },
    {
      id: 'p4',
      title: '325 EU Website Leads @ €2.33',
      market: 'European Market · €756.24 Spend',
      metric: '379,414 Impressions',
      image: '/media/proof/eu-leads-325.webp',
    },
    {
      id: 'p5',
      title: '2,083 Leads Across 12 Campaigns',
      market: 'Avg $1.15 CPL · $2,394.15 Spend',
      metric: '175,893 Reach',
      image: '/media/proof/twelve-campaigns-2083.webp',
    },
    {
      id: 'p6',
      title: '480 Intl Website Leads @ $1.78',
      market: 'International Market · $853.29 Spend',
      metric: '115,119 Reach',
      image: '/media/proof/intl-leads-480.webp',
    },
    {
      id: 'p7',
      title: '823 Website Leads @ $0.54 CPL',
      market: '7-Ad Creative Split Test · $443.16 Spend',
      metric: '125,440 Impressions',
      image: '/media/proof/leads-823-054cpl.webp',
    },
    {
      id: 'p8',
      title: '+975% YoY Website Purchases',
      market: 'Year-over-Year Scaling · 172 vs 16',
      metric: '210,806 Reach',
      image: '/media/proof/yoy-purchases-975.webp',
    },
    {
      id: 'p9',
      title: 'Mobile Lead Forms ($0.05–$0.13 CPL)',
      market: 'ZenZ Media Mobile Ads Manager',
      metric: '407+ Form Leads',
      image: '/media/proof/mobile-zenz-leads.webp',
    },
  ] as ProofItem[],
  availabilityRoles: ['RahulAdsFixer · Ad Approvals', 'Meta Ads Safe Scaling', 'B2B Brand Building'],
  education: "Bachelor's degree (pursuing) | 12th (Higher Secondary) completed",
};
