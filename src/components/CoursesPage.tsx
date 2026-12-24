import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Languages,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CourseTrackCard,
  masterclassCourse,
} from '../data/growthServicesAndCoursesData';
import { PaymentModal, PaymentSelection } from './PaymentModal';
import { trackEvent } from '../utils/analytics';

interface CoursesPageProps {
  onNavigate: (path: string) => void;
}

const COURSE_PAY_SELECTION: PaymentSelection = {
  slug: 'meta-ads-mastery-bootcamp',
  title: masterclassCourse.fullTitle,
  amountInr: 999,
  amountUsd: 12,
  badge: '₹999 Lifetime Pass',
  description: '6 Hours · English & Hindi · 10 Modules · 65 Lessons · Lifetime Access',
  splitLabel: 'One-Time Payment · 7-Day Refund Eligibility (<20% consumed)',
};

export const CoursesPage: React.FC<CoursesPageProps> = ({ onNavigate }) => {
  const [openModules, setOpenModules] = useState<string[]>(['01', '04', '05']);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [zoomedTrack, setZoomedTrack] = useState<CourseTrackCard | null>(null);
  const [paySelection, setPaySelection] = useState<PaymentSelection | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleModule = (num: string) => {
    setOpenModules((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const allExpanded = openModules.length === masterclassCourse.modules.length;
  const toggleAll = () => {
    setOpenModules(
      allExpanded ? [] : masterclassCourse.modules.map((m) => m.number)
    );
  };

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    trackEvent('courses_page_nav', { target: path });
    onNavigate(path);
  };

  const stuRow1 = masterclassCourse.studentTestimonials.slice(0, 3);
  const stuRow2 = masterclassCourse.studentTestimonials.slice(3, 6);

  return (
    <div className="min-h-screen bg-[#050810] pb-24 text-white">
      {/* Dark Hero with Rahul's Real Promo Video */}
      <header className="px-5 pb-16 pt-24 sm:px-8 sm:pt-28 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-[1160px]">
          <a
            className="inline-flex items-center gap-1.5 label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => handleNav(e, '/')}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </a>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-3 py-1 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                  <Clock className="h-3 w-3" /> 6 Hours · 10 Modules · 65 Lessons
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 label-ui text-[10px] uppercase tracking-[0.1em] text-[#BAE6FF]">
                  <Languages className="h-3 w-3" /> English &amp; Hindi
                </span>
              </div>

              <h1
                className="hero-heading mt-4 font-black uppercase leading-[0.98] tracking-tight"
                style={{ fontSize: 'clamp(1.95rem, 4.4vw, 3.35rem)' }}
              >
                {masterclassCourse.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {masterclassCourse.fullDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  className="cursor-pointer rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                  type="button"
                  onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
                >
                  Enroll Now (₹999 · 180pay) ↗
                </button>
                <a
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
                  href="/courses/meta-ads-mastery-bootcamp"
                  onClick={(e) => handleNav(e, '/courses/meta-ads-mastery-bootcamp')}
                >
                  Full Syllabus <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {masterclassCourse.topicPills.map((tp) => (
                  <div
                    className="rounded-xl border border-white/[0.12] bg-[#090E1A] px-3 py-2"
                    key={tp.label}
                  >
                    <p className="text-[11px] font-extrabold text-white">{tp.label}</p>
                    <p className="mt-0.5 text-[9.5px] text-[#7DD3FC]">{tp.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rahul's Real Promo Video + ₹999 Pass Card */}
            <div className="space-y-4 lg:col-span-6">
              <div
                className="relative overflow-hidden rounded-[26px] border border-[#38BDF8]/40 bg-[#090E1A] shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(56,189,248,0.14)]"
              >
                <video
                  autoPlay
                  className="max-h-[420px] w-full bg-black object-cover"
                  loop
                  muted={muted}
                  playsInline
                  ref={videoRef}
                  src={masterclassCourse.promoVideoUrl}
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#050810]/85 px-3 py-1 label-ui text-[10px] uppercase tracking-[0.1em] text-[#38BDF8] backdrop-blur">
                    ₹999 Lifetime · 6 Hours
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    aria-label={playing ? 'Pause video' : 'Play video'}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#050810]/80 text-white backdrop-blur transition hover:border-[#38BDF8]"
                    type="button"
                    onClick={togglePlay}
                  >
                    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button
                    aria-label={muted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-[#050810]/80 px-3 py-2 label-ui text-[10px] uppercase tracking-[0.08em] text-white backdrop-blur transition hover:border-[#38BDF8]"
                    type="button"
                    onClick={toggleMute}
                  >
                    {muted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" /> Unmute
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" /> Mute
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Light Surface Band: Core Track SLIDER (with REAL Promo Banners!) + 10-Module Curriculum + Student Testimonials DUAL-ROW SLIDER */}
      <section
        className="rounded-t-[40px] px-5 py-16 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1280px] space-y-16">
          {/* Core Track, Operator Blueprint & Mastery Pass SLIDER (Screenshot 5!) */}
          <div>
            <div className="mb-6">
              <p className="label-ui text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
                Included Inside The ₹999 English &amp; Hindi Masterclass
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Core Track, Operator Blueprint &amp; Mastery Pass
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Step-by-step video walkthroughs, policy compliance checklists, edge cloaking &amp; bot-shielding playbooks, and Server CAPI scaling systems.
              </p>
            </div>

            <div className="-mx-5 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
              <div className="rm-marquee-wrap">
                {[0, 1].map((dup) => (
                  <div
                    aria-hidden={dup === 1 ? 'true' : undefined}
                    className="rm-marquee-track"
                    key={`trk-dup-${dup}`}
                  >
                    {masterclassCourse.trackCards.map((tr) => (
                      <article
                        className="flex w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:w-[350px]"
                        key={`${dup}-${tr.badge}`}
                      >
                        <div className="p-3.5 pb-0">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">
                              <GraduationCap className="h-3.5 w-3.5" /> {tr.badge}
                            </span>
                            <button
                              className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-slate-500 hover:text-[#0F172A]"
                              type="button"
                              onClick={() => setZoomedTrack(tr)}
                            >
                              <Maximize2 className="h-3 w-3" /> Zoom
                            </button>
                          </div>
                          <button
                            className="block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-100 bg-slate-100"
                            type="button"
                            onClick={() => setZoomedTrack(tr)}
                          >
                            <img
                              alt={tr.title}
                              className="h-[175px] w-full object-cover transition duration-500 hover:scale-105"
                              loading="lazy"
                              src={tr.image}
                            />
                          </button>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-4">
                          <div>
                            <h3 className="text-base font-extrabold text-[#0F172A]">{tr.title}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {tr.description}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <span className="text-[11px] font-medium text-slate-400">
                              Click to inspect
                            </span>
                            <button
                              className="cursor-pointer rounded-full bg-[#2563eb] px-4 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] text-white hover:bg-[#1d4ed8]"
                              type="button"
                              onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
                            >
                              Enroll ₹999 →
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 10-Module Curriculum */}
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="hero-heading--on-surface text-2xl font-black uppercase tracking-tight sm:text-4xl">
                  Interactive 10-Module Curriculum
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  10 Modules · 6 Hours · Click any module below to inspect exact lessons taught in English &amp; Hindi
                </p>
              </div>
              <button
                className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2.5 label-ui text-[11px] font-bold uppercase tracking-[0.08em] text-[#0F172A] shadow-sm transition hover:bg-[#0B1220] hover:text-white"
                type="button"
                onClick={toggleAll}
              >
                {allExpanded ? 'Collapse All Modules' : 'Expand All 10 Modules'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {masterclassCourse.modules.map((mod) => {
                const isOpen = openModules.includes(mod.number);
                return (
                  <div
                    className="overflow-hidden rounded-[20px] border border-slate-200/90 bg-white shadow-[0_12px_28px_rgba(15,23,42,0.06)]"
                    key={mod.number}
                  >
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 p-5 text-left"
                      type="button"
                      onClick={() => toggleModule(mod.number)}
                    >
                      <div>
                        <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                          Module {mod.number} · {mod.duration}
                        </span>
                        <h3 className="mt-1 text-base font-extrabold text-[#0F172A]">
                          {mod.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180 text-blue-700' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="space-y-2 border-t border-slate-100 bg-[#F8FAFC] px-5 py-4">
                        {mod.lessons.map((l) => (
                          <li
                            className="flex items-start gap-2 text-sm font-medium text-slate-700"
                            key={l}
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{l}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Student Testimonials — DUAL-ROW AUTO-SCROLLING SLIDER (Screenshot 6!) */}
          <div>
            <div className="mb-7 text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">
                Student Testimonials
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black tracking-tight sm:text-4xl">
                “From Students Who Scaled With the Masterclass”
              </h2>
              <p className="mx-auto mt-2 max-w-[680px] text-sm text-slate-600">
                Founders, media buyers, and engineers applying our ₹999 English &amp; Hindi playbooks across ad approvals, creatives, edge protection &amp; Server CAPI.
              </p>
            </div>

            <div className="-mx-5 space-y-4 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
              {[
                { row: stuRow1, rev: false, id: 'st1' },
                { row: stuRow2, rev: true, id: 'st2' },
              ].map(({ row, rev, id }) => (
                <div className="rm-marquee-wrap" key={id}>
                  {[0, 1].map((dup) => (
                    <div
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className={`rm-marquee-track${rev ? ' is-reverse' : ''}`}
                      key={`${id}-${dup}`}
                    >
                      {row.map((t) => (
                        <article
                          className="flex w-[330px] shrink-0 flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm sm:w-[360px]"
                          key={`${id}-${dup}-${t.name}`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full label-ui text-[11px]"
                                  style={{ background: t.bg, color: t.color }}
                                >
                                  {t.initials}
                                </span>
                                <div>
                                  <p className="label-ui text-sm font-extrabold text-[#0F172A]">
                                    {t.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">{t.role}</p>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 label-ui text-[9px] font-bold text-emerald-700">
                                {t.metricBadge}
                              </span>
                            </div>
                            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                              {t.quote}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                              <GraduationCap className="h-3.5 w-3.5 text-blue-600" /> {t.label}
                            </span>
                            <button
                              className="cursor-pointer text-xs font-extrabold text-blue-700 hover:underline"
                              type="button"
                              onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
                            >
                              Get Now →
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: FAQs + Cross-Link to Services */}
      <section className="bg-[#050810] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-[1000px] space-y-10">
          <div>
            <h2 className="hero-heading text-center text-2xl font-black uppercase sm:text-3xl">
              Common Questions About the ₹999 English &amp; Hindi Masterclass
            </h2>
            <div className="mt-7 space-y-4">
              {masterclassCourse.faqs.map((f) => (
                <div
                  className="rounded-[20px] border border-white/[0.12] bg-[#090E1A] p-5 sm:p-6"
                  key={f.q}
                >
                  <h3 className="text-base font-extrabold text-white">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#38BDF8]/35 bg-[#090E1A] p-6 sm:p-8">
            <div>
              <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Prefer Done-For-You Execution?
              </span>
              <h3 className="mt-1 text-2xl font-black text-white">
                Explore Lead Generation &amp; Sales Generation
              </h3>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Want our team to build your creatives, configure Server CAPI, and run your Lead or Sales campaigns?
              </p>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
            >
              View Growth Services <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Floating Bottom Enroll Bar (Screenshots 5 & 6!) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4">
        <div className="pointer-events-auto mx-auto flex max-w-[660px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#38BDF8]/35 bg-[#090E1A]/95 px-5 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <div>
            <p className="text-sm font-black text-white">
              ₹999 ($12) · Lifetime Masterclass
            </p>
            <p className="text-[11px] font-medium text-[#94A3B8]">
              6 Hours · 10 Modules · Instant Syllabus Access
            </p>
          </div>
          <button
            className="cursor-pointer rounded-xl bg-[#2563eb] px-5 py-2.5 label-ui text-xs font-bold text-white shadow-md transition hover:bg-[#1d4ed8]"
            type="button"
            onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
          >
            Enroll Now (₹999) →
          </button>
        </div>
      </div>

      {/* Track Promo Banner Zoom Modal */}
      {zoomedTrack && (
        <div
          aria-modal="true"
          className="rm-modal-backdrop"
          role="dialog"
          onClick={() => setZoomedTrack(null)}
        >
          <div className="rm-modal-card max-w-[780px] p-5 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  {zoomedTrack.badge}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{zoomedTrack.title}</h3>
              </div>
              <button
                aria-label="Close preview"
                className="glass-chip flex h-9 w-9 cursor-pointer items-center justify-center text-white"
                type="button"
                onClick={() => setZoomedTrack(null)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              alt={zoomedTrack.title}
              className="max-h-[65vh] w-full rounded-xl object-contain"
              src={zoomedTrack.image}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#CBD5E1]">{zoomedTrack.description}</p>
              <button
                className="cursor-pointer rounded-full bg-[#38BDF8] px-5 py-2 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
                type="button"
                onClick={() => {
                  setZoomedTrack(null);
                  setPaySelection(COURSE_PAY_SELECTION);
                }}
              >
                Enroll ₹999 (180pay) ↗
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 180pay Payment Modal */}
      <PaymentModal selection={paySelection} onClose={() => setPaySelection(null)} />
    </div>
  );
};

export const CourseDetailView: React.FC<CoursesPageProps> = ({ onNavigate }) => {
  const [paySelection, setPaySelection] = useState<PaymentSelection | null>(null);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      <header className="px-5 pb-14 pt-24 sm:px-8 sm:pt-28 md:pt-32">
        <div className="mx-auto max-w-[1040px]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <a className="hover:text-white" href="/" onClick={(e) => handleNav(e, '/')}>
              Home
            </a>
            <span>/</span>
            <a
              className="hover:text-white"
              href="/courses"
              onClick={(e) => handleNav(e, '/courses')}
            >
              Courses
            </a>
            <span>/</span>
            <span className="font-semibold text-[#38BDF8]">Full Syllabus</span>
          </div>

          <p className="mt-5 label-ui text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
            {masterclassCourse.audienceLine}
          </p>
          <h1 className="hero-heading mt-2 text-3xl font-black uppercase leading-tight sm:text-5xl">
            Facebook Ads Mastery Bootcamp India — Full 10-Module Syllabus
          </h1>
          <p className="mt-4 max-w-[800px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {masterclassCourse.fullDescription}
          </p>

          <div className="mt-7 rounded-[24px] border border-[#38BDF8]/35 bg-[#090E1A] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  Enrollment Fee · One-Time Lifetime Access · 180pay
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">
                    {masterclassCourse.priceInr}
                  </span>
                  <span className="text-base font-bold text-[#94A3B8]">
                    / {masterclassCourse.priceUsd}
                  </span>
                </div>
              </div>
              <button
                className="cursor-pointer rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] hover:bg-[#7DD3FC]"
                type="button"
                onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
              >
                Enroll Now (₹999 · 180pay) ↗
              </button>
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {masterclassCourse.enrollmentIncludes.map((item) => (
                <li
                  className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                  key={item}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <section
        className="rounded-t-[40px] px-5 py-14 text-[#0F172A] sm:rounded-t-[50px] sm:px-8"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1040px] space-y-10">
          <div>
            <h2 className="hero-heading--on-surface text-2xl font-black uppercase sm:text-3xl">
              Detailed Curriculum &amp; Module Breakdown
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-600">
              10 Core Modules · {masterclassCourse.duration} ({masterclassCourse.moduleSummary})
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {masterclassCourse.modules.map((mod) => (
                <div
                  className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm"
                  key={mod.number}
                >
                  <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                    Module {mod.number} · {mod.duration}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-[#0F172A]">
                    {mod.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {mod.lessons.map((l) => (
                      <li
                        className="flex items-start gap-2 text-xs font-medium leading-relaxed text-slate-700 sm:text-sm"
                        key={l}
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-[#0F172A]">Who Should Join This Track</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {masterclassCourse.whoShouldJoin.map((w) => (
                  <li className="flex items-start gap-2" key={w}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-[#0F172A]">
                Prerequisites &amp; Enrollment Conditions
              </h2>
              <p className="mt-3 text-sm font-medium text-slate-700">
                {masterclassCourse.prerequisites}
              </p>
              <ol className="mt-4 space-y-2 text-sm text-slate-600">
                {masterclassCourse.terms.map((tm, i) => (
                  <li className="flex items-start gap-2" key={tm}>
                    <span className="label-ui text-xs font-bold text-blue-700">
                      0{i + 1}.
                    </span>
                    <span>{tm}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[#0B1220] p-6 text-white">
            <div>
              <span className="label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                Prefer Done-For-You Execution?
              </span>
              <h3 className="mt-1 text-xl font-black">
                Explore Lead Generation &amp; Sales Generation
              </h3>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
            >
              View Growth Services <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <PaymentModal selection={paySelection} onClose={() => setPaySelection(null)} />
    </div>
  );
};
