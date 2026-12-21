import React, { useEffect, useRef } from 'react';
import { rahulProfile } from '../data/rahulData';

export const AboutSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);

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

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8 md:px-10 md:py-32"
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
        <div className="flex flex-col items-center gap-8 sm:gap-10 md:gap-12">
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
            className="rm-reveal flex flex-col gap-6 text-center"
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)', maxWidth: '940px' }}
          >
            {rahulProfile.aboutParagraphs.map((para, i) => (
              <p className="leading-relaxed font-normal text-[color:var(--text-body)]" key={i}>
                {para}
              </p>
            ))}
          </div>

          {/* Core Toolkit Pills */}
          <div className="rm-reveal flex flex-wrap items-center justify-center gap-3">
            {rahulProfile.toolBadges.map((tb) => (
              <div
                className="glass-chip flex items-center gap-2.5 px-4 py-2 text-xs text-white"
                key={tb.name}
              >
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                <span className="font-semibold">{tb.name}</span>
                <span className="text-[#94A3B8]">· {tb.sub}</span>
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

        {/* Proven Industries & Rejected-Ad Approval Matrix */}
        <div className="rm-reveal w-full">
          <div className="mb-6 text-center">
            <p className="label-ui text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Ads Approved &amp; Scaled Safely Across
            </p>
            <h3 className="mt-2 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
              High-Compliance &amp; Commercial Industries
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {rahulProfile.provenIndustries.map((ind) => (
              <div
                className="rounded-2xl p-4 transition-colors duration-200 hover:border-[#38BDF8]/50"
                key={ind.name}
                style={{
                  background: 'rgba(9, 14, 26, 0.72)',
                  border: '1px solid rgba(186, 230, 255, 0.14)',
                }}
              >
                <p className="text-sm font-bold text-white">{ind.name}</p>
                <p className="mt-1 label-ui text-[10px] uppercase tracking-[0.1em] text-[#38BDF8]">
                  {ind.tag}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Work Experience & Education (Always Visible) */}
        <div className="rm-reveal w-full">
          <div className="mb-6 text-center">
            <p className="label-ui text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Career Track Record
            </p>
            <h3 className="mt-2 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
              Work Experience &amp; Education
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {rahulProfile.experiences.map((exp) => (
              <div
                className="rounded-card p-6"
                key={exp.company}
                style={{
                  background: 'rgba(9, 14, 26, 0.65)',
                  border: '1px solid rgba(186, 230, 255, 0.14)',
                }}
              >
                <p className="label-ui text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  {exp.company}
                </p>
                <h4 className="mt-1 text-lg font-bold text-white">{exp.role}</h4>
                <ul className="mt-3 space-y-2 text-sm text-[color:var(--text-body)]">
                  {exp.bullets.map((b, i) => (
                    <li className="flex gap-2" key={i}>
                      <span className="text-[#38BDF8]">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div
              className="rounded-card p-6 md:col-span-2"
              style={{
                background: 'rgba(56, 189, 248, 0.06)',
                border: '1px solid rgba(56, 189, 248, 0.22)',
              }}
            >
              <p className="label-ui text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Education
              </p>
              <p className="mt-1.5 text-base font-semibold text-white">
                {rahulProfile.education}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
