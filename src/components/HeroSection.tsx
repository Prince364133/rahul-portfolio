import React, { useEffect, useRef } from 'react';
import { rahulProfile } from '../data/rahulData';

const carouselCards = [
  { img: './media/proof/us-first-deposit.webp', tag: '$90.7K Spend', stat: '12,537 FTDs' },
  { img: './media/proof/roas-345k-dashboard.webp', tag: '15.51x ROAS', stat: '$345,156 Rev' },
  { img: './media/proof/eu-leads-256.webp', tag: 'Europe EUR', stat: '€2.00 / Lead' },
  { img: './media/proof/twelve-campaigns-2083.webp', tag: '12 Campaigns', stat: '2,083 Leads' },
  { img: './media/proof/intl-leads-480.webp', tag: 'International', stat: '480 Leads @ $1.78' },
  { img: './media/proof/leads-823-054cpl.webp', tag: 'Split Test', stat: '823 Leads @ $0.54' },
  { img: './media/proof/yoy-purchases-975.webp', tag: 'YoY Scale', stat: '+975% Purchases' },
  { img: './media/proof/eu-leads-325.webp', tag: 'EU Funnel', stat: '325 Leads @ €2.33' },
];

// Exact inward concave 3D cylinder curve parameters from theme
const SPEED_PX = 26;
const MAX_ROT_Y = 61;
const DEPTH_Z = 195;
const DEPTH_EXP = 1.3;
const DIP_Y = 10;
const CARD_GAP = 28;
const PERSPECTIVE = 680;
const BASE_SCALE = 0.5;

