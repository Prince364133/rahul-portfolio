# SEO, Backlink & AI-Citation Distribution Playbook — Rahul Mishra (@RahulAdsFixer)

**Domain:** https://rahuladsfixer.online
**Sitemap:** https://rahuladsfixer.online/sitemap.xml
**LLMs Index:** https://rahuladsfixer.online/llms.txt
**AI Catalog:** https://rahuladsfixer.online/.well-known/ai-catalog.json
**Pricing & Engagement Scopes:** https://rahuladsfixer.online/pricing.md

## 1. Day-1 Technical & Dashboard Setup (Remaining Manual Steps)
1. **Cloudflare `www -> apex` 301 Redirect Rule (1-Click Dashboard Step):**
   *Why manual:* The provided Cloudflare API token has Zone/DNS edit scopes (`#zone_settings:edit`, `#dns_records:edit`) but returns `403` on `#rulesets:edit`.
   - Go to **Cloudflare Dashboard → `rahuladsfixer.online` → Rules → Redirect Rules → Create rule**.
   - Rule name: `Redirect www to apex`
   - Incoming request matches: **Hostname** `equals` `www.rahuladsfixer.online`
   - Then URL redirect Type: **Dynamic**
   - Expression: `concat("https://rahuladsfixer.online", http.request.uri.path)`
   - Status code: **301** (Preserve query string checked) → Deploy.
2. **Google Search Console (`rahuladsfixer.online`):**
   - Add domain property (`rahuladsfixer.online`) via DNS TXT verification.
   - Submit `https://rahuladsfixer.online/sitemap.xml`.
   - Inspect and click **Request Indexing** on `/`, `/services/meta-rejected-ad-approval`, `/industries/nutra-meta-ads`, `/industries/gambling-igaming-meta-ads`, and `/tools/meta-ad-policy-checker`.
3. **Bing Webmaster Tools (Drives ChatGPT Search & Microsoft Copilot Citations):**
   - Import property from Google Search Console in 1 click and verify `https://rahuladsfixer.online/sitemap.xml`.

## 2. Listing Kit & Directory Profiles (`directory-submissions`)
*Tailor descriptions uniquely per site so search and AI engines read independent third-party consensus.*

- **Tagline (<60 chars):** Meta Ads Rejected Ad Fixer & Safe Scaling Specialist
- **Short Bio (100 chars):** RahulAdsFixer: approve Meta-rejected ads, recover disabled accounts & scale high-compliance funnels.
- **Priority Targets:**
  - **LinkedIn Profile + Services Page:** Set headline to `Meta Ads Specialist (@RahulAdsFixer) | Rejected Ad Approvals, Account Recovery & Safe Scaling | 12,537 FTDs & 15.51x ROAS` and pin `https://rahuladsfixer.online/tools/meta-ad-policy-checker`.
  - **Agency & B2B Marketplaces (Clutch, Sortlist, DesignRush, GoodFirms, Upwork, BlackHatWorld Marketplace):** Point links directly to `/services/meta-rejected-ad-approval` and `/industries/ecommerce-roas-scaling`.
  - **Product Hunt / SaaSHub / Free Tools Directories:** Submit `https://rahuladsfixer.online/tools/meta-ad-policy-checker` and `/tools/roas-scaling-calculator` to earn natural utility backlinks.

## 3. Ready-to-Send Peer Cold Outbound (`cold-email` — 35–50 words, Zero AI Tells)
*Always swap in at least 3 verbatim words from the prospect's live ad library, site copy, or job post in Line 1, and keep open tracking off.*

### Variant A — Soft Done-For-You Sample (Restricted D2C / Nutra / CBD / Ayurvedic)
- **Subject:** quick note on your Meta ad copy
- **Body (44 words):**
  > Saw `"<3+ verbatim words from their landing page or active ad>"` on your site. Brands in your category usually lose reach or get hit with circumvention flags on that phrasing. I ran a quick pre-flight check against our 2026 rules. Want me to send the rewritten hook?

