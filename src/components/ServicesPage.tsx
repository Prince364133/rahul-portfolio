import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Maximize2,
  ShieldAlert,
  ShieldCheck,
  Search,
  Layers,
  Sparkles,
  Workflow,
  TrendingUp,
  X,
} from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import {
  CapabilityDeskItem,
  DivisionProofItem,
  ServicePackageItem,
  divisionProofCards,
  serviceCapabilityDesks,
  serviceExecutionPillars,
  servicePackages,
  servicesClientTestimonials,
  specializedIndustries,
  supportedAdPlatforms,
} from '../data/growthServicesAndCoursesData';
import { IndustryLanyardRack } from './IndustryLanyardRack';
import { PaymentModal, PaymentSelection } from './PaymentModal';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

const stepIcons = [Search, ShieldCheck, Layers, Sparkles, Workflow, TrendingUp];

const provenNicheRow1 = [
  { name: 'Sexual Wellness', tag: 'AGE-GATED & COMPLIANT', color: 'text-rose-700 bg-rose-50 border-rose-200' },
  { name: 'Health Industry', tag: 'CLINICS & SUPPLEMENTS', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { name: 'Ayurvedic & Herbal', tag: 'AYUSH SAFE CLAIMS', color: 'text-green-700 bg-green-50 border-green-200' },
  { name: 'Stock Market & Trading', tag: 'LEAD GEN & WEBINARS', color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { name: 'Gambling & Skill Gaming', tag: 'FIRST-DEPOSIT SCALE', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  { name: 'High-Scrutiny Niches', tag: 'COMPLIANCE-FIRST SCALING', color: 'text-amber-800 bg-amber-50 border-amber-200' },
];

const provenNicheRow2 = [
  { name: 'CBD & Hemp Wellness', tag: 'RESTRICTED APPROVALS', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { name: 'Adult & Sex Toys', tag: 'DISCREET INTIMATE D2C', color: 'text-pink-700 bg-pink-50 border-pink-200' },
  { name: 'Bitcoin & Crypto', tag: 'WEB3 & FINTECH ADS', color: 'text-amber-800 bg-amber-50 border-amber-200' },
  { name: 'Digital Products & E-Books', tag: 'INSTANT CHECKOUT ROAS', color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { name: 'E-Commerce & D2C', tag: '15.51X ROAS CATALOGS', color: 'text-sky-700 bg-sky-50 border-sky-200' },
  { name: 'Real Estate & B2B', tag: 'HIGH-TICKET PIPELINES', color: 'text-violet-700 bg-violet-50 border-violet-200' },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [pkgView, setPkgView] = useState<Record<string, 'overview' | 'workflow'>>({});
  const [deskFilter, setDeskFilter] = useState<'all' | 'edge' | 'recovery'>('all');
  const [proofFilter, setProofFilter] = useState<'all' | 'roas' | 'leads' | 'india'>('all');
  const [zoomedProof, setZoomedProof] = useState<DivisionProofItem | null>(null);
  const [zoomedDesk, setZoomedDesk] = useState<CapabilityDeskItem | null>(null);
  const [paySelection, setPaySelection] = useState<PaymentSelection | null>(null);

  const openPkgPay = (pkg: ServicePackageItem) => {
    setPaySelection({
      slug: pkg.slug,
      title: `${pkg.name} Service`,
      amountInr: Number(pkg.priceInr.replace(/[^0-9]/g, '')),
      amountUsd: Number(pkg.priceUsd.replace(/[^0-9]/g, '')),
      badge: pkg.badge,
      description: pkg.summary,
      splitLabel: pkg.splitNote,
    });
  };

  const openDefaultServicePay = (title = 'Lead Generation Service', isSales = false) => {
    setPaySelection({
      slug: isSales ? 'sales-generation-services' : 'sales-leads',
      title,
      amountInr: isSales ? 21000 : 16000,
      amountUsd: isSales ? 249 : 189,
      badge: isSales ? 'Sales Gen Pack' : 'Lead Gen Pack',
      description: 'Managed Meta & Google Ads, Server CAPI, CRO Funnels & Compliance Audits.',
      splitLabel: isSales
        ? '50% Before Starting (₹10,500) · 50% After 15 Days (₹10,500)'
        : '50% Before Starting (₹8,000) · 50% After 15 Days (₹8,000)',
    });
  };

  const filteredDesks =
    deskFilter === 'all'
      ? serviceCapabilityDesks
      : serviceCapabilityDesks.filter((d) => d.category === deskFilter);

  const filteredProofs =
    proofFilter === 'all'
      ? divisionProofCards
      : divisionProofCards.filter((p) => p.category === proofFilter);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    trackEvent('services_page_nav', { target: path });
    onNavigate(path);
  };

  const testRow1 = servicesClientTestimonials.slice(0, 3);
  const testRow2 = servicesClientTestimonials.slice(3, 6);

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      {/* Dark Hero */}
      <header className="px-5 pb-16 pt-24 sm:px-8 sm:pt-28 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <a
            className="inline-flex items-center gap-1.5 label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => handleNav(e, '/')}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </a>

          <p className="handwriting mt-5 text-2xl text-[#BAE6FF] sm:text-3xl">
            @{rahulProfile.brandHandle} · Growth Services Division
          </p>
          <h1
            className="hero-heading mt-1 font-black uppercase leading-[0.98] tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 6.2vw, 4.75rem)' }}
          >
            Lead &amp; Sales Generation Meta Ads Services
          </h1>
          <p className="mt-4 max-w-[780px] text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Tired of rejected ads, sudden restrictions, or agencies that vanish when campaigns stall? Choose one transparent package — Lead Generation (₹16,000) or Sales Generation (₹21,000) — with Server-Side CAPI, CRO landing pages, Hinglish scripts &amp; 50/50 milestone billing.
          </p>
          <p className="mt-3 text-xs font-semibold text-emerald-300/95">
            ✓ 100% your ad account &amp; pixel · Ad spend paid directly to Meta · Remaining 50% after Day 15
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              className="rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
              href="#packages"
            >
              View 2 Service Packs ↓
            </a>
            <button
              className="cursor-pointer rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#BAE6FF] transition hover:bg-[#38BDF8] hover:text-[#050810]"
              type="button"
              onClick={() => openDefaultServicePay('Sales Generation Service', true)}
            >
              Start With 50% Deposit ↗
            </button>
            <a
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white transition hover:border-[#38BDF8]"
              href={buildWhatsAppHref(
                rahulProfile.whatsappUrl,
                'Hi RahulAdsFixer, I have a quick question about Lead Generation (₹16,000) / Sales Generation (₹21,000) services.'
              )}
              rel="noreferrer noopener"
              target="_blank"
            >
              Ask on WhatsApp ↗
            </a>
            <a
              className="text-xs font-semibold text-[#94A3B8] underline underline-offset-4 hover:text-white"
              href="/courses"
              onClick={(e) => handleNav(e, '/courses')}
            >
              Or learn DIY (₹799) →
            </a>
          </div>
        </div>
      </header>

      {/* Light Surface Band: Auto-Sliding Lanyard Rack + Dual-Row Marquee + 2 Service Packages */}
      <section
        className="rounded-t-[40px] px-5 py-14 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-16 md:rounded-t-[60px] md:px-10"
        id="packages"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1280px] space-y-12">
          <IndustryLanyardRack onNavigate={onNavigate} />

          {/* 2 Flagship Service Package Cards */}
          <div className="mx-auto max-w-[1180px]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {servicePackages.map((pkg) => {
                const view = pkgView[pkg.slug] ?? 'overview';
                return (
                  <article
                    className="flex flex-col justify-between rounded-[26px] border border-slate-200/90 bg-white p-6 text-[#0F172A] sm:p-8"
                    key={pkg.slug}
                    style={{
                      boxShadow:
                        '0 22px 50px rgba(15, 23, 42, 0.09), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
                    }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                          {pkg.badge}
                        </span>
                        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5">
                          <button
                            className={`cursor-pointer rounded-full px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.08em] ${
                              view === 'overview'
                                ? 'bg-[#0B1220] text-white'
                                : 'text-slate-600'
                            }`}
                            type="button"
                            onClick={() => setPkgView((p) => ({ ...p, [pkg.slug]: 'overview' }))}
                          >
                            Overview
                          </button>
                          <button
                            className={`cursor-pointer rounded-full px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.08em] ${
                              view === 'workflow'
                                ? 'bg-[#0B1220] text-white'
                                : 'text-slate-600'
                            }`}
                            type="button"
                            onClick={() => setPkgView((p) => ({ ...p, [pkg.slug]: 'workflow' }))}
                          >
                            Workflow
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-2xl font-black text-[#0F172A] sm:text-3xl">
                          {pkg.name}
                        </h3>
                        <div>
                          <span className="text-3xl font-black text-blue-700">
                            {pkg.priceInr}
                          </span>
                          <span className="ml-1.5 text-sm font-bold text-slate-500">
                            ( {pkg.priceUsd} )
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-xs font-bold text-emerald-700">
                        All Server CAPI Included · {pkg.splitNote}
                      </p>

                      {view === 'overview' ? (
                        <>
                          <p className="mt-4 text-sm leading-relaxed text-slate-600">
                            {pkg.summary}
                          </p>
                          <ul className="mt-5 space-y-2.5">
                            {pkg.cardBullets.map((b) => (
                              <li
                                className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                                key={b}
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {pkg.workflowSteps.map((st) => (
                            <div
                              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                              key={st.step}
                            >
                              <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                                STEP {st.step}
                              </span>
                              <h4 className="mt-1 text-sm font-extrabold text-[#0F172A]">
                                {st.title}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                {st.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                      <button
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2563eb] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-white transition hover:bg-[#1d4ed8]"
                        type="button"
                        onClick={() => openPkgPay(pkg)}
                      >
                        Get Now (180pay) ↗
                      </button>
                      <a
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-[#0F172A] hover:border-[#0B1220]"
                        href={`/services/${pkg.slug}`}
                        onClick={(e) => handleNav(e, `/services/${pkg.slug}`)}
                      >
                        View Details <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: Core Service Capabilities & Account Desks SLIDER (with REAL Promo Banner Images!) */}
      <section
        className="rounded-t-[40px] px-5 py-20 text-white sm:rounded-t-[50px] sm:px-8 md:rounded-t-[60px] md:px-10"
        style={{
          background: 'linear-gradient(180deg, #070B15 0%, #050810 100%)',
          boxShadow: 'inset 0 1px 0 rgba(186, 230, 255, 0.16)',
        }}
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[700px]">
              <p className="label-ui text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Service Tracks · Edge Shield, Rejection Fix &amp; BM Recovery
              </p>
              <h2 className="hero-heading mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Core Service Capabilities &amp; Account Desks
              </h2>
              <p className="mt-2 text-sm text-[#CBD5E1]">
                Every creative below maps directly to our done-for-you execution—from Edge Shield and Account Protection to Rejection Troubleshooting, BM Recovery, and High-Scrutiny Growth.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Desks (6)' },
                { id: 'edge', label: 'Edge Shield & Protection (3)' },
                { id: 'recovery', label: 'Rejection & BM Recovery (3)' },
              ].map((tab) => (
                <button
                  className={`cursor-pointer rounded-full px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] transition ${
                    deskFilter === tab.id
                      ? 'bg-[#38BDF8] text-[#050810]'
                      : 'border border-white/15 bg-white/5 text-[#CBD5E1] hover:border-[#38BDF8]'
                  }`}
                  key={tab.id}
                  type="button"
                  onClick={() => setDeskFilter(tab.id as 'all' | 'edge' | 'recovery')}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Auto-Scrolling Slider of Promo Banners */}
          <div className="-mx-5 mt-8 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
            <div className="rm-marquee-wrap">
              {[0, 1].map((dup) => (
                <div
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="rm-marquee-track"
                  key={`desk-dup-${dup}`}
                >
                  {filteredDesks.map((desk) => (
                    <article
                      className="flex w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 bg-[#090E1A] sm:w-[340px]"
                      key={`${dup}-${desk.id}`}
                    >
                      <div className="p-3.5 pb-0">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#38BDF8]">
                            {desk.tag}
                          </span>
                          <button
                            className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-[#94A3B8] hover:text-white"
                            type="button"
                            onClick={() => setZoomedDesk(desk)}
                          >
                            <Maximize2 className="h-3 w-3" /> Zoom
                          </button>
                        </div>
                        <button
                          className="block w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white"
                          type="button"
                          onClick={() => setZoomedDesk(desk)}
                        >
                          <img
                            alt={desk.title}
                            className="h-[185px] w-full object-contain"
                            loading="lazy"
                            src={desk.image}
                          />
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h3 className="text-base font-extrabold text-white">{desk.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                            {desk.description}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                          <span className="text-[11px] font-medium text-[#64748B]">
                            Click to inspect
                          </span>
                          <button
                            className="cursor-pointer rounded-full bg-[#2563eb] px-4 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] text-white hover:bg-[#1d4ed8]"
                            type="button"
                            onClick={() =>
                              openDefaultServicePay(
                                desk.title,
                                desk.category === 'edge' || desk.id === 'high-scrutiny'
                              )
                            }
                          >
                            Get Now →
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Light Surface Band: 4 Pillars, 3 Metrics, Dual-Row 12+ Niches, 6-Step Bar, Proof Archive Slider (11), Testimonials Dual-Row Slider */}
      <section
        className="rounded-t-[40px] px-5 py-16 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1280px] space-y-16">
          {/* 4 Capability Pills + 3 Key Metrics + Proven Across 12+ Niches Dual-Row Marquee */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {rahulProfile.toolBadges.map((tb) => (
                <div
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm"
                  key={tb.name}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-[#0F172A]">{tb.name}</p>
                    <p className="truncate text-[11px] font-medium text-slate-500">{tb.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {serviceExecutionPillars.map((pil) => (
                <article
                  className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm"
                  key={pil.label}
                >
                  <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                    {pil.label}
                  </span>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pil.text}</p>
                </article>
              ))}
            </div>

            <div className="mx-auto grid max-w-[1060px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {rahulProfile.aboutStats.map((st, idx) => {
                const c = ['text-blue-600', 'text-emerald-700', 'text-slate-900', 'text-indigo-700'][idx % 4];
                return (
                  <div
                    className="flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-[24px] border border-slate-200 bg-white px-4 py-6 text-center shadow-[0_14px_34px_rgba(15,23,42,0.07)]"
                    key={st.label}
                  >
                    <p className="label-ui text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {st.label}
                    </p>
                    <p
                      className={`mt-2 whitespace-nowrap font-black leading-tight tracking-tight tabular-nums ${c}`}
                      style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2.05rem)' }}
                    >
                      {st.value}
                    </p>
                    <p className="mt-2 text-xs font-medium leading-snug text-slate-600">{st.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Dual-Row Auto-Scrolling Proven Across 12+ Industries */}
            <div>
              <div className="mb-5 text-center">
                <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">
                  Rejected Ads Approved &amp; Scaled Safely
                </p>
                <h2 className="hero-heading--on-surface mt-0.5 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  Proven Across 12+ Industries &amp; Strict Niches
                </h2>
              </div>
              <div className="-mx-5 space-y-3 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
                <div className="rm-marquee-wrap rm-marquee-wrap--always-slide">
                  {[0, 1].map((dup) => (
                    <div
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className="rm-marquee-track is-fast"
                      key={`pn1-${dup}`}
                    >
                      {provenNicheRow1.map((item) => (
                        <div
                          className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 shadow-sm"
                          key={`${dup}-${item.name}`}
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span className="whitespace-nowrap text-xs font-extrabold text-[#0F172A]">
                            {item.name}
                          </span>
                          <span
                            className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 label-ui text-[9px] font-bold uppercase tracking-[0.08em] ${item.color}`}
                          >
                            {item.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="rm-marquee-wrap rm-marquee-wrap--always-slide">
                  {[0, 1].map((dup) => (
                    <div
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className="rm-marquee-track is-reverse"
                      key={`pn2-${dup}`}
                    >
                      {provenNicheRow2.map((item) => (
                        <div
                          className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 shadow-sm"
                          key={`${dup}-${item.name}`}
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                          <span className="whitespace-nowrap text-xs font-extrabold text-[#0F172A]">
                            {item.name}
                          </span>
                          <span
                            className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 label-ui text-[9px] font-bold uppercase tracking-[0.08em] ${item.color}`}
                          >
                            {item.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 6-Step Execution Bar */}
          <div>
            <p className="label-ui mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              How {rahulProfile.brandHandle} Services Executes
            </p>
            <div className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm sm:grid-cols-3 md:grid-cols-6">
              {rahulProfile.processSteps.map((step, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                return (
                  <div
                    className="relative border-b border-r border-slate-100 p-4 md:border-b-0 md:p-5"
                    key={step.num}
                  >
                    <span className="absolute right-3 top-3 text-xl font-black text-slate-200">
                      {step.num}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-4 label-ui text-xs font-black uppercase tracking-[0.06em] text-[#0F172A]">
                      {step.title}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-[11px] text-slate-500">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dashboard Results (11) — AUTO-SCROLLING SLIDER with Filter Tabs */}
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 label-ui text-sm font-black uppercase tracking-[0.14em] text-[#0F172A]">
                <TrendingUp className="h-4 w-4 text-blue-700" />
                Dashboard Results ({divisionProofCards.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: `All Proofs ${divisionProofCards.length}` },
                  { id: 'roas', label: 'Sales & ROAS 3' },
                  { id: 'leads', label: 'Lead Gen (USD/EUR) 6' },
                  { id: 'india', label: 'India INR 2' },
                ].map((t) => (
                  <button
                    className={`cursor-pointer rounded-full px-4 py-1.5 label-ui text-[11px] font-bold transition ${
                      proofFilter === t.id
                        ? 'bg-[#2563eb] text-white'
                        : 'border border-slate-300 bg-white text-[#0F172A] hover:border-[#2563eb]'
                    }`}
                    key={t.id}
                    type="button"
                    onClick={() => setProofFilter(t.id as 'all' | 'roas' | 'leads' | 'india')}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="-mx-5 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
              <div className="rm-marquee-wrap">
                {[0, 1].map((dup) => (
                  <div
                    aria-hidden={dup === 1 ? 'true' : undefined}
                    className="rm-marquee-track"
                    key={`prf-dup-${dup}`}
                  >
                    {filteredProofs.map((item) => (
                      <button
                        className="group w-[300px] shrink-0 cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-white text-left shadow-[0_12px_28px_rgba(15,23,42,0.07)] transition hover:-translate-y-1 sm:w-[335px]"
                        key={`${dup}-${item.id}`}
                        type="button"
                        onClick={() => setZoomedProof(item)}
                      >
                        <div className="flex items-center justify-between px-4 py-2.5 text-[10px] font-bold">
                          <span className="flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" /> {item.market}
                          </span>
                          <span className="rounded-md border border-slate-200 px-2 py-0.5 text-slate-500">
                            ↗ Inspect
                          </span>
                        </div>
                        <div className="mx-3 overflow-hidden rounded-xl border border-slate-100 bg-white">
                          <img
                            alt={item.title}
                            className="h-[168px] w-full object-contain"
                            loading="lazy"
                            src={item.image}
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-black text-[#0F172A]">{item.title}</h3>
                          <p className="mt-1 text-xs font-semibold text-blue-700">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Client Testimonials — DUAL-ROW AUTO-SCROLLING SLIDER (Screenshot 1!) */}
          <div>
            <div className="mb-7 text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">Testimonials</p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black tracking-tight sm:text-4xl">
                “From the Brands &amp; Teams We&apos;ve Scaled”
              </h2>
            </div>

            <div className="-mx-5 space-y-4 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
              {[
                { row: testRow1, rev: false, id: 'tr1' },
                { row: testRow2, rev: true, id: 'tr2' },
              ].map(({ row, rev, id }) => (
                <div className="rm-marquee-wrap rm-marquee-wrap--always-slide" key={id}>
                  {[0, 1].map((dup) => (
                    <div
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className={`rm-marquee-track${rev ? ' is-reverse' : ''}`}
                      key={`${id}-${dup}`}
                    >
                      {row.map((t) => (
                        <article
                          className="flex w-[330px] shrink-0 flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm sm:w-[360px]"
                          key={`${id}-${dup}-${t.name}`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full label-ui text-[11px]"
                                  style={{ background: t.bg, color: t.color }}
                                >
                                  {t.initials}
                                </span>
                                <div>
                                  <p className="label-ui text-sm font-extrabold text-[#0F172A]">
                                    {t.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">{t.role}</p>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 label-ui text-[9px] font-bold text-emerald-700">
                                {t.metricBadge}
                              </span>
                            </div>
                            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                              {t.quote}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <span className="text-[11px] font-semibold text-slate-400">
                              {t.label}
                            </span>
                            <a
                              className="text-xs font-extrabold text-blue-700 hover:underline"
                              href="#packages"
                            >
                              See Package Scope →
                            </a>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Closing Band: CTA + Supported Platforms */}
      <section className="bg-[#050810] px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-[960px]">
          <span className="inline-flex rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-3.5 py-1 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
            100% Client Account Ownership · 180pay Checkout
          </span>
          <h2 className="hero-heading mt-4 text-2xl font-black uppercase tracking-tight sm:text-4xl">
            Ready to Launch? Get Your Service Inquiry Started in 30 Seconds
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              className="cursor-pointer rounded-full bg-[#38BDF8] px-7 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] hover:bg-[#7DD3FC]"
              type="button"
              onClick={() => openDefaultServicePay('Sales Generation Service', true)}
            >
              Get Now (180pay) ↗
            </button>
            <a
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
              href="/courses"
              onClick={(e) => handleNav(e, '/courses')}
            >
              Or Join ₹799 Masterclass →
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {supportedAdPlatforms.map((plat) => (
              <span
                className="rounded-full border border-white/10 bg-[#090E1A] px-3.5 py-1.5 text-xs font-semibold text-[#CBD5E1]"
                key={plat}
              >
                {plat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Zoom Modal */}
      {zoomedProof && (
        <div
          aria-modal="true"
          className="rm-modal-backdrop"
          role="dialog"
          onClick={() => setZoomedProof(null)}
        >
          <div className="rm-modal-card p-5 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  {zoomedProof.market}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{zoomedProof.title}</h3>
              </div>
              <button
                aria-label="Close snapshot"
                className="glass-chip flex h-9 w-9 cursor-pointer items-center justify-center text-white"
                type="button"
                onClick={() => setZoomedProof(null)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              alt={zoomedProof.title}
              className="max-h-[70vh] w-full rounded-xl bg-white object-contain"
              src={zoomedProof.image}
            />
          </div>
        </div>
      )}

      {/* Capability Banner Zoom Modal */}
      {zoomedDesk && (
        <div
          aria-modal="true"
          className="rm-modal-backdrop"
          role="dialog"
          onClick={() => setZoomedDesk(null)}
        >
          <div className="rm-modal-card max-w-[780px] p-5 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  {zoomedDesk.tag}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{zoomedDesk.title}</h3>
              </div>
              <button
                aria-label="Close preview"
                className="glass-chip flex h-9 w-9 cursor-pointer items-center justify-center text-white"
                type="button"
                onClick={() => setZoomedDesk(null)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              alt={zoomedDesk.title}
              className="max-h-[65vh] w-full rounded-xl object-contain"
              src={zoomedDesk.image}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#CBD5E1]">{zoomedDesk.description}</p>
              <button
                className="cursor-pointer rounded-full bg-[#38BDF8] px-5 py-2 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
                type="button"
                onClick={() => {
                  const title = zoomedDesk.title;
                  const isSales = zoomedDesk.category === 'edge';
                  setZoomedDesk(null);
                  openDefaultServicePay(title, isSales);
                }}
              >
                Get Now (180pay) ↗
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 180pay Payment Modal */}
      <PaymentModal selection={paySelection} onClose={() => setPaySelection(null)} />
    </div>
  );
};

interface ServicePackageDetailViewProps {
  pkg: ServicePackageItem;
  onNavigate: (path: string) => void;
}

export const ServicePackageDetailView: React.FC<ServicePackageDetailViewProps> = ({
  pkg,
  onNavigate,
}) => {
  const [paySelection, setPaySelection] = useState<PaymentSelection | null>(null);
  const desks = serviceCapabilityDesks.filter((d) => pkg.highlightDeskIds.includes(d.id));

  const openPay = () => {
    setPaySelection({
      slug: pkg.slug,
      title: `${pkg.name} Service`,
      amountInr: Number(pkg.priceInr.replace(/[^0-9]/g, '')),
      amountUsd: Number(pkg.priceUsd.replace(/[^0-9]/g, '')),
      badge: pkg.badge,
      description: pkg.summary,
      splitLabel: pkg.splitNote,
    });
  };

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      <header className="px-5 pb-14 pt-24 sm:px-8 sm:pt-28 md:pt-32">
        <div className="mx-auto max-w-[1040px]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <a className="hover:text-white" href="/" onClick={(e) => handleNav(e, '/')}>
              Home
            </a>
            <span>/</span>
            <a
              className="hover:text-white"
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
            >
              Services
            </a>
            <span>/</span>
            <span className="font-semibold text-[#38BDF8]">{pkg.name}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-3 py-1 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
              {pkg.badge}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 label-ui text-[10px] uppercase tracking-[0.1em] text-[#BAE6FF]">
              {pkg.proofHighlight}
            </span>
          </div>

          <h1 className="hero-heading mt-4 text-3xl font-black uppercase leading-tight sm:text-5xl">
            {pkg.name} Meta Ads Service · {pkg.priceInr} ({pkg.priceUsd})
          </h1>
          <p className="mt-3 text-lg font-semibold text-[#E2E8F0]">{pkg.heroTitle}</p>
          <p className="mt-3 max-w-[780px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {pkg.summary}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 rounded-[24px] border border-[#38BDF8]/30 bg-[#090E1A] p-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Service Package Pricing · 180pay
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">{pkg.priceInr}</span>
                <span className="text-base font-bold text-[#94A3B8]">/ {pkg.priceUsd}</span>
              </div>
              <p className="mt-1 text-xs font-bold text-[#BAE6FF]">{pkg.splitNote}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {pkg.onboardingNote}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#E2E8F0]">
                {pkg.packageHighlights.map((h) => (
                  <li className="flex items-start gap-2" key={h}>
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <div className="text-xs leading-relaxed text-[#94A3B8]">
                <p className="font-bold text-white">Timeline &amp; Ownership</p>
                <p className="mt-1">{pkg.timelineNote}</p>
                <p className="mt-2 font-semibold text-[#38BDF8]">
                  100% Client Account Ownership
                </p>
              </div>
              <button
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                type="button"
                onClick={openPay}
              >
                Request &amp; Pay (180pay) ↗
              </button>
            </div>
          </div>
        </div>
      </header>

      <section
        className="rounded-t-[40px] px-5 py-14 text-[#0F172A] sm:rounded-t-[50px] sm:px-8"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1040px] space-y-8">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-black text-[#0F172A]">Exact Deliverables You Receive</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {pkg.deliverables.map((d) => (
                <li
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                  key={d}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-[#0F172A]">Who This Service Is Built For</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {pkg.builtFor.map((b) => (
                  <li className="flex items-start gap-2" key={b}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-[#0F172A]">
                Explicit Scope Boundaries &amp; Exclusions
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {pkg.exclusions.map((ex) => (
                  <li className="flex items-start gap-2" key={ex}>
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {desks.map((d) => (
              <div
                className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm"
                key={d.id}
              >
                <img alt={d.title} className="h-[160px] w-full bg-white object-contain" src={d.image} />
                <div className="p-4">
                  <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">
                    {d.tag}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-[#0F172A]">{d.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{d.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black text-[#0F172A]">
              Service Terms, Compliance &amp; Billing Conditions
            </h2>
            <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
              {pkg.terms.map((tm, i) => (
                <li className="flex items-start gap-2.5" key={tm}>
                  <span className="label-ui text-xs font-bold text-blue-700">0{i + 1}.</span>
                  <span>{tm}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black text-[#0F172A]">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4">
              {pkg.faqs.map((f) => (
                <div className="border-t border-slate-100 pt-3 first:border-0 first:pt-0" key={f.q}>
                  <h3 className="text-base font-extrabold text-[#0F172A]">{f.q}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[#0B1220] p-6 text-white">
            <div>
              <span className="label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                Explore Our Complementary Growth Service
              </span>
              <h3 className="mt-1 text-xl font-black">
                {pkg.complementaryName} — {pkg.complementaryPrice}
              </h3>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
              href={`/services/${pkg.complementarySlug}`}
              onClick={(e) => handleNav(e, `/services/${pkg.complementarySlug}`)}
            >
              View {pkg.complementaryName} <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <PaymentModal selection={paySelection} onClose={() => setPaySelection(null)} />
    </div>
  );
};
