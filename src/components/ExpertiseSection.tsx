import React, { useEffect, useRef } from 'react';
import { ShieldCheck, TrendingUp, Building2, BarChart3, Bot, ChevronLeft, ChevronRight } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';

const serviceIcons = [ShieldCheck, TrendingUp, Building2, BarChart3, Bot, ShieldCheck];
const serviceBadgeStyles = [
  'bg-blue-50 text-blue-700 border-blue-200/80',
  'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  'bg-amber-50 text-amber-800 border-amber-200/80',
  'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  'bg-purple-50 text-purple-700 border-purple-200/80',
  'bg-cyan-50 text-cyan-800 border-cyan-200/80',
];

export const ExpertiseSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const servicesRowRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef<number>(0);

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

  // Auto-slide Services row 1 card at a time (pauses on hover/touch/manual click)
  useEffect(() => {
    const id = window.setInterval(() => {
      const el = servicesRowRef.current;
      if (!el || Date.now() < pausedUntilRef.current) return;
      const card = el.querySelector<HTMLElement>('article');
      const step = card ? card.offsetWidth + 16 : 340;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 8) return;
      if (el.scrollLeft + step >= maxScroll + 4) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const pauseAuto = (ms = 4500) => {
    pausedUntilRef.current = Date.now() + ms;
  };

  const scrollServices = (dir: -1 | 1) => {
    const el = servicesRowRef.current;
    if (!el) return;
    pauseAuto(5000);
    const card = el.querySelector<HTMLElement>('article');
    const step = card ? card.offsetWidth + 16 : 340;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative z-0 overflow-hidden rounded-t-[40px] px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-28"
      id="expertise"
      ref={secRef}
      style={{ background: 'var(--surface)' }}
    >
      <div className="mx-auto max-w-[1120px]">
        <p
          className="handwriting rm-reveal text-center text-[rgba(5,8,16,0.6)]"
          style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}
        >
          @{rahulProfile.brandHandle} · Services &amp; Capabilities
        </p>
        <h2
          className="hero-heading--on-surface rm-reveal mb-8 mt-1 text-center font-black uppercase leading-none tracking-tight md:mb-12"
          style={{ fontSize: 'clamp(2.5rem, 7.2vw, 92px)' }}
        >
          Expertise
        </h2>

        {/* Top 5 Visual Bento Expertise Cards (Exact Himanshu Aswal Card Style) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          {/* Card 01: Rejected Ad Approvals & Safe Scaling */}
          <div className="rm-reveal md:col-span-2">
            <article
              className="xp-card"
              style={
                {
                  '--xp-accent': '#1D4ED8',
                  '--xp-tint': 'rgba(29, 78, 216, 0.1)',
                } as React.CSSProperties
              }
            >
              <div className="xp-card__stage">
                <div className="relative z-10 w-full max-w-[300px] rounded-xl bg-white p-3.5 shadow-lg border border-slate-200/80 text-[#0B1220]">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>RahulAdsFixer</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">
                      Rejected → Approved
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[9px] font-bold">
                    <span className="rounded bg-blue-50 px-2 py-1 text-blue-700">Nutra &amp; CBD</span>
                    <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-700">Ayurvedic</span>
                    <span className="rounded bg-amber-50 px-2 py-1 text-amber-800">Gambling</span>
                    <span className="rounded bg-purple-50 px-2 py-1 text-purple-700">Crypto / Stock</span>
                    <span className="rounded bg-rose-50 px-2 py-1 text-rose-700">Medical &amp; Adult</span>
                  </div>
                </div>
                <span aria-hidden="true" className="xp-card__veil" />
                <span className="xp-card__chip label-ui">01</span>
              </div>
              <div className="xp-card__foot">
                <h3 className="xp-card__title">{rahulProfile.expertiseItems[0].title}</h3>
                <span className="xp-card__metric label-ui">
                  {rahulProfile.expertiseItems[0].stat}
                </span>
              </div>
            </article>
          </div>

          {/* Card 02: Meta Ads & Scaling */}
          <div className="rm-reveal">
            <article
              className="xp-card"
              style={
                {
                  '--xp-accent': '#0F766E',
                  '--xp-tint': 'rgba(15, 118, 110, 0.1)',
                } as React.CSSProperties
              }
            >
              <div className="xp-card__stage">
                <div className="relative z-10 w-full max-w-[205px] rounded-xl bg-white p-3 shadow-md border border-slate-200/80 text-[#0B1220]">
                  <div className="text-[9px] font-bold uppercase text-slate-400">
                    US / EU / IN Scale
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-xl font-black text-emerald-700">15.51x</span>
                    <span className="text-[10px] font-semibold text-slate-500">ROAS</span>
                  </div>
                  <div className="mt-2 text-[9px] font-bold text-slate-500">
                    $90,739+ Spend · $345,156 Rev
                  </div>
                </div>
                <span aria-hidden="true" className="xp-card__veil" />
                <span className="xp-card__chip label-ui">02</span>
              </div>
              <div className="xp-card__foot">
                <h3 className="xp-card__title">{rahulProfile.expertiseItems[1].title}</h3>
                <span className="xp-card__metric label-ui">
                  {rahulProfile.expertiseItems[1].stat}
                </span>
              </div>
            </article>
          </div>

          {/* Card 03: B2B Branding & Brand Building */}
          <div className="rm-reveal">
            <article
              className="xp-card"
              style={
                {
                  '--xp-accent': '#6D28D9',
                  '--xp-tint': 'rgba(109, 40, 217, 0.1)',
                } as React.CSSProperties
              }
            >
              <div className="xp-card__stage">
                <div className="relative z-10 w-full max-w-[205px] rounded-xl bg-white p-3 shadow-md border border-slate-200/80 text-[#0B1220]">
                  <div className="text-[9px] font-bold uppercase text-slate-400">
                    B2B &amp; Brand Growth
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1 text-[9px] font-bold">
                    <span className="rounded bg-violet-50 px-2 py-1 text-violet-700">B2B Marketing</span>
                    <span className="rounded bg-slate-100 px-2 py-1 text-slate-700">Brand Building</span>
                    <span className="rounded bg-sky-50 px-2 py-1 text-sky-700">Real Estate &amp; D2C</span>
                  </div>
                </div>
                <span aria-hidden="true" className="xp-card__veil" />
                <span className="xp-card__chip label-ui">03</span>
              </div>
              <div className="xp-card__foot">
                <h3 className="xp-card__title">{rahulProfile.expertiseItems[2].title}</h3>
                <span className="xp-card__metric label-ui">
                  {rahulProfile.expertiseItems[2].stat}
                </span>
              </div>
            </article>
          </div>

          {/* Card 04: Analytics & Attribution */}
          <div className="rm-reveal md:col-span-2">
            <article
              className="xp-card"
              style={
                {
                  '--xp-accent': '#0369A1',
                  '--xp-tint': 'rgba(3, 105, 161, 0.1)',
                } as React.CSSProperties
              }
            >
              <div className="xp-card__stage">
                <div className="relative z-10 w-full max-w-[290px] rounded-xl bg-white p-3.5 shadow-lg border border-slate-200/80 text-[#0B1220]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-slate-400">
                      Tracked Revenue
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600">+23.72%</span>
                  </div>
                  <div className="mt-1 text-2xl font-black">$345,156</div>
                  <div className="mt-2 flex gap-3 text-[10px] font-bold text-slate-600">
                    <span>ROAS 15.51x</span>
                    <span>·</span>
                    <span>CPC $0.31</span>
                    <span>·</span>
                    <span>CPM $7</span>
                  </div>
                </div>
                <span aria-hidden="true" className="xp-card__veil" />
                <span className="xp-card__chip label-ui">04</span>
              </div>
              <div className="xp-card__foot">
                <h3 className="xp-card__title">{rahulProfile.expertiseItems[3].title}</h3>
                <span className="xp-card__metric label-ui">
                  {rahulProfile.expertiseItems[3].stat}
                </span>
              </div>
            </article>
          </div>

          {/* Card 05: Web Design, AI & WhatsApp */}
          <div className="rm-reveal md:col-span-2">
            <article
              className="xp-card"
              style={
                {
                  '--xp-accent': '#BE185D',
                  '--xp-tint': 'rgba(190, 24, 93, 0.1)',
                } as React.CSSProperties
              }
            >
              <div className="xp-card__stage">
                <div className="relative z-10 w-full max-w-[290px] rounded-xl bg-white p-3.5 shadow-lg border border-slate-200/80 text-[#0B1220]">
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    Stack &amp; Automation
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-bold">
                    <span className="rounded-md bg-sky-50 px-2 py-1 text-sky-700">Landing Pages</span>
                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-700">
                      WhatsApp Flows
                    </span>
                    <span className="rounded-md bg-purple-50 px-2 py-1 text-purple-700">
                      AI Creatives &amp; Copy
                    </span>
                  </div>
                </div>
                <span aria-hidden="true" className="xp-card__veil" />
                <span className="xp-card__chip label-ui">05</span>
              </div>
              <div className="xp-card__foot">
                <h3 className="xp-card__title">{rahulProfile.expertiseItems[4].title}</h3>
                <span className="xp-card__metric label-ui">
                  {rahulProfile.expertiseItems[4].stat}
                </span>
              </div>
            </article>
          </div>
        </div>

        {/* White-Theme Scrollable Row: Services by RahulAdsFixer (Instead of Tabs) */}
        <div className="rm-reveal mt-12 sm:mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="handwriting text-[rgba(5,8,16,0.6)]"
                style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.65rem)' }}
              >
                What I Deliver
              </p>
              <h3 className="hero-heading--on-surface mt-0.5 text-2xl font-black uppercase tracking-tight sm:text-3xl md:text-4xl">
                Services by {rahulProfile.brandHandle}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                aria-label="Scroll services left"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300/80 bg-white text-[#0F172A] shadow-sm transition-all hover:bg-[#0B1220] hover:text-white"
                type="button"
                onClick={() => scrollServices(-1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                aria-label="Scroll services right"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300/80 bg-white text-[#0F172A] shadow-sm transition-all hover:bg-[#0B1220] hover:text-white"
                type="button"
                onClick={() => scrollServices(1)}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:px-0"
            ref={servicesRowRef}
            onMouseEnter={() => pauseAuto(8000)}
            onMouseLeave={() => {
              pausedUntilRef.current = 0;
            }}
            onTouchStart={() => pauseAuto(5000)}
          >
            {rahulProfile.servicesProvided.map((srv, idx) => {
              const Icon = serviceIcons[idx] || ShieldCheck;
              const badgeCls = serviceBadgeStyles[idx % serviceBadgeStyles.length];
              return (
                <article
                  className="flex w-[285px] shrink-0 snap-start flex-col justify-between gap-5 rounded-[22px] border border-slate-200/90 bg-white p-5 text-[#0F172A] transition-transform duration-300 hover:-translate-y-1 sm:w-[335px] sm:p-6"
                  key={srv.title}
                  style={{
                    boxShadow:
                      '0 18px 42px rgba(15, 23, 42, 0.08), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${badgeCls}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.12em] ${badgeCls}`}
                      >
                        Service 0{idx + 1}
                      </span>
                    </div>

                    <h4 className="mt-4 text-lg font-extrabold leading-snug text-[#0F172A] sm:text-xl">
                      {srv.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4">
                    <a
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-4 py-2 label-ui text-[11px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-blue-700"
                      href={rahulProfile.whatsappUrl}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Book Service ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
