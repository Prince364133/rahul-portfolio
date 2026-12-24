# Meta Ads Compliance, Policy Pre-Flight & Server-Side CAPI QA Kit

Open-source checklists and engineering references maintained by **[Rahul Mishra (@RahulAdsFixer)](https://rahuladsfixer.online/)** for media buyers, D2C founders, and performance teams running Meta Ads across India, the US, and Europe.

## Live Free Interactive Utilities
- **[Meta Ad Copy Policy Risk Checker](https://rahuladsfixer.online/tools/meta-ad-policy-checker)** — Scan ad headlines and primary text for personal-attribute flags, medical/income claims, and restricted keyword triggers before submitting to Ads Manager.
- **[ROAS & Safe Meta Budget Scaling Calculator](https://rahuladsfixer.online/tools/roas-scaling-calculator)** — Compute break-even ROAS, target profit ROAS, max allowable CPA, and ban-safe +20% daily budget steps.

---

## 1. Pre-Launch Meta Ad Policy Checklist (40-Point Quick Audit)
- **No Personal Attributes:** Avoid *"Are you overweight?"*, *"Struggling with diabetes?"*, *"Broke?"*. Reframe to product mechanism or third-person educational hooks.
- **No Guaranteed Outcomes or Cures:** Avoid *"Cure in 14 days"*, *"100% guaranteed profit"*, *"Lose 10kg fast"*.
- **Landing Page Parity:** Headline, pricing, refund/privacy policies, and contact info must match the ad promise.
- **Clean HTTP 200 Routing:** Avoid multi-hop redirect chains; serve fast mobile-first landing pages on verified first-party domains.
- **Business Manager Hygiene:** Verify domains, confirm clean billing methods, enable 2FA for admins, and archive violating ad sets before submitting appeals.

Full interactive guide: [Meta Ad Policy Compliance Checklist](https://rahuladsfixer.online/guides/meta-ad-policy-compliance-checklist)

---

## 2. Server-Side Meta CAPI & `event_id` Deduplication QA
1. **First-Party Tracking Domain:** Route Server CAPI through a first-party Cloudflare CNAME endpoint to preserve `_fbp` and `_fbc` cookies under Safari ITP / iOS ATT.
2. **Dual Deduplication:** Pass the **exact same `event_id`** in both the Browser Pixel (`fbq('track', 'Purchase', ..., { eventID })`) and Server CAPI payload.
3. **SHA-256 PII Hashing:** Normalize (lowercase + trim) and SHA-256 hash `em`, `ph`, `fn`, `ln`, and pass unhashed `client_ip_address` + `client_user_agent` to lift Event Match Quality (EMQ 9.0+).
4. **UPI / Razorpay / Cashfree Recovery:** Fire server-to-server `Purchase` webhooks straight from your payment gateway to Meta CAPI so closed mobile tabs still attribute accurately.

Service reference: [Server-Side Meta CAPI Setup Service India](https://rahuladsfixer.online/services/server-capi-setup)

---

## 3. Safe Budget Scaling Math
- **Break-Even ROAS** = `100 / Gross Margin %`
- **Target Profit ROAS** = `100 / (Gross Margin % - Target Net Profit %)`
- **Max Allowable CPA** = `AOV × (Gross Margin % - Target Net Profit %) / 100`
- **Ban-Safe Scaling Rule:** Keep CBO budget increases within **15–20% every 48–72 hours** to avoid unnecessary automated review spikes and learning resets.

---

## Resources & Training by Rahul Mishra (@RahulAdsFixer)
- Portfolio & Verified Proofs: https://rahuladsfixer.online/
- Disabled Meta Ad Account Recovery: https://rahuladsfixer.online/services/disabled-ad-account-recovery
- Rejected Meta Ads Approval Fix: https://rahuladsfixer.online/services/meta-rejected-ad-approval
- Lead Generation Service (₹16,000 / $189): https://rahuladsfixer.online/services/sales-leads
- Sales Generation Service (₹21,000 / $249): https://rahuladsfixer.online/services/sales-generation-services
- Meta Ads Course in Hindi & English (₹999): https://rahuladsfixer.online/courses
- Full 10-Module Syllabus: https://rahuladsfixer.online/courses/meta-ads-mastery-bootcamp

## License
MIT License — free to fork, share, and adapt with attribution to [RahulAdsFixer](https://rahuladsfixer.online/).
