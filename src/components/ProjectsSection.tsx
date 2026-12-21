import React, { useEffect, useRef, useState } from 'react';
import { Search, ShieldCheck, Layers, Sparkles, Workflow, TrendingUp, X } from 'lucide-react';
import { CampaignCaseStudy, rahulProfile } from '../data/rahulData';

const stepIcons = [Search, ShieldCheck, Layers, Sparkles, Workflow, TrendingUp];

export const ProjectsSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const [selectedStudy, setSelectedStudy] = useState<CampaignCaseStudy | null>(null);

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

  const acquisitionCards = rahulProfile.caseStudies.filter((c) => c.category === 'acquisition');
  const leadCards = rahulProfile.caseStudies.filter((c) => c.category === 'leads');

  const renderShelfRow = (
    items: CampaignCaseStudy[],
    label: string,
    reverse = false
  ) => (
    <div className="mt-10 sm:mt-14">
      <div className="row-label mx-auto mb-5 flex max-w-[860px] items-center px-2">
        <span aria-hidden="true" className="row-label-rule row-label-rule--left" />
        <svg
          aria-hidden="true"
          className="row-label-star"
          style={{ filter: 'drop-shadow(rgba(56, 189, 248, 0.55) 0px 0px 6px)' }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 0c.55 6.6 4.85 10.9 11.45 11.45C16.85 12 12.55 16.3 12 22.9c-.55-6.6-4.85-10.9-11.45-11.45C7.15 10.9 11.45 6.6 12 0Z"
            fill="currentColor"
          />
        </svg>
        <p className="row-label-text">{label}</p>
        <svg
          aria-hidden="true"
          className="row-label-star"
          style={{ filter: 'drop-shadow(rgba(56, 189, 248, 0.55) 0px 0px 6px)' }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 0c.55 6.6 4.85 10.9 11.45 11.45C16.85 12 12.55 16.3 12 22.9c-.55-6.6-4.85-10.9-11.45-11.45C7.15 10.9 11.45 6.6 12 0Z"
            fill="currentColor"
          />
        </svg>
        <span aria-hidden="true" className="row-label-rule row-label-rule--right" />
      </div>

      <div className="rm-marquee-wrap -mx-5 px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10 py-3">
        {[0, 1].map((dup) => (
          <div
            aria-hidden={dup === 1 ? 'true' : undefined}
            className={`rm-marquee-track${reverse ? ' is-reverse' : ''}`}
            key={dup}
          >
            {items.map((cs, idx) => (
              <div
                className="group w-[290px] shrink-0 sm:w-[350px] md:w-[390px]"
                key={`${dup}-${cs.id}`}
                style={
                  {
                    '--edge-accent': cs.accent,
                    '--edge-rest': 'rgba(11, 18, 32, 0.2)',
                  } as React.CSSProperties
                }
              >
                <button
                  aria-label={`${cs.name} — open case study`}
                  className="shelf-card relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-card bg-white p-2.5 text-left transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5"
                  type="button"
                  onClick={() => setSelectedStudy(cs)}
                >
                  <span
                    aria-hidden="true"
                    className="edge-light edge-light--card pointer-events-none z-10"
                    style={{ animationDelay: `${idx * -1.4}s` }}
                  />
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-[12px]">
                    <div className="relative h-[165px] w-full overflow-hidden bg-[#0B1220] sm:h-[185px]">
                      <img
                        alt={`${cs.name} — dashboard preview`}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                        src={cs.coverImage}
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to bottom, rgba(5,8,16,0.28) 0%, transparent 40%, rgba(5,8,16,0.6) 100%)',
                        }}
                      />
                      <div className="absolute left-3 right-3 top-3 flex flex-wrap gap-1.5">
                        {cs.tags.slice(0, 2).map((t) => (
                          <span
                            className="label-ui rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] tracking-[0.01em] shadow-sm"
                            key={t}
                            style={{ color: '#0B1220' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="absolute bottom-2.5 left-3 rounded-full bg-[#050810]/85 px-2.5 py-1 text-[10px] font-semibold text-[#BAE6FF] backdrop-blur-sm border border-[#38BDF8]/30">
                        {cs.headlineMetric}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
                      <div className="mb-1.5 flex items-center gap-2">
                        <span
                          className="label-ui text-[10px] uppercase tracking-[0.18em]"
                          style={{ color: cs.accent }}
                        >
                          {cs.number}
                        </span>
                        <span className="label-ui text-[10px] uppercase tracking-[0.18em] text-[#A6AEBB]">
                          / {cs.year}
                        </span>
                      </div>
                      <h3 className="text-base font-bold leading-snug tracking-tight text-[#0B1220] transition-colors duration-300 group-hover:text-[color:var(--edge-accent)] sm:text-lg">
                        {cs.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A6675] sm:text-sm">
                        {cs.description}
                      </p>
                      <span className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#7C8798] transition-colors duration-300 group-hover:text-[#0B1220]">
                        <span>view case study</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] px-5 pb-20 pt-[100px] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
      id="projects"
      ref={secRef}
      style={{
        background: 'linear-gradient(180deg, #070B15 0%, #050810 100%)',
        boxShadow: 'inset 0 1px 0 rgba(186, 230, 255, 0.16)',
      }}
    >
      <p
        className="handwriting rm-reveal text-center text-[#BAE6FF]"
        style={{ fontSize: 'clamp(1.35rem, 3vw, 2rem)' }}
      >
        Verified Campaign Results
      </p>
      <h2
        className="hero-heading rm-reveal mb-10 mt-1 text-center font-black uppercase leading-none tracking-tight sm:mb-14 sm:mt-2 md:mb-16"
        style={{ fontSize: 'clamp(2.35rem, 7.8vw, 100px)' }}
      >
        Campaign Shelf
      </h2>

      {/* How I Think 6-Step Bar */}
      <div className="mx-auto mb-10 max-w-6xl sm:mb-14">
        <p
          className="label-ui rm-reveal mb-5 text-center text-[12px] uppercase tracking-[0.2em] text-[#5F6C7E]"
          style={{ fontWeight: 500 }}
        >
          how i think
        </p>

        <div
          className="rm-reveal relative overflow-hidden rounded-card"
          style={{
            background: 'rgba(9, 14, 26, 0.55)',
            backdropFilter: 'blur(18px) saturate(160%)',
            border: '1px solid rgba(186, 230, 255, 0.14)',
            boxShadow:
              'rgba(3, 5, 11, 0.55) 0px 10px 40px, rgba(255, 255, 255, 0.06) 0px 1px 0px inset',
          }}
        >
          <span
            aria-hidden="true"
            className="edge-light pointer-events-none z-20"
            style={{ animationDuration: '5s' }}
          />
          <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute hidden h-px md:block"
              style={{
                top: '44px',
                left: '36px',
                right: 'calc(16.667% - 36px)',
                background:
                  'linear-gradient(90deg, rgba(56, 189, 248, 0.16), rgba(56, 189, 248, 0.55))',
              }}
            />
            {rahulProfile.processSteps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <div
                  className="group relative overflow-hidden border-b border-r border-[#BAE6FF]/10 px-4 py-5 transition-colors duration-300 md:border-b-0 md:px-5 md:py-7"
                  key={step.num}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: 'rgba(56, 189, 248, 0.06)' }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-2 font-black leading-none"
                    style={{
                      fontSize: 'clamp(2.25rem, 3.4vw, 3.25rem)',
                      letterSpacing: '-0.02em',
                      color: 'rgba(56, 189, 248, 0.06)',
                    }}
                  >
                    {step.num}
                  </span>
                  <span
                    className="relative flex h-8 w-8 items-center justify-center rounded-[10px]"
                    style={{
                      background:
                        'linear-gradient(rgba(56, 189, 248, 0.12), rgba(56, 189, 248, 0.12)), rgb(10, 18, 32)',
                      border: '1px solid rgba(56, 189, 248, 0.28)',
                    }}
                  >
                    <Icon className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.8} />
                  </span>
                  <h3
                    className="label-ui relative mt-5 uppercase leading-none text-white"
                    style={{
                      fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="relative mt-2 whitespace-pre-line text-[12px] leading-[1.45] text-[#7C8798]"
                    style={{ minHeight: '35px' }}
                  >
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two Auto-Scrolling Category Rows */}
      {renderShelfRow(acquisitionCards, 'Acquisition & Revenue Scale · USD & E-Commerce', false)}
      {renderShelfRow(leadCards, 'European, Global & Safe-Scaled Lead Generation', true)}

      {/* Case Study Detail Modal */}
      {selectedStudy && (
        <div
          className="rm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedStudy(null)}
        >
          <div className="rm-modal-card p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label-ui text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
                  {selectedStudy.number} / {selectedStudy.year} · Verified Dashboard Proof
                </p>
                <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  {selectedStudy.name}
                </h3>
              </div>
              <button
                aria-label="Close case study"
                className="glass-chip flex h-9 w-9 shrink-0 items-center justify-center text-white hover:text-[#38BDF8] cursor-pointer"
                type="button"
                onClick={() => setSelectedStudy(null)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-black">
              <img
                alt={selectedStudy.name}
                className="max-h-[400px] w-full object-contain bg-[#060a14]"
                src={selectedStudy.coverImage}
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {selectedStudy.subMetrics.map((m) => (
                <div
                  className="rounded-xl p-3.5"
                  key={m.label}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(186,230,255,0.12)',
                  }}
                >
                  <p className="label-ui text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                    {m.label}
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-white">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[color:var(--text-body)]">
              <div>
                <h4 className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  The Challenge
                </h4>
                <p className="mt-1.5">{selectedStudy.challenge}</p>
              </div>
              <div>
                <h4 className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  Execution &amp; Media Buying Strategy
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {selectedStudy.strategy.map((s, idx) => (
                    <li className="flex gap-2" key={idx}>
                      <span className="text-[#38BDF8]">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  Verified Results
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {selectedStudy.results.map((r, idx) => (
                    <li className="flex gap-2 font-medium text-white" key={idx}>
                      <span className="text-[#38BDF8]">✓</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
