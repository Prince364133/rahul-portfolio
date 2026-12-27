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

const wrapStyle =
  'max-width:1040px;margin:0 auto;padding:48px 20px;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;line-height:1.65';
const linkStyle = 'color:#38bdf8;text-decoration:none';

const sharedHeader = `
<header style="border-bottom:1px solid rgba(186,230,255,0.14);padding:16px 20px;background:#070b16">
  <nav aria-label="Primary navigation" style="max-width:1040px;margin:0 auto;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;font-family:Inter,system-ui,sans-serif;font-size:14px">
    <a href="/" style="color:#fff;font-weight:800;text-decoration:none">Rahul Mishra (@RahulAdsFixer)</a>
    <div style="display:flex;flex-wrap:wrap;gap:14px">
      <a href="/" style="${linkStyle}">Home</a>
      <a href="/services" style="${linkStyle}">Services</a>
      <a href="/courses" style="${linkStyle}">Courses (₹799)</a>
      <a href="/tools/meta-ad-policy-checker" style="${linkStyle}">Ad Policy Checker</a>
      <a href="/tools/roas-scaling-calculator" style="${linkStyle}">ROAS Calculator</a>
    </div>
  </nav>
</header>`;

const sharedFooter = `
<footer style="border-top:1px solid rgba(186,230,255,0.14);padding:32px 20px;background:#050810;color:#cbd5e1;font-family:Inter,system-ui,sans-serif;font-size:14px">
  <div style="max-width:1040px;margin:0 auto">
    <p><strong>Rahul Mishra (@RahulAdsFixer)</strong> — Meta Ads Specialist, Disabled Ad Account Recovery &amp; Server-Side CAPI Performance Marketer.</p>
    <p>WhatsApp: <a href="https://wa.me/919540136589" style="${linkStyle}">+91 9540 136 589</a> · Email: <a href="mailto:rahulmishra9540136589@gmail.com" style="${linkStyle}">rahulmishra9540136589@gmail.com</a></p>
    <p><a href="/llms.txt" style="${linkStyle}">llms.txt</a> · <a href="/llms-full.txt" style="${linkStyle}">llms-full.txt</a> · <a href="/services.md" style="${linkStyle}">services.md</a> · <a href="/pricing.md" style="${linkStyle}">pricing.md</a> · <a href="/sitemap.xml" style="${linkStyle}">sitemap.xml</a></p>
  </div>
</footer>`;

