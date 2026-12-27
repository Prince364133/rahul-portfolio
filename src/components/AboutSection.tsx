import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';

const industrySlugMap: Record<string, string> = {
  'Nutra & Supplements': '/industries/nutra-meta-ads',
  'Ayurvedic & Herbal': '/industries/ayurvedic-meta-ads',
  'Medical & Healthcare': '/industries/medical-healthcare-meta-ads',
  'Gambling & iGaming': '/industries/gambling-igaming-meta-ads',
  'Stock Market & Trading': '/industries/crypto-stock-market-meta-ads',
  'CBD & Hemp Wellness': '/industries/cbd-hemp-meta-ads',
  'Adult & Wellness Toys': '/industries/adult-wellness-meta-ads',
  'Bitcoin & Crypto': '/industries/crypto-stock-market-meta-ads',
  'Blackhat World Niches': '/industries/black-hat-world-meta-ads',
  'E-Commerce Products': '/industries/ecommerce-roas-scaling',
  'Real Estate': '/industries/real-estate-meta-ads',
  'Health & Fitness': '/industries/medical-healthcare-meta-ads',
};

export const AboutSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const [activeExpIdx, setActiveExpIdx] = useState(0);

  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
          }
        });
      },
      { threshold: 0.08 }
    );
    el.querySelectorAll('.rm-reveal').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const row1Industries = rahulProfile.provenIndustries.slice(0, 6);
  const row2Industries = rahulProfile.provenIndustries.slice(6, 12);
  const currentExp = rahulProfile.experiences[activeExpIdx];

  const aboutCardMeta = [
    {
      label: '01 · Unit Economics & Scale',
      badgeCls: 'bg-blue-50 text-blue-700 border-blue-200/80',
    },
    {
      label: '02 · Approvals & Recovery',
      badgeCls: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    },
    {
      label: '03 · B2B Branding & Systems',
      badgeCls: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    },
  ];

  return (
    <section
      className="relative z-10 overflow-hidden rounded-t-[40px] px-5 pb-16 pt-16 sm:rounded-t-[50px] sm:px-8 sm:pb-20 sm:pt-20 md:rounded-t-[60px] md:px-10 md:pb-24 md:pt-24"
      id="about"
      ref={secRef}
      style={{ background: 'var(--surface)' }}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center gap-12 sm:gap-14 md:gap-16">
        {/* ABOUT ME — White-Mode Bento Story Cards (Same Light Aesthetic as Expertise) */}
        <div className="flex w-full flex-col items-center gap-7 sm:gap-9">
          <div className="rm-reveal text-center">
            <p
              className="handwriting text-[rgba(5,8,16,0.62)]"
              style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}
            >
              @{rahulProfile.brandHandle}
            </p>
            <h2
              className="hero-heading--on-surface mt-1 text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 7.6vw, 96px)' }}
            >
              About Me
            </h2>
          </div>

          {/* 3 White Story Cards (Replaces Long Dark Text Dump) */}
          <div className="rm-reveal grid w-full grid-cols-1 gap-4 md:grid-cols-3">
            {rahulProfile.aboutParagraphs.map((para, i) => {
              const meta = aboutCardMeta[i % aboutCardMeta.length];
              return (
                <article
                  className="flex flex-col justify-between rounded-[22px] border border-slate-200/90 bg-white p-5 text-left text-[#0F172A] transition-transform duration-300 hover:-translate-y-1 sm:p-6"
                  key={meta.label}
                  style={{
                    boxShadow:
                      '0 18px 42px rgba(15, 23, 42, 0.08), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
                  }}
                >
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.1em] ${meta.badgeCls}`}
                    >
                      {meta.label}
                    </span>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700 font-medium sm:text-[14.5px]">
                      {para}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4 White Specialty Pillars */}
          <div className="rm-reveal grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {rahulProfile.toolBadges.map((tb) => (
              <div
                className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 text-left shadow-[0_10px_26px_rgba(15,23,42,0.06)]"
                key={tb.name}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-200/70 bg-blue-50 text-blue-700">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#0F172A]">{tb.name}</p>
                  <p className="truncate text-[11px] font-medium text-slate-500">{tb.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 White Key Metric Cards: Ad Spend, Tracked Revenue, Experience, Peak ROAS */}
        <div className="rm-reveal grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {rahulProfile.aboutStats.map((stat, idx) => {
            const valColor = ['text-blue-700', 'text-emerald-700', 'text-slate-900', 'text-indigo-700'][idx % 4];
            return (
              <div
                className="flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-[24px] border border-slate-200/90 bg-white px-4 py-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:px-5 sm:py-7"
                key={stat.label}
                style={{
                  boxShadow:
                    '0 18px 42px rgba(15, 23, 42, 0.08), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
                }}
              >
                <p className="label-ui text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  {stat.label}
                </p>
                <p
                  className={`mt-2 whitespace-nowrap font-black leading-tight tracking-tight tabular-nums ${valColor}`}
                  style={{ fontSize: 'clamp(1.6rem, 2.3vw, 2.15rem)' }}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium leading-snug text-slate-600 sm:text-[13px]">
                  {stat.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* White-Mode Dual-Row Auto-Scrolling Proven Industries Stream */}
        <div className="rm-reveal w-full">
          <div className="mb-5 text-center">
            <p className="handwriting text-xl text-[rgba(5,8,16,0.62)] sm:text-2xl">
              Rejected Ads Approved &amp; Scaled Safely
            </p>
            <h3 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Proven Across 12+ Niches
            </h3>
          </div>

          <div className="-mx-5 space-y-3 overflow-hidden px-5 sm:-mx-8 sm:px-8">
            {/* Row 1 */}
            <div className="rm-marquee-wrap rm-marquee-wrap--always-slide">
              {[0, 1].map((dup) => (
                <div
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="rm-marquee-track is-fast"
                  key={`ind1-${dup}`}
                >
                  {row1Industries.map((ind) => (
                    <a
                      className="flex items-center gap-3 rounded-full border border-slate-200/90 bg-white px-5 py-3 shadow-sm transition hover:border-blue-400"
                      href={industrySlugMap[ind.name] || '/services'}
                      key={`${dup}-${ind.name}`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span className="whitespace-nowrap text-sm font-extrabold text-[#0F172A]">
                        {ind.name}
                      </span>
                      <span className="whitespace-nowrap rounded-full border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 label-ui text-[10px] font-bold uppercase tracking-[0.08em] text-blue-700">
                        {ind.tag}
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>

            {/* Row 2 Reverse */}
            <div className="rm-marquee-wrap rm-marquee-wrap--always-slide">
              {[0, 1].map((dup) => (
                <div
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="rm-marquee-track is-reverse"
                  key={`ind2-${dup}`}
                >
                  {row2Industries.map((ind) => (
                    <a
                      className="flex items-center gap-3 rounded-full border border-slate-200/90 bg-white px-5 py-3 shadow-sm transition hover:border-blue-400"
                      href={industrySlugMap[ind.name] || '/services'}
                      key={`${dup}-${ind.name}`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                      <span className="whitespace-nowrap text-sm font-extrabold text-[#0F172A]">
                        {ind.name}
                      </span>
                      <span className="whitespace-nowrap rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 label-ui text-[10px] font-bold uppercase tracking-[0.08em] text-indigo-700">
                        {ind.tag}
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* White-Mode Light Surface: Interactive Career & Experience Spotlight */}
        <div className="rm-reveal w-full">
          <div className="w-full">
            <div className="text-center">
              <p
                className="handwriting text-[rgba(5,8,16,0.62)]"
                style={{ fontSize: 'clamp(1.25rem, 2.8vw, 1.9rem)' }}
              >
                Career Track · Work &amp; Credentials
              </p>
              <h3
                className="hero-heading--on-surface mt-1 font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.1rem, 5.8vw, 68px)' }}
              >
                Experience &amp; Background
              </h3>
            </div>

            {/* Wrapped Clean White-Mode Role Selector Pills (Zero Horizontal Clipping) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-9">
              {rahulProfile.experiences.map((exp, idx) => {
                const active = activeExpIdx === idx;
                return (
                  <button
                    className={`cursor-pointer rounded-full px-4 py-2.5 label-ui text-[11px] uppercase tracking-[0.07em] transition-all duration-200 ${
                      active
                        ? 'bg-[#0B1220] text-white shadow-[0_10px_24px_rgba(11,18,32,0.22)]'
                        : 'border border-slate-300/80 bg-white/90 text-[#0F172A] shadow-sm hover:border-[#0B1220]/30 hover:bg-white'
                    }`}
                    key={exp.company}
                    type="button"
                    onClick={() => setActiveExpIdx(idx)}
                  >
                    0{idx + 1} · {exp.company.split('(')[0].trim()}
                  </button>
                );
              })}
            </div>

            {/* Crisp White Spotlight Card (Matches Expertise White Bento Cards) */}
            <div
              className="mt-6 rounded-[24px] border border-slate-200/90 bg-white p-5 text-[#0F172A] sm:mt-8 sm:p-8"
              style={{
                boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-start gap-3.5 sm:items-center">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-200/70 bg-blue-50 text-blue-700">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="label-ui text-[10px] uppercase tracking-[0.14em] text-blue-700 sm:text-[11px]">
                      {currentExp.company}
                    </p>
                    <h4 className="mt-0.5 text-lg font-extrabold leading-snug text-[#0F172A] sm:text-2xl">
                      {currentExp.role}
                    </h4>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-700 border border-emerald-200/80">
                  Role 0{activeExpIdx + 1} · Verified
                </span>
              </div>

              {/* 3 Structured White-Mode Impact Cards */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                {currentExp.bullets.map((b, i) => {
                  const pillStyles = [
                    'bg-blue-50 text-blue-700 border-blue-200/70',
                    'bg-emerald-50 text-emerald-700 border-emerald-200/70',
                    'bg-indigo-50 text-indigo-700 border-indigo-200/70',
                  ][i % 3];
                  return (
                    <div
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                      key={i}
                    >
                      <div>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.1em] ${pillStyles}`}
                        >
                          0{i + 1} · Impact
                        </span>
                        <p className="mt-3 text-sm leading-relaxed text-slate-700 font-medium">
                          {b}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Clean White-Mode Education Card */}
              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-blue-200/70 bg-blue-50/70 px-4 py-3.5 sm:px-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm border border-blue-100">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="label-ui text-[10.5px] font-bold uppercase tracking-[0.12em] text-blue-700">
                    Education:
                  </span>
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {rahulProfile.education}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
