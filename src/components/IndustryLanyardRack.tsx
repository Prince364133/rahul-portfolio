import React, { useEffect, useState } from 'react';
import {
  Bitcoin,
  BookOpen,
  CandlestickChart,
  Gamepad2,
  HeartHandshake,
  Leaf,
  Lock,
  ShieldAlert,
  Sprout,
  Stethoscope,
} from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import {
  SpecializedIndustryItem,
  specializedIndustries,
} from '../data/growthServicesAndCoursesData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface IndustryLanyardRackProps {
  onNavigate: (path: string) => void;
}

interface BadgeTheme {
  gradient: string;
  strapColor: string;
  accentHex: string;
  softBg: string;
  tiltDeg: number;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

const BADGE_THEMES: Record<string, BadgeTheme> = {
  'sexual-wellness': {
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    strapColor: '#db2777',
    accentHex: '#db2777',
    softBg: 'rgba(236, 72, 153, 0.1)',
    tiltDeg: -2.2,
    Icon: HeartHandshake,
  },
  'health-industry': {
    gradient: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
    strapColor: '#059669',
    accentHex: '#059669',
    softBg: 'rgba(16, 185, 129, 0.1)',
    tiltDeg: 1.8,
    Icon: Stethoscope,
  },
  'ayurvedic-herbal': {
    gradient: 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)',
    strapColor: '#16a34a',
    accentHex: '#15803d',
    softBg: 'rgba(34, 197, 94, 0.1)',
    tiltDeg: -1.4,
    Icon: Leaf,
  },
  'stock-market': {
    gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
    strapColor: '#1d4ed8',
    accentHex: '#1d4ed8',
    softBg: 'rgba(37, 99, 235, 0.1)',
    tiltDeg: 1.5,
    Icon: CandlestickChart,
  },
  'gambling-gaming': {
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)',
    strapColor: '#6d28d9',
    accentHex: '#6d28d9',
    softBg: 'rgba(124, 58, 237, 0.1)',
    tiltDeg: -1.9,
    Icon: Gamepad2,
  },
  'black-hat-world': {
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
    strapColor: '#ea580c',
    accentHex: '#d97706',
    softBg: 'rgba(245, 158, 11, 0.12)',
    tiltDeg: 1.4,
    Icon: ShieldAlert,
  },
  'cbd-hemp': {
    gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    strapColor: '#047857',
    accentHex: '#047857',
    softBg: 'rgba(5, 150, 105, 0.1)',
    tiltDeg: -1.6,
    Icon: Sprout,
  },
  'adult-sex-toys': {
    gradient: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)',
    strapColor: '#be185d',
    accentHex: '#be185d',
    softBg: 'rgba(219, 39, 119, 0.1)',
    tiltDeg: 2.0,
    Icon: Lock,
  },
  'bitcoin-crypto': {
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    strapColor: '#b45309',
    accentHex: '#b45309',
    softBg: 'rgba(217, 119, 6, 0.1)',
    tiltDeg: -1.5,
    Icon: Bitcoin,
  },
  'digital-ebooks': {
    gradient: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    strapColor: '#1e40af',
    accentHex: '#1d4ed8',
    softBg: 'rgba(37, 99, 235, 0.1)',
    tiltDeg: 1.9,
    Icon: BookOpen,
  },
};

function MiniBadgeQr({ seed }: { seed: string }) {
  // Deterministic 7x7 pseudo-QR pattern inside crisp corner finders
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const inCorner =
        (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      if (inCorner) continue;
      const bit = ((hash >>> ((r * 7 + c) % 30)) ^ (r * 3 + c)) & 1;
      if (bit === 1) {
        cells.push(
          <rect
            fill="#0f172a"
            height="3.2"
            key={`${r}-${c}`}
            rx="0.4"
            width="3.2"
            x={4 + c * 4}
            y={4 + r * 4}
          />
        );
      }
    }
  }
  return (
    <svg
      aria-hidden="true"
      className="h-9 w-9 shrink-0 rounded-md border border-slate-200 bg-white p-0.5"
      viewBox="0 0 36 36"
    >
      <rect fill="none" height="8" rx="1" stroke="#0f172a" strokeWidth="1.8" width="8" x="3" y="3" />
      <rect fill="#0f172a" height="3.2" rx="0.4" width="3.2" x="5.4" y="5.4" />
      <rect fill="none" height="8" rx="1" stroke="#0f172a" strokeWidth="1.8" width="8" x="25" y="3" />
      <rect fill="#0f172a" height="3.2" rx="0.4" width="3.2" x="27.4" y="5.4" />
      <rect fill="none" height="8" rx="1" stroke="#0f172a" strokeWidth="1.8" width="8" x="3" y="25" />
      <rect fill="#0f172a" height="3.2" rx="0.4" width="3.2" x="5.4" y="27.4" />
      {cells}
    </svg>
  );
}

