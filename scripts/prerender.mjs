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

const fallbackWrapStyle =
  'max-width:960px;margin:0 auto;padding:48px 20px;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;line-height:1.6';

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
  const {
    masterclassCourse,
    servicePackages,
    specializedIndustries,
  } = await viteServer.ssrLoadModule('/src/data/growthServicesAndCoursesData.ts');
  const { resolveRouteMeta } = await viteServer.ssrLoadModule('/src/utils/seoHead.ts');
  await viteServer.close();

  const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

  const routeDefs = [
    {
      path: '/',
      markdown: `# Rahul Mishra (@RahulAdsFixer)\n\n${rahulProfile.heroSummary}\n\n## Services\n${servicePlaybooks.map((s) => `- [${s.h1}](${SITE_URL}/services/${s.slug})`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>Rahul Mishra (RahulAdsFixer) — Meta Ads Specialist &amp; Ad Compliance Fixer</h1>
          <p>${escapeHtml(rahulProfile.heroSummary)}</p>
          <ul>
            ${rahulProfile.aboutStats.map((s) => `<li><strong>${escapeHtml(s.value)}</strong> — ${escapeHtml(s.label)}: ${escapeHtml(s.sub)}</li>`).join('\n')}
          </ul>
          <h2>Services</h2>
          <ul>
            ${servicePlaybooks.map((s) => `<li><a href="/services/${s.slug}" style="color:#38bdf8">${escapeHtml(s.h1)}</a></li>`).join('\n')}
          </ul>
          <h2>Industries Served</h2>
          <ul>
            ${industryPlaybooks.map((i) => `<li><a href="/industries/${i.slug}" style="color:#38bdf8">${escapeHtml(i.h1)}</a></li>`).join('\n')}
          </ul>
          <h2>Case Studies &amp; Free Tools</h2>
          <ul>
            ${rahulProfile.caseStudies.map((c) => `<li><a href="/case-studies/${c.id}" style="color:#38bdf8">${escapeHtml(c.name)}</a> — ${escapeHtml(c.headlineMetric)}</li>`).join('\n')}
            <li><a href="/tools/meta-ad-policy-checker" style="color:#38bdf8">Meta Ad Copy Policy Risk Checker</a></li>
            <li><a href="/tools/roas-scaling-calculator" style="color:#38bdf8">ROAS &amp; Safe Meta Budget Scaling Calculator</a></li>
            <li><a href="/guides/${comparisonGuide.slug}" style="color:#38bdf8">${escapeHtml(comparisonGuide.h1)}</a></li>
            <li><a href="/compare/${comparisonVsPage.slug}" style="color:#38bdf8">${escapeHtml(comparisonVsPage.h1)}</a></li>
          </ul>
        </main>`,
    },
    {
      path: '/services',
      markdown: `# Growth Services — Lead Generation & Sales Generation\n\n${servicePackages.map((p) => `## ${p.name} (${p.priceInr} / ${p.priceUsd})\n${p.splitNote}\n\n${p.summary}\n\n${p.cardBullets.map((b) => `- ${b}`).join('\n')}`).join('\n\n')}\n\n## Specialized Industries\n${specializedIndustries.map((i) => `- **${i.name}**: ${i.description}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <span>Services</span></nav>
          <h1>Lead Generation &amp; Sales Generation Services — RahulAdsFixer</h1>
          ${servicePackages.map((p) => `<h2>${escapeHtml(p.name)} — ${escapeHtml(p.priceInr)} (${escapeHtml(p.priceUsd)})</h2><p>${escapeHtml(p.splitNote)}</p><p>${escapeHtml(p.summary)}</p><ul>${p.cardBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul><p><a href="/services/${p.slug}" style="color:#38bdf8">View ${escapeHtml(p.name)} details</a></p>`).join('')}
          <h2>All 10 Specialized Industries</h2>
          <ul>${specializedIndustries.map((i) => `<li><strong>${escapeHtml(i.name)}:</strong> ${escapeHtml(i.description)}</li>`).join('')}</ul>
        </main>`,
    },
    ...servicePackages.map((p) => ({
      path: `/services/${p.slug}`,
      markdown: `# ${p.name} (${p.priceInr} / ${p.priceUsd})\n\n${p.heroTitle}\n\n${p.summary}\n\n## Deliverables\n${p.deliverables.map((d) => `- ${d}`).join('\n')}\n\n## Workflow\n${p.workflowSteps.map((s) => `${s.step}. **${s.title}**: ${s.detail}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <a href="/services" style="color:#38bdf8">Services</a> / <span>${escapeHtml(p.name)}</span></nav>
          <h1>${escapeHtml(p.name)} — ${escapeHtml(p.priceInr)} (${escapeHtml(p.priceUsd)})</h1>
          <p>${escapeHtml(p.summary)}</p>
          <h2>Exact Deliverables</h2>
          <ul>${p.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
          <h2>Execution Blueprint</h2>
          <ol>${p.workflowSteps.map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.detail)}</li>`).join('')}</ol>
          <h2>FAQ</h2>
          ${p.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>`,
    })),
    {
      path: '/courses',
      markdown: `# ${masterclassCourse.title} (${masterclassCourse.priceInr} / ${masterclassCourse.priceUsd})\n\n${masterclassCourse.fullDescription}\n\n## Modules\n${masterclassCourse.modules.map((m) => `### Module ${m.number} (${m.duration}): ${m.title}\n${m.lessons.map((l) => `- ${l}`).join('\n')}`).join('\n\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <span>Courses</span></nav>
          <h1>${escapeHtml(masterclassCourse.title)} (${escapeHtml(masterclassCourse.priceInr)} / ${escapeHtml(masterclassCourse.priceUsd)})</h1>
          <p>${escapeHtml(masterclassCourse.fullDescription)}</p>
          <h2>10-Module Curriculum</h2>
          ${masterclassCourse.modules.map((m) => `<h3>Module ${escapeHtml(m.number)} (${escapeHtml(m.duration)}): ${escapeHtml(m.title)}</h3><ul>${m.lessons.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`).join('')}
        </main>`,
    },
    {
      path: '/courses/meta-ads-mastery-bootcamp',
      markdown: `# ${masterclassCourse.fullTitle}\n\nFee: ${masterclassCourse.priceInr} / ${masterclassCourse.priceUsd}\n\n${masterclassCourse.fullDescription}\n\n## Modules\n${masterclassCourse.modules.map((m) => `### Module ${m.number} (${m.duration}): ${m.title}\n${m.lessons.map((l) => `- ${l}`).join('\n')}`).join('\n\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <a href="/courses" style="color:#38bdf8">Courses</a> / <span>Full Syllabus</span></nav>
          <h1>${escapeHtml(masterclassCourse.fullTitle)}</h1>
          <p>${escapeHtml(masterclassCourse.fullDescription)}</p>
          ${masterclassCourse.modules.map((m) => `<h3>Module ${escapeHtml(m.number)} (${escapeHtml(m.duration)}): ${escapeHtml(m.title)}</h3><ul>${m.lessons.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`).join('')}
        </main>`,
    },
    ...servicePlaybooks.map((s) => ({
      path: `/services/${s.slug}`,
      markdown: `# ${s.h1}\n\n${s.heroSub}\n\n## ${s.problemTitle}\n${s.problemPoints.map((p) => `- ${p}`).join('\n')}\n\n## Execution Steps\n${s.solutionSteps.map((st) => `${st.step}. **${st.title}**: ${st.detail}`).join('\n')}\n\n## Deliverables\n${s.deliverables.map((d) => `- ${d}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <span>${escapeHtml(s.eyebrow)}</span></nav>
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
      markdown: `# ${ind.h1}\n\n${ind.heroSummary}\n\n## Policy Triggers & Fixes\n${ind.policyTriggers.map((t) => `- Trigger: ${t.trigger}\n  Fix: ${t.safeFix}`).join('\n')}\n\n## Safe Scaling Funnel\n${ind.funnelBlueprint.map((b, idx) => `${idx + 1}. ${b}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <span>${escapeHtml(ind.name)}</span></nav>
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
      markdown: `# ${cs.name}\n\n${cs.description}\n\n**${cs.headlineMetric}**\n\n## Challenge\n${cs.challenge}\n\n## Strategy\n${cs.strategy.map((s) => `- ${s}`).join('\n')}\n\n## Verified Results\n${cs.results.map((r) => `- ${r}`).join('\n')}\n`,
      bodyHtml: `
        <article style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="color:#38bdf8">Home</a> / <span>${escapeHtml(cs.name)}</span></nav>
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
      markdown: `# ${comparisonGuide.h1}\n\nUpdated: ${comparisonGuide.updatedDate}\n\n${comparisonGuide.summary}\n\n${comparisonGuide.triggerTable.map((r) => `- **${r.category}**: Flagged: ${r.flaggedPattern} | Fix: ${r.compliantFix}`).join('\n')}\n`,
      bodyHtml: `
        <article style="${fallbackWrapStyle}">
          <h1>${escapeHtml(comparisonGuide.h1)}</h1>
          <p>${escapeHtml(comparisonGuide.summary)}</p>
          <table>${comparisonGuide.triggerTable.map((r) => `<tr><th>${escapeHtml(r.category)}</th><td>${escapeHtml(r.flaggedPattern)}</td><td>${escapeHtml(r.compliantFix)}</td></tr>`).join('')}</table>
        </article>`,
    },
    {
      path: `/compare/${comparisonVsPage.slug}`,
      markdown: `# ${comparisonVsPage.h1}\n\n${comparisonVsPage.tldr}\n\n${comparisonVsPage.rows.map((r) => `- **${r.dimension}**: Generic: ${r.generic} vs RahulAdsFixer: ${r.fixer}`).join('\n')}\n`,
      bodyHtml: `
        <article style="${fallbackWrapStyle}">
          <h1>${escapeHtml(comparisonVsPage.h1)}</h1>
          <p>${escapeHtml(comparisonVsPage.tldr)}</p>
          <table>${comparisonVsPage.rows.map((r) => `<tr><th>${escapeHtml(r.dimension)}</th><td>${escapeHtml(r.generic)}</td><td>${escapeHtml(r.fixer)}</td></tr>`).join('')}</table>
        </article>`,
    },
    {
      path: '/tools/meta-ad-policy-checker',
      markdown: `# Meta Ad Copy Policy Risk Checker\n\nPre-flight compliance scanner at ${SITE_URL}/tools/meta-ad-policy-checker.\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>Meta Ad Copy Policy Risk Checker</h1>
          <p>Scan your Facebook and Instagram ad headlines and primary text for Meta rejection triggers across Nutra, Ayurvedic, iGaming, CBD, Crypto, Stock Market, Medical, Real Estate &amp; E-Commerce before launching.</p>
        </main>`,
    },
    {
      path: '/tools/roas-scaling-calculator',
      markdown: `# ROAS & Safe Meta Budget Scaling Calculator\n\nUnit-economic calculator at ${SITE_URL}/tools/roas-scaling-calculator.\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>ROAS &amp; Safe Meta Budget Scaling Calculator</h1>
          <p>Calculate break-even ROAS, maximum allowable CPA, and ban-safe +20% daily Meta Ads budget increases.</p>
        </main>`,
    },
  ];

  for (const r of routeDefs) {
    const meta = resolveRouteMeta(r.path);
    const mdHref = r.path === '/' ? '/services.md' : `${r.path}.md`;
    const jsonLdTag = `<script id="rm-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`;
    const mdLinkTag = `<link rel="alternate" type="text/markdown" href="${mdHref}" />`;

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
      .replace('</head>', `  ${mdLinkTag}\n  ${jsonLdTag}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${r.bodyHtml}</div>`);

    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    } else {
      const cleanRel = r.path.replace(/^\/+/, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');

      // Also emit clean Markdown mirror at dist/<route>.md
      if (r.markdown) {
        fs.mkdirSync(path.dirname(path.join(distDir, `${cleanRel}.md`)), { recursive: true });
        fs.writeFileSync(path.join(distDir, `${cleanRel}.md`), r.markdown, 'utf8');
      }
    }
  }

  // Real 404.html for not_found_handling: "404-page" (AR-READ-02)
  const html404 = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>404 Page Not Found | RahulAdsFixer</title>
  </head>
  <body style="background:#050810;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;padding:64px 20px;text-align:center;">
    <main style="max-width:560px;margin:0 auto;">
      <h1 style="font-size:48px;margin:0;color:#38bdf8;">404</h1>
      <p style="margin:12px 0 24px;color:#cbd5e1;">That page does not exist on RahulAdsFixer.</p>
      <p><a href="/" style="color:#38bdf8;font-weight:700;">← Back to Home</a> · <a href="/tools/meta-ad-policy-checker" style="color:#38bdf8;">Free Ad Policy Checker</a></p>
    </main>
  </body>
</html>
`;
  fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf8');

  const today = '2026-12-24';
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
  console.log(`Prerendered ${routeDefs.length} routes + 404.html + markdown mirrors + sitemap.xml in dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
