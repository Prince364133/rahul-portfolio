# RahulAdsFixer — Weekly SEO Execution Workflow (Monday–Sunday)

> Pair this with the automated daily health check (`scripts/daily-seo-check.mjs` / `.github/workflows/daily-seo.yml` at 9:00 AM IST).
> Metrics stay marked `NOT VERIFIED` until Google Search Console & GA4 are connected.

- **Monday — Keyword & Competitor Research**
  - Pull fresh GSC queries (positions 5–30 & high-impression/low-CTR terms) once connected.
  - Spot 1–2 genuine competitor content gaps across Meta Ads, CAPI, account troubleshooting, or regulated industries.
- **Tuesday — Technical SEO Checks**
  - Confirm `HTTP 200` on all 53+ routes, `404` on invalid paths, `301` redirects on `http://` and `www.` → `https://rahuladsfixer.online/`.
  - Check `robots.txt`, `sitemap.xml`, `llms.txt`, `ai-catalog.json`, canonical tags, and JSON-LD validity.
- **Wednesday — Content Optimization**
  - Tighten `<title>` and `<meta name="description">` (`<=155` chars) on 2–3 pages showing low CTR or thin prerender copy.
  - Refresh internal links pointing to priority commercial pages (`Lead Gen`, `Sales Gen`, `Account Recovery`, `Server CAPI`, `SEO Services`).
- **Thursday — New Content Creation**
  - Draft/publish 1 fact-checked original guide or case study answering a real buyer problem (zero AI bulk fluff; qualified review for medical/financial content).
- **Friday — Internal Linking & Authority Building**
  - Cross-post 1 technical tutorial to Dev.to / Hashnode / Medium with canonical link.
  - Submit 1–2 genuine profiles/citations from `.agents/seo/backlink-opportunities-100.csv` or answer 2–3 journalist calls (Qwoted / Featured / Help a B2B Writer).
- **Saturday — Conversion & Landing Page Optimization**
  - Review WhatsApp CTA clicks, `180pay` checkout funnel, and mobile readability/LCP on top landing pages.
  - Test lead forms and verify UTM attribution flows cleanly.
- **Sunday — Performance Reporting & Next-Week Planning**
  - Log clicks, impressions, CTR, positions, leads, and course sales in `.agents/seo/master-url-inventory-53.csv` (real data only).
  - Queue the top 3 priorities for Monday.
