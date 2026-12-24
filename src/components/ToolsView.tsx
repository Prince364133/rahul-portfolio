import React, { useMemo, useState } from 'react';
import { ArrowLeft, AlertTriangle, CheckCircle2, Calculator, ShieldCheck, Download } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

function triggerDownloadMarkdown(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface ToolsViewProps {
  toolSlug: 'meta-ad-policy-checker' | 'roas-scaling-calculator';
  onNavigate: (path: string) => void;
}

interface RiskRule {
  pattern: RegExp;
  label: string;
  severity: 'High' | 'Medium';
  fix: string;
}

const RISK_RULES: RiskRule[] = [
  {
    pattern: /\b(are you|do you suffer|struggling with|tired of your|overweight|diabetic|broke|single and)\b/i,
    label: 'Personal Attribute Implication',
    severity: 'High',
    fix: 'Meta prohibits implying direct knowledge of a user trait or condition. Rewrite in third-person ("How adults support...") or focus on the product mechanism.',
  },
  {
    pattern: /\b(cure|cures|heal|treat|prevent disease|miracle|100% guaranteed|guaranteed results|lose \d+\s?(kg|lbs|pounds))\b/i,
    label: 'Medical Cure / Unrealistic Outcome Claim',
    severity: 'High',
    fix: 'Replace cure or timeframe guarantees with authentic customer routines, ingredient quality, and compliant disclaimers.',
  },
  {
    pattern: /\b(make \$\d+|earn \$\d+|passive income|get rich|guaranteed profit|100x|roi guaranteed)\b/i,
    label: 'Prohibited Financial Promise',
    severity: 'High',
    fix: 'Shift copy toward education, strategy frameworks, and skill-building with visible risk disclosure.',
  },
  {
    pattern: /\b(cbd|thc|marijuana|cannabis|steroid|viagra|casino|betting|jackpot)\b/i,
    label: 'Restricted Keyword Classifier Trigger',
    severity: 'High',
    fix: 'Even legal products can trigger false positives on direct substance/betting terms. Use compliant bridge positioning and verify local Meta authorization requirements.',
  },
  {
    pattern: /\b(before and after|click here now|act fast|last chance ever|shocking secret)\b/i,
    label: 'Sensational / Clickbait Framing',
    severity: 'Medium',
    fix: 'Use straightforward value hooks backed by verified proof numbers rather than engagement bait.',
  },
];

export const ToolsView: React.FC<ToolsViewProps> = ({ toolSlug, onNavigate }) => {
  // Policy Checker state
  const [niche, setNiche] = useState('Nutra & Supplements');
  const [headline, setHeadline] = useState('Are you tired of stubborn belly fat? Cure it in 14 days!');
  const [primaryText, setPrimaryText] = useState(
    'Struggling with slow metabolism? Our 100% guaranteed Ayurvedic formula helps you lose 10kg fast with zero effort.'
  );
  const [scanned, setScanned] = useState(true);

  // ROAS Calculator state
  const [aov, setAov] = useState(85);
  const [marginPct, setMarginPct] = useState(62);
  const [targetProfitPct, setTargetProfitPct] = useState(25);
  const [currentSpend, setCurrentSpend] = useState(250);

  const scanReport = useMemo(() => {
    const combined = `${headline}\n${primaryText}`;
    const hits = RISK_RULES.filter((r) => r.pattern.test(combined));
    const penalty = hits.reduce((acc, h) => acc + (h.severity === 'High' ? 28 : 14), 0);
    const score = Math.max(12, Math.min(100, 100 - penalty));
    const status = score >= 80 ? 'Low Policy Risk' : score >= 50 ? 'Moderate Risk — Needs Edit' : 'High Rejection Risk';
    return { hits, score, status };
  }, [headline, primaryText]);

  const calc = useMemo(() => {
    const safeMargin = Math.max(10, Math.min(95, marginPct));
    const grossProfitPerOrder = (aov * safeMargin) / 100;
    const breakEvenRoas = +(100 / safeMargin).toFixed(2);
    const effectiveNetMargin = Math.max(5, safeMargin - targetProfitPct);
    const targetRoas = +(100 / effectiveNetMargin).toFixed(2);
    const maxCpa = +((aov * effectiveNetMargin) / 100).toFixed(2);
    const safeNextDailyBudget = Math.round(currentSpend * 1.2);
    const safeMonthlyScale = safeNextDailyBudget * 30;
    return {
      grossProfitPerOrder,
      breakEvenRoas,
      targetRoas,
      maxCpa,
      safeNextDailyBudget,
      safeMonthlyScale,
    };
  }, [aov, marginPct, targetProfitPct, currentSpend]);

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      <div className="border-b border-white/10 bg-[#070B16]/90 pt-16 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a
            className="inline-flex items-center gap-2 label-ui text-xs uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            RahulAdsFixer Home
          </a>
          <div className="flex flex-wrap gap-2">
            <a
              className={`rounded-full px-3.5 py-1.5 label-ui text-[11px] uppercase tracking-[0.08em] ${
                toolSlug === 'meta-ad-policy-checker'
                  ? 'bg-[#38BDF8] text-[#050810]'
                  : 'border border-white/15 bg-white/5 text-white hover:border-[#38BDF8]'
              }`}
              href="/tools/meta-ad-policy-checker"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools/meta-ad-policy-checker');
              }}
            >
              Ad Policy Checker
            </a>
            <a
              className={`rounded-full px-3.5 py-1.5 label-ui text-[11px] uppercase tracking-[0.08em] ${
                toolSlug === 'roas-scaling-calculator'
                  ? 'bg-[#38BDF8] text-[#050810]'
                  : 'border border-white/15 bg-white/5 text-white hover:border-[#38BDF8]'
              }`}
              href="/tools/roas-scaling-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools/roas-scaling-calculator');
              }}
            >
              ROAS Scale Calculator
            </a>
          </div>
        </div>
      </div>

      <section className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-[1040px]">
          {toolSlug === 'meta-ad-policy-checker' ? (
            <>
              <p className="handwriting text-xl text-[#BAE6FF]">Free Compliance Utility</p>
              <h1 className="hero-heading mt-1 font-black uppercase leading-none tracking-tight text-3xl sm:text-5xl">
                Meta Ad Copy Policy Risk Checker
              </h1>
              <p className="mt-3 max-w-[720px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Paste your Meta ad headline and primary text to spot personal-attribute flags, medical cure phrasing, or restricted triggers before submitting to Ads Manager.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-[22px] border border-white/15 bg-[#090E1A] p-5 sm:p-6 lg:col-span-6">
                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="nicheSel">
                      Industry / Vertical
                    </label>
                    <select
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
                      id="nicheSel"
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                    >
                      {rahulProfile.provenIndustries.map((ind) => (
                        <option key={ind.name} value={ind.name}>
                          {ind.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="adHeadline">
                      Ad Headline
                    </label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
                      id="adHeadline"
                      type="text"
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="adPrimary">
                      Primary Ad Text
                    </label>
                    <textarea
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
                      id="adPrimary"
                      rows={5}
                      value={primaryText}
                      onChange={(e) => setPrimaryText(e.target.value)}
                    />
                  </div>

                  <button
                    className="w-full cursor-pointer rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.1em] text-[#050810] transition hover:bg-[#7DD3FC]"
                    type="button"
                    onClick={() => {
                      setScanned(true);
                      trackEvent('tool_policy_scanned', {
                        niche,
                        score: scanReport.score,
                        flags: scanReport.hits.length,
                      });
                    }}
                  >
                    Run Policy Scan
                  </button>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-white p-5 text-[#0F172A] sm:p-6 lg:col-span-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div>
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        {niche} · Pre-Flight Score
                      </span>
                      <h2 className="mt-0.5 text-2xl font-black text-[#0F172A]">{scanReport.status}</h2>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-xl font-black text-blue-700 border border-blue-200">
                      {scanReport.score}
                    </div>
                  </div>

                  {scanned && (
                    <div className="mt-4 space-y-3">
                      {scanReport.hits.length === 0 ? (
                        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                          <div>
                            <p className="font-bold">Zero obvious keyword triggers found.</p>
                            <p className="mt-1 text-slate-600">
                              Also audit your creative visual overlays, Business Manager domain verification, and destination landing bridge before ramping budget.
                            </p>
                          </div>
                        </div>
                      ) : (
                        scanReport.hits.map((h) => (
                          <div
                            className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm"
                            key={h.label}
                          >
                            <div className="flex items-center gap-2 font-bold text-amber-900">
                              <AlertTriangle className="h-4 w-4 text-amber-600" />
                              {h.label} ({h.severity} Risk)
                            </div>
                            <p className="mt-1.5 text-slate-700 leading-relaxed">{h.fix}</p>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  <div className="mt-6 rounded-2xl bg-[#0B1220] p-4 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                      <ShieldCheck className="h-4 w-4" /> Need Done-For-You Approval?
                    </div>
                    <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                      Send this copy + niche directly to RahulAdsFixer on WhatsApp for compliant rewrite & safe scaling review.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-[#050810]"
                        href={buildWhatsAppHref(
                          rahulProfile.whatsappUrl,
                          `Hi RahulAdsFixer, I checked my ${niche} ad copy (Score: ${scanReport.score}/100) and need help approving/scaling my Meta ads.`
                        )}
                        rel="noreferrer noopener"
                        target="_blank"
                        onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'policy_checker_tool', niche })}
                      >
                        Fix My Ad With RahulAdsFixer ↗
                      </a>
                      <button
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
                        type="button"
                        onClick={() => {
                          trackEvent('lead_magnet_downloaded', { asset: 'policy_audit_checklist', niche });
                          const md = `# Meta Ad Pre-Flight Compliance Report\n\n- **Niche:** ${niche}\n- **Score:** ${scanReport.score}/100 (${scanReport.status})\n- **Headline:** ${headline}\n- **Primary Text:** ${primaryText}\n\n## Findings\n${scanReport.hits.length ? scanReport.hits.map((h) => `- **${h.label} (${h.severity})**: ${h.fix}`).join('\n') : '- Zero copy trigger flags detected.'}\n\n## Contact RahulAdsFixer\nWhatsApp: +91 9540 136 589 | https://rahuladsfixer.online\n`;
                          triggerDownloadMarkdown('RahulAdsFixer-Policy-Audit.md', md);
                        }}
                      >
                        <Download className="h-3.5 w-3.5" /> Save Report (.md)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="handwriting text-xl text-[#BAE6FF]">Free Unit Economics Tool</p>
              <h1 className="hero-heading mt-1 font-black uppercase leading-none tracking-tight text-3xl sm:text-5xl">
                ROAS &amp; Safe Meta Budget Scaling Calculator
              </h1>
              <p className="mt-3 max-w-[720px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Compute your exact break-even ROAS, maximum allowable CPA, and ban-safe +20% daily scale step—grounded in the same unit-economic discipline behind our 15.51x ROAS &amp; $7.24 CPA accounts.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-[22px] border border-white/15 bg-[#090E1A] p-5 sm:p-6 lg:col-span-5">
                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="aovInput">
                      Average Order / First Deposit Value ($)
                    </label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white"
                      id="aovInput"
                      min={1}
                      type="number"
                      value={aov}
                      onChange={(e) => setAov(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="marginInput">
                      Gross Product Margin (%)
                    </label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white"
                      id="marginInput"
                      max={95}
                      min={10}
                      type="number"
                      value={marginPct}
                      onChange={(e) => setMarginPct(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="profitInput">
                      Target Net Profit After Ad Spend (%)
                    </label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white"
                      id="profitInput"
                      max={80}
                      min={0}
                      type="number"
                      value={targetProfitPct}
                      onChange={(e) => setTargetProfitPct(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <label className="block label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]" htmlFor="spendInput">
                      Current Daily Ad Spend ($)
                    </label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white"
                      id="spendInput"
                      min={10}
                      type="number"
                      value={currentSpend}
                      onChange={(e) => setCurrentSpend(Number(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-white p-5 text-[#0F172A] sm:p-6 lg:col-span-7">
                  <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
                    <Calculator className="h-5 w-5 text-blue-700" />
                    <h2 className="text-xl font-black text-[#0F172A]">Recommended Meta Scaling Targets</h2>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3.5">
                    <div className="rounded-2xl border border-blue-200/70 bg-blue-50/70 p-4">
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">Break-Even ROAS</span>
                      <p className="mt-1 text-2xl font-black text-[#0F172A]">{calc.breakEvenRoas}x</p>
                    </div>
                    <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4">
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-700">Target Profit ROAS</span>
                      <p className="mt-1 text-2xl font-black text-[#0F172A]">{calc.targetRoas}x</p>
                    </div>
                    <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/70 p-4">
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-indigo-700">Max Allowable CPA</span>
                      <p className="mt-1 text-2xl font-black text-[#0F172A]">${calc.maxCpa}</p>
                    </div>
                    <div className="rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4">
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-amber-800">Next Safe Daily Cap (+20%)</span>
                      <p className="mt-1 text-2xl font-black text-[#0F172A]">${calc.safeNextDailyBudget}/day</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    Keeping each CBO budget increase within 15–20% every 48–72 hours protects delivery stability and helps prevent unnecessary automated Meta review spikes.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-white hover:bg-blue-700"
                      href={buildWhatsAppHref(
                        rahulProfile.whatsappUrl,
                        `Hi RahulAdsFixer, my target CPA is $${calc.maxCpa} (${calc.targetRoas}x ROAS) and I want to scale past $${currentSpend}/day safely.`
                      )}
                      rel="noreferrer noopener"
                      target="_blank"
                      onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'roas_calculator_tool' })}
                    >
                      Scale This Funnel With RahulAdsFixer ↗
                    </a>
                    <button
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-4 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-[#0F172A] hover:border-blue-600"
                      type="button"
                      onClick={() => {
                        trackEvent('lead_magnet_downloaded', { asset: 'roas_scaling_plan' });
                        const md = `# Safe Meta Ads Scaling Plan\n\n- **AOV / Deposit:** $${aov}\n- **Gross Margin:** ${marginPct}%\n- **Break-Even ROAS:** ${calc.breakEvenRoas}x\n- **Target Profit ROAS:** ${calc.targetRoas}x\n- **Max Allowable CPA:** $${calc.maxCpa}\n- **Next Safe Daily Cap (+20% rule):** $${calc.safeNextDailyBudget}/day\n\nGenerated via https://rahuladsfixer.online/tools/roas-scaling-calculator\n`;
                        triggerDownloadMarkdown('RahulAdsFixer-Scaling-Plan.md', md);
                      }}
                    >
                      <Download className="h-3.5 w-3.5" /> Save Plan (.md)
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
