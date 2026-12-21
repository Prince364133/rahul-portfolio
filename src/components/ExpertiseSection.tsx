import React, { useEffect, useRef } from 'react';
import { rahulProfile } from '../data/rahulData';

export const ExpertiseSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);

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

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          {/* Card 01: Rejected Ad Approvals & Safe Scaling (col-span-2) */}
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
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {rahulProfile.expertiseItems[0].desc}
                </p>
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
                    12,537 FTDs · $7.24 CPA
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
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {rahulProfile.expertiseItems[1].desc}
                </p>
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
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {rahulProfile.expertiseItems[2].desc}
                </p>
              </div>
            </article>
          </div>

          {/* Card 04: Analytics & Attribution (col-span-2) */}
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
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {rahulProfile.expertiseItems[3].desc}
                </p>
              </div>
            </article>
          </div>

          {/* Card 05: Web Design, AI & WhatsApp (col-span-2) */}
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
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {rahulProfile.expertiseItems[4].desc}
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Full Services Provided Grid */}
        <div className="rm-reveal mt-12">
          <h3 className="text-center text-xl font-black uppercase tracking-tight text-[#050810] sm:text-2xl">
            Services Provided by {rahulProfile.brandHandle}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rahulProfile.servicesProvided.map((srv, idx) => (
              <div
                className="rounded-card border border-[#050810]/10 bg-white p-5 shadow-sm"
                key={srv.title}
              >
                <span className="label-ui text-[11px] uppercase tracking-[0.14em] text-[#0369A1]">
                  0{idx + 1} · Service
                </span>
                <h4 className="mt-1.5 text-base font-extrabold text-[#050810]">{srv.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
