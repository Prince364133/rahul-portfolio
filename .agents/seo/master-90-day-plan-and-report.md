# RahulAdsFixer — Master SEO & Client Acquisition Dashboard Report

> **Website:** `https://rahuladsfixer.online/`  
> **Brand:** RahulAdsFixer · **Founder:** Rahul Mishra (`@RahulAdsFixer`)  
> **Verified Local Build:** `53` prerendered routes (`dist/sitemap.xml`), `404.html`, markdown mirrors, image sitemap, `llms.txt`, `llms-full.txt`, `ai-catalog.json`  
> **Metrics Honesty:** Monthly Search Volume, KD, CPC, and Current Rankings are marked **`NOT VERIFIED`** because Google Search Console and Keyword Planner are not yet connected.

---

## 1. Groups A–F Keyword-to-URL Map (Existing Pages Only — Zero Thin Duplicates)

| Group | Priority Keywords | Target URL (On-Site) | Intent | Volume / KD / Rank |
|---|---|---|---|---|
| **A — Account Disabled** | Facebook ad account disabled, recovery service, Business Manager restricted, portfolio restricted, appeal help | `/services/disabled-ad-account-recovery`, `/blog/how-to-recover-disabled-meta-ad-account` | Transactional / Informational | NOT VERIFIED |
| **B — Rejected Ads & Policy** | Facebook ads rejected, policy violation, compliance audit, landing page rejected, Meta policy consultant | `/services/meta-rejected-ad-approval`, `/services/advertising-policy-audit`, `/blog/why-facebook-ads-get-rejected`, `/guides/meta-ad-policy-compliance-checklist` | Transactional / Commercial | NOT VERIFIED |
| **C — Pixel & CAPI Tracking** | Meta Pixel setup, Purchase event not firing, Meta CAPI setup service, server-side tracking, Razorpay/Stripe/Shopify CAPI | `/services/server-capi-setup`, `/blog/meta-pixel-purchase-event-not-firing`, `/blog/meta-conversions-api-setup-guide`, `/blog/meta-ads-tracking-stripe-and-shopify` | Transactional / Informational | NOT VERIFIED |
| **D — Meta Ads Services** | Meta Ads specialist India, Facebook Ads expert, agency/management, lead gen, sales gen, USA/UK consulting | `/`, `/services`, `/services/sales-leads`, `/services/sales-generation-services`, `/services/meta-ads-specialist-india`, `/services/meta-ads-consultant-usa`, `/services/meta-ads-consultant-uk`, `/services/b2b-brand-marketing` | Commercial / Transactional | NOT VERIFIED |
| **E — Courses & Education** | Meta Ads course in Hindi, Facebook Ads full course ₹999, practical training, lead/sales course | `/courses`, `/courses/meta-ads-mastery-bootcamp`, `/blog/meta-ads-course-in-hindi-guide` | Transactional / Informational | NOT VERIFIED |
| **F — Regulated Industry SEO** | Ayurvedic digital marketing & Meta Ads, CBD/hemp SEO (lawful markets), stock market & SEBI-conscious financial SEO, healthcare/clinic SEO, sexual wellness, e-com ROAS | `/services/seo-services`, `/industries/ayurvedic-meta-ads`, `/industries/cbd-hemp-meta-ads`, `/industries/stock-market-marketing`, `/industries/medical-healthcare-meta-ads`, `/industries/adult-wellness-meta-ads`, `/industries/ecommerce-roas-scaling` | Commercial / Transactional | NOT VERIFIED |

---

## 2. Country-Wise Strategy (No Doorway Pages)

| Market | Dedicated URL? | `hreflang` | Currency / Positioning |
|---|---|---|---|
| **India (Primary)** | `/services/meta-ads-specialist-india` | `en-IN` | INR (`₹16K` Lead / `₹21K` Sales / `₹999` Course), UPI/Razorpay CAPI, Hinglish creatives |
| **United States** | `/services/meta-ads-consultant-usa` | `en-US` | USD (`$189` / `$249`), `$90,739.28` US spend proof, Stripe/Shopify CAPI |
| **United Kingdom & EU** | `/services/meta-ads-consultant-uk` | `en-GB` | GBP/EUR, GDPR-aware Server CAPI, `€2.00–€2.33` EU CPL proof |
| **Canada & Australia** | Served via `x-default` (`/`) | `x-default` | USD billing — **do NOT create separate CA/AU pages** until GSC shows distinct demand |

---

## 3. Top 20 First-Priority Backlink & Authority Opportunities (From 104-Row CSV)

