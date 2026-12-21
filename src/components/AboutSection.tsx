import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';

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

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-20 sm:px-8 md:px-10 md:py-28"
      id="about"
      ref={secRef}
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 0%, rgba(56, 189, 248, 0.08) 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-[1080px] flex-col items-center gap-12 sm:gap-14 md:gap-16">
        <div className="flex flex-col items-center gap-7 sm:gap-9">
          <div className="rm-reveal text-center">
            <p
              className="handwriting text-[#BAE6FF]"
              style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}
            >
              @{rahulProfile.brandHandle}
            </p>
            <h2
              className="hero-heading mt-1 text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 7.8vw, 100px)' }}
            >
              About me
            </h2>
          </div>

          <div
            className="rm-reveal flex flex-col gap-5 text-center"
            style={{ fontSize: 'clamp(0.95rem, 1.7vw, 1.16rem)', maxWidth: '880px' }}
          >
            {rahulProfile.aboutParagraphs.map((para, i) => (
              <p className="leading-relaxed font-normal text-[color:var(--text-body)]" key={i}>
                {para}
              </p>
            ))}
          </div>

          {/* Compact 2x2 / 4-col Bento Pillars */}
          <div className="rm-reveal grid w-full max-w-[920px] grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {rahulProfile.toolBadges.map((tb) => (
              <div
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-left"
                key={tb.name}
                style={{
                  background: 'rgba(186, 230, 255, 0.05)',
                  border: '1px solid rgba(186, 230, 255, 0.14)',
                }}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/15 text-[#38BDF8]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">{tb.name}</p>
                  <p className="truncate text-[11px] text-[#94A3B8]">{tb.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Key Metric Cards */}
        <div className="rm-reveal grid w-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {rahulProfile.aboutStats.map((stat, idx) => (
            <div
              className="group relative overflow-hidden rounded-card px-6 py-7 text-center sm:px-5 sm:py-8"
              key={stat.label}
              style={{
                background:
                  'linear-gradient(160deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 55%, rgba(255, 255, 255, 0.01) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow:
                  'rgba(255, 255, 255, 0.12) 0px 1px 0px inset, rgba(3, 7, 18, 0.45) 0px 18px 40px',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span
                aria-hidden="true"
                className="edge-light pointer-events-none"
                style={{ animationDelay: `${idx * -2.3}s` }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 -top-16 h-32 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(50% 100% at 50% 100%, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0) 100%)',
                }}
              />
              <p className="label-ui text-[10px] uppercase tracking-[0.18em] text-[#7C8798] sm:text-[11px]">
                {stat.label}
              </p>
              <p
                className="mt-3 font-black leading-none text-[#E8EDF3]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}
              >
                <span className="tabular-nums">{stat.value}</span>
              </p>
              <p className="mt-2 text-sm text-[color:var(--text-body)] sm:text-[15px]">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Creative Dual-Row Auto-Scrolling Proven Industries Stream */}
        <div className="rm-reveal w-full">
          <div className="mb-5 text-center">
            <p className="handwriting text-xl text-[#BAE6FF] sm:text-2xl">
              Rejected Ads Approved &amp; Scaled Safely
            </p>
            <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
              Proven Across 12+ Niches
            </h3>
          </div>

          <div className="-mx-5 space-y-3 overflow-hidden px-5 sm:-mx-8 sm:px-8">
            {/* Row 1 */}
            <div className="rm-marquee-wrap">
              {[0, 1].map((dup) => (
                <div
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="rm-marquee-track is-fast"
                  key={`ind1-${dup}`}
                >
                  {row1Industries.map((ind) => (
                    <div
                      className="flex items-center gap-3 rounded-full px-5 py-3"
                      key={`${dup}-${ind.name}`}
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(56,189,248,0.12) 0%, rgba(9,14,26,0.92) 100%)',
                        border: '1px solid rgba(56, 189, 248, 0.28)',
                      }}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="whitespace-nowrap text-sm font-bold text-white">
                        {ind.name}
                      </span>
                      <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-0.5 label-ui text-[10px] uppercase tracking-[0.08em] text-[#BAE6FF]">
                        {ind.tag}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Row 2 Reverse */}
            <div className="rm-marquee-wrap">
              {[0, 1].map((dup) => (
                <div
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="rm-marquee-track is-reverse"
                  key={`ind2-${dup}`}
                >
                  {row2Industries.map((ind) => (
                    <div
                      className="flex items-center gap-3 rounded-full px-5 py-3"
                      key={`${dup}-${ind.name}`}
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(124,92,255,0.14) 0%, rgba(9,14,26,0.92) 100%)',
                        border: '1px solid rgba(186, 230, 255, 0.22)',
                      }}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span className="whitespace-nowrap text-sm font-bold text-white">
                        {ind.name}
                      </span>
                      <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-0.5 label-ui text-[10px] uppercase tracking-[0.08em] text-[#BAE6FF]">
                        {ind.tag}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Career & Experience Spotlight (Clean Tabs, Zero Text Dump) */}
        <div className="rm-reveal w-full">
          <div className="mb-5 text-center">
            <p className="handwriting text-xl text-[#BAE6FF] sm:text-2xl">Career Track</p>
            <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
              Experience &amp; Background
            </h3>
          </div>

          <div
            className="relative overflow-hidden rounded-card p-5 sm:p-8"
            style={{
              background:
                'linear-gradient(160deg, rgba(255, 255, 255, 0.05) 0%, rgba(9, 14, 26, 0.88) 100%)',
              border: '1px solid rgba(186, 230, 255, 0.16)',
              boxShadow: '0 24px 60px rgba(3, 5, 11, 0.65)',
            }}
          >
            {/* Interactive Role Selector Pills */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3">
              {rahulProfile.experiences.map((exp, idx) => {
                const active = activeExpIdx === idx;
                return (
                  <button
                    className={`shrink-0 cursor-pointer rounded-full px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] transition-all duration-200 ${
                      active
                        ? 'bg-[#38BDF8] text-[#050810] shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                        : 'bg-white/5 text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                    }`}
                    key={exp.company}
                    type="button"
                    onClick={() => setActiveExpIdx(idx)}
                  >
                    {exp.company.split('(')[0].trim()}
                  </button>
                );
              })}
            </div>

            {/* Active Experience Spotlight */}
            <div className="mt-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <p className="label-ui text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                    {currentExp.company}
                  </p>
                  <h4 className="text-lg font-extrabold text-white sm:text-xl">
                    {currentExp.role}
                  </h4>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                {currentExp.bullets.map((b, i) => (
                  <div
                    className="rounded-2xl p-4 text-sm leading-relaxed text-[color:var(--text-body)]"
                    key={i}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(186, 230, 255, 0.1)',
                    }}
                  >
                    <span className="mb-1.5 block label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                      0{i + 1} · Impact
                    </span>
                    {b}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-[#38BDF8]/10 px-4 py-3 border border-[#38BDF8]/25">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span className="label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF]">
                  Education:
                </span>
                <span className="text-sm font-medium text-white">{rahulProfile.education}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
