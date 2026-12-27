import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gift,
  GraduationCap,
  Languages,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CourseTrackCard,
  masterclassCourse,
  specializedIndustries,
} from '../data/growthServicesAndCoursesData';
import { rahulProfile } from '../data/rahulData';
import { PaymentModal, PaymentSelection } from './PaymentModal';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface CoursesPageProps {
  onNavigate: (path: string) => void;
}

const COURSE_PAY_SELECTION: PaymentSelection = {
  slug: 'meta-ads-mastery-bootcamp',
  title: masterclassCourse.fullTitle,
  amountInr: 799,
  amountUsd: 9,
  badge: '₹799 Lifetime Pass',
  description: '6 Hours · English & Hindi · 10 Modules · 65 Lessons · Lifetime Access',
  splitLabel: 'One-Time Payment · 7-Day Refund Eligibility (<20% consumed)',
};

const BONUS_VAULT_ITEMS = [
  'Meta Ad Policy Pre-Launch Checklist (PDF & copy-paste rules)',
  'Disabled Ad Account & Business Manager Appeal Templates',
  'Server-Side Meta CAPI + event_id Deduplication Setup Guide',
  'English & Hinglish High-CTR Ad Copy Hook Frameworks',
  'Lifetime Course Updates whenever Meta updates ad policies',
];

const EXTRA_COURSE_FAQS = [
  {
    q: 'My ad account is already banned. Will this course help?',
    a: 'It walks you through the exact forensic audit steps, billing/domain checks, and official Account Quality appeal structure. No honest consultant can guarantee Meta reinstates an account — you learn why it happened and how to build a compliant setup going forward.',
  },
  {
    q: 'I run a clean business. Should I still join?',
    a: 'Yes. Automated Meta review systems do not judge intent — they scan wording, OCR image text, landing page disclosures, and tracking patterns. Clean E-Commerce, Real Estate, Doctors, Skincare & Ayurvedic brands get flagged every day by avoidable mistakes.',
  },
  {
    q: 'Is this course recorded or live?',
    a: 'It is a structured recorded video masterclass in English & Hindi (6 hours, 10 modules, 65 lessons) with lifetime access so you can learn and re-watch at your own pace.',
  },
  {
    q: 'There is so much free content on YouTube. Why pay ₹799?',
    a: 'YouTube gives scattered tips that often contradict each other. This ₹799 masterclass organizes 6+ years of real USD, EUR, and INR campaign execution into one step-by-step system covering approvals, creatives, Server CAPI, and safe scaling.',
  },
  {
    q: 'Is this beginner-friendly?',
    a: 'Yes — Modules 1–3 build clean campaign and account foundations first, then later modules progress into advanced compliance audits, Server CAPI deduplication, and safe scaling.',
  },
];

