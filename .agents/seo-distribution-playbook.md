# Complete SEO, Backlink & AI-Citation Playbook — Rahul Mishra (@RahulAdsFixer)

**Domain:** https://rahuladsfixer.online
**Sitemap (31 routes + Image Sitemap):** https://rahuladsfixer.online/sitemap.xml
**LLMs Index:** https://rahuladsfixer.online/llms.txt
**Full AI Context:** https://rahuladsfixer.online/llms-full.txt
**Services Spec:** https://rahuladsfixer.online/services.md
**Pricing Spec:** https://rahuladsfixer.online/pricing.md
**AI Catalog JSON:** https://rahuladsfixer.online/.well-known/ai-catalog.json

---

## 1. Day-1 Critical Fixes (Cloudflare + Google Search Console + Bing)

### A. Cloudflare 1-Click HTTPS & `www` → Apex 301 Redirects
*Fixes Google indexing `http://rahuladsfixer.online/` with "No information is available for this page".*
1. **Cloudflare Dashboard → `rahuladsfixer.online` → SSL/TLS → Edge Certificates → Always Use HTTPS → ON.**
2. **Cloudflare Dashboard → `rahuladsfixer.online` → Rules → Redirect Rules → Create rule:**
   - Rule name: `Redirect www to apex`
   - Incoming request matches: **Hostname** `equals` `www.rahuladsfixer.online`
   - Dynamic expression: `concat("https://rahuladsfixer.online", http.request.uri.path)`
   - Status code: **301** (Preserve query string checked) → Deploy.
3. **Cloudflare Dashboard → Security → Bots / AI Crawl Control:**
   - Confirm **Bot Fight Mode** / **AI Crawl Control** is NOT blocking `Googlebot`, `Googlebot-Image`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, or `PerplexityBot`.

### B. Google Search Console (`rahuladsfixer.online`)
1. Add **Domain property** (`rahuladsfixer.online`) via DNS TXT verification.
2. Submit `https://rahuladsfixer.online/sitemap.xml`.
3. Use **URL Inspection → Test Live URL → Request Indexing** on:
   - `https://rahuladsfixer.online/`
   - `https://rahuladsfixer.online/services`
   - `https://rahuladsfixer.online/services/sales-leads`
   - `https://rahuladsfixer.online/services/sales-generation-services`
   - `https://rahuladsfixer.online/services/disabled-ad-account-recovery`
   - `https://rahuladsfixer.online/services/meta-rejected-ad-approval`
   - `https://rahuladsfixer.online/courses`
   - `https://rahuladsfixer.online/courses/meta-ads-mastery-bootcamp`
   - `https://rahuladsfixer.online/tools/meta-ad-policy-checker`
   - `https://rahuladsfixer.online/tools/roas-scaling-calculator`
