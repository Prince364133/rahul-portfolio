import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import {
  serviceCapabilityDesks,
  servicePackages,
  specializedIndustries,
} from '../data/growthServicesAndCoursesData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface ServicesSectionProps {
  onNavigate: (path: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  const secRef = useRef<HTMLElement>(null);
  const [pkgView, setPkgView] = useState<Record<string, 'overview' | 'workflow'>>({});

  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-in');
        });
      },
      { threshold: 0.08 }
    );
    el.querySelectorAll('.rm-reveal').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const toggleView = (slug: string, mode: 'overview' | 'workflow') => {
    setPkgView((prev) => ({ ...prev, [slug]: mode }));
  };

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    trackEvent('services_section_nav', { target: path });
    onNavigate(path);
  };

  return (
    <section
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] px-5 pb-24 pt-[100px] text-white sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
      id="services"
      ref={secRef}
      style={{
        background: 'linear-gradient(180deg, #070B15 0%, #050810 100%)',
        boxShadow: 'inset 0 1px 0 rgba(186, 230, 255, 0.16)',
      }}
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="rm-reveal text-center">
          <p
            className="handwriting text-[#BAE6FF]"
            style={{ fontSize: 'clamp(1.35rem, 3vw, 2rem)' }}
          >
            @{rahulProfile.brandHandle} · Lead &amp; Sales Generation
          </p>
          <h2
            className="hero-heading mt-1 font-black uppercase leading-none tracking-tight sm:mt-2"
            style={{ fontSize: 'clamp(2.5rem, 7.6vw, 96px)' }}
          >
            Services
          </h2>
          <p
            className="mx-auto mt-4 max-w-[760px] leading-relaxed text-[color:var(--text-body)]"
            style={{ fontSize: 'clamp(0.92rem, 1.35vw, 1.05rem)' }}
          >
            Two all-inclusive done-for-you growth packages — full Meta &amp; Google Ads management, Server-Side CAPI, CRO landing pages, Hinglish creative scripts, and policy compliance audits. 50% upfront · 50% after 15 days.
          </p>
        </div>

        {/* 2 Flagship Service Package Cards */}
        <div className="rm-reveal mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {servicePackages.map((pkg, idx) => {
            const view = pkgView[pkg.slug] ?? 'overview';
            const isFlagship = pkg.slug === 'sales-generation-services';
            return (
              <article
                className="relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 sm:p-8"
                key={pkg.slug}
                style={{
                  background: isFlagship
                    ? 'linear-gradient(155deg, rgba(14, 34, 58, 0.92) 0%, rgba(9, 14, 26, 0.96) 100%)'
                    : 'rgba(9, 14, 26, 0.88)',
                  borderColor: isFlagship
                    ? 'rgba(56, 189, 248, 0.45)'
                    : 'rgba(186, 230, 255, 0.16)',
                  boxShadow: isFlagship
                    ? '0 24px 70px rgba(0, 0, 0, 0.55), 0 0 42px rgba(56, 189, 248, 0.12)'
                    : '0 18px 46px rgba(0, 0, 0, 0.45)',
                }}
              >
                {isFlagship && (
                  <span
                    aria-hidden="true"
                    className="edge-light pointer-events-none"
                    style={{ animationDuration: '6s' }}
                  />
                )}

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-3 py-1 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                      {pkg.badge}
                    </span>
                    <div className="inline-flex rounded-full border border-white/15 bg-[#050810]/80 p-0.5">
                      <button
                        className={`cursor-pointer rounded-full px-3 py-1 label-ui text-[10px] uppercase tracking-[0.08em] transition ${
                          view === 'overview'
                            ? 'bg-[#38BDF8] text-[#050810]'
                            : 'text-[#CBD5E1] hover:text-white'
                        }`}
                        type="button"
                        onClick={() => toggleView(pkg.slug, 'overview')}
                      >
                        Overview
                      </button>
                      <button
                        className={`cursor-pointer rounded-full px-3 py-1 label-ui text-[10px] uppercase tracking-[0.08em] transition ${
                          view === 'workflow'
                            ? 'bg-[#38BDF8] text-[#050810]'
                            : 'text-[#CBD5E1] hover:text-white'
                        }`}
                        type="button"
                        onClick={() => toggleView(pkg.slug, 'workflow')}
                      >
                        4-Step Flow
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-black text-white sm:text-3xl">
                      {pkg.name}
                    </h3>
                    <div className="text-right">
                      <span className="text-3xl font-black text-[#38BDF8]">{pkg.priceInr}</span>
                      <span className="ml-1.5 text-sm font-semibold text-[#CBD5E1]">
                        ({pkg.priceUsd})
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 label-ui text-[11px] uppercase tracking-[0.08em] text-[#BAE6FF]/90">
                    All Server CAPI Included · {pkg.splitNote}
                  </p>

                  {view === 'overview' ? (
                    <>
                      <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                        {pkg.summary}
                      </p>
                      <ul className="mt-5 space-y-2.5">
                        {pkg.cardBullets.map((b) => (
                          <li
                            className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                            key={b}
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {pkg.workflowSteps.map((st) => (
                        <div
                          className="rounded-2xl border border-white/10 bg-[#050810]/70 p-3.5"
                          key={st.step}
                        >
                          <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                            Step {st.step}
                          </span>
                          <h4 className="mt-1 text-sm font-extrabold text-white">{st.title}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                            {st.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-6 space-y-3 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-medium text-emerald-300/95">
                    ✓ 100% your ad account &amp; pixel · Ad spend paid directly to Meta · Remaining 50% after Day 15
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                  <a
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition-transform hover:scale-[1.03]"
                    href={buildWhatsAppHref(
                      rahulProfile.whatsappUrl,
                      `Hi RahulAdsFixer, I want to start the ${pkg.name} service package (${pkg.priceInr} / ${pkg.priceUsd} — 50/50 split).`
                    )}
                    rel="noreferrer noopener"
                    style={{
                      background:
                        'linear-gradient(123deg, rgb(56, 189, 248) 7%, rgb(125, 211, 252) 45%, rgb(186, 230, 255) 100%)',
                    }}
                    target="_blank"
                    onClick={() =>
                      trackEvent('whatsapp_cta_clicked', {
                        location: 'home_services_section',
                        service: pkg.slug,
                      })
                    }
                  >
                    Get Now ↗
                  </a>
                  <a
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-white transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                    href={`/services/${pkg.slug}`}
                    onClick={(e) => handleNav(e, `/services/${pkg.slug}`)}
                  >
                    View Details <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <span className="ml-auto hidden text-[11px] font-medium text-[#94A3B8] sm:inline">
                    Pack 0{idx + 1}
                  </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 10 Specialized Industries Strip */}
        <div className="rm-reveal mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="label-ui text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
              {specializedIndustries.length} Specialized Industries We Work With
            </h3>
            <span className="text-xs text-[#94A3B8]">
              2 Service Packs · 50% Upfront · 50% After 15 Days
            </span>
          </div>
          <div className="rm-marquee-wrap rm-marquee-wrap--always-slide -mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track"
                key={`srv-ind-${dup}`}
              >
                {specializedIndustries.map((ind) => (
                  <div
                    className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#BAE6FF]/[0.18] bg-[#090E1A] px-4 py-2.5"
                    key={`${dup}-${ind.id}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    <span className="whitespace-nowrap text-xs font-bold text-white sm:text-sm">
                      {ind.name}
                    </span>
                    <span className="whitespace-nowrap rounded-full bg-[#38BDF8]/[0.12] px-2 py-0.5 label-ui text-[9px] uppercase tracking-[0.08em] text-[#7DD3FC]">
                      {ind.recommendedLabel}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 6 Core Service Capabilities & Account Desks */}
        <div className="rm-reveal mt-12">
          <h3 className="mb-5 text-center label-ui text-xs uppercase tracking-[0.18em] text-[#BAE6FF]">
            Core Service Capabilities &amp; Account Desks
          </h3>
          <div className="rm-marquee-wrap rm-marquee-wrap--always-slide -mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track"
                key={`srv-desk-${dup}`}
              >
                {serviceCapabilityDesks.map((desk) => (
                  <div
                    className="w-[270px] shrink-0 overflow-hidden rounded-[20px] border border-[#BAE6FF]/[0.14] bg-[#090E1A] transition-colors hover:border-[#38BDF8]/45 sm:w-[300px]"
                    key={`${dup}-${desk.id}`}
                  >
                    <img
                      alt={desk.title}
                      className="h-[160px] w-full bg-white object-contain"
                      loading="lazy"
                      src={desk.image}
                    />
                    <div className="p-4">
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 label-ui text-[9px] uppercase tracking-[0.1em] text-[#38BDF8]">
                        {desk.tag}
                      </span>
                      <h4 className="mt-2.5 text-sm font-extrabold text-white">{desk.title}</h4>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#94A3B8]">
                        {desk.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="rm-reveal mt-10 flex justify-center">
          <a
            className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/[0.12] px-7 py-3.5 label-ui text-xs uppercase tracking-[0.1em] text-[#BAE6FF] transition-all hover:bg-[#38BDF8] hover:text-[#050810]"
            href="/services"
            onClick={(e) => handleNav(e, '/services')}
          >
            Open Full Services Page <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