function replaceOrInjectMeta(html, attrName, attrVal, content) {
  const esc = escapeHtml(content);
  const re = new RegExp(`<meta\\s+${attrName}="${attrVal}"[\\s\\S]*?\\/>`, 'i');
  const tag = `<meta ${attrName}="${attrVal}" content="${esc}" />`;
  if (re.test(html)) {
    return html.replace(re, tag);
  }
  return html.replace('</head>', `  ${tag}\n  </head>`);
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
  const {
    masterclassCourse,
    servicePackages,
    specializedIndustries,
    servicesClientTestimonials,
  } = await viteServer.ssrLoadModule('/src/data/growthServicesAndCoursesData.ts');
  const { seoArticles } = await viteServer.ssrLoadModule('/src/data/seoArticlesData.ts');
  const { resolveRouteMeta } = await viteServer.ssrLoadModule('/src/utils/seoHead.ts');
  await viteServer.close();

  const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const today = new Date().toISOString().slice(0, 10);

  const routeDefs = [
    {
      path: '/',
      images: [
        { loc: `${SITE_URL}/media/rahul-avatar-600.jpg`, title: 'Rahul Mishra (RahulAdsFixer) — Meta Ads Specialist' },
        { loc: `${SITE_URL}/media/proof/roas-345k-dashboard.webp`, title: '$345,156 Tracked Meta Ads Revenue at 15.51x ROAS' },
        { loc: `${SITE_URL}/media/proof/us-first-deposit.webp`, title: '12,537 First-Deposit Conversions on $90,739.28 US Spend' },
      ],
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <section>
            <img src="/media/rahul-avatar-600.jpg" alt="Rahul Mishra (RahulAdsFixer) — Meta Ads Specialist" width="140" height="140" style="border-radius:9999px" />
            <h1>RahulAdsFixer — Meta Ads Management, Account Recovery, Server CAPI &amp; Regulated-Industry SEO</h1>
            <p>${escapeHtml(rahulProfile.heroSummary)}</p>
            <p><strong>RahulAdsFixer</strong> (founded by <strong>Rahul Mishra</strong>) is a commercial Meta Ads compliance, Server-Side CAPI tracking, and regulated-industry SEO consultancy serving businesses in India, the United States, the United Kingdom, and Europe across 12+ industries.</p>
            <ul>
              ${rahulProfile.aboutStats.map((s) => `<li><strong>${escapeHtml(s.value)}</strong> — ${escapeHtml(s.label)}: ${escapeHtml(s.sub)}</li>`).join('\n')}
            </ul>
          </section>
          <section>
            <h2>Growth Services — Lead Generation (₹16,000) &amp; Sales Generation (₹21,000)</h2>
            <ul>
              ${servicePackages.map((p) => `<li><a href="/services/${p.slug}" style="${linkStyle}"><strong>${escapeHtml(p.name)} (${escapeHtml(p.priceInr)} / ${escapeHtml(p.priceUsd)})</strong></a> — ${escapeHtml(p.splitNote)}. ${escapeHtml(p.summary)}</li>`).join('\n')}
            </ul>
            <p><a href="/services" style="${linkStyle}">View All Growth Services &amp; 10 Specialized Industries →</a></p>
          </section>
          <section>
            <h2>Meta Ads Course in Hindi &amp; English — ₹799 Lifetime Access</h2>
            <p><a href="/courses" style="${linkStyle}"><strong>${escapeHtml(masterclassCourse.title)}</strong></a> — ${escapeHtml(masterclassCourse.fullDescription)}</p>
            <p><a href="/courses/meta-ads-mastery-bootcamp" style="${linkStyle}">Read Full 10-Module Syllabus (6 Hours · 65 Lessons) →</a></p>
          </section>
          <section>
            <h2>Compliance &amp; Account Recovery Services</h2>
            <ul>
              ${servicePlaybooks.map((s) => `<li><a href="/services/${s.slug}" style="${linkStyle}">${escapeHtml(s.h1)}</a></li>`).join('\n')}
            </ul>
          </section>
          <section>
            <h2>Industries Served</h2>
            <ul>
              ${industryPlaybooks.map((i) => `<li><a href="/industries/${i.slug}" style="${linkStyle}">${escapeHtml(i.h1)}</a></li>`).join('\n')}
            </ul>
          </section>
          <section>
            <h2>Verified Case Studies &amp; Testimonials</h2>
            <ul>
              ${rahulProfile.caseStudies.map((c) => `<li><a href="/case-studies/${c.id}" style="${linkStyle}">${escapeHtml(c.name)}</a> — ${escapeHtml(c.headlineMetric)}</li>`).join('\n')}
            </ul>
            ${servicesClientTestimonials.slice(0, 3).map((t) => `<blockquote><p>${escapeHtml(t.quote)}</p><footer>— ${escapeHtml(t.name)}, ${escapeHtml(t.role)}</footer></blockquote>`).join('\n')}
          </section>
          <section>
            <h2>Free Meta Ads Tools &amp; Guides</h2>
            <ul>
              <li><a href="/tools/meta-ad-policy-checker" style="${linkStyle}">Meta Ad Copy Policy Risk Checker</a></li>
              <li><a href="/tools/roas-scaling-calculator" style="${linkStyle}">ROAS &amp; Safe Meta Budget Scaling Calculator</a></li>
              <li><a href="/guides/${comparisonGuide.slug}" style="${linkStyle}">${escapeHtml(comparisonGuide.h1)}</a></li>
              <li><a href="/compare/${comparisonVsPage.slug}" style="${linkStyle}">${escapeHtml(comparisonVsPage.h1)}</a></li>
            </ul>
          </section>
          <section>
            <h2>Blog, Tracking &amp; International Meta Ads Guides</h2>
            <ul>
              ${seoArticles.map((a) => `<li><a href="/blog/${a.slug}" style="${linkStyle}">${escapeHtml(a.h1)}</a></li>`).join('\n')}
            </ul>
            <p>Serving clients across <a href="/services/meta-ads-specialist-india" style="${linkStyle}">India</a>, <a href="/services/meta-ads-consultant-usa" style="${linkStyle}">United States (USA)</a>, and <a href="/services/meta-ads-consultant-uk" style="${linkStyle}">United Kingdom &amp; Europe</a> — including Razorpay, Stripe, Cashfree &amp; Shopify Server CAPI tracking, UPI closed-tab Purchase webhooks, WhatsApp lead automation, Hinglish UGC scripts, mobile CRO landing pages, edge bot filtering &amp; DPDP-aware compliance.</p>
          </section>
          <section>
            <h2>Frequently Asked Questions</h2>
            <h3>Who is Rahul Mishra?</h3>
            <p>Rahul Mishra (known online as @RahulAdsFixer) is an Indian Meta Ads Specialist, Ad Compliance Fixer, and performance marketer with 6+ of experience scaling USD, EUR, and INR campaigns across 12+ industries. Formerly a Digital Marketing Executive at Aadhi Ayurveda, he has delivered 12,537 first-deposit conversions ($90,739 spend) and $345,156 tracked revenue at 15.51x ROAS.</p>
            <h3>How do I recover a disabled Meta ad account?</h3>
            <p>Recovering a disabled Meta ad account requires Business Manager forensics before submitting any appeal: audit Account Quality, verify domains, fix billing/admin hygiene, remove violating ad sets and flagged destination URLs, submit a concise policy-focused appeal, and build backup asset architecture.</p>
          </section>
        </main>${sharedFooter}`,
    },
    {
      path: '/services',
      skipMarkdownEmit: true, // Preserve curated public/services.md
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <span>Services</span></nav>
          <h1>Lead Generation &amp; Sales Generation Meta Ads Services — Rahul Mishra (@RahulAdsFixer)</h1>
          <p>Two all-inclusive growth services with Server-Side Meta CAPI, CRO landing pages, Hinglish creative scripts, and policy compliance audits. 50% upfront · 50% after 15 days.</p>
          ${servicePackages.map((p) => `<section><h2>${escapeHtml(p.name)} — ${escapeHtml(p.priceInr)} (${escapeHtml(p.priceUsd)})</h2><p><strong>${escapeHtml(p.splitNote)}</strong></p><p>${escapeHtml(p.summary)}</p><ul>${p.cardBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul><p><a href="/services/${p.slug}" style="${linkStyle}">View ${escapeHtml(p.name)} full deliverables →</a></p></section>`).join('')}
          <section>
            <h2>All ${specializedIndustries.length} Specialized Industries We Work With</h2>
            <ul>${specializedIndustries.map((i) => `<li><strong>${escapeHtml(i.name)} (${escapeHtml(i.subtitle)}):</strong> ${escapeHtml(i.description)}</li>`).join('')}</ul>
          </section>
        </main>${sharedFooter}`,
    },
    ...servicePackages.map((p) => ({
      path: `/services/${p.slug}`,
      markdown: `# ${p.name} (${p.priceInr} / ${p.priceUsd})\n\n${p.heroTitle}\n\n${p.summary}\n\n## Deliverables\n${p.deliverables.map((d) => `- ${d}`).join('\n')}\n\n## Workflow\n${p.workflowSteps.map((s) => `${s.step}. **${s.title}**: ${s.detail}`).join('\n')}\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/services" style="${linkStyle}">Services</a> / <span>${escapeHtml(p.name)}</span></nav>
          <h1>${escapeHtml(p.name)} Meta Ads Service — ${escapeHtml(p.priceInr)} (${escapeHtml(p.priceUsd)})</h1>
          <p><strong>${escapeHtml(p.splitNote)}</strong></p>
          <p>${escapeHtml(p.summary)}</p>
          <h2>Exact Deliverables</h2>
          <ul>${p.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
          <h2>Execution Blueprint</h2>
          <ol>${p.workflowSteps.map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.detail)}</li>`).join('')}</ol>
          <h2>FAQ</h2>
          ${p.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>${sharedFooter}`,
    })),
    {
      path: '/courses',
      markdown: `# ${masterclassCourse.title} (${masterclassCourse.priceInr} / ${masterclassCourse.priceUsd})\n\n${masterclassCourse.fullDescription}\n\n## Modules\n${masterclassCourse.modules.map((m) => `### Module ${m.number} (${m.duration}): ${m.title}\n${m.lessons.map((l) => `- ${l}`).join('\n')}`).join('\n\n')}\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <span>Courses</span></nav>
          <h1>Meta Ads Course in Hindi &amp; English (₹799) — ${escapeHtml(masterclassCourse.title)}</h1>
          <p><strong>Fee: ${escapeHtml(masterclassCourse.priceInr)} / ${escapeHtml(masterclassCourse.priceUsd)} Lifetime Access</strong> · 6 Hours · 10 Modules · 65 Lessons · English &amp; Hindi.</p>
          <p>${escapeHtml(masterclassCourse.fullDescription)}</p>
          <h2>10-Module Curriculum</h2>
          ${masterclassCourse.modules.map((m) => `<h3>Module ${escapeHtml(m.number)} (${escapeHtml(m.duration)}): ${escapeHtml(m.title)}</h3><ul>${m.lessons.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`).join('')}
          <h2>FAQ</h2>
          ${masterclassCourse.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>${sharedFooter}`,
    },
    {
      path: '/courses/meta-ads-mastery-bootcamp',
      markdown: `# ${masterclassCourse.fullTitle}\n\nFee: ${masterclassCourse.priceInr} / ${masterclassCourse.priceUsd}\n\n${masterclassCourse.fullDescription}\n\n## Modules\n${masterclassCourse.modules.map((m) => `### Module ${m.number} (${m.duration}): ${m.title}\n${m.lessons.map((l) => `- ${l}`).join('\n')}`).join('\n\n')}\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/courses" style="${linkStyle}">Courses</a> / <span>Full Syllabus</span></nav>
          <h1>Facebook Ads Mastery Bootcamp India — ${escapeHtml(masterclassCourse.fullTitle)}</h1>
          <p>${escapeHtml(masterclassCourse.fullDescription)}</p>
          ${masterclassCourse.modules.map((m) => `<h3>Module ${escapeHtml(m.number)} (${escapeHtml(m.duration)}): ${escapeHtml(m.title)}</h3><ul>${m.lessons.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`).join('')}
        </main>${sharedFooter}`,
    },
    ...servicePlaybooks.map((s) => ({
      path: `/services/${s.slug}`,
      markdown: `# ${s.h1}\n\n${s.heroSub}\n\n## ${s.problemTitle}\n${s.problemPoints.map((p) => `- ${p}`).join('\n')}\n\n## Execution Steps\n${s.solutionSteps.map((st) => `${st.step}. **${st.title}**: ${st.detail}`).join('\n')}\n\n## Deliverables\n${s.deliverables.map((d) => `- ${d}`).join('\n')}\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/services" style="${linkStyle}">Services</a> / <span>${escapeHtml(s.eyebrow)}</span></nav>
          <h1>${escapeHtml(s.h1)}</h1>
          <p>${escapeHtml(s.heroSub)}</p>
          <h2>${escapeHtml(s.problemTitle)}</h2>
          <ul>${s.problemPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          <h2>Execution Process</h2>
          <ol>${s.solutionSteps.map((st) => `<li><strong>${escapeHtml(st.title)}:</strong> ${escapeHtml(st.detail)}</li>`).join('')}</ol>
          <h2>FAQ</h2>
          ${s.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>${sharedFooter}`,
    })),
    ...industryPlaybooks.map((ind) => ({
      path: `/industries/${ind.slug}`,
      markdown: `# ${ind.h1}\n\n${ind.heroSummary}\n\n## Policy Triggers & Fixes\n${ind.policyTriggers.map((t) => `- Trigger: ${t.trigger}\n  Fix: ${t.safeFix}`).join('\n')}\n\n## Safe Scaling Funnel\n${ind.funnelBlueprint.map((b, idx) => `${idx + 1}. ${b}`).join('\n')}\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <span>${escapeHtml(ind.name)}</span></nav>
          <h1>${escapeHtml(ind.h1)}</h1>
          <p>${escapeHtml(ind.heroSummary)}</p>
          <h2>Policy Triggers &amp; Safe Fixes</h2>
          <ul>${ind.policyTriggers.map((t) => `<li><strong>Trigger:</strong> ${escapeHtml(t.trigger)} — <strong>Fix:</strong> ${escapeHtml(t.safeFix)}</li>`).join('')}</ul>
          <h2>Safe Scaling Funnel Blueprint</h2>
          <ol>${ind.funnelBlueprint.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ol>
          <h2>FAQ</h2>
          ${ind.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>${sharedFooter}`,
    })),
    ...rahulProfile.caseStudies.map((cs) => {
      const cleanImg = `/${cs.coverImage.replace(/^\.?\/+/, '')}`;
      return {
        path: `/case-studies/${cs.id}`,
        images: [{ loc: `${SITE_URL}${cleanImg}`, title: cs.name }],
        markdown: `# ${cs.name}\n\n${cs.description}\n\n**${cs.headlineMetric}**\n\n## Challenge\n${cs.challenge}\n\n## Strategy\n${cs.strategy.map((s) => `- ${s}`).join('\n')}\n\n## Verified Results\n${cs.results.map((r) => `- ${r}`).join('\n')}\n`,
        bodyHtml: `${sharedHeader}
          <article style="${wrapStyle}">
            <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <span>${escapeHtml(cs.name)}</span></nav>
            <h1>${escapeHtml(cs.name)}</h1>
            <p>${escapeHtml(cs.description)}</p>
            <img src="${escapeHtml(cleanImg)}" alt="${escapeHtml(cs.name)}" style="max-width:100%;border-radius:16px" />
            <p><strong>${escapeHtml(cs.headlineMetric)}</strong></p>
            <dl>${cs.subMetrics.map((m) => `<dt><strong>${escapeHtml(m.label)}</strong></dt><dd>${escapeHtml(m.value)}</dd>`).join('')}</dl>
            <h2>Challenge &amp; Strategy</h2>
            <p>${escapeHtml(cs.challenge)}</p>
            <ul>${cs.strategy.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            <h2>Verified Results</h2>
            <ul>${cs.results.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
          </article>${sharedFooter}`,
      };
    }),
    {
      path: `/guides/${comparisonGuide.slug}`,
      markdown: `# ${comparisonGuide.h1}\n\nUpdated: ${comparisonGuide.updatedDate}\n\n${comparisonGuide.summary}\n\n${comparisonGuide.triggerTable.map((r) => `- **${r.category}**: Flagged: ${r.flaggedPattern} | Fix: ${r.compliantFix}`).join('\n')}\n`,
      bodyHtml: `${sharedHeader}
        <article style="${wrapStyle}">
          <h1>${escapeHtml(comparisonGuide.h1)}</h1>
          <p>${escapeHtml(comparisonGuide.summary)}</p>
          <table>${comparisonGuide.triggerTable.map((r) => `<tr><th>${escapeHtml(r.category)}</th><td>${escapeHtml(r.flaggedPattern)}</td><td>${escapeHtml(r.compliantFix)}</td></tr>`).join('')}</table>
        </article>${sharedFooter}`,
    },
    {
      path: `/compare/${comparisonVsPage.slug}`,
      markdown: `# ${comparisonVsPage.h1}\n\n${comparisonVsPage.tldr}\n\n${comparisonVsPage.rows.map((r) => `- **${r.dimension}**: Generic: ${r.generic} vs RahulAdsFixer: ${r.fixer}`).join('\n')}\n`,
      bodyHtml: `${sharedHeader}
        <article style="${wrapStyle}">
          <h1>${escapeHtml(comparisonVsPage.h1)}</h1>
          <p>${escapeHtml(comparisonVsPage.tldr)}</p>
          <table>${comparisonVsPage.rows.map((r) => `<tr><th>${escapeHtml(r.dimension)}</th><td>${escapeHtml(r.generic)}</td><td>${escapeHtml(r.fixer)}</td></tr>`).join('')}</table>
        </article>${sharedFooter}`,
    },
    {
      path: '/blog',
      markdown: `# Meta Ads Blog & Technical Guides — Rahul Mishra (@RahulAdsFixer)\n\n${seoArticles.map((a) => `- [${a.h1}](${SITE_URL}/blog/${a.slug}) — ${a.directAnswer}`).join('\n')}\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <h1>Meta Ads Blog &amp; Technical Guides — Rahul Mishra (@RahulAdsFixer)</h1>
          <ul>${seoArticles.map((a) => `<li><a href="/blog/${a.slug}" style="${linkStyle}"><strong>${escapeHtml(a.h1)}</strong></a> — ${escapeHtml(a.directAnswer)}</li>`).join('')}</ul>
        </main>${sharedFooter}`,
    },
    ...seoArticles.map((a) => ({
      path: `/blog/${a.slug}`,
      markdown: `# ${a.h1}\n\n${a.directAnswer}\n\n${a.sections.map((s) => `## ${s.heading}\n${s.paragraphs.join('\n')}${s.bullets ? '\n' + s.bullets.map((b) => `- ${b}`).join('\n') : ''}`).join('\n\n')}\n`,
      bodyHtml: `${sharedHeader}
        <article style="${wrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/blog" style="${linkStyle}">Blog</a> / <span>${escapeHtml(a.category)}</span></nav>
          <h1>${escapeHtml(a.h1)}</h1>
          <p><em>By Rahul Mishra (@RahulAdsFixer) · Updated ${escapeHtml(a.updatedDate)} · ${escapeHtml(a.readTime)}</em></p>
          <p><strong>Quick Answer:</strong> ${escapeHtml(a.directAnswer)}</p>
          ${a.sections.map((s) => `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}</section>`).join('')}
        </article>${sharedFooter}`,
    })),
    {
      path: '/privacy',
      bodyHtml: `${sharedHeader}<main style="${wrapStyle}"><h1>Privacy Policy — Rahul Mishra (@RahulAdsFixer)</h1><p>We collect only voluntary contact details for Meta Ads consulting, 180pay checkout, and Masterclass enrollment. We never sell personal data. Contact: rahulmishra9540136589@gmail.com.</p></main>${sharedFooter}`,
    },
    {
      path: '/terms',
      bodyHtml: `${sharedHeader}<main style="${wrapStyle}"><h1>Terms &amp; Conditions — Rahul Mishra (@RahulAdsFixer)</h1><p>Clients retain 100% ownership of ad accounts and pixels. Direct ad spend is billed to the client card. Lead Generation (₹16,000/$189) and Sales Generation (₹21,000/$249) follow a 50/50 split. No external consultant guarantees platform review outcomes or fixed ROAS.</p></main>${sharedFooter}`,
    },
    {
      path: '/refund-policy',
      bodyHtml: `${sharedHeader}<main style="${wrapStyle}"><h1>Refund &amp; Cancellation Policy — Rahul Mishra (@RahulAdsFixer)</h1><p>The ₹799 ($9) Masterclass includes a 7-day refund window if under 20% of modules are consumed. Service onboarding milestones cover active Week 1 engineering labor once work begins.</p></main>${sharedFooter}`,
    },
    {
      path: '/tools/meta-ad-policy-checker',
      markdown: `# Meta Ad Copy Policy Risk Checker\n\nFree pre-flight compliance scanner built by Rahul Mishra (@RahulAdsFixer) at ${SITE_URL}/tools/meta-ad-policy-checker.\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <h1>Free Meta Ad Copy Policy Risk Checker — Rahul Mishra (@RahulAdsFixer)</h1>
          <p>Scan your Facebook and Instagram ad headlines and primary text for Meta rejection triggers across Nutra, Ayurvedic, iGaming, CBD, Crypto, Stock Market, Medical, Real Estate &amp; E-Commerce before launching.</p>
          <h2>Risk Patterns Checked</h2>
          <ul>
            <li><strong>Personal Attribute Implication (High):</strong> Flags direct assumptions ("are you", "struggling with", "overweight") and provides third-person rewrites.</li>
            <li><strong>Medical Cure / Unrealistic Outcome Claim (High):</strong> Flags guaranteed timeframes or cure phrasing.</li>
            <li><strong>Prohibited Financial Promise (High):</strong> Flags guaranteed profit, passive income, or unrealistic ROI promises.</li>
            <li><strong>Restricted Keyword Classifier Trigger (High):</strong> Flags terms likely to trigger automated substance or gaming reviews.</li>
            <li><strong>Sensational / Clickbait Framing (Medium):</strong> Flags engagement-bait and hype phrasing.</li>
          </ul>
        </main>${sharedFooter}`,
    },
    {
      path: '/tools/roas-scaling-calculator',
      markdown: `# ROAS & Safe Meta Budget Scaling Calculator\n\nFree unit-economic calculator built by Rahul Mishra (@RahulAdsFixer) at ${SITE_URL}/tools/roas-scaling-calculator.\n`,
      bodyHtml: `${sharedHeader}
        <main style="${wrapStyle}">
          <h1>ROAS &amp; Safe Meta Budget Scaling Calculator — Rahul Mishra (@RahulAdsFixer)</h1>
          <p>Calculate break-even ROAS, maximum allowable CPA, and ban-safe +20% daily Meta Ads budget increases based on your product margin and target net profit.</p>
          <h2>Formulas Used</h2>
          <ul>
            <li><strong>Break-Even ROAS:</strong> 100 / Gross Margin %</li>
            <li><strong>Target Profit ROAS:</strong> 100 / (Gross Margin % - Target Net Profit %)</li>
            <li><strong>Max Allowable CPA:</strong> AOV × (Gross Margin % - Target Net Profit %) / 100</li>
            <li><strong>Ban-Safe Daily Scale Step:</strong> Current Daily Budget × 1.20 (+20% every 48–72 hours)</li>
          </ul>
        </main>${sharedFooter}`,
    },
  ];

  for (const r of routeDefs) {
    const meta = resolveRouteMeta(r.path);
    const mdHref = r.path === '/' ? '/services.md' : `${r.path}.md`;
    const jsonLdTag = `<script id="rm-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`;
    const mdLinkTag = r.path === '/' ? '' : `<link rel="alternate" type="text/markdown" href="${mdHref}" />`;
    const intlHreflangPaths = new Set([
      '/',
      '/services/meta-ads-specialist-india',
      '/services/meta-ads-consultant-usa',
      '/services/meta-ads-consultant-uk',
    ]);
    const hreflangTags = intlHreflangPaths.has(r.path)
      ? [
          `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
          `<link rel="alternate" hreflang="en-IN" href="${SITE_URL}/services/meta-ads-specialist-india" />`,
          `<link rel="alternate" hreflang="en-US" href="${SITE_URL}/services/meta-ads-consultant-usa" />`,
          `<link rel="alternate" hreflang="en-GB" href="${SITE_URL}/services/meta-ads-consultant-uk" />`,
        ].join('\n  ')
      : '';
    const imgUrl = meta.ogImage || `${SITE_URL}/media/rahul-avatar-600.jpg`;

    let html = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
      .replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/i,
        `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
      );

    html = replaceOrInjectMeta(html, 'name', 'description', meta.description);
    html = replaceOrInjectMeta(html, 'property', 'og:site_name', 'Rahul Mishra · RahulAdsFixer');
    html = replaceOrInjectMeta(html, 'property', 'og:title', meta.title);
    html = replaceOrInjectMeta(html, 'property', 'og:description', meta.description);
    html = replaceOrInjectMeta(html, 'property', 'og:url', meta.canonical);
    html = replaceOrInjectMeta(html, 'property', 'og:type', meta.ogType || 'website');
    html = replaceOrInjectMeta(html, 'property', 'og:image', imgUrl);
    html = replaceOrInjectMeta(html, 'name', 'twitter:title', meta.title);
    html = replaceOrInjectMeta(html, 'name', 'twitter:description', meta.description);
    html = replaceOrInjectMeta(html, 'name', 'twitter:image', imgUrl);

    html = html
      .replace('</head>', `  ${mdLinkTag}\n  ${hreflangTags}\n  ${jsonLdTag}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${r.bodyHtml}</div>`);

    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    } else {
      const cleanRel = r.path.replace(/^\/+/, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');

      if (r.markdown && !r.skipMarkdownEmit) {
        fs.mkdirSync(path.dirname(path.join(distDir, `${cleanRel}.md`)), { recursive: true });
        fs.writeFileSync(path.join(distDir, `${cleanRel}.md`), r.markdown, 'utf8');
      }
    }
  }

  // Real 404.html for not_found_handling: "404-page"
  const html404 = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>404 Page Not Found | RahulAdsFixer</title>
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
  </head>
  <body style="background:#050810;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;padding:64px 20px;text-align:center;">
    <main style="max-width:560px;margin:0 auto;">
      <h1 style="font-size:48px;margin:0;color:#38bdf8;">404</h1>
      <p style="margin:12px 0 24px;color:#cbd5e1;">That page does not exist on RahulAdsFixer.</p>
      <p><a href="/" style="color:#38bdf8;font-weight:700;">← Back to Home</a> · <a href="/services" style="color:#38bdf8;">Services</a> · <a href="/courses" style="color:#38bdf8;">Courses (₹799)</a></p>
    </main>
  </body>
</html>
`;
  fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf8');

  // Prerender /thank-you (noindex so it stays out of Google Search)
  const metaPixelHeadScript = `  <!-- Meta Pixel Code -->
  <script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '1504928951021857');
  fbq('track', 'PageView');
  </script>
  <!-- End Meta Pixel Code -->`;
  const metaPixelNoscript = `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1504928951021857&ev=PageView&noscript=1" alt="" /></noscript>`;
  const thankYouDir = path.join(distDir, 'thank-you');
  fs.mkdirSync(thankYouDir, { recursive: true });
  const thankYouHtml = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '<title>Thank You — Payment Confirmed | RahulAdsFixer</title>')
    .replace(
      /<meta\s+name="robots"[\s\S]*?\/>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    )
    .replace('</head>', `${metaPixelHeadScript}\n  </head>`)
    .replace('<body>', `<body>\n    ${metaPixelNoscript}`);
  fs.writeFileSync(path.join(thankYouDir, 'index.html'), thankYouHtml, 'utf8');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routeDefs
  .map((r) => {
    const loc = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`;
    const priority =
      r.path === '/'
        ? '1.0'
        : r.path === '/services' || r.path === '/courses' || r.path.startsWith('/services/') || r.path.startsWith('/tools/')
        ? '0.9'
        : '0.8';
    const imgs = (r.images || [])
      .map(
        (im) => `
    <image:image>
      <image:loc>${escapeHtml(im.loc)}</image:loc>
      <image:title>${escapeHtml(im.title)}</image:title>
    </image:image>`
      )
      .join('');
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>${imgs}
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`Prerendered ${routeDefs.length} routes + 404.html + markdown mirrors + image sitemap.xml in dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