export const HeroSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const repeated = [...carouselCards, ...carouselCards, ...carouselCards];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const projectCard = (screenX: number, cardHalfScaleW: number) => {
      const halfVW = window.innerWidth / 2;
      const t = Math.max(-1.15, Math.min(1.15, (screenX - halfVW) / halfVW));
      const depth = Math.abs(t) ** DEPTH_EXP;
      const r = depth * DEPTH_Z;
      const rad = (-t * MAX_ROT_Y * Math.PI) / 180;
      const cosR = Math.cos(rad);
      const sinR = Math.sin(rad);
      const xDrag = r * sinR;
      const zCenter = r * cosR;
      const scaleCenter = PERSPECTIVE / (PERSPECTIVE - zCenter);
      const anchor = (screenX - halfVW) / scaleCenter + halfVW - xDrag;
      const edgeX = (sign: number) => {
        const ex = anchor + xDrag + (cardHalfScaleW / 2) * sign * cosR;
        const ez = zCenter - (cardHalfScaleW / 2) * sign * sinR;
        return halfVW + (ex - halfVW) * (PERSPECTIVE / (PERSPECTIVE - ez));
      };
      return {
        t,
        depth,
        s: scaleCenter,
        xDrag,
        width: Math.abs(edgeX(1) - edgeX(-1)),
      };
    };

    let mapArr = new Float64Array(0);
    let mapOrigin = 0;

    const buildMap = () => {
      const halfVW = window.innerWidth / 2;
      const cardScaledW = (cards[0]?.offsetWidth ?? 0) * BASE_SCALE;
      const rawStep =
        cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cardScaledW;
      if (cardScaledW === 0 || rawStep <= 0) return;

      const span = window.innerWidth * 2;
      const len = Math.ceil((span * 2) / 2) + 1;
      const mid = Math.floor(span / 2);
      mapArr = new Float64Array(len);
      mapOrigin = halfVW - span;
      mapArr[mid] = halfVW;
      for (let k = mid + 1; k < len; k++) {
        const prev = mapArr[k - 1];
        mapArr[k] = prev + (2 * (projectCard(prev, cardScaledW).width + CARD_GAP)) / rawStep;
      }
      for (let k = mid - 1; k >= 0; k--) {
        const next = mapArr[k + 1];
        mapArr[k] = next - (2 * (projectCard(next, cardScaledW).width + CARD_GAP)) / rawStep;
      }
    };

    const lookupX = (rawCenterX: number) => {
      if (mapArr.length === 0) return rawCenterX;
      const idx = (rawCenterX - mapOrigin) / 2;
      if (idx <= 0) return mapArr[0] + idx * 2;
      if (idx >= mapArr.length - 1) {
        return mapArr[mapArr.length - 1] + (idx - (mapArr.length - 1)) * 2;
      }
      const lo = Math.floor(idx);
      return mapArr[lo] + (mapArr[lo + 1] - mapArr[lo]) * (idx - lo);
    };

    let offset = 0;
    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      if (!rm) {
        offset += ((now - last) / 1000) * (SPEED_PX / BASE_SCALE);
        const loopW = track.scrollWidth / 3;
        if (loopW > 0 && offset >= loopW) offset -= loopW;
      }
      last = now;
      track.style.transform = `translateX(${-offset}px)`;

      const halfVW = window.innerWidth / 2;
      const trackLeft = track.getBoundingClientRect().left;

      for (const card of cards) {
        const w = card.offsetWidth;
        const scaledW = w * BASE_SCALE;
        const halfH = (card.offsetHeight * BASE_SCALE) / 2;
        const rawCenter = trackLeft + card.offsetLeft + w / 2;
        const screenX = lookupX(rawCenter);

        if (screenX < -900 || screenX > window.innerWidth + 900) {
          card.style.visibility = 'hidden';
          card.style.transform = 'none';
          continue;
        }

        card.style.visibility = 'visible';
        const p = projectCard(screenX, scaledW);
        const t = p.t;
        const tx = (screenX - halfVW) / p.s + halfVW - rawCenter - p.xDrag;
        const ty = t * t * DIP_Y - halfH;
        card.style.transform = `translateX(${tx.toFixed(1)}px) translateY(${ty.toFixed(
          1
        )}px) rotateY(${(-t * MAX_ROT_Y).toFixed(2)}deg) rotateZ(${(t * 2.5).toFixed(
          3
        )}deg) translateZ(${(p.depth * DEPTH_Z).toFixed(1)}px) scale(${BASE_SCALE})`;
      }

      raf = window.requestAnimationFrame(frame);
    };

    buildMap();
    const onResize = () => buildMap();
    window.addEventListener('resize', onResize);
    raf = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-14 md:block md:h-screen md:min-h-[700px] md:p-0"
      id="top"
      style={{ overflowX: 'clip' }}
    >
      {/* Very-top centered headline banner */}
      <div className="pointer-events-none absolute inset-x-0 top-3 z-20 flex flex-col items-center justify-center px-4 text-center md:top-4">
        <span className="label-ui text-[10px] uppercase tracking-[0.26em] text-[#38BDF8] sm:text-xs">
          Rahul Mishra · @{rahulProfile.brandHandle}
        </span>
        <div
          className="hero-heading mt-0.5 font-black uppercase leading-none tracking-[0.04em] text-white"
          style={{
            fontSize: 'clamp(1.4rem, 3.4vw, 2.85rem)',
            textShadow: '0 6px 28px rgba(56, 189, 248, 0.22)',
          }}
        >
          Meta Ads <span style={{ color: '#38BDF8', WebkitTextFillColor: '#38BDF8' }}>Specialist</span>
        </div>
      </div>

      {/* Subtle sky-blue ambient glow behind centered portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[4vh] h-[54vh] md:top-[6vh] md:h-[64vh]"
        style={{
          background:
            'radial-gradient(52% 55% at 50% 42%, rgba(56, 189, 248, 0.22) 0%, rgba(186, 230, 255, 0.06) 45%, transparent 78%)',
        }}
      />

      {/* 3D Inward Concave Curved Perspective Proof Strip (Desktop & Mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[7.5vh] h-[36vh] select-none overflow-hidden sm:top-[8.5vh] sm:h-[40vh] md:top-[6.5vh] md:h-[50vh]"
        style={{
          perspective: '680px',
          perspectiveOrigin: '50% 45%',
          maskImage:
            'linear-gradient(transparent 0%, rgb(0, 0, 0) 9%, rgb(0, 0, 0) 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(transparent 0%, rgb(0, 0, 0) 9%, rgb(0, 0, 0) 93%, transparent 100%)',
        }}
      >
        <div
          className="absolute top-[36%] flex md:top-[22%]"
          ref={trackRef}
          style={{
            left: '-20vw',
            transformStyle: 'preserve-3d',
          }}
        >
          {repeated.map((card, i) => (
            <div
              className="work-card relative shrink-0 overflow-hidden border border-[#BAE6FF]/20 bg-[#090E1A]"
              key={i}
              style={{ transformStyle: 'preserve-3d', visibility: 'hidden' }}
            >
              <img alt="" className="h-full w-full object-cover opacity-80" src={card.img} />
              <div
                className="absolute inset-0 flex flex-col justify-end p-7 md:p-9"
                style={{
                  background:
                    'linear-gradient(to top, rgba(5,8,16,0.94) 12%, rgba(5,8,16,0.42) 55%, transparent 100%)',
                }}
              >
                <span className="label-ui text-[18px] uppercase tracking-[0.14em] text-[#38BDF8] md:text-[20px]">
                  {card.tag}
                </span>
                <span className="text-3xl font-extrabold text-white md:text-4xl">
                  {card.stat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Centered Transparent Portrait of Rahul Mishra */}
      <div className="rm-hero-portrait-wrap">
        <img
          alt={`${rahulProfile.fullName} — ${rahulProfile.brandHandle}`}
          className="rm-hero-portrait"
          draggable={false}
          src="./media/rahul-portrait.webp"
        />
      </div>

      {/* Bottom Navy Gradient Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[56vh] md:h-[64vh]"
        style={{
          background:
            'linear-gradient(to top, rgb(5, 8, 16) 0%, rgb(5, 8, 16) 32%, rgba(5, 8, 16, 0.9) 54%, rgba(5, 8, 16, 0.44) 76%, transparent 100%)',
        }}
      />

      {/* Hero Foreground Content */}
      <div className="relative z-20 mt-[37vh] px-5 md:absolute md:inset-x-0 md:bottom-[6vh] md:mt-0 md:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-[680px] md:max-w-[500px]">
            <div className="flex flex-wrap items-center gap-3">
              <p
                className="handwriting text-[#BAE6FF]"
                style={{
                  fontSize: 'clamp(1.3rem, 3vw, 2.05rem)',
                  textShadow: 'rgba(5, 8, 16, 0.95) 0px 0px 18px',
                }}
              >
                Hi, I&apos;m {rahulProfile.firstName}
              </p>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 label-ui text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]"
                style={{
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.5)',
                  boxShadow: '0 0 20px rgba(56, 189, 248, 0.25)',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                @{rahulProfile.brandHandle}
              </span>
            </div>

            <h1
              className="hero-heading mt-2 font-black uppercase leading-[0.95] tracking-tight md:mt-3"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.45rem)' }}
            >
              <span className="md:hidden">{rahulProfile.titleLine1}</span>
              <span className="hidden md:inline">{rahulProfile.fullName}</span>
              <br />
              <span style={{ color: '#38BDF8', WebkitTextFillColor: '#38BDF8' }}>
                {rahulProfile.brandHandle}
              </span>
            </h1>

            {/* View Results + Resume Button Side-by-Side (PC & Mobile) */}
            <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-7">
              <a
                className="relative inline-flex items-center overflow-hidden rounded-full label-ui uppercase tracking-[0.05em] text-[#050810] px-6 py-3 text-xs sm:px-8 sm:text-sm md:px-10 md:py-3.5 md:text-base transition-transform duration-300 hover:scale-[1.03]"
                href="#projects"
                style={{
                  background:
                    'linear-gradient(123deg, rgb(56, 189, 248) 7%, rgb(125, 211, 252) 38%, rgb(186, 230, 255) 70%, rgb(228, 244, 255) 100%)',
                  boxShadow:
                    'rgba(56, 189, 248, 0.35) 0px 4px 18px, rgba(255, 255, 255, 0.6) 0px 1px 0px inset',
                  outline: '1px solid rgba(255, 255, 255, 0.55)',
                  outlineOffset: '-3px',
                }}
              >
                <span className="relative flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-5 w-5 items-center justify-center rounded-full"
                    style={{ background: 'rgba(5, 8, 16, 0.9)' }}
                  >
                    <svg
                      className="h-3 w-3"
                      fill="#BAE6FF"
                      stroke="#BAE6FF"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 6.5l8.5 5.5L9 17.5z" />
                    </svg>
                  </span>
                  View Results
                </span>
              </a>

              <a
                className="glass-chip inline-flex items-center gap-2 rounded-full px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#FFFFFF] transition-all duration-300 hover:border-[#38BDF8] hover:text-[#38BDF8] sm:px-7 sm:text-sm md:py-3.5 md:text-base"
                href={rahulProfile.resumeUrl}
                rel="noopener noreferrer"
                target="_blank"
                style={{
                  background: 'rgba(9, 14, 26, 0.72)',
                  backdropFilter: 'blur(14px)',
                }}
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  stroke="#38BDF8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5z" />
                  <path d="M14 3v4.5h4.5" />
                  <path d="M9 12.5h6M9 16h4" />
                </svg>
                Resume
              </a>
            </div>
          </div>

          <div className="flex max-w-[360px] flex-col md:mr-[2%]">
            <p
              className="leading-relaxed text-[color:var(--text-body)]"
              style={{ fontSize: 'clamp(0.84rem, 1.05vw, 0.96rem)' }}
            >
              {rahulProfile.heroSummary}
            </p>
            <p
              className="mt-2 leading-relaxed text-[color:var(--text-body)]"
              style={{ fontSize: 'clamp(0.84rem, 1.05vw, 0.96rem)' }}
            >
              {rahulProfile.heroHighlightPrefix}
              <span className="font-semibold text-[#FFFFFF]">
                {rahulProfile.heroHighlightStrong}
              </span>
              .
            </p>
            <p className="handwriting mt-3 text-xl text-[#BAE6FF]/90 select-none md:mt-5 md:text-2xl">
              Rahul Mishra · RahulAdsFixer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
