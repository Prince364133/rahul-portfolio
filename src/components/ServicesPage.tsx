import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Search,
  Layers,
  Sparkles,
  Workflow,
  TrendingUp,
  Lock,
  Cpu,
  LifeBuoy,
  Flame,
  X,
} from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import {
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
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

const deskIcons = [ShieldCheck, Lock, Cpu, LifeBuoy, Layers, Flame];
const stepIcons = [Search, ShieldCheck, Layers, Sparkles, Workflow, TrendingUp];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [pkgView, setPkgView] = useState<Record<string, 'overview' | 'workflow'>>({});
  const [deskFilter, setDeskFilter] = useState<'all' | 'edge' | 'recovery'>('all');
  const [proofFilter, setProofFilter] = useState<'all' | 'roas' | 'leads' | 'global'>('all');
  const [zoomedProof, setZoomedProof] = useState<DivisionProofItem | null>(null);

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
            Lead Generation &amp; Sales Generation
          </h1>
          <p className="mt-4 max-w-[780px] text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Two all-inclusive growth services: Lead Generation and Sales Generation. Includes full Meta &amp; Google Ads management, Server-Side CAPI, CRO landing pages, Hinglish creative scripts, and policy compliance audits.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              className="rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
              href="#packages"
            >
              View 2 Service Packs ↓
            </a>
            <a
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white transition hover:border-[#38BDF8]"
              href="/courses"
              onClick={(e) => handleNav(e, '/courses')}
            >
              Explore ₹999 Masterclass →
            </a>
            <a
              className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#BAE6FF] transition hover:bg-[#38BDF8] hover:text-[#050810]"
              href={buildWhatsAppHref(
                rahulProfile.whatsappUrl,
                'Hi RahulAdsFixer, I want to inquire about your Lead Generation / Sales Generation services.'
              )}
              rel="noreferrer noopener"
              target="_blank"
            >
              WhatsApp Inquiry ↗
            </a>
          </div>
        </div>
      </header>

      {/* Light Surface Band: 2 Service Packages + 10 Specialized Industries */}
      <section
        className="rounded-t-[40px] px-5 py-16 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10"
        id="packages"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1120px] space-y-16">
          {/* 2 Service Packages */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)] sm:text-2xl">
                2 Service Packs · 50% Upfront · 50% After 15 Days
              </p>
              <h2
                className="hero-heading--on-surface mt-1 font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2rem, 5.4vw, 4rem)' }}
              >
                All-Inclusive Growth Packs
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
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
                      <a
                        className="inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-white transition hover:bg-blue-700"
                        href={buildWhatsAppHref(
                          rahulProfile.whatsappUrl,
                          `Hi RahulAdsFixer, I want to book ${pkg.name} (${pkg.priceInr} / ${pkg.priceUsd}).`
                        )}
                        rel="noreferrer noopener"
                        target="_blank"
                      >
                        Get Now ↗
                      </a>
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

          {/* All 10 Specialized Industries */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)] sm:text-2xl">
                Strict &amp; High-Growth Verticals
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                All 10 Specialized Industries We Work With
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {specializedIndustries.map((ind) => (
                <article
                  className="flex flex-col justify-between rounded-[22px] border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.07)] transition-transform hover:-translate-y-0.5"
                  key={ind.id}
                >
                  <div>
                    <span className="label-ui text-[9px] font-bold uppercase tracking-[0.14em] text-blue-700">
                      {ind.eyebrow}
                    </span>
                    <h3 className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
                      {ind.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">{ind.subtitle}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {ind.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {ind.chips.map((c) => (
                        <span
                          className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold text-slate-700"
                          key={c}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <a
                      className="text-xs font-extrabold text-blue-700 hover:underline"
                      href={`/services/${ind.recommendedSlug}`}
                      onClick={(e) => handleNav(e, `/services/${ind.recommendedSlug}`)}
                    >
                      {ind.recommendedLabel}
                    </a>
                    <a
                      className="rounded-full bg-[#0B1220] px-3.5 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] text-white hover:bg-blue-700"
                      href={buildWhatsAppHref(
                        rahulProfile.whatsappUrl,
                        `Hi RahulAdsFixer, I need help running Meta/Google Ads for ${ind.name} (${ind.recommendedLabel}).`
                      )}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Get Now ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: Core Capabilities Desks + 6-Step Execution + Division Overview */}
      <section
        className="rounded-t-[40px] px-5 py-20 text-white sm:rounded-t-[50px] sm:px-8 md:rounded-t-[60px] md:px-10"
        style={{
          background: 'linear-gradient(180deg, #070B15 0%, #050810 100%)',
          boxShadow: 'inset 0 1px 0 rgba(186, 230, 255, 0.16)',
        }}
      >
        <div className="mx-auto max-w-[1120px] space-y-16">
          {/* 6 Core Service Capabilities */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[#BAE6FF] sm:text-2xl">
                Service Tracks · Edge Shield, Rejection Fix &amp; BM Recovery
              </p>
              <h2 className="hero-heading mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Core Service Capabilities &amp; Account Desks
              </h2>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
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

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDesks.map((desk, i) => {
                const Icon = deskIcons[i % deskIcons.length];
                return (
                  <div
                    className="flex flex-col justify-between rounded-[22px] border border-[#BAE6FF]/15 bg-[#090E1A] p-5"
                    key={desk.id}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/[0.12] text-[#38BDF8]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-[#38BDF8]/[0.12] px-2.5 py-0.5 label-ui text-[10px] uppercase tracking-[0.08em] text-[#7DD3FC]">
                          {desk.tag}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-extrabold text-white">{desk.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {desk.description}
                      </p>
                    </div>
                    <a
                      className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white hover:border-[#38BDF8] hover:text-[#38BDF8]"
                      href={buildWhatsAppHref(
                        rahulProfile.whatsappUrl,
                        `Hi RahulAdsFixer, I need help with "${desk.title}".`
                      )}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Get Now ↗
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Performance Division Pillars + Stats */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[#BAE6FF]">
                @{rahulProfile.brandHandle} · Performance Division
              </p>
              <h2 className="hero-heading mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Real Execution Across 12+ Niches
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {serviceExecutionPillars.map((pil) => (
                <article
                  className="rounded-[22px] border border-white/[0.12] bg-[#090E1A] p-6"
                  key={pil.label}
                >
                  <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                    {pil.label}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{pil.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {rahulProfile.aboutStats.map((st) => (
                <div
                  className="rounded-[22px] border border-[#38BDF8]/25 bg-[#090E1A] px-5 py-6 text-center"
                  key={st.label}
                >
                  <p className="label-ui text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                    {st.label}
                  </p>
                  <p className="mt-2 text-3xl font-black text-[#38BDF8] sm:text-4xl">
                    {st.value}
                  </p>
                  <p className="mt-1.5 text-xs text-[#CBD5E1]">{st.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How Execution Works 6-Step Bar */}
          <div>
            <p className="label-ui mb-5 text-center text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
              How {rahulProfile.brandHandle} Services Executes
            </p>
            <div className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-[#BAE6FF]/15 bg-[#090E1A] sm:grid-cols-3 md:grid-cols-6">
              {rahulProfile.processSteps.map((step, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                return (
                  <div
                    className="border-b border-r border-white/10 p-4 md:border-b-0 md:p-5"
                    key={step.num}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/[0.12] text-[#38BDF8]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-4 label-ui text-sm uppercase tracking-[0.06em] text-white">
                      {step.num} · {step.title}
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-xs text-[#94A3B8]">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Light Surface Band: Proof Archive + Testimonials */}
      <section
        className="rounded-t-[40px] px-5 py-16 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1120px] space-y-16">
          {/* Proof Archive */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">
                Live Ads Manager Snapshots
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Proof Archive
              </h2>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {[
                  { id: 'all', label: `All Proofs (${divisionProofCards.length})` },
                  { id: 'roas', label: 'Sales & ROAS (3)' },
                  { id: 'leads', label: 'Lead Gen USD/EUR (4)' },
                  { id: 'global', label: 'Global & Forms (2)' },
                ].map((t) => (
                  <button
                    className={`cursor-pointer rounded-full px-4 py-2 label-ui text-[11px] font-bold uppercase tracking-[0.08em] ${
                      proofFilter === t.id
                        ? 'bg-[#0B1220] text-white'
                        : 'border border-slate-300 bg-white text-[#0F172A]'
                    }`}
                    key={t.id}
                    type="button"
                    onClick={() => setProofFilter(t.id as 'all' | 'roas' | 'leads' | 'global')}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProofs.map((item) => (
                <button
                  className="group cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-white text-left shadow-[0_14px_34px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
                  key={item.id}
                  type="button"
                  onClick={() => setZoomedProof(item)}
                >
                  <div className="h-[170px] w-full overflow-hidden bg-[#060B16]">
                    <img
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      loading="lazy"
                      src={item.image}
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">
                        {item.market}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-extrabold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Client Testimonials */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">Testimonials</p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black tracking-tight sm:text-4xl">
                “From the Brands &amp; Teams We&apos;ve Scaled”
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicesClientTestimonials.map((t) => (
                <article
                  className="flex flex-col justify-between rounded-[22px] border border-slate-200/90 bg-white p-5 shadow-sm"
                  key={t.name}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full label-ui text-[11px]"
                          style={{ background: t.bg, color: t.color }}
                        >
                          {t.initials}
                        </span>
                        <div>
                          <p className="label-ui text-sm text-[#0F172A]">{t.name}</p>
                          <p className="text-xs text-slate-500">{t.role}</p>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{t.quote}</p>
                  </div>
                  <span className="mt-4 inline-flex w-fit rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 label-ui text-[10px] font-bold text-blue-700">
                    {t.metricBadge}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Closing Band: CTA + Supported Platforms */}
      <section className="bg-[#050810] px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-[960px]">
          <span className="inline-flex rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-3.5 py-1 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
            100% Client Account Ownership
          </span>
          <h2 className="hero-heading mt-4 text-2xl font-black uppercase tracking-tight sm:text-4xl">
            Ready to Launch? Get Your Service Inquiry Started in 30 Seconds
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              className="rounded-full bg-[#38BDF8] px-7 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] hover:bg-[#7DD3FC]"
              href={buildWhatsAppHref(
                rahulProfile.whatsappUrl,
                'Hi RahulAdsFixer, I am ready to start Lead Generation / Sales Generation.'
              )}
              rel="noreferrer noopener"
              target="_blank"
            >
              Get Now on WhatsApp ↗
            </a>
            <a
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
              href="/courses"
              onClick={(e) => handleNav(e, '/courses')}
            >
              Or Join ₹999 Masterclass →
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
  const desks = serviceCapabilityDesks.filter((d) => pkg.highlightDeskIds.includes(d.id));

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
            {pkg.name} · {pkg.priceInr} ({pkg.priceUsd})
          </h1>
          <p className="mt-3 text-lg font-semibold text-[#E2E8F0]">{pkg.heroTitle}</p>
          <p className="mt-3 max-w-[780px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {pkg.summary}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 rounded-[24px] border border-[#38BDF8]/30 bg-[#090E1A] p-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Service Package Pricing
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
                <p className="mt-2 text-[#38BDF8] font-semibold">
                  100% Client Account Ownership
                </p>
              </div>
              <a
                className="flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                href={buildWhatsAppHref(
                  rahulProfile.whatsappUrl,
                  `Hi RahulAdsFixer, I want to request the ${pkg.name} package (${pkg.priceInr} / ${pkg.priceUsd} — 50/50 split).`
                )}
                rel="noreferrer noopener"
                target="_blank"
              >
                Request This Service ↗
              </a>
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

          <div>
            <h2 className="hero-heading--on-surface text-2xl font-black uppercase">
              Execution Blueprint &amp; Timeline
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {pkg.workflowSteps.map((st) => (
                <div
                  className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm"
                  key={st.step}
                >
                  <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                    STEP {st.step}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold text-[#0F172A]">{st.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {desks.map((d) => (
              <div
                className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm"
                key={d.id}
              >
                <span className="label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">
                  {d.tag}
                </span>
                <h3 className="mt-1.5 text-base font-extrabold text-[#0F172A]">{d.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{d.description}</p>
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
    </div>
  );
};