### Variant B — Numbered Menu Follow-Up (Any B2B / High-Compliance Media Buyer)
- **Subject:** re: Meta ad rejections
- **Body (38 words):**
  > Fixing disapprovals before they lock the Business Manager is usually faster than appealing twice. Easiest to reply with a number:
  > 1. Send me your free pre-flight risk scan
  > 2. Let's look at a disabled account recovery plan
  > 3. Wrong person / timing

## 4. Earned Media & Podcast Guest Pitch Hooks (`public-relations`)
*Keep under 150 words. Lead with proprietary data or conflict, never a bio.*

- **Story Angle ("Have an Enemy" — Automated Rejection Loops):**
  - **Subject:** Data from $90.7K in restricted Meta spend: why clean ads still trigger policy bans
  - **Pitch (102 words):**
    > Hi [Name], saw your recent piece on `[exact topic from last 5 articles]`.
    >
    > Media buyers in Nutra, fintech, and wellness are quietly getting flagged by Meta's automated creative + destination crawlers even without explicit violations — mostly due to implied personal attributes in line one and bridge-page mismatches.
    >
    > Having managed $90,739 in US strict-niche spend ($7.24 CPA across 12,537 conversions) and $345K in tracked e-commerce ROAS (15.51x), I can share the 5 creative patterns triggering false-positive rejections in 2026 and how buyers rewrite them without cloaking.
    >
    > Open to a quick quote or guest breakdown this week?

## 5. Social Authority Posts (`social`)

### LinkedIn Post (Front-load target keyword)
> **Meta rejected ads approval & safe scaling lessons from $90,739 in strict-niche ad spend.**
>
> Most advertisers lose accounts in Nutra, Ayurvedic, iGaming, Finance, and Medical verticals for the same three reasons:
> 1. Implied personal attributes ("Tired of...", "Are you...") in the first sentence of primary text.
> 2. Destination mismatches where the ad promise jumps straight to aggressive claims with no educational bridge page.
> 3. Doubling budgets overnight right after an appeal instead of ramping 15-20% horizontally.
>
> Across a US acquisition account ($90,739.28 spend) we hit 12,537 first-deposit conversions at $7.24 CPA, and on e-commerce scaled tracked Meta revenue to $345,156 at 15.51x ROAS without blackhat cloaking.
>
> Free Meta Ad Policy Risk Checker and ROAS Scaling Calculator:
> https://rahuladsfixer.online/tools/meta-ad-policy-checker

## 6. Weekly SEO & AI-Visibility Loop (`marketing-loops`)
- **Check Cadence:** Weekly (Mondays, 9:00 AM IST).
- **Acts When:** Any target keyword on `/services/*` or `/industries/*` ranks positions 5–18 in GSC for >= 14 days, or Perplexity/ChatGPT Search omits `rahuladsfixer.online` on core prompts (`"meta rejected ads specialist india"`, `"how to approve rejected nutra meta ads"`).
- **Purpose:** Move striking-distance service & industry pages into Top-3 organic results and AI answers.
- **Skills Used:** `seo-audit`, `ai-seo`, `copy-editing`.
- **Loop Body:** Export 14-day GSC query report + run 4 live AI prompt checks; pick at most 2 underperforming URLs; tighten H2 answer blocks, add a dated metric/case link, push to `main` (auto-deploys to Cloudflare), and request re-indexing in GSC.
- **Self-Check:** Verify impression volume >= 50 before editing so normal weekly noise is ignored.
- **State / Idempotency:** Log edited URL + date in `.agents/seo/weekly-loop-state.json`; enforce a 21-day cooldown per URL.
- **Stop / Bail-Out:** Halt and escalate manually if any HTTP route returns non-200 (`307`/`404`) or if GSC impressions drop > 40% week-over-week.
- **Output:** Updated changelog entry + GSC inspection queue.