1. Google Business Profile (`https://www.google.com/business/`) — brand entity (no fake address)
2. Bing Places (`https://www.bingplaces.com/`)
3. LinkedIn Profile & Brand Page (`https://www.linkedin.com/`)
4. GitHub Profile & MIT Compliance Checklist Repo (`https://github.com/`)
5. Clutch (`https://clutch.co/`) — request real client reviews
6. GoodFirms (`https://www.goodfirms.co/`)
7. Sortlist (`https://www.sortlist.com/`) — UK/EU discovery
8. DesignRush (`https://www.designrush.com/`) — US discovery
9. Crunchbase (`https://www.crunchbase.com/`) — founder/entity graph
10. Product Hunt (`https://www.producthunt.com/`) — launch free Policy Risk Checker
11. AlternativeTo (`https://alternativeto.net/`) — list Policy Checker & ROAS Calculator
12. Indie Hackers (`https://www.indiehackers.com/`) — build-in-public post
13. Dev.to (`https://dev.to/`) — technical Server CAPI guide with canonical
14. Hashnode (`https://hashnode.com/`) — technical tracking articles
15. Medium (`https://medium.com/`) — policy compliance & account recovery essays
16. YouTube (`https://www.youtube.com/`) — Hindi/English walkthroughs linking `/courses`
17. Qwoted (`https://www.qwoted.com/`) — digital PR journalist quotes
18. Featured.com (`https://featured.com/`) — expert answers
19. Help a B2B Writer (`https://helpab2bwriter.com/`) — B2B lead gen & tracking quotes
20. Trustpilot (`https://www.trustpilot.com/`) — genuine verified client reviews only

*(Full 104-row list: `.agents/seo/backlink-opportunities-100.csv`. Outreach templates: `.agents/seo/outreach-and-guest-posts.md`. Never buy spam links or auto-submit.)*

---

## 4. 90-Day Execution Calendar (Actionable & Honest)

- **Days 1–7 (Unblock Visibility):**
  - Push 4 ready local commits (`d2e1565`, `2389b54`, `e99a858`, `275e3ea`) via `Prince364133` account.
  - Enable Cloudflare **Always Use HTTPS: ON** + `www.` → apex **`301` Redirect Rule**.
  - Verify **Google Search Console** (DNS TXT) + submit `sitemap.xml` + **Request Indexing** on top 10 URLs.
  - Import into **Bing Webmaster Tools** (1 click) + provide GA4 Measurement ID to wire `analytics.ts`.
- **Days 8–15 (Trust & Entity Signals):**
  - Claim Google Business Profile, LinkedIn, GitHub, Crunchbase, Clutch, GoodFirms, Sortlist.
  - Add verified live profile URLs into JSON-LD `sameAs`.
- **Days 16–30 (Technical Polish & Course/Service CRO):**
  - Convert 9 promo PNGs (`public/media/promo/*.png`, 141–195 KB) to WebP.
  - Test `180pay` checkout flow and WhatsApp lead attribution end-to-end with GA4 events.
- **Days 31–45 (Content Authority — Cluster Publishing):**
  - Publish 1–2 fact-checked articles/week: Ayurvedic compliance checklist, SEBI-conscious financial SEO guide, lawful CBD/hemp organic growth guide, Razorpay/UPI CAPI debugging walkthrough.
- **Days 46–60 (Distribution & Digital PR):**
  - Cross-post technical tutorials on Dev.to/Hashnode/Medium with canonical links.
  - Launch Meta Ad Policy Checker on Product Hunt & answer 2–3 Qwoted/Featured queries/week.
- **Days 61–75 (Genuine Reviews & Partnerships):**
  - Invite verified past clients for honest Clutch/Trustpilot reviews.
  - Pitch 5–10 podcast/guest editorial opportunities from `.agents/seo/outreach-and-guest-posts.md`.
- **Days 76–90 (Data-Driven Refresh):**
  - Export 90-day GSC queries, clicks, impressions, CTR, countries & positions.
  - Replace `NOT VERIFIED` cells in `keyword-clusters.csv` and `master-url-inventory-53.csv` with real GSC metrics.
  - Refresh titles/H2s on pages ranking positions 5–20; decide whether CA/AU demand justifies unique pages.

---

## 5. Verified vs Pending Summary

- **Verified Complete (Local Build & Committed):** `53` prerendered routes, clean `<=155c` meta descriptions on core pages, portrait favicon suite, `robots.txt` (AI crawlers allowed), `llms.txt`, `ai-catalog.json`, `hreflang` (`x-default`, `en-IN`, `en-US`, `en-GB`), 60-keyword CSV, 104-backlink CSV, 50-guest-post outreach kit, 53-URL master inventory CSV, daily SEO check workflow.
- **Pending Owner Action:** `git push origin main` (`Prince364133` auth), Cloudflare `301` redirects, GSC + Bing setup, GA4 ID, manual profile/backlink submissions, qualified medical/financial compliance review on regulated industry pages.
