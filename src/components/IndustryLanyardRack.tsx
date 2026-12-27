import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bitcoin,
  BookOpen,
  Building2,
  CandlestickChart,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Gamepad2,
  HeartHandshake,
  Leaf,
  Lock,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Sprout,
  Stethoscope,
  UserRoundCheck,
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
  dropPx: number;
  tiltDeg: number;
  phase: number;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

const BADGE_THEMES: Record<string, BadgeTheme> = {
  'sexual-wellness': {
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    strapColor: '#db2777',
    accentHex: '#db2777',
    softBg: 'rgba(236, 72, 153, 0.1)',
    dropPx: 8,
    tiltDeg: -1.8,
    phase: 0.0,
    Icon: HeartHandshake,
  },
  'health-industry': {
    gradient: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
    strapColor: '#059669',
    accentHex: '#059669',
    softBg: 'rgba(16, 185, 129, 0.1)',
    dropPx: 20,
    tiltDeg: 1.5,
    phase: 0.9,
    Icon: Stethoscope,
  },
  'ayurvedic-herbal': {
    gradient: 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)',
    strapColor: '#16a34a',
    accentHex: '#15803d',
    softBg: 'rgba(34, 197, 94, 0.1)',
    dropPx: 4,
    tiltDeg: -1.4,
    phase: 1.7,
    Icon: Leaf,
  },
  'stock-market': {
    gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
    strapColor: '#1d4ed8',
    accentHex: '#1d4ed8',
    softBg: 'rgba(37, 99, 235, 0.1)',
    dropPx: 14,
    tiltDeg: 1.6,
    phase: 2.5,
    Icon: CandlestickChart,
  },
  'gambling-gaming': {
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)',
    strapColor: '#6d28d9',
    accentHex: '#6d28d9',
    softBg: 'rgba(124, 58, 237, 0.1)',
    dropPx: 2,
    tiltDeg: -2.0,
    phase: 3.3,
    Icon: Gamepad2,
  },
  'black-hat-world': {
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
    strapColor: '#ea580c',
    accentHex: '#d97706',
    softBg: 'rgba(245, 158, 11, 0.12)',
    dropPx: 18,
    tiltDeg: 1.5,
    phase: 4.1,
    Icon: ShieldAlert,
  },
  'cbd-hemp': {
    gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    strapColor: '#047857',
    accentHex: '#047857',
    softBg: 'rgba(5, 150, 105, 0.1)',
    dropPx: 6,
    tiltDeg: -1.3,
    phase: 4.8,
    Icon: Sprout,
  },
  'adult-sex-toys': {
    gradient: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)',
    strapColor: '#be185d',
    accentHex: '#be185d',
    softBg: 'rgba(219, 39, 119, 0.1)',
    dropPx: 16,
    tiltDeg: 1.9,
    phase: 5.5,
    Icon: Lock,
  },
  'bitcoin-crypto': {
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    strapColor: '#b45309',
    accentHex: '#b45309',
    softBg: 'rgba(217, 119, 6, 0.1)',
    dropPx: 4,
    tiltDeg: -1.5,
    phase: 6.2,
    Icon: Bitcoin,
  },
  'digital-ebooks': {
    gradient: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    strapColor: '#1e40af',
    accentHex: '#1d4ed8',
    softBg: 'rgba(37, 99, 235, 0.1)',
    dropPx: 12,
    tiltDeg: 1.7,
    phase: 6.9,
    Icon: BookOpen,
  },
  'ecommerce-d2c': {
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
    strapColor: '#0284c7',
    accentHex: '#0369a1',
    softBg: 'rgba(14, 165, 233, 0.1)',
    dropPx: 6,
    tiltDeg: -1.6,
    phase: 7.5,
    Icon: ShoppingBag,
  },
  'real-estate': {
    gradient: 'linear-gradient(135deg, #475569 0%, #1e293b 100%)',
    strapColor: '#334155',
    accentHex: '#1e293b',
    softBg: 'rgba(71, 85, 105, 0.1)',
    dropPx: 18,
    tiltDeg: 1.4,
    phase: 8.2,
    Icon: Building2,
  },
  skincare: {
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
    strapColor: '#0d9488',
    accentHex: '#0f766e',
    softBg: 'rgba(20, 184, 166, 0.1)',
    dropPx: 4,
    tiltDeg: -1.5,
    phase: 8.9,
    Icon: Droplets,
  },
  'doctors-clinics': {
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
    strapColor: '#0369a1',
    accentHex: '#0369a1',
    softBg: 'rgba(2, 132, 199, 0.1)',
    dropPx: 15,
    tiltDeg: 1.8,
    phase: 9.6,
    Icon: UserRoundCheck,
  },
  'beauty-products': {
    gradient: 'linear-gradient(135deg, #f472b6 0%, #e879f9 100%)',
    strapColor: '#db2777',
    accentHex: '#c026d3',
    softBg: 'rgba(232, 121, 249, 0.12)',
    dropPx: 9,
    tiltDeg: -1.7,
    phase: 10.2,
    Icon: Sparkles,
  },
};

