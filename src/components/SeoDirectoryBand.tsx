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
              href="/tools/meta-ad-policy-checker"
              onClick={(e) => handleNav(e, '/tools/meta-ad-policy-checker')}
            >
              Free Ad Policy Checker ↗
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
              <li className="pt-2 border-t border-white/10 text-xs text-[#94A3B8]">
                <a className="hover:text-[#38BDF8]" href="/llms.txt">llms.txt</a> ·{' '}
                <a className="hover:text-[#38BDF8]" href="/services.md">services.md</a> ·{' '}
                <a className="hover:text-[#38BDF8]" href="/sitemap.xml">sitemap.xml</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