export const CoursesPage: React.FC<CoursesPageProps> = ({ onNavigate }) => {
  const [openModules, setOpenModules] = useState<string[]>(['01', '04', '05']);
  const [openFaq, setOpenFaq] = useState<string>(EXTRA_COURSE_FAQS[0].q);
  const [zoomedTrack, setZoomedTrack] = useState<CourseTrackCard | null>(null);
  const [paySelection, setPaySelection] = useState<PaymentSelection | null>(null);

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
  const allFaqs = [...masterclassCourse.faqs, ...EXTRA_COURSE_FAQS];

  return (
    <div className="min-h-screen bg-[#050810] pb-32 text-white">
      {/* 1. HIGH-CONVERTING DARK HERO (Rahul's Exact Brand Theme) */}
      <header className="px-5 pb-14 pt-24 sm:px-8 sm:pt-28 md:pb-16 md:pt-32">
        <div className="mx-auto max-w-[1160px]">
          <a
            className="inline-flex items-center gap-1.5 label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => handleNav(e, '/')}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </a>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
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
                style={{ fontSize: 'clamp(1.95rem, 4.3vw, 3.3rem)' }}
              >
                Anyone Can Run Meta Ads.{' '}
                <span className="text-[#38BDF8]">Keeping Accounts Active &amp; Scaling</span>{' '}
                Is Taught Here.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {masterclassCourse.fullDescription}
              </p>

              {/* Proof Stats Strip (Real Verified Numbers) */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {rahulProfile.aboutStats.map((st) => (
                  <div
                    className="min-w-0 overflow-hidden rounded-xl border border-[#38BDF8]/25 bg-[#090E1A] px-2.5 py-3 text-center"
                    key={st.label}
                  >
                    <p className="whitespace-nowrap text-base font-black tracking-tight text-[#38BDF8] tabular-nums sm:text-lg lg:text-[1.15rem]">
                      {st.value}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] font-semibold uppercase tracking-[0.05em] text-[#CBD5E1]">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {masterclassCourse.topicPills.map((tp) => (
                  <div
                    className="rounded-xl border border-white/[0.12] bg-[#090E1A] px-3 py-2.5"
                    key={tp.label}
                  >
                    <p className="text-[11px] font-extrabold text-white">{tp.label}</p>
                    <p className="mt-0.5 text-[9.5px] text-[#7DD3FC]">{tp.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean ₹799 Lifetime Masterclass Pass Card */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[26px] border border-[#38BDF8]/40 p-6 sm:p-7"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(14, 34, 58, 0.94) 0%, rgba(9, 14, 26, 0.96) 100%)',
                  boxShadow:
                    '0 24px 70px rgba(0, 0, 0, 0.55), 0 0 40px rgba(56, 189, 248, 0.14)',
                }}
              >
                <span aria-hidden="true" className="edge-light pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                      All-In-One Course Pass
                    </span>
                    <span className="rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 label-ui text-[10px] text-[#7DD3FC]">
                      Lifetime Access
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl font-black text-white">
                    {masterclassCourse.passTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[#BAE6FF]">
                    {masterclassCourse.moduleSummary}
                  </p>
                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="text-4xl font-black text-[#38BDF8]">
                      {masterclassCourse.priceInr}
                    </span>
                    <span className="text-sm font-semibold text-[#94A3B8] line-through">
                      ₹1,499
                    </span>
                    <span className="text-base font-semibold text-[#CBD5E1]">
                      ({masterclassCourse.priceUsd}) One-Time
                    </span>
                  </div>

                  {/* Launch Batch Pricing Strip (Rahul Dark-Navy + Cyan Theme) */}
                  <div className="mt-3 rounded-xl border border-[#38BDF8]/30 bg-[#050810]/70 p-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-[#7DD3FC]">Current Launch Pricing</span>
                      <span className="text-emerald-400">Save ₹700 (47% Off)</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: '68%',
                          background: 'linear-gradient(90deg, #38BDF8 0%, #10B981 100%)',
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-[#94A3B8]">
                      One-time lifetime fee · Optional 1-on-1 Audit Call (+₹499) inside checkout
                    </p>
                  </div>

                  <p className="mt-2.5 text-[11px] font-medium text-emerald-400">
                    ✓ 7-Day Money-Back Guarantee (&lt;20% consumed)
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {masterclassCourse.passHighlights.map((h) => (
                      <li
                        className="flex items-center gap-2.5 text-sm font-medium text-[#E2E8F0]"
                        key={h}
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3.5 label-ui text-xs font-extrabold uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                      type="button"
                      onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
                    >
                      Enroll Now (₹799 · 180pay) ↗
                    </button>
                    <a
                      className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 label-ui text-[11px] uppercase tracking-[0.08em] text-white transition hover:border-[#38BDF8]"
                      href="/courses/meta-ads-mastery-bootcamp"
                      onClick={(e) => handleNav(e, '/courses/meta-ads-mastery-bootcamp')}
                    >
                      Full Syllabus &amp; Terms <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      className="text-center text-xs font-medium text-[#94A3B8] hover:text-[#38BDF8]"
                      href={buildWhatsAppHref(
                        rahulProfile.whatsappUrl,
                        'Hi RahulAdsFixer, I have a quick question about the ₹799 ($9) Meta Ads Masterclass.'
                      )}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Have a question? Ask on WhatsApp ↗
                    </a>
                  </div>

                  {/* What happens right after you pay */}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#38BDF8]">Step 1</p>
                      <p className="mt-0.5 text-[10px] text-[#CBD5E1]">Pay ₹799 ($9) once</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#38BDF8]">Step 2</p>
                      <p className="mt-0.5 text-[10px] text-[#CBD5E1]">Instant email access</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#38BDF8]">Step 3</p>
                      <p className="mt-0.5 text-[10px] text-[#CBD5E1]">Watch lifetime</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. PAIN-POINT STORY STRIP (Adapted Cleanly into Rahul's Theme) */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-[24px] border border-amber-400/25 bg-[#090E1A] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 label-ui text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
                <AlertTriangle className="h-3.5 w-3.5" /> Sound Familiar?
              </span>
              <h2 className="mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">
                Opened Ads Manager — and Your Account Was Disabled?
              </h2>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#CBD5E1] lg:col-span-7">
              <p>
                Campaigns paused. Leads and sales dropped to zero. You appealed — and got the same generic reply:{' '}
                <strong className="text-white">&ldquo;Doesn&apos;t comply with our Advertising Standards.&rdquo;</strong>
              </p>
              <p>
                The issue isn&apos;t your effort — it&apos;s that automated Meta reviews scan everything:{' '}
                <span className="text-[#7DD3FC]">
                  copy triggers, image OCR text, landing page disclosures, billing hygiene, scaling speed, and Server CAPI signals.
                </span>{' '}
                This masterclass teaches the exact checklist in clear English &amp; Hindi.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Light Surface Band: 15 Niches + Core Track Slider + 10-Module Curriculum + Bonus Vault + Testimonials + Guarantee */}
      <section
        className="rounded-t-[40px] px-5 py-16 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1280px] space-y-16">
          {/* 3. "DO YOU RUN ADS IN THESE NICHES?" CHECKLIST GRID */}
          <div>
            <div className="mb-6 text-center">
              <p className="label-ui text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
                Built For High-Scrutiny &amp; Competitive Markets
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Do You Run Ads in These {specializedIndustries.length} Niches?
              </h2>
              <p className="mx-auto mt-2 max-w-[680px] text-sm text-slate-600">
                Whether you run D2C, clinics, real estate, wellness, or regulated industries — understand the exact policy, tracking &amp; funnel systems that keep accounts stable.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {specializedIndustries.map((ind) => (
                <div
                  className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-sm"
                  key={ind.id}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-[#0F172A] sm:text-[13px]">
                      {ind.name}
                    </p>
                    <p className="truncate text-[10px] text-slate-500">{ind.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Core Track, Operator Blueprint & Mastery Pass SLIDER */}
          <div>
            <div className="mb-6">
              <p className="label-ui text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
                Included Inside The ₹799 English &amp; Hindi Masterclass
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Core Track, Operator Blueprint &amp; Mastery Pass
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Step-by-step video walkthroughs, policy compliance checklists, account protection playbooks, and Server CAPI scaling systems.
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
                            className="block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-100 bg-white"
                            type="button"
                            onClick={() => setZoomedTrack(tr)}
                          >
                            <img
                              alt={tr.title}
                              className="h-[190px] w-full object-contain"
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
                              Enroll ₹799 →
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

          {/* 5. Interactive 10-Module Curriculum */}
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

          {/* 6. BONUS — LIFETIME RESOURCE VAULT */}
          <div className="rounded-[28px] border border-blue-200 bg-gradient-to-br from-[#0B1220] to-[#0F233F] p-6 text-white shadow-xl sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#7DD3FC]">
                  <Gift className="h-3.5 w-3.5" /> Bonus Included At ₹799
                </span>
                <h2 className="mt-3 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  Lifetime Resource Vault &amp; Policy Updates
                </h2>
                <p className="mt-2 text-sm text-[#CBD5E1]">
                  Practical checklists, copy-paste frameworks, and tracking templates you can apply directly inside your ad accounts.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {BONUS_VAULT_ITEMS.map((item) => (
                    <li className="flex items-start gap-2.5 text-sm font-medium text-[#E2E8F0]" key={item}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[22px] border border-white/15 bg-white/5 p-6 text-center lg:col-span-5">
                <p className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                  One-Time Payment · No Subscriptions
                </p>
                <p className="mt-2 text-5xl font-black text-[#38BDF8]">₹799</p>
                <p className="mt-1 text-xs text-[#CBD5E1]">($9 USD) · Lifetime Access · EN &amp; HI</p>
                <button
                  className="mt-5 w-full cursor-pointer rounded-full bg-[#38BDF8] px-6 py-3.5 label-ui text-xs font-extrabold uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                  type="button"
                  onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
                >
                  Enroll Now (₹799) →
                </button>
                <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  <span>7-Day Money-Back Guarantee (&lt;20% watched)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 7. Student Testimonials — DUAL-ROW AUTO-SCROLLING SLIDER */}
          <div>
            <div className="mb-7 text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">
                Student Testimonials
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black tracking-tight sm:text-4xl">
                “From Students Who Scaled With the Masterclass”
              </h2>
              <p className="mx-auto mt-2 max-w-[680px] text-sm text-slate-600">
                Founders, media buyers, and engineers applying our ₹799 English &amp; Hindi playbooks across ad approvals, creatives, compliance &amp; Server CAPI.
              </p>
            </div>

            <div className="-mx-5 space-y-4 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
              {[
                { row: stuRow1, rev: false, id: 'st1' },
                { row: stuRow2, rev: true, id: 'st2' },
              ].map(({ row, rev, id }) => (
                <div className="rm-marquee-wrap rm-marquee-wrap--always-slide" key={id}>
                  {[0, 1].map((dup) => (
                    <div
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className={`rm-marquee-track${rev ? ' is-reverse' : ''}`}
                      key={`${id}-${dup}`}
                    >
                      {[...row, ...row].map((t, ti) => (
                        <article
                          className="flex w-[320px] shrink-0 flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm sm:w-[360px]"
                          key={`${id}-${dup}-${ti}-${t.name}`}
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

      {/* Dark Band: Interactive FAQs + Strong Closing CTA + Services Link */}
      <section className="bg-[#050810] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-[1000px] space-y-10">
          <div>
            <h2 className="hero-heading text-center text-2xl font-black uppercase sm:text-3xl">
              Frequently Asked Questions (₹799 Masterclass)
            </h2>
            <div className="mt-7 space-y-3">
              {allFaqs.map((f) => {
                const isOpen = openFaq === f.q;
                return (
                  <div
                    className="overflow-hidden rounded-[18px] border border-white/[0.12] bg-[#090E1A]"
                    key={f.q}
                  >
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? '' : f.q)}
                    >
                      <span className="text-sm font-extrabold text-white sm:text-base">{f.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#38BDF8] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-[#CBD5E1]">
                        {f.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Closing Conversion Band */}
          <div className="rounded-[26px] border border-[#38BDF8]/40 bg-gradient-to-br from-[#0E223A] to-[#090E1A] p-7 text-center sm:p-10">
            <p className="label-ui text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
              One Single Ad Ban Costs Way More Than ₹799
            </p>
            <h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-4xl">
              Stop Fighting Automated Rejections — Learn The System
            </h2>
            <p className="mx-auto mt-2.5 max-w-[560px] text-sm text-[#CBD5E1]">
              10 Modules · 6 Hours · English &amp; Hindi · Bonus Vault · 7-Day Refund Guarantee (&lt;20% consumed)
            </p>
            <button
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38BDF8] px-8 py-3.5 label-ui text-xs font-extrabold uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
              type="button"
              onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
            >
              Enroll Now (₹799 · 180pay) ↗
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/15 bg-[#090E1A] p-6 sm:p-8">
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
              className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#050810]"
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
            >
              View Growth Services <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Floating Bottom Enroll Bar */}
      <div
        className="pointer-events-none fixed inset-x-0 z-40 px-3"
        style={{ bottom: 'calc(0.85rem + env(safe-area-inset-bottom))' }}
      >
        <div className="pointer-events-auto mx-auto flex max-w-[660px] flex-nowrap items-center justify-between gap-2.5 rounded-2xl border border-[#38BDF8]/35 bg-[#090E1A]/95 px-4 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-white">
              ₹799 ($9) · Lifetime
            </p>
            <p className="truncate text-[11px] font-medium text-[#94A3B8]">
              10 Modules · 7-Day Guarantee
            </p>
          </div>
          <button
            className="min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl bg-[#2563eb] px-4 py-2 label-ui text-xs font-bold text-white shadow-md transition hover:bg-[#1d4ed8]"
            type="button"
            onClick={() => setPaySelection(COURSE_PAY_SELECTION)}
          >
            Enroll ₹799 →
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
                Enroll ₹799 (180pay) ↗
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
                Enroll Now (₹799 · 180pay) ↗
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
