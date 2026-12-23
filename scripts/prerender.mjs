import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function run() {
  const viteServer = await createServer({
    root: rootDir,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  const { rahulProfile } = await viteServer.ssrLoadModule('/src/data/rahulData.ts');
  const {
    SITE_URL,
    servicePlaybooks,
    industryPlaybooks,
    comparisonGuide,
    comparisonVsPage,
  } = await viteServer.ssrLoadModule('/src/data/seoPlaybooksData.ts');
  const { resolveRouteMeta } = await viteServer.ssrLoadModule('/src/utils/seoHead.ts');
  await viteServer.close();

  const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

  const routeDefs = [
    {
      path: '/',
      bodyHtml: `
        <section class="sr-only" aria-label="SEO Summary">
          <h1>Rahul Mishra (RahulAdsFixer) — Meta Ads Specialist &amp; Ad Compliance Fixer</h1>
          <p>${escapeHtml(rahulProfile.heroSummary)}</p>
          <ul>
            ${rahulProfile.aboutStats.map((s) => `<li><strong>${escapeHtml(s.value)}</strong> — ${escapeHtml(s.label)}: ${escapeHtml(s.sub)}</li>`).join('\n')}
          </ul>
          <h2>Services</h2>
          <ul>
            ${servicePlaybooks.map((s) => `<li><a href="/services/${s.slug}">${escapeHtml(s.h1)}</a></li>`).join('\n')}
          </ul>
          <h2>Industries Served</h2>
          <ul>
            ${industryPlaybooks.map((i) => `<li><a href="/industries/${i.slug}">${escapeHtml(i.h1)}</a></li>`).join('\n')}
          </ul>
          <h2>Case Studies &amp; Free Tools</h2>
          <ul>
            ${rahulProfile.caseStudies.map((c) => `<li><a href="/case-studies/${c.id}">${escapeHtml(c.name)}</a> — ${escapeHtml(c.headlineMetric)}</li>`).join('\n')}
            <li><a href="/tools/meta-ad-policy-checker">Meta Ad Copy Policy Risk Checker</a></li>
            <li><a href="/tools/roas-scaling-calculator">ROAS &amp; Safe Meta Budget Scaling Calculator</a></li>
            <li><a href="/guides/${comparisonGuide.slug}">${escapeHtml(comparisonGuide.h1)}</a></li>
            <li><a href="/compare/${comparisonVsPage.slug}">${escapeHtml(comparisonVsPage.h1)}</a></li>
          </ul>
        </section>`,
    },
    ...servicePlaybooks.map((s) => ({
      path: `/services/${s.slug}`,
      bodyHtml: `
        <main class="sr-only">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(s.eyebrow)}</span></nav>
          <h1>${escapeHtml(s.h1)}</h1>
          <p>${escapeHtml(s.heroSub)}</p>
          <h2>${escapeHtml(s.problemTitle)}</h2>
          <ul>${s.problemPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          <h2>Execution Process</h2>
          <ol>${s.solutionSteps.map((st) => `<li><strong>${escapeHtml(st.title)}:</strong> ${escapeHtml(st.detail)}</li>`).join('')}</ol>
          <h2>FAQ</h2>
          ${s.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>`,
    })),
    ...industryPlaybooks.map((ind) => ({
      path: `/industries/${ind.slug}`,
      bodyHtml: `
        <main class="sr-only">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(ind.name)}</span></nav>
          <h1>${escapeHtml(ind.h1)}</h1>
          <p>${escapeHtml(ind.heroSummary)}</p>
          <h2>Policy Triggers &amp; Safe Fixes</h2>
          <ul>${ind.policyTriggers.map((t) => `<li><strong>Trigger:</strong> ${escapeHtml(t.trigger)} — <strong>Fix:</strong> ${escapeHtml(t.safeFix)}</li>`).join('')}</ul>
          <h2>Safe Scaling Funnel Blueprint</h2>
          <ol>${ind.funnelBlueprint.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ol>
          <h2>FAQ</h2>
          ${ind.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>`,
    })),
    ...rahulProfile.caseStudies.map((cs) => ({
      path: `/case-studies/${cs.id}`,
      bodyHtml: `
        <article class="sr-only">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(cs.name)}</span></nav>
          <h1>${escapeHtml(cs.name)}</h1>
          <p>${escapeHtml(cs.description)}</p>
          <p><strong>${escapeHtml(cs.headlineMetric)}</strong></p>
          <h2>Challenge &amp; Strategy</h2>
          <p>${escapeHtml(cs.challenge)}</p>
          <ul>${cs.strategy.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
          <h2>Verified Results</h2>
          <ul>${cs.results.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
        </article>`,
    })),
    {
      path: `/guides/${comparisonGuide.slug}`,
      bodyHtml: `
        <article class="sr-only">
          <h1>${escapeHtml(comparisonGuide.h1)}</h1>
          <p>${escapeHtml(comparisonGuide.summary)}</p>
          <table>${comparisonGuide.triggerTable.map((r) => `<tr><th>${escapeHtml(r.category)}</th><td>${escapeHtml(r.flaggedPattern)}</td><td>${escapeHtml(r.compliantFix)}</td></tr>`).join('')}</table>
        </article>`,
    },
    {
      path: `/compare/${comparisonVsPage.slug}`,
      bodyHtml: `
        <article class="sr-only">
          <h1>${escapeHtml(comparisonVsPage.h1)}</h1>
          <p>${escapeHtml(comparisonVsPage.tldr)}</p>
          <table>${comparisonVsPage.rows.map((r) => `<tr><th>${escapeHtml(r.dimension)}</th><td>${escapeHtml(r.generic)}</td><td>${escapeHtml(r.fixer)}</td></tr>`).join('')}</table>
        </article>`,
    },
    {
      path: '/tools/meta-ad-policy-checker',
      bodyHtml: `
        <main class="sr-only">
          <h1>Meta Ad Copy Policy Risk Checker</h1>
          <p>Scan your Facebook and Instagram ad headlines and primary text for Meta rejection triggers across Nutra, Ayurvedic, iGaming, CBD, Crypto, Stock Market, Medical, Real Estate &amp; E-Commerce before launching.</p>
        </main>`,
    },
    {
      path: '/tools/roas-scaling-calculator',
      bodyHtml: `
        <main class="sr-only">
          <h1>ROAS &amp; Safe Meta Budget Scaling Calculator</h1>
          <p>Calculate break-even ROAS, maximum allowable CPA, and ban-safe +20% daily Meta Ads budget increases.</p>
        </main>`,
    },
  ];

  for (const r of routeDefs) {
    const meta = resolveRouteMeta(r.path);
    const jsonLdTag = `<script id="rm-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`;
    let html = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${escapeHtml(meta.description)}" />`
      )
      .replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/i,
        `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/i,
        `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/i,
        `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
      )
      .replace(
        /<meta\s+property="og:url"[\s\S]*?\/>/i,
        `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`
      )
      .replace('</head>', `${jsonLdTag}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${r.bodyHtml}</div>`);

    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    } else {
      const targetDir = path.join(distDir, r.path.replace(/^\/+/, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
    }
  }

  // Generate sitemap.xml
  const today = '2026-12-23';
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeDefs
  .map((r) => {
    const loc = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`;
    const priority = r.path === '/' ? '1.0' : r.path.startsWith('/services/') || r.path.startsWith('/tools/') ? '0.9' : '0.8';
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`Prerendered ${routeDefs.length} routes and generated sitemap.xml in dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
