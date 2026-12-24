import React from 'react';
import { ArrowLeft, CheckCircle2, ShieldAlert } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import {
  comparisonGuide,
  comparisonVsPage,
  industryPlaybooks,
  servicePlaybooks,
} from '../data/seoPlaybooksData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface SubPageViewProps {
  pathname: string;
  onNavigate: (path: string) => void;
}

export const SubPageView: React.FC<SubPageViewProps> = ({ pathname, onNavigate }) => {
  const clean = pathname.replace(/\/+$/, '');

  const topBar = (crumb: string) => (
    <div className="border-b border-white/10 bg-[#070B16]/90 pt-16 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
          <a
            className="inline-flex items-center gap-1.5 label-ui uppercase tracking-[0.1em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Home
          </a>
          <span>/</span>
          <span className="truncate font-semibold text-white">{crumb}</span>
        </div>
        <a
          className="rounded-full bg-[#38BDF8] px-4 py-1.5 label-ui text-[11px] uppercase tracking-[0.08em] text-[#050810] hover:bg-[#7DD3FC]"
          href={buildWhatsAppHref(rahulProfile.whatsappUrl, `Hi RahulAdsFixer, I'm reaching out from ${clean}.`)}
          rel="noreferrer noopener"
          target="_blank"
          onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'subpage_topbar', route: clean })}
        >
          WhatsApp Rahul ↗
        </a>
      </div>
    </div>
  );

  // 1. Service Playbooks
  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '');
    const srv = servicePlaybooks.find((s) => s.slug === slug);
    if (srv) {
      const relCs = rahulProfile.caseStudies.find((c) => c.id === srv.relatedCaseStudyId);
      return (
        <div className="min-h-screen bg-[#050810] text-white">
          {topBar(srv.eyebrow)}
          <header className="px-5 pb-12 pt-12 sm:px-8 md:py-16">
            <div className="mx-auto max-w-[1040px]">
              <span className="inline-flex rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1 label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]">
                {srv.proofBadge}
              </span>
              <h1 className="hero-heading mt-4 font-black uppercase leading-[1.02] tracking-tight text-3xl sm:text-5xl">
                {srv.h1}
              </h1>
              <p className="mt-4 max-w-[740px] text-base leading-relaxed text-[#CBD5E1]">
                {srv.heroSub}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  className="rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
                  href={buildWhatsAppHref(rahulProfile.whatsappUrl, `Hi RahulAdsFixer, I need help with ${srv.h1}.`)}
                  rel="noreferrer noopener"
                  target="_blank"
                  onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'service_hero', service: srv.slug })}
                >
                  Request Ad Audit on WhatsApp ↗
                </a>
                <a
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
                  href="/tools/meta-ad-policy-checker"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/tools/meta-ad-policy-checker');
                  }}
                >
                  Test Ad Copy Policy Risk →
                </a>
              </div>
            </div>
          </header>

          <section className="rounded-t-[36px] px-5 py-14 text-[#0F172A] sm:px-8" style={{ background: 'var(--surface)' }}>
            <div className="mx-auto max-w-[1040px] space-y-10">
              <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-black text-[#0F172A]">{srv.problemTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {srv.problemPoints.map((pt) => (
                    <li className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700" key={pt}>
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="hero-heading--on-surface text-2xl font-black uppercase sm:text-3xl">
                  Execution Process
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {srv.solutionSteps.map((st) => (
                    <div className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm" key={st.step}>
                      <span className="label-ui text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700">
                        Step {st.step}
                      </span>
                      <h3 className="mt-1 text-lg font-extrabold text-[#0F172A]">{st.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-black text-[#0F172A]">What You Get</h2>
                  <ul className="mt-4 space-y-2.5">
                    {srv.deliverables.map((d) => (
                      <li className="flex items-start gap-2 text-sm font-medium text-slate-700" key={d}>
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {relCs && (
                  <div className="rounded-[22px] border border-blue-200 bg-white p-6 shadow-sm">
                    <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                      Related Verified Case Study
                    </span>
                    <h2 className="mt-1 text-xl font-black text-[#0F172A]">{relCs.name}</h2>
                    <p className="mt-2 text-sm text-slate-600">{relCs.description}</p>
                    <p className="mt-3 font-bold text-emerald-700 text-sm">{relCs.headlineMetric}</p>
                    <a
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white"
                      href={`/case-studies/${relCs.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/case-studies/${relCs.id}`);
                      }}
                    >
                      Inspect Full Metrics →
                    </a>
                  </div>
                )}
              </div>

              {srv.faqs.length > 0 && (
                <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                  <h2 className="text-xl font-black text-[#0F172A]">Frequently Asked Questions</h2>
                  <div className="mt-4 space-y-4">
                    {srv.faqs.map((f) => (
                      <div className="border-t border-slate-100 pt-3 first:border-0 first:pt-0" key={f.q}>
                        <h3 className="text-base font-extrabold text-[#0F172A]">{f.q}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      );
    }
  }

  // 2. Industry Niche Playbooks
  if (clean.startsWith('/industries/')) {
    const slug = clean.replace('/industries/', '');
    const ind = industryPlaybooks.find((i) => i.slug === slug);
    if (ind) {
      const relCs = rahulProfile.caseStudies.find((c) => c.id === ind.relatedCaseStudyId);
      return (
        <div className="min-h-screen bg-[#050810] text-white">
          {topBar(ind.name)}
          <header className="px-5 pb-12 pt-12 sm:px-8 md:py-16">
            <div className="mx-auto max-w-[1040px]">
              <span className="inline-flex rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1 label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]">
                {ind.badgeText} · RahulAdsFixer
              </span>
              <h1 className="hero-heading mt-4 font-black uppercase leading-[1.02] tracking-tight text-3xl sm:text-5xl">
                {ind.h1}
              </h1>
              <p className="mt-4 max-w-[740px] text-base leading-relaxed text-[#CBD5E1]">
                {ind.heroSummary}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ind.benchmarkProof.map((bp) => (
                  <div className="rounded-2xl border border-white/15 bg-[#090E1A] p-4" key={bp.label}>
                    <span className="label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">{bp.label}</span>
                    <p className="mt-1 text-lg font-black text-white">{bp.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  className="rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
                  href={buildWhatsAppHref(rahulProfile.whatsappUrl, `Hi RahulAdsFixer, I need help running/approving Meta Ads for ${ind.name}.`)}
                  rel="noreferrer noopener"
                  target="_blank"
                  onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'industry_hero', industry: ind.slug })}
                >
                  Approve My {ind.name} Ads ↗
                </a>
                <a
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
                  href="/tools/meta-ad-policy-checker"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/tools/meta-ad-policy-checker');
                  }}
                >
                  Scan Ad Copy Free →
                </a>
              </div>
            </div>
          </header>

          <section className="rounded-t-[36px] px-5 py-14 text-[#0F172A] sm:px-8" style={{ background: 'var(--surface)' }}>
            <div className="mx-auto max-w-[1040px] space-y-10">
              <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-black text-[#0F172A]">
                  Common {ind.name} Meta Policy Triggers &amp; Safe Fixes
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {ind.policyTriggers.map((pt) => (
                    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4" key={pt.trigger}>
                      <p className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-rose-700">
                        Flagged Trigger
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">{pt.trigger}</p>
                      <p className="mt-3 label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-700">
                        Compliant Fix
                      </p>
                      <p className="mt-1 text-sm text-slate-700">{pt.safeFix}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-black text-[#0F172A]">Safe Scaling Funnel Blueprint</h2>
                  <ol className="mt-4 space-y-3">
                    {ind.funnelBlueprint.map((step, i) => (
                      <li className="flex items-start gap-3 text-sm text-slate-700 font-medium" key={step}>
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-black text-blue-700">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {relCs && (
                  <div className="rounded-[22px] border border-blue-200 bg-white p-6 shadow-sm">
                    <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                      Supporting Proof Case Study
                    </span>
                    <h2 className="mt-1 text-xl font-black text-[#0F172A]">{relCs.name}</h2>
                    <p className="mt-2 text-sm text-slate-600">{relCs.description}</p>
                    <a
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white"
                      href={`/case-studies/${relCs.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/case-studies/${relCs.id}`);
                      }}
                    >
                      View Proof Breakdown →
                    </a>
                  </div>
                )}
              </div>

              {ind.faqs.length > 0 && (
                <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                  <h2 className="text-xl font-black text-[#0F172A]">{ind.name} Meta Ads FAQ</h2>
                  <div className="mt-4 space-y-4">
                    {ind.faqs.map((f) => (
                      <div className="border-t border-slate-100 pt-3 first:border-0 first:pt-0" key={f.q}>
                        <h3 className="text-base font-extrabold text-[#0F172A]">{f.q}</h3>
                        <p className="mt-1 text-sm text-slate-600">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      );
    }
  }

  // 3. Dedicated Case Study Route
  if (clean.startsWith('/case-studies/')) {
    const id = clean.replace('/case-studies/', '');
    const cs = rahulProfile.caseStudies.find((c) => c.id === id);
    if (cs) {
      return (
        <div className="min-h-screen bg-[#050810] text-white">
          {topBar(cs.name)}
          <article className="px-5 py-12 sm:px-8 md:py-16">
            <div className="mx-auto max-w-[960px]">
              <span className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                {cs.number} · {cs.year}
              </span>
              <h1 className="hero-heading mt-2 font-black uppercase leading-tight text-3xl sm:text-5xl">
                {cs.name}
              </h1>
              <p className="mt-3 text-base text-[#CBD5E1]">{cs.description}</p>

              <div className="mt-6 overflow-hidden rounded-[22px] border border-white/15 bg-[#090E1A]">
                <img
                  alt={cs.name}
                  className="w-full max-h-[420px] object-cover object-top"
                  src={cs.coverImage.startsWith('/') ? cs.coverImage : `/${cs.coverImage.replace(/^\.\//, '')}`}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {cs.subMetrics.map((m) => (
                  <div className="rounded-2xl border border-white/15 bg-[#090E1A] p-4" key={m.label}>
                    <span className="label-ui text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">{m.label}</span>
                    <p className="mt-1 text-xl font-black text-[#38BDF8]">{m.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 rounded-[24px] border border-slate-200 bg-white p-6 text-[#0F172A] sm:p-8 md:grid-cols-2">
                <div>
                  <h2 className="text-lg font-black text-[#0F172A]">Challenge &amp; Strategy</h2>
                  <p className="mt-2 text-sm text-slate-600">{cs.challenge}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {cs.strategy.map((s) => (
                      <li className="flex items-start gap-2" key={s}>
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-lg font-black text-[#0F172A]">Verified Results</h2>
                  <ul className="mt-3 space-y-2 text-sm font-medium text-slate-800">
                    {cs.results.map((r) => (
                      <li className="flex items-start gap-2" key={r}>
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    className="mt-6 inline-flex rounded-full bg-[#0B1220] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-white"
                    href={buildWhatsAppHref(rahulProfile.whatsappUrl, `Hi RahulAdsFixer, I saw the "${cs.name}" case study and want similar results.`)}
                    rel="noreferrer noopener"
                    target="_blank"
                    onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'case_study_page', id: cs.id })}
                  >
                    Scale Similar Results ↗
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      );
    }
  }

  // 4. Compliance Guide
  if (clean === `/guides/${comparisonGuide.slug}`) {
    return (
      <div className="min-h-screen bg-[#050810] text-white">
        {topBar('Compliance Checklist Guide')}
        <article className="px-5 py-12 sm:px-8 md:py-16">
          <div className="mx-auto max-w-[1000px]">
            <span className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
              Updated {comparisonGuide.updatedDate} · By {rahulProfile.fullName} (@{rahulProfile.brandHandle})
            </span>
            <h1 className="hero-heading mt-2 font-black uppercase leading-tight text-3xl sm:text-5xl">
              {comparisonGuide.h1}
            </h1>
            <p className="mt-3 text-base text-[#CBD5E1]">{comparisonGuide.summary}</p>

            <div className="mt-8 overflow-x-auto rounded-[24px] border border-slate-200 bg-white p-5 text-[#0F172A] sm:p-8">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4">Policy Area</th>
                    <th className="py-3 pr-4">Flagged Pattern</th>
                    <th className="py-3">Compliant Fix</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonGuide.triggerTable.map((row) => (
                    <tr className="border-b border-slate-100 last:border-0" key={row.category}>
                      <td className="py-4 pr-4 font-bold text-[#0F172A]">{row.category}</td>
                      <td className="py-4 pr-4 text-rose-700">{row.flaggedPattern}</td>
                      <td className="py-4 text-emerald-800 font-medium">{row.compliantFix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // 5. Comparison Page
  if (clean === `/compare/${comparisonVsPage.slug}`) {
    return (
      <div className="min-h-screen bg-[#050810] text-white">
        {topBar('Specialist vs Generic Buyer')}
        <article className="px-5 py-12 sm:px-8 md:py-16">
          <div className="mx-auto max-w-[1000px]">
            <span className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
              Updated {comparisonVsPage.updatedDate} · Comparison
            </span>
            <h1 className="hero-heading mt-2 font-black uppercase leading-tight text-3xl sm:text-5xl">
              {comparisonVsPage.h1}
            </h1>
            <p className="mt-3 text-base text-[#CBD5E1]">{comparisonVsPage.tldr}</p>

            <div className="mt-8 overflow-x-auto rounded-[24px] border border-slate-200 bg-white p-5 text-[#0F172A] sm:p-8">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4">Dimension</th>
                    <th className="py-3 pr-4">Generic Media Buyer</th>
                    <th className="py-3 text-blue-700">RahulAdsFixer</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonVsPage.rows.map((r) => (
                    <tr className="border-b border-slate-100 last:border-0" key={r.dimension}>
                      <td className="py-4 pr-4 font-bold">{r.dimension}</td>
                      <td className="py-4 pr-4 text-slate-600">{r.generic}</td>
                      <td className="py-4 font-semibold text-blue-900">{r.fixer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return null;
};
