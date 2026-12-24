import React from 'react';
import { rahulProfile } from '../data/rahulData';
import {
  comparisonGuide,
  comparisonVsPage,
  industryPlaybooks,
  servicePlaybooks,
} from '../data/seoPlaybooksData';
import { trackEvent } from '../utils/analytics';

interface SeoDirectoryBandProps {
  onNavigate: (path: string) => void;
}

export const SeoDirectoryBand: React.FC<SeoDirectoryBandProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    trackEvent('seo_hub_link_clicked', { target_path: path });
    onNavigate(path);
  };

  return (
    <section
      aria-label="Playbooks, industries, case studies and free tools"
      className="border-t border-white/10 bg-[#050810] px-5 py-16 text-white sm:px-8"
      id="playbooks"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-12 rounded-[22px] border border-white/10 bg-[#090E1A] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <p className="handwriting text-xl text-[#BAE6FF]">Direct Answers Before You Message</p>
              <h2 className="hero-heading mt-0.5 font-black uppercase tracking-tight text-xl sm:text-3xl">
                Compliance, Scope &amp; Engagement FAQ
              </h2>
            </div>
            <a
              className="text-xs font-semibold uppercase tracking-[0.1em] text-[#38BDF8] hover:underline"
              href="/pricing.md"
            >
              Engagement Models (.md) ↗
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#050810] p-4 sm:p-5">
              <h3 className="text-sm font-extrabold text-white">Do you use cloaking to approve Meta ads?</h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                No. Every approval uses cloaking-free compliant ad copy, visual hook edits, clean landing bridges, and Business Manager hygiene so campaigns stay live at scale.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#050810] p-4 sm:p-5">
              <h3 className="text-sm font-extrabold text-white">How quickly do you audit rejected ads?</h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                Initial copy, creative, and destination URL forensics start the same day after reviewing your Ads Manager rejections and Account Quality tab.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#050810] p-4 sm:p-5">
              <h3 className="text-sm font-extrabold text-white">Which strict &amp; commercial niches are supported?</h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                Nutra, Ayurvedic, Medical, Gambling/iGaming, Stock/Trading, CBD/Hemp, Adult Wellness, Bitcoin/Crypto, Blackhat World niches, Real Estate, E-Commerce &amp; B2B.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#050810] p-4 sm:p-5">
              <h3 className="text-sm font-extrabold text-white">Which markets &amp; billing currencies do you manage?</h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                US, European, and Indian ad accounts across USD, EUR, and INR — proven up to $90,739 single-account spend and 15.51x ROAS ($345,156 tracked revenue).
              </p>
            </div>
          </div>
        </div>

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="handwriting text-xl text-[#BAE6FF]">Explore by Service, Niche &amp; Proof</p>
            <h2 className="hero-heading mt-1 font-black uppercase tracking-tight text-2xl sm:text-4xl">
              Playbooks &amp; Free Meta Tools
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              className="rounded-full bg-[#38BDF8] px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-[#050810]"
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
            >
              Services (₹16K / ₹21K) ↗
            </a>
            <a
              className="rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-[#BAE6FF] hover:bg-[#38BDF8] hover:text-[#050810]"
              href="/courses"
              onClick={(e) => handleNav(e, '/courses')}
            >
              Courses (₹999) ↗
            </a>
            <a
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
              href="/tools/meta-ad-policy-checker"
              onClick={(e) => handleNav(e, '/tools/meta-ad-policy-checker')}
            >
              Ad Policy Checker ↗
            </a>
            <a
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
              href="/tools/roas-scaling-calculator"
              onClick={(e) => handleNav(e, '/tools/roas-scaling-calculator')}
            >
              ROAS Scale Calculator ↗
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[20px] border border-white/10 bg-[#090E1A] p-5">
            <h3 className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
              Core Services &amp; Guides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a
                  className="font-semibold text-[#BAE6FF] hover:text-[#38BDF8] transition-colors"
                  href="/services"
                  onClick={(e) => handleNav(e, '/services')}
                >
                  All Growth Services (Hub) →
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#38BDF8] transition-colors"
                  href="/services/sales-leads"
                  onClick={(e) => handleNav(e, '/services/sales-leads')}
                >
                  Lead Generation Meta Ads Service India (₹16,000) →
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#38BDF8] transition-colors"
                  href="/services/sales-generation-services"
                  onClick={(e) => handleNav(e, '/services/sales-generation-services')}
                >
                  Sales Generation &amp; Server CAPI Service (₹21,000) →
                </a>
              </li>
              <li>
                <a
                  className="font-semibold text-[#BAE6FF] hover:text-[#38BDF8] transition-colors"
                  href="/courses"
                  onClick={(e) => handleNav(e, '/courses')}
                >
                  Meta Ads Course in Hindi &amp; English (₹999) →
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#38BDF8] transition-colors"
                  href="/courses/meta-ads-mastery-bootcamp"
                  onClick={(e) => handleNav(e, '/courses/meta-ads-mastery-bootcamp')}
                >
                  Facebook Ads Mastery Bootcamp (10 Modules) →
                </a>
              </li>
              {servicePlaybooks.map((s) => (
                <li key={s.slug}>
                  <a
                    className="hover:text-[#38BDF8] transition-colors"
                    href={`/services/${s.slug}`}
                    onClick={(e) => handleNav(e, `/services/${s.slug}`)}
                  >
                    {s.h1} →
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="hover:text-[#38BDF8] transition-colors"
                  href={`/guides/${comparisonGuide.slug}`}
                  onClick={(e) => handleNav(e, `/guides/${comparisonGuide.slug}`)}
                >
                  Meta Ad Policy Compliance Checklist →
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#38BDF8] transition-colors"
                  href={`/compare/${comparisonVsPage.slug}`}
                  onClick={(e) => handleNav(e, `/compare/${comparisonVsPage.slug}`)}
                >
                  Compliance Specialist vs Generic Buyer →
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#090E1A] p-5">
            <h3 className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
              Industry Compliance Playbooks
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#CBD5E1]">
              {industryPlaybooks.map((ind) => (
                <li key={ind.slug}>
                  <a
                    className="hover:text-[#38BDF8] transition-colors"
                    href={`/industries/${ind.slug}`}
                    onClick={(e) => handleNav(e, `/industries/${ind.slug}`)}
                  >
                    {ind.name} Meta Ads →
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#090E1A] p-5">
            <h3 className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
              Indexed Case Studies &amp; Specs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              {rahulProfile.caseStudies.slice(0, 6).map((cs) => (
                <li key={cs.id}>
                  <a
                    className="hover:text-[#38BDF8] transition-colors"
                    href={`/case-studies/${cs.id}`}
                    onClick={(e) => handleNav(e, `/case-studies/${cs.id}`)}
                  >
                    {cs.name} →
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <a
                  className="font-semibold text-[#BAE6FF] hover:text-[#38BDF8]"
                  href="/blog"
                  onClick={(e) => handleNav(e, '/blog')}
                >
                  Meta Ads Blog &amp; Technical Guides →
                </a>
              </li>
              <li className="text-xs text-[#94A3B8]">
                <a className="hover:text-[#38BDF8]" href="/llms.txt">llms.txt</a> ·{' '}
                <a className="hover:text-[#38BDF8]" href="/llms-full.txt">llms-full.txt</a> ·{' '}
                <a className="hover:text-[#38BDF8]" href="/services.md">services.md</a> ·{' '}
                <a className="hover:text-[#38BDF8]" href="/pricing.md">pricing.md</a> ·{' '}
                <a className="hover:text-[#38BDF8]" href="/sitemap.xml">sitemap.xml</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
