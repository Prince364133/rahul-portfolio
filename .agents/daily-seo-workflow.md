# Daily SEO Routine — Rahul Mishra (@RahulAdsFixer)

Run manually anytime with:
```bash
npm run seo:daily
```
(Or offline: `node scripts/daily-seo-check.mjs --offline`)

It also runs automatically every day at **9:00 AM IST** via GitHub Actions (`.github/workflows/daily-seo.yml`).

## What Each Daily Run Does
1. Rotates today's target keyword cluster (Brand `#1`, Disabled Account Recovery, Rejected Ad Approvals, Lead Gen ₹16K, Sales Gen ₹21K, Server CAPI, ₹999 Masterclass, Ayurvedic/Nutra, Digital E-Books, Free Tools) and logs progress in `.agents/seo/daily-loop-state.json`.
2. Checks `HTTP 200` health across all core pages, circular portrait favicons, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `services.md`, `pricing.md`, and `.well-known/ai-catalog.json`.
3. Checks `http:// -> https://` and `www -> apex` `301` redirect status.
4. Enforces honest, zero-spam execution (no keyword stuffing, no fake reviews, no unrequested production overwrites).