export const IndustryLanyardRack: React.FC<IndustryLanyardRackProps> = ({
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState<string | null>('black-hat-world');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeIndustry: SpecializedIndustryItem | undefined =
    specializedIndustries.find((ind) => ind.id === activeId);

  const row1 = specializedIndustries.slice(0, 5);
  const row2 = specializedIndustries.slice(5, 10);

  const toggleBadge = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
    trackEvent('lanyard_badge_flipped', { industry: id });
  };

  const handleServiceLink = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    onNavigate(`/services/${slug}`);
  };

  const renderMarqueeCard = (ind: SpecializedIndustryItem, dupKey: string) => {
    const theme = BADGE_THEMES[ind.id] || BADGE_THEMES['stock-market'];
    const Icon = theme.Icon;
    const isSelected = activeId === ind.id;

    return (
      <button
        className="w-[245px] shrink-0 cursor-pointer rounded-[18px] border bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 sm:w-[270px]"
        key={dupKey}
        style={{
          borderColor: isSelected ? '#2563eb' : 'rgba(15, 23, 42, 0.1)',
          boxShadow: isSelected
            ? '0 0 0 2px rgba(37, 99, 235, 0.25), 0 12px 28px rgba(37, 99, 235, 0.14)'
            : '0 6px 20px rgba(15, 23, 42, 0.05)',
          background: isSelected
            ? 'linear-gradient(155deg, rgba(239, 246, 255, 0.96) 0%, #ffffff 100%)'
            : '#ffffff',
        }}
        type="button"
        onClick={() => toggleBadge(ind.id)}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
            style={{ background: theme.softBg }}
          >
            <Icon className="h-3.5 w-3.5" style={{ color: theme.accentHex }} />
          </span>
          <span className="truncate label-ui text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500">
            {ind.subtitle}
          </span>
        </div>
        <h4 className="mt-2.5 text-sm font-extrabold text-[#0F172A]">{ind.name}</h4>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500">
          {ind.description}
        </p>
      </button>
    );
  };

  return (
    <div className="w-full">
      {/* Hanging Lanyard ID-Card Rack */}
      <div className="relative -mx-5 overflow-x-auto pb-8 pt-2 no-scrollbar sm:-mx-8 md:-mx-10">
        <div className="relative min-w-[1260px] px-4">
          {/* Metallic Horizontal Rail Bar with End Caps */}
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="h-5 w-2.5 shrink-0 rounded-full bg-gradient-to-b from-slate-400 via-slate-600 to-slate-900 shadow-md"
            />
            <div className="rm-lanyard-rail flex-1" />
            <span
              aria-hidden="true"
              className="h-5 w-2.5 shrink-0 rounded-full bg-gradient-to-b from-slate-400 via-slate-600 to-slate-900 shadow-md"
            />
          </div>

          {/* 10 Hanging Lanyard Badges */}
          <div className="relative -mt-[2px] flex items-start justify-between gap-2 px-3 pb-10 pt-0">
            {specializedIndustries.map((ind) => {
              const theme = BADGE_THEMES[ind.id] || BADGE_THEMES['stock-market'];
              const Icon = theme.Icon;
              const isFlipped = activeId === ind.id;

              return (
                <div
                  className={`rm-lanyard-item relative flex w-[124px] shrink-0 flex-col items-center lg:w-[130px] ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                  key={ind.id}
                  style={{
                    transform: `rotate(${theme.tiltDeg}deg)`,
                  }}
                >
                  {/* Metal Ring Wrapping Rail */}
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 rounded-full border-2 border-slate-300 bg-slate-700 shadow-sm"
                  />
                  {/* Woven Colored Strap */}
                  <span
                    aria-hidden="true"
                    className="rm-lanyard-strap -mt-1"
                    style={{ backgroundColor: theme.strapColor }}
                  />
                  {/* Dark Clasp Joint */}
                  <span aria-hidden="true" className="rm-lanyard-clasp -mt-1" />
                  {/* Silver Metallic Clip */}
                  <span aria-hidden="true" className="rm-lanyard-clip -mt-1.5 z-10" />

                  {/* 3D Flip Badge Card */}
                  <div
                    aria-label={`${ind.name} — click to flip badge`}
                    className="rm-lanyard-scene -mt-1.5 h-[222px] w-full cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleBadge(ind.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleBadge(ind.id);
                      }
                    }}
                  >
                    <div className="rm-lanyard-inner">
                      {/* FRONT FACE */}
                      <div className="rm-lanyard-face flex flex-col justify-between border border-slate-200/80">
                        <div>
                          {/* Colored Header Band */}
                          <div
                            className="relative flex h-[64px] items-start justify-center pt-2.5"
                            style={{ background: theme.gradient }}
                          >
                            <span
                              aria-hidden="true"
                              className="h-2 w-8 rounded-full bg-white/80 shadow-inner"
                            />
                            {/* White Circular Icon Badge */}
                            <div
                              className="absolute -bottom-6 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-md"
                            >
                              <Icon
                                className="h-5 w-5"
                                style={{ color: theme.accentHex }}
                              />
                            </div>
                          </div>

                          <div className="px-2.5 pb-2 pt-8 text-center">
                            <h3 className="text-[11px] font-black leading-tight text-[#0F172A]">
                              {ind.name}
                            </h3>
                            <p className="mt-1 text-[8.5px] font-semibold leading-tight text-slate-500">
                              {ind.subtitle}
                            </p>
                            <p className="mt-1.5 truncate text-[7px] font-bold uppercase tracking-[0.06em] text-slate-400">
                              {ind.eyebrow}
                            </p>
                          </div>
                        </div>

                        <div className="px-2.5 pb-2.5">
                          <a
                            className="flex w-full items-center justify-center gap-1 rounded-lg bg-[#2563eb] py-1.5 label-ui text-[9px] font-bold text-white shadow-sm transition hover:bg-[#1d4ed8]"
                            href={buildWhatsAppHref(
                              rahulProfile.whatsappUrl,
                              `Hi RahulAdsFixer, I need help with ${ind.name} (${ind.recommendedLabel}).`
                            )}
                            rel="noreferrer noopener"
                            target="_blank"
                            onClick={(e) => {
                              e.stopPropagation();
                              trackEvent('whatsapp_cta_clicked', {
                                location: 'lanyard_front',
                                industry: ind.id,
                              });
                            }}
                          >
                            Get Now ↗
                          </a>
                        </div>
                      </div>

                      {/* BACK FACE */}
                      <div className="rm-lanyard-face rm-lanyard-back flex flex-col justify-between border border-slate-300 bg-white">
                        <div>
                          <div
                            className="h-2.5 w-full"
                            style={{ background: theme.gradient }}
                          />
                          <div className="p-2.5">
                            <h3 className="text-[10.5px] font-black leading-tight text-[#0F172A]">
                              {ind.name}
                            </h3>
                            <p className="mt-0.5 text-[7.5px] font-semibold text-slate-500">
                              {ind.subtitle}
                            </p>
                            <p className="mt-1.5 line-clamp-4 text-[7.5px] leading-[1.35] text-slate-600">
                              {ind.description}
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {ind.chips.slice(0, 3).map((chip) => (
                                <span
                                  className="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[6.5px] font-bold text-slate-700"
                                  key={chip}
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-end justify-between gap-1 px-2.5 pb-2.5">
                          <div className="min-w-0 flex-1 space-y-1">
                            <a
                              className="inline-flex items-center justify-center rounded-md bg-[#2563eb] px-2 py-1 text-[7.5px] font-bold text-white hover:bg-[#1d4ed8]"
                              href={buildWhatsAppHref(
                                rahulProfile.whatsappUrl,
                                `Hi RahulAdsFixer, I need help with ${ind.name} (${ind.recommendedLabel}).`
                              )}
                              rel="noreferrer noopener"
                              target="_blank"
                              onClick={(e) => {
                                e.stopPropagation();
                                trackEvent('whatsapp_cta_clicked', {
                                  location: 'lanyard_back',
                                  industry: ind.id,
                                });
                              }}
                            >
                              Get Now ↗
                            </a>
                            <a
                              className="block truncate text-[7px] font-bold text-blue-700 hover:underline"
                              href={`/services/${ind.recommendedSlug}`}
                              onClick={(e) => handleServiceLink(e, ind.recommendedSlug)}
                            >
                              ↗ {ind.recommendedLabel}
                            </a>
                          </div>
                          <MiniBadgeQr seed={ind.id} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Caption Under Rail */}
      <div className="text-center">
        {activeIndustry ? (
          <>
            <p className="text-sm font-extrabold text-[#0F172A]">
              {activeIndustry.name} — {activeIndustry.subtitle}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Click card again or press Esc to flip back
            </p>
          </>
        ) : (
          <p className="text-xs font-semibold text-slate-500">
            Click any hanging industry badge above (or card below) to flip &amp; inspect details
          </p>
        )}
      </div>

      {/* Dual-Row Synced Industry Directory Marquee */}
      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="label-ui text-xs font-black uppercase tracking-[0.14em] text-[#0F172A]">
            All 10 Specialized Industries We Work With
          </h3>
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 label-ui text-[10px] font-bold text-emerald-700">
            2 Service Packs · 50% Upfront · 50% After 15 Days
          </span>
        </div>

        <div className="-mx-5 space-y-3 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
          {/* Row 1 */}
          <div className="rm-marquee-wrap">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track"
                key={`rack-r1-${dup}`}
              >
                {row1.map((ind) => renderMarqueeCard(ind, `r1-${dup}-${ind.id}`))}
              </div>
            ))}
          </div>

          {/* Row 2 Reverse */}
          <div className="rm-marquee-wrap">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track is-reverse"
                key={`rack-r2-${dup}`}
              >
                {row2.map((ind) => renderMarqueeCard(ind, `r2-${dup}-${ind.id}`))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
