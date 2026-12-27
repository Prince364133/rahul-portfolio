import React, { useEffect, useState } from 'react';
import { rahulProfile } from '../data/rahulData';
import { buildWhatsAppHref } from '../utils/analytics';

export const ConnectFooter: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % rahulProfile.availabilityRoles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="relative px-5 pb-7 pt-28 sm:px-8 sm:pb-8 sm:pt-32 md:px-10 md:pb-10 md:pt-40"
      id="connect"
      style={{ background: 'none' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-0 overflow-hidden"
        style={{
          background:
            'linear-gradient(rgb(2, 4, 10) 0%, rgb(3, 7, 17) 40%, rgb(3, 6, 14) 100%)',
          boxShadow: 'rgba(56, 189, 248, 0.22) 0px 1px 0px inset',
        }}
      >
        <span aria-hidden="true" className="slab-top-light" />
        <div
          className="absolute inset-x-0 bottom-0 h-[62%]"
          style={{
            background:
              'linear-gradient(rgba(5, 8, 16, 0) 0%, rgba(3, 47, 58, 0.45) 45%, rgba(8, 145, 178, 0.42) 78%, rgba(56, 189, 248, 0.5) 100%)',
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 100%, rgba(56, 189, 248, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1150px]">
        <div className="grid items-center gap-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-16 lg:gap-20">
          {/* Centered Transparent Portrait of Rahul Mishra */}
          <div className="mx-auto w-full max-w-[420px] md:max-w-none">
            <div
              className="relative w-full select-none"
              style={{
                aspectRatio: '1.0929 / 1',
                maskImage:
                  'linear-gradient(rgb(0, 0, 0) 0%, rgb(0, 0, 0) 52%, rgba(0, 0, 0, 0.92) 64%, rgba(0, 0, 0, 0.7) 74%, rgba(0, 0, 0, 0.42) 84%, rgba(0, 0, 0, 0.16) 93%, rgba(0, 0, 0, 0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(rgb(0, 0, 0) 0%, rgb(0, 0, 0) 52%, rgba(0, 0, 0, 0.92) 64%, rgba(0, 0, 0, 0.7) 74%, rgba(0, 0, 0, 0.42) 84%, rgba(0, 0, 0, 0.16) 93%, rgba(0, 0, 0, 0) 100%)',
              }}
            >
              <img
                alt={rahulProfile.fullName}
                className="absolute inset-0 h-full w-full object-contain"
                draggable={false}
                src="/media/rahul-portrait.webp"
              />
            </div>
          </div>

          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 md:justify-start">
              <span className="flex items-center gap-3 label-ui text-[0.7rem] uppercase tracking-[0.12em] text-[#A1A1AA]">
                <span
                  aria-hidden="true"
                  className="relative flex h-2 w-2"
                  style={{ color: 'rgb(56, 189, 248)' }}
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
                </span>
                Available for
              </span>
              <span
                className="inline-flex items-center justify-center rounded-full px-4 py-[0.4rem]"
                style={{
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  backgroundColor: 'rgba(56, 189, 248, 0.14)',
                  borderColor: 'rgba(56, 189, 248, 0.55)',
                  boxShadow:
                    'rgba(56, 189, 248, 0.28) 0px 0px 18px, rgba(255, 255, 255, 0.14) 0px 1px 0px inset',
                }}
              >
                <span
                  className="label-ui whitespace-nowrap text-center text-[0.7rem] uppercase tracking-[0.12em]"
                  style={{ color: 'rgb(56, 189, 248)' }}
                >
                  {rahulProfile.availabilityRoles[roleIndex]}
                </span>
              </span>
            </span>

            <h2
              className="hero-heading mt-7 font-black uppercase leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.2rem)' }}
            >
              Let&apos;s scale
              <br />
              something real
            </h2>

            <p
              className="mt-7 max-w-[480px] leading-relaxed text-[color:var(--text-body)]"
              style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.05rem)' }}
            >
              Need rejected Meta ads approved, restricted-niche campaigns scaled safely without bans, or B2B brand building? Message <strong className="text-[#BAE6FF]">@{rahulProfile.brandHandle}</strong> directly.
            </p>

            <div className="mt-9">
              <a
                className="relative inline-flex items-center overflow-hidden rounded-full label-ui uppercase tracking-[0.05em] text-[#050810] px-8 py-3.5 text-xs sm:px-10 sm:text-sm md:px-12 md:py-4 md:text-base transition-transform duration-300 hover:scale-[1.03]"
                href={buildWhatsAppHref(
                  rahulProfile.whatsappUrl,
                  'Hi RahulAdsFixer, I visited your website and want to discuss Meta Ads, compliance, or SEO.'
                )}
                rel="noreferrer noopener"
                style={{
                  background:
                    'linear-gradient(123deg, rgb(56, 189, 248) 7%, rgb(125, 211, 252) 38%, rgb(186, 230, 255) 70%, rgb(228, 244, 255) 100%)',
                  boxShadow:
                    'rgba(56, 189, 248, 0.35) 0px 4px 18px, rgba(255, 255, 255, 0.6) 0px 1px 0px inset',
                  outline: '1px solid rgba(255, 255, 255, 0.55)',
                  outlineOffset: '-3px',
                }}
                target="_blank"
              >
                <span className="relative">Send message</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-start">
              <a
                className="group flex items-center gap-2.5 label-ui text-[0.7rem] uppercase tracking-[0.08em] text-[#E2E8F0] transition-colors duration-200 hover:text-[#38BDF8]"
                href={buildWhatsAppHref(
                  rahulProfile.whatsappUrl,
                  'Hi RahulAdsFixer, I visited your website and want to discuss Meta Ads, compliance, or SEO.'
                )}
                rel="noreferrer noopener"
                target="_blank"
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-[#DBF2FF] transition-all duration-300 group-hover:border-[#38BDF8]/55 group-hover:text-[#38BDF8]"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 100%)',
                  }}
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                {rahulProfile.phone}
              </a>

              <a
                className="group flex items-center gap-2.5 label-ui text-[0.7rem] uppercase tracking-[0.08em] text-[#E2E8F0] transition-colors duration-200 hover:text-[#38BDF8]"
                href={`mailto:${rahulProfile.email}`}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-[#DBF2FF] transition-all duration-300 group-hover:border-[#38BDF8]/55 group-hover:text-[#38BDF8]"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 100%)',
                  }}
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect height="16" rx="2" width="20" x="2" y="4" />
                  </svg>
                </span>
                Email
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center label-ui text-[0.62rem] uppercase tracking-[0.08em] text-[#CBD5E1]">
          {rahulProfile.fullName} (@{rahulProfile.brandHandle}) © 2026 · {rahulProfile.email}
        </p>
        <nav
          aria-label="Legal and resource links"
          className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-medium text-[#94A3B8]"
        >
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/services">Services</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/courses">Courses (₹799)</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/blog">Blog &amp; Guides</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/services/meta-ads-specialist-india">Meta Ads India</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/services/meta-ads-consultant-usa">Meta Ads USA</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/services/meta-ads-consultant-uk">Meta Ads UK &amp; EU</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/privacy">Privacy Policy</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/terms">Terms &amp; Conditions</a>
          <a className="inline-block py-1.5 hover:text-[#38BDF8]" href="/refund-policy">Refund Policy</a>
        </nav>
      </div>
    </section>
  );
};