function MiniBadgeQr({ seed }: { seed: string }) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const inCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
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

interface PhysState {
  x: number[];
  vx: number[];
  sw: number[];
  vsw: number[];
  ry: number[];
  vry: number[];
  st: number[];
  vst: number[];
  pop: number[];
  vpop: number[];
  lift: number[];
  vlift: number[];
}

function springStep(
  pos: number[],
  vel: number[],
  idx: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number
) {
  const v = vel[idx] ?? 0;
  const x = pos[idx] ?? 0;
  const acc = -stiffness * (x - target) - 2 * damping * Math.sqrt(stiffness) * v;
  const nv = v + acc * dt;
  vel[idx] = nv;
  pos[idx] = x + nv * dt;
}

const COUNT = specializedIndustries.length;
const AUTO_INTERVAL_MS = 2800;

export const IndustryLanyardRack: React.FC<IndustryLanyardRackProps> = ({
  onNavigate,
}) => {
  // Start centered on CBD & Hemp (index 6) just like reference screenshot
  const [centerIndex, setCenterIndex] = useState<number>(6);
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [containerW, setContainerW] = useState<number>(1240);

  const stageRef = useRef<HTMLDivElement>(null);
  const centerIdxRef = useRef(centerIndex);
  const flippedIdxRef = useRef(flippedIndex);
  const hoveredIdxRef = useRef(hoveredIdx);
  const containerWRef = useRef(containerW);
  centerIdxRef.current = centerIndex;
  flippedIdxRef.current = flippedIndex;
  hoveredIdxRef.current = hoveredIdx;
  containerWRef.current = containerW;

  const hangerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const swingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardBodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastPointerRef = useRef<{ x: number; t: number }>({ x: 0, t: 0 });

  const cardW = containerW < 640 ? 148 : 158;
  const slotStep = containerW < 640 ? 174 : 190;

  const computeTargetX = useCallback((idx: number, center: number, width: number, step: number) => {
    let diff = idx - center;
    // Shortest cyclic distance on the 10-card loop
    while (diff > COUNT / 2) diff -= COUNT;
    while (diff < -COUNT / 2) diff += COUNT;
    return width / 2 + diff * step;
  }, []);

  const physRef = useRef<PhysState>({
    x: specializedIndustries.map((_, i) => computeTargetX(i, 6, 1240, 190)),
    vx: specializedIndustries.map(() => 0),
    sw: specializedIndustries.map((_, i) => (i % 2 === 0 ? 1.5 : -1.5)),
    vsw: specializedIndustries.map(() => 0),
    ry: specializedIndustries.map(() => 0),
    vry: specializedIndustries.map(() => 0),
    st: specializedIndustries.map(() => 0),
    vst: specializedIndustries.map(() => 0),
    pop: specializedIndustries.map((_, i) => (i === 6 ? 0.35 : 0)),
    vpop: specializedIndustries.map(() => 0),
    lift: specializedIndustries.map((_, i) => (i === 6 ? 0.35 : 0)),
    vlift: specializedIndustries.map(() => 0),
  });

  // Measure rail container width responsively
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setContainerW(el.clientWidth || 1240);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto-advance carousel every 2.8 seconds (pauses on hover or when a card is flipped)
  useEffect(() => {
    if (isPaused || flippedIndex !== null) return;
    const id = window.setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % COUNT);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPaused, flippedIndex]);

  // Esc flips back any open badge
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFlippedIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Real-time cyclic rail sliding + pendulum sway + 3D tilt & glare loop
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = performance.now();
    const start = last;

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - last) / 1000));
      last = now;
      const t = (now - start) / 1000;
      const p = physRef.current;
      const cIdx = centerIdxRef.current;
      const fIdx = flippedIdxRef.current;
      const hIdx = hoveredIdxRef.current;
      const w = containerWRef.current;
      const curCardW = w < 640 ? 148 : 158;
      const curStep = w < 640 ? 174 : 190;
      const totalSpan = curStep * COUNT;

      for (let i = 0; i < COUNT; i++) {
        const ind = specializedIndustries[i];
        const theme = BADGE_THEMES[ind.id] || BADGE_THEMES['stock-market'];
        const isCenter = i === cIdx;
        const isFlipped = i === fIdx;
        const isHovered = i === hIdx;

        // Shortest-path cyclic wrapping so cards teleport cleanly off-screen
        const targetX = computeTargetX(i, cIdx, w, curStep);
        let gap = targetX - p.x[i];
        if (Math.abs(gap) > totalSpan / 2) {
          p.x[i] += Math.sign(gap) * totalSpan;
          gap = targetX - p.x[i];
        }

        const prevVx = p.vx[i];
        springStep(p.x, p.vx, i, targetX, isFlipped ? 48 : 34, 0.72, dt);
        const accelX = (p.vx[i] - prevVx) / dt;

        // Pendulum reacts physically to horizontal rail acceleration + organic breeze!
        const breeze = rm
          ? 0
          : Math.sin(t * 1.15 + theme.phase) * 1.9 +
            Math.sin(t * 0.57 + theme.phase * 1.4) * 0.9;
        const inertiaSway = Math.max(-14, Math.min(14, -accelX * 0.008));
        const swayTarget = isFlipped ? 0 : theme.tiltDeg * 0.6 + breeze + inertiaSway;

        const idleRy = rm
          ? 0
          : Math.sin(t * 0.85 + theme.phase * 1.2) * 8 +
            Math.max(-12, Math.min(12, p.vx[i] * 0.015));
        const targetRy = isFlipped ? 180 : idleRy;

        const targetSt = isFlipped
          ? 4
          : isHovered
          ? 8
          : rm
          ? 0
          : Math.sin(t * 1.0 + theme.phase) * 2.5;

        springStep(p.sw, p.vsw, i, swayTarget, isFlipped ? 46 : 26, 0.36, dt);
        springStep(p.ry, p.vry, i, targetRy, isFlipped ? 62 : 36, isFlipped ? 0.56 : 0.48, dt);
        springStep(p.st, p.vst, i, targetSt, 50, 0.48, dt);
        springStep(
          p.pop,
          p.vpop,
          i,
          isFlipped ? 1.15 : isHovered ? 0.5 : isCenter ? 0.28 : 0,
          70,
          0.56,
          dt
        );
        springStep(
          p.lift,
          p.vlift,
          i,
          isFlipped ? 1.0 : isHovered ? 0.5 : isCenter ? 0.22 : 0,
          68,
          0.52,
          dt
        );

        const hangerEl = hangerRefs.current[i];
        if (hangerEl) {
          const leftPx = p.x[i] - curCardW / 2;
          const offscreen = leftPx < -curCardW - 140 || leftPx > w + 140;
          hangerEl.style.transform = `translate3d(${leftPx.toFixed(2)}px, 0, 0)`;
          hangerEl.style.opacity = offscreen ? '0' : '1';
          hangerEl.style.pointerEvents = offscreen ? 'none' : 'auto';
          hangerEl.style.zIndex = isFlipped ? '45' : isHovered ? '35' : isCenter ? '22' : '10';
        }

        const swingEl = swingRefs.current[i];
        if (swingEl) {
          swingEl.style.transform = `rotate(${p.sw[i].toFixed(2)}deg)`;
        }

        const cordEl = cordRefs.current[i];
        if (cordEl) {
          const scaleY = Math.max(0.65, (12 + p.st[i]) / 12);
          cordEl.style.transform = `scaleY(${scaleY.toFixed(3)})`;
        }

        const bodyEl = cardBodyRefs.current[i];
        if (bodyEl) {
          const scale = 1 + p.pop[i] * 0.08;
          const zLift = p.lift[i] * 38;
          const yShift = p.st[i] - p.lift[i] * 5;
          const ry = p.ry[i];
          const cosAbs = Math.abs(Math.cos((ry * Math.PI) / 180));
          const glareShift = (((ry + 90) % 180) + 180) % 180 - 90;

          bodyEl.style.transform = `perspective(900px) translate3d(0, ${yShift.toFixed(
            2
          )}px, ${zLift.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          bodyEl.style.setProperty('--gx', `${(glareShift * 0.9).toFixed(1)}%`);
          bodyEl.style.setProperty('--shade', `${((1 - cosAbs) * 0.25).toFixed(3)}`);
        }

        const shadowEl = shadowRefs.current[i];
        if (shadowEl) {
          const cosAbs = Math.max(0.2, Math.abs(Math.cos((p.ry[i] * Math.PI) / 180)));
          shadowEl.style.transform = `scaleX(${(cosAbs * (1 + p.pop[i] * 0.12)).toFixed(3)})`;
          shadowEl.style.opacity = `${(0.4 + p.lift[i] * 0.4).toFixed(2)}`;
        }
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [computeTargetX]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const now = performance.now();
    const prev = lastPointerRef.current;
    const dt = Math.max(8, now - prev.t);
    const vx = (e.clientX - prev.x) / dt;
    lastPointerRef.current = { x: e.clientX, t: now };
    if (Math.abs(vx) < 0.08) return;

    const p = physRef.current;
    const impulse = Math.max(-16, Math.min(16, vx * 12));
    for (let i = 0; i < COUNT; i++) {
      const el = hangerRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
      if (dist < 150) {
        const falloff = 1 - dist / 150;
        p.vsw[i] -= impulse * falloff * 1.1;
        p.vry[i] += impulse * falloff * 2.0;
      }
    }
  };

  const stepCarousel = (delta: -1 | 1) => {
    setFlippedIndex(null);
    setCenterIndex((prev) => (prev + delta + COUNT) % COUNT);
  };

  const selectIndex = (idx: number, toggleFlip = false) => {
    const p = physRef.current;
    p.vsw[idx] += (idx % 2 === 0 ? 1 : -1) * 20;
    p.vst[idx] += 30;
    if (toggleFlip && centerIndex === idx) {
      setFlippedIndex((prev) => (prev === idx ? null : idx));
    } else if (toggleFlip) {
      setCenterIndex(idx);
      setFlippedIndex(idx);
    } else {
      setFlippedIndex(null);
      setCenterIndex(idx);
    }
    trackEvent('lanyard_carousel_select', { industry: specializedIndustries[idx].id });
  };

  const handleServiceLink = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    onNavigate(`/services/${slug}`);
  };

  const activeIndustry: SpecializedIndustryItem = specializedIndustries[centerIndex];
  const row1 = specializedIndustries.slice(0, 5);
  const row2 = specializedIndustries.slice(5, 10);

  const renderMarqueeCard = (ind: SpecializedIndustryItem, origIdx: number, dupKey: string) => {
    const theme = BADGE_THEMES[ind.id] || BADGE_THEMES['stock-market'];
    const Icon = theme.Icon;
    const isSelected = centerIndex === origIdx;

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
        onClick={() => selectIndex(origIdx, true)}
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
      {/* Section Heading Above Rail */}
      <h2
        className="mb-5 text-center font-black tracking-tight text-[#0F172A]"
        style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.75rem)' }}
      >
        Industries We Work With
      </h2>

      {/* Auto-Sliding 3D Hanging Lanyard Carousel Rail */}
      <div
        className="relative -mx-5 sm:-mx-8 md:-mx-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerMove={handlePointerMove}
      >
        {/* Left Arrow Button */}
        <button
          aria-label="Previous industry"
          className="absolute left-3 top-[52%] z-50 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] shadow-lg transition hover:bg-slate-100 sm:left-5"
          type="button"
          onClick={() => stepCarousel(-1)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Right Arrow Button (Signature Blue) */}
        <button
          aria-label="Next industry"
          className="absolute right-3 top-[52%] z-50 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#2563eb] text-white shadow-lg transition hover:bg-[#1d4ed8] sm:right-5"
          type="button"
          onClick={() => stepCarousel(1)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Rail & Absolute Cyclic Cards Viewport */}
        <div
          className="relative overflow-hidden pb-2 pt-2"
          ref={stageRef}
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)',
          }}
        >
          {/* Metallic Horizontal Rail Bar */}
          <div className="relative z-20 mx-2 flex items-center">
            <span
              aria-hidden="true"
              className="h-5 w-2 shrink-0 rounded-full bg-gradient-to-b from-slate-400 via-slate-600 to-slate-900 shadow-md"
            />
            <div className="rm-lanyard-rail flex-1" />
            <span
              aria-hidden="true"
              className="h-5 w-2 shrink-0 rounded-full bg-gradient-to-b from-slate-400 via-slate-600 to-slate-900 shadow-md"
            />
          </div>

          {/* 10 Absolute-Positioned Sliding & Swinging Hangers */}
          <div
            className="relative -mt-[3px] h-[368px] w-full sm:h-[382px]"
            style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
          >
            {specializedIndustries.map((ind, idx) => {
              const theme = BADGE_THEMES[ind.id] || BADGE_THEMES['stock-market'];
              const Icon = theme.Icon;
              const strapHeight = 42 + theme.dropPx;

              return (
                <div
                  className="absolute left-0 top-0 flex flex-col items-center"
                  key={ind.id}
                  ref={(el) => {
                    hangerRefs.current[idx] = el;
                  }}
                  style={{ width: `${cardW}px`, willChange: 'transform, opacity' }}
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    physRef.current.vst[idx] += 22;
                  }}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Metal Ring on Rail */}
                  <span
                    aria-hidden="true"
                    className="relative z-20 h-3.5 w-3.5 rounded-full border-2 border-slate-300 bg-slate-800 shadow-sm"
                  />

                  {/* Pendulum Pivot Group */}
                  <div
                    className="rm-lanyard-item -mt-1 flex w-full flex-col items-center"
                    ref={(el) => {
                      swingRefs.current[idx] = el;
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="rm-lanyard-strap"
                      style={{
                        backgroundColor: theme.strapColor,
                        height: `${strapHeight}px`,
                      }}
                    />
                    <span aria-hidden="true" className="rm-lanyard-clasp -mt-1 z-10" />
                    <span
                      aria-hidden="true"
                      className="rm-lanyard-cord -mt-0.5"
                      ref={(el) => {
                        cordRefs.current[idx] = el;
                      }}
                    />
                    <span aria-hidden="true" className="rm-lanyard-clip -mt-1 z-10" />

                    {/* 3D Flip Badge Card */}
                    <div
                      aria-label={`${ind.name} — click to flip badge`}
                      className="relative -mt-1.5 h-[242px] w-full cursor-pointer sm:h-[252px]"
                      role="button"
                      style={{ transformStyle: 'preserve-3d' }}
                      tabIndex={0}
                      onClick={() => selectIndex(idx, true)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectIndex(idx, true);
                        }
                      }}
                    >
                      <div
                        className="rm-lanyard-card-body relative h-full w-full"
                        ref={(el) => {
                          cardBodyRefs.current[idx] = el;
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-3 left-0 block w-[2px] bg-slate-300"
                          style={{ transform: 'translateX(-1px) rotateY(90deg)' }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-3 right-0 block w-[2px] bg-slate-300"
                          style={{ transform: 'translateX(1px) rotateY(90deg)' }}
                        />

                        {/* FRONT FACE */}
                        <div className="rm-lanyard-face rm-lanyard-front flex flex-col justify-between border border-slate-200/90">
                          <div>
                            <div
                              className="relative flex h-[74px] items-start justify-center pt-3"
                              style={{ background: theme.gradient }}
                            >
                              <span
                                aria-hidden="true"
                                className="h-2.5 w-10 rounded-full bg-white/85 shadow-inner"
                              />
                              <div className="absolute -bottom-7 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-md">
                                <Icon className="h-6 w-6" style={{ color: theme.accentHex }} />
                              </div>
                            </div>

                            <div className="px-3 pb-2 pt-9 text-center">
                              <h3 className="text-[13px] font-black leading-tight text-[#0F172A]">
                                {ind.name}
                              </h3>
                              <p className="mt-1 text-[10px] font-semibold leading-tight text-slate-500">
                                {ind.subtitle}
                              </p>
                              <p className="mt-2 truncate text-[8px] font-bold uppercase tracking-[0.07em] text-slate-400">
                                {ind.eyebrow}
                              </p>
                            </div>
                          </div>

                          <div className="px-3 pb-3">
                            <a
                              className="flex w-full items-center justify-center gap-1 rounded-lg bg-[#2563eb] py-1.5 label-ui text-[10px] font-bold text-white shadow-sm transition hover:bg-[#1d4ed8]"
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

                          <span aria-hidden="true" className="rm-lanyard-glare" />
                          <span aria-hidden="true" className="rm-lanyard-shade" />
                        </div>

                        {/* BACK FACE */}
                        <div className="rm-lanyard-face rm-lanyard-back flex flex-col justify-between border border-slate-300 bg-white">
                          <div>
                            <div
                              className="h-2.5 w-full"
                              style={{ background: theme.gradient }}
                            />
                            <div className="p-3">
                              <h3 className="text-[12px] font-black leading-tight text-[#0F172A]">
                                {ind.name}
                              </h3>
                              <p className="mt-0.5 text-[8.5px] font-semibold text-slate-500">
                                {ind.subtitle}
                              </p>
                              <p className="mt-2 line-clamp-4 text-[8.5px] leading-[1.38] text-slate-600">
                                {ind.description}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-1">
                                {ind.chips.slice(0, 3).map((chip) => (
                                  <span
                                    className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[7.5px] font-bold text-slate-700"
                                    key={chip}
                                  >
                                    {chip}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-end justify-between gap-1.5 px-3 pb-3">
                            <div className="min-w-0 flex-1 space-y-1">
                              <a
                                className="inline-flex items-center justify-center rounded-md bg-[#2563eb] px-2.5 py-1 text-[8.5px] font-bold text-white hover:bg-[#1d4ed8]"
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
                                className="block truncate text-[8px] font-bold text-blue-700 hover:underline"
                                href={`/services/${ind.recommendedSlug}`}
                                onClick={(e) => handleServiceLink(e, ind.recommendedSlug)}
                              >
                                ↗ {ind.recommendedLabel}
                              </a>
                            </div>
                            <MiniBadgeQr seed={ind.id} />
                          </div>

                          <span aria-hidden="true" className="rm-lanyard-glare" />
                          <span aria-hidden="true" className="rm-lanyard-shade" />
                        </div>
                      </div>

                      <div
                        aria-hidden="true"
                        className="rm-lanyard-shadow"
                        ref={(el) => {
                          shadowRefs.current[idx] = el;
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dot Pagination + Dynamic Caption */}
      <div className="mt-2 flex flex-col items-center text-center">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select industry">
          {specializedIndustries.map((ind, idx) => {
            const isActive = idx === centerIndex;
            return (
              <button
                aria-label={`Show ${ind.name}`}
                aria-selected={isActive}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  isActive ? 'w-5 bg-[#0F172A]' : 'w-1.5 bg-slate-400/70 hover:bg-slate-600'
                }`}
                key={ind.id}
                role="tab"
                type="button"
                onClick={() => selectIndex(idx, false)}
              />
            );
          })}
        </div>

        <p className="mt-2.5 text-sm font-extrabold text-[#0F172A]">
          {activeIndustry.name} — {activeIndustry.subtitle}
        </p>
        <p className="mt-0.5 text-xs font-medium text-slate-600">
          {flippedIndex === centerIndex
            ? 'Click card again or press Esc to flip back'
            : 'Full Ad Management, Compliance, Funnels & Server CAPI Included'}
        </p>
      </div>

      {/* Dual-Row Synced Industry Directory Marquee */}
      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="label-ui text-xs font-black uppercase tracking-[0.14em] text-[#0F172A]">
            All {specializedIndustries.length} Specialized Industries We Work With
          </h3>
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 label-ui text-[10px] font-bold text-emerald-700">
            2 Service Packs · 50% Upfront · 50% After 15 Days
          </span>
        </div>

        <div className="-mx-5 space-y-3 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
          <div className="rm-marquee-wrap rm-marquee-wrap--always-slide">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track"
                key={`rack-r1-${dup}`}
              >
                {row1.map((ind, i) => renderMarqueeCard(ind, i, `r1-${dup}-${ind.id}`))}
              </div>
            ))}
          </div>

          <div className="rm-marquee-wrap rm-marquee-wrap--always-slide">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track is-reverse"
                key={`rack-r2-${dup}`}
              >
                {row2.map((ind, i) => renderMarqueeCard(ind, i + 5, `r2-${dup}-${ind.id}`))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
