import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, TrendingUp, Building2, BarChart3, Bot } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';

const serviceIcons = [ShieldCheck, TrendingUp, Building2, BarChart3, Bot, ShieldCheck];

export const ExpertiseSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);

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

  const activeService = rahulProfile.servicesProvided[selectedServiceIdx];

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

        {/* Interactive Dark Glass Services Selector (Replaces Text Dump) */}
        <div
          className="rm-reveal mt-10 overflow-hidden rounded-card p-5 sm:p-8"
          style={{
            background: 'linear-gradient(155deg, #070D19 0%, #050810 100%)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            boxShadow: '0 24px 60px rgba(5, 8, 16, 0.22)',
          }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="handwriting text-xl text-[#BAE6FF]">What I Deliver</p>
              <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                Services by {rahulProfile.brandHandle}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {rahulProfile.servicesProvided.map((srv, idx) => {
                const active = selectedServiceIdx === idx;
                return (
                  <button
                    className={`cursor-pointer rounded-full px-3.5 py-2 label-ui text-[10px] uppercase tracking-[0.08em] transition-all sm:text-[11px] ${
                      active
                        ? 'bg-[#38BDF8] text-[#050810] shadow-[0_0_18px_rgba(56,189,248,0.4)]'
                        : 'bg-white/10 text-[#CBD5E1] hover:bg-white/15 hover:text-white'
                    }`}
                    key={srv.title}
                    type="button"
                    onClick={() => setSelectedServiceIdx(idx)}
                  >
                    0{idx + 1} · {srv.title.split(' ')[0]} {srv.title.split(' ')[1]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="mt-6 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            style={{
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.22)',
            }}
          >
            <div className="flex items-start gap-4">
              {(() => {
                const Icon = serviceIcons[selectedServiceIdx] || ShieldCheck;
                return (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/20 text-[#38BDF8]">
                    <Icon className="h-5 w-5" />
                  </span>
                );
              })()}
              <div>
                <p className="label-ui text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  Service 0{selectedServiceIdx + 1}
                </p>
                <h4 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                  {activeService.title}
                </h4>
                <p className="mt-1.5 max-w-[680px] text-sm leading-relaxed text-[#CBD5E1]">
                  {activeService.desc}
                </p>
              </div>
            </div>
            <a
              className="glass-chip shrink-0 self-start rounded-full px-5 py-2.5 label-ui text-xs uppercase tracking-[0.1em] text-[#BAE6FF] hover:text-white sm:self-center"
              href={rahulProfile.whatsappUrl}
              rel="noreferrer noopener"
              target="_blank"
            >
              Book Service ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
