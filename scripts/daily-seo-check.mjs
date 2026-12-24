import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const stateDir = path.join(rootDir, '.agents', 'seo');
const stateFile = path.join(stateDir, 'daily-loop-state.json');

const SITE_URL = 'https://rahuladsfixer.online';

const FOCUS_QUEUE = [
  {
    cluster: 'Brand & Person (#1)',
    keyword: 'Rahul Mishra Meta Ads specialist',
    targetUrl: '/',
    action: 'Tighten H1/About bio parity across site + LinkedIn/GitHub/YouTube profiles.',
  },
  {
    cluster: 'Disabled Ad Account Recovery',
    keyword: 'disabled Meta ad account recovery India',
    targetUrl: '/services/disabled-ad-account-recovery',
    action: 'Refresh appeal steps & add a dated case metric or policy FAQ update.',
  },
  {
    cluster: 'Rejected Ad Approvals',
    keyword: 'rejected Meta ads approval fix',
    targetUrl: '/services/meta-rejected-ad-approval',
    action: 'Review personal-attribute examples & link to /tools/meta-ad-policy-checker.',
  },
  {
    cluster: 'Lead Generation Service',
    keyword: 'Lead Generation Meta Ads service India ₹16000',
    targetUrl: '/services/sales-leads',
    action: 'Verify 50/50 split pricing parity with /pricing.md & /llms.txt.',
  },
  {
    cluster: 'Sales Generation Service',
    keyword: 'Sales Generation Meta Ads & Server CAPI ₹21000',
    targetUrl: '/services/sales-generation-services',
    action: 'Check Razorpay/Shopify webhook copy & internal links to /services/server-capi-setup.',
  },
  {
    cluster: 'Server CAPI Setup',
    keyword: 'Server-side Meta CAPI setup India EMQ 9.0+',
    targetUrl: '/services/server-capi-setup',
    action: 'Publish a short Dev.to/LinkedIn tip on event_id dedup & UPI closed-tab recovery.',
  },
  {
    cluster: 'Masterclass Course',
    keyword: 'Meta Ads course in Hindi and English ₹999',
    targetUrl: '/courses',
    action: 'Audit 10-module curriculum & publish a short Hindi/English YouTube teardown.',
  },
  {
    cluster: 'Ayurvedic & Nutra Ads',
    keyword: 'Ayurvedic & Nutra Meta Ads compliance India',
    targetUrl: '/industries/ayurvedic-meta-ads',
    action: 'Check policy triggers & cross-link to /industries/nutra-meta-ads.',
  },
  {
    cluster: 'Digital E-Books Ads',
    keyword: 'Digital E-Books Meta Ads Razorpay CAPI',
    targetUrl: '/industries/digital-ebooks-meta-ads',
    action: 'Review info-product hooks & UPI webhook attribution guidance.',
  },
  {
    cluster: 'Free Tool Backlink Magnets',
    keyword: 'free Meta ad policy risk checker tool',
    targetUrl: '/tools/meta-ad-policy-checker',
    action: 'Verify tool loads cleanly & submit/share on Product Hunt, SaaSHub, or Reddit (value-first).',
  },
];

const CORE_ASSETS = [
  '/',
  '/services',
  '/courses',
  '/services/sales-leads',
  '/services/sales-generation-services',
  '/services/server-capi-setup',
  '/services/disabled-ad-account-recovery',
  '/services/meta-rejected-ad-approval',
  '/industries/digital-ebooks-meta-ads',
  '/industries/black-hat-world-meta-ads',
  '/tools/meta-ad-policy-checker',
  '/tools/roas-scaling-calculator',
  '/favicon.ico',
  '/favicon-48x48.png',
  '/favicon-96x96.png',
  '/favicon-192x192.png',
  '/apple-touch-icon.png',
  '/site.webmanifest',
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/services.md',
  '/pricing.md',
  '/.well-known/ai-catalog.json',
];

async function checkUrl(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'manual' });
    return res.status;
  } catch (err) {
    return `ERR:${err.message}`;
  }
}

async function run() {
  const today = new Date().toISOString().slice(0, 10);
  fs.mkdirSync(stateDir, { recursive: true });

  let state = { lastRun: null, cursor: 0, history: [] };
  if (fs.existsSync(stateFile)) {
    try {
      state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    } catch {
      // reset corrupted state gracefully
    }
  }

  const pick = FOCUS_QUEUE[state.cursor % FOCUS_QUEUE.length];
  console.log(`\n=== RahulAdsFixer Daily SEO Check (${today}) ===`);
  console.log(`Today's Focus Cluster: ${pick.cluster}`);
  console.log(`Primary Keyword:       ${pick.keyword}`);
  console.log(`Target URL:            ${SITE_URL}${pick.targetUrl}`);
  console.log(`Recommended Action:    ${pick.action}\n`);

  const skipLive = process.argv.includes('--offline');
  const failures = [];

  if (!skipLive) {
    console.log('Checking live HTTPS endpoints...');
    for (const rel of CORE_ASSETS) {
      const status = await checkUrl(`${SITE_URL}${rel}`);
      const ok = status === 200;
      console.log(`  [${ok ? 'OK' : 'FAIL'}] ${status} ${rel}`);
      if (!ok) failures.push({ rel, status });
    }

    const httpStatus = await checkUrl('http://rahuladsfixer.online/');
    const wwwStatus = await checkUrl('https://www.rahuladsfixer.online/');
    console.log(`\nRedirect Checks:`);
    console.log(`  http:// -> ${httpStatus} ${httpStatus === 301 || httpStatus === 308 ? '(OK)' : '(ACTION: Enable Cloudflare Always Use HTTPS)'}`);
    console.log(`  www.    -> ${wwwStatus} ${wwwStatus === 301 || wwwStatus === 308 ? '(OK)' : '(ACTION: Enable Cloudflare www -> apex 301 rule)'}`);
  } else {
    console.log('Running offline (--offline): skipping live HTTP probes.');
  }

  // Advance cursor once per calendar day
  if (state.lastRun !== today) {
    state.lastRun = today;
    state.cursor = (state.cursor + 1) % FOCUS_QUEUE.length;
    state.history = [
      { date: today, cluster: pick.cluster, keyword: pick.keyword, url: pick.targetUrl, failures: failures.length },
      ...(state.history || []).slice(0, 29),
    ];
    fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + '\n', 'utf8');
    console.log(`\nLogged daily SEO focus to .agents/seo/daily-loop-state.json`);
  } else {
    console.log(`\nAlready recorded today's SEO focus (${today}) — state cursor unchanged.`);
  }

  if (failures.length > 0) {
    console.error(`\nALERT: ${failures.length} live asset(s) returned non-200 status.`);
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