4. **Favicon Refresh Note:** Once Google re-crawls `https://rahuladsfixer.online/`, `Googlebot-Image` fetches `/favicon.ico`, `/favicon-48x48.png`, `/favicon-96x96.png`, and `/favicon-192x192.png` (Rahul's circular headshot portrait). Google updates the search result icon asynchronously in ~3–14 days.

### C. Bing Webmaster Tools (Feeds ChatGPT Search & Microsoft Copilot)
1. Sign in → **Import from Google Search Console** in 1 click.
2. Verify `https://rahuladsfixer.online/sitemap.xml`.

---

## 2. Anchor Text Variety Blueprint (Zero Over-Optimization)
- **40% Branded / Entity:** `Rahul Mishra`, `RahulAdsFixer`, `Rahul Mishra (@RahulAdsFixer)`, `rahuladsfixer.online`
- **25% Naked URL / CTA:** `https://rahuladsfixer.online`, `Visit Website`, `View Services`
- **20% Utility / Resource:** `Meta Ad Copy Policy Risk Checker`, `ROAS & Safe Scaling Calculator`, `₹999 Meta Ads Masterclass`
- **15% Topical / Commercial:** `disabled Meta ad account recovery`, `rejected Meta ads approval`, `Lead Generation Meta Ads service India`, `Sales Generation & Server CAPI setup`

---

## 3. Prioritized Backlink & Entity Listing Matrix (All Platforms)

| Tier | Platform | Target URL(s) | Status |
|---|---|---|---|
| **T0** | Google Search Console + Bing Webmaster Tools | `sitemap.xml` + top 10 URLs | Submit Day 1 |
| **T1** | **LinkedIn** (Profile + Services + Company Page) | `/`, `/tools/meta-ad-policy-checker`, `/services/meta-rejected-ad-approval`, `/courses` | Pending |
| **T1** | **GitHub** (`@RahulAdsFixer` + open checklist repo) | `/`, `/tools/meta-ad-policy-checker`, `/tools/roas-scaling-calculator` | Pending |
| **T1** | **YouTube** (`@RahulAdsFixer` EN/HI teardowns) | `/`, `/courses`, `/services/disabled-ad-account-recovery`, `/services/sales-leads` | Pending |
| **T1** | **Crunchbase** (Person `Rahul Mishra` + Brand) | `/`, `/services` | Pending |
| **T2** | **Clutch**, **GoodFirms**, **Sortlist**, **DesignRush** | `/`, `/services`, `/services/sales-leads`, `/services/sales-generation-services` | Pending |
| **T2** | **Google Business Profile** *(only with real verifiable address/SAB)* | `/`, `/services` | Conditional |
| **T3** | **Product Hunt** & **SaaSHub** (Free Tools) | `/tools/meta-ad-policy-checker`, `/tools/roas-scaling-calculator` | Pending |
| **T4** | **Medium**, **Dev.to**, **Hashnode** (Original deep dives) | `/services/disabled-ad-account-recovery`, `/services/sales-generation-services`, `/courses` | Pending |
| **T5** | **Reddit** (`r/FacebookAds`, `r/PPC`, `r/IndianStartups`), **Quora**, **BlackHatWorld** | `/guides/meta-ad-policy-compliance-checklist`, `/tools/*` (90/10 value-first rule) | Ongoing |

*Once Tier 1–2 profile URLs are live, add those verified URLs to `personEntity.sameAs` inside `src/utils/seoHead.ts`.*

---

## 4. Ready-to-Paste Platform Bios & Descriptions

### LinkedIn
- **Headline:** `Rahul Mishra (@RahulAdsFixer) | Meta Ads Specialist — Rejected Ad Approvals, Disabled Account Recovery & Safe Scaling | 12,537 FTDs ($7.24 CPA) & 15.51x ROAS`
- **About:** I'm Rahul Mishra (RahulAdsFixer). Over 4+ years across USD, EUR, and INR markets, I help D2C brands, B2B companies, and high-scrutiny verticals approve Meta-rejected ads, recover disabled Business Managers, deploy Server-Side Meta CAPI + payment webhooks, and scale safely. Lead Generation (₹16,000 / $189), Sales Generation (₹21,000 / $249), and 6-hour English & Hindi Masterclass (₹999 / $12). Free tools: https://rahuladsfixer.online/tools/meta-ad-policy-checker | WhatsApp: +91 9540 136 589

### GitHub Bio
`Rahul Mishra (@RahulAdsFixer) — Meta Ads Compliance, Disabled Account Recovery & Server-Side CAPI. Free policy & ROAS tools: https://rahuladsfixer.online`

### YouTube Channel Description
`Official channel of Rahul Mishra (@RahulAdsFixer) — English & Hindi teardowns on rejected Meta ad approvals, disabled ad account recovery, Server-Side Meta CAPI, Lead & Sales Generation. Free tools: https://rahuladsfixer.online/tools/meta-ad-policy-checker | Services: https://rahuladsfixer.online/services | ₹999 Course: https://rahuladsfixer.online/courses | WhatsApp: +91 9540 136 589`

### Crunchbase Short Bio
`RahulAdsFixer (Rahul Mishra) provides Meta rejected ad approval, disabled ad account recovery, Server CAPI tracking, and performance scaling.`

### Product Hunt Taglines
- **Policy Checker (`/tools/meta-ad-policy-checker`):** `Catch Meta ad rejection triggers before launching campaigns`
- **ROAS Calculator (`/tools/roas-scaling-calculator`):** `Calculate break-even ROAS & ban-safe Meta budget jumps`

### Medium / Dev.to / Hashnode Author Bio
`Rahul Mishra (@RahulAdsFixer) — Meta Ads Compliance & Server-Side CAPI Specialist. 12,537 FTDs ($7.24 CPA) & 15.51x ROAS. Free tools & ₹999 EN/HI course: https://rahuladsfixer.online`

### Quora Credential & Bio
- **Credential:** `Meta Ads Specialist (@RahulAdsFixer) · $345K+ ROAS Tracked`
- **Bio:** I'm Rahul Mishra (RahulAdsFixer), specializing in disabled Meta ad account recovery, rejected ad approvals, Server-Side CAPI, and scaling Nutra, Ayurvedic, iGaming, Crypto, Medical, Real Estate & E-Commerce campaigns across USD, EUR, and INR. Free policy & ROAS tools: https://rahuladsfixer.online

### BlackHatWorld Profile Bio (No Unsolicited Pitching)
`Rahul Mishra (@RahulAdsFixer) — Meta Ads Compliance, Disabled Account Recovery & Server-Side CAPI across USD, EUR & INR verticals. 12,537 FTDs @ $7.24 CPA & 15.51x ROAS tracked. Portfolio & free policy checker: https://rahuladsfixer.online`
