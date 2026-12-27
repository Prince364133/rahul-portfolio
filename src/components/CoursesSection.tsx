import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Clock, GraduationCap, Languages } from 'lucide-react';
import { masterclassCourse } from '../data/growthServicesAndCoursesData';
import { PaymentModal, PaymentSelection } from './PaymentModal';
import { trackEvent } from '../utils/analytics';

const HOME_COURSE_PAY: PaymentSelection = {
  slug: 'meta-ads-mastery-bootcamp',
  title: masterclassCourse.fullTitle,
  amountInr: 799,
  amountUsd: 9,
  badge: '₹799 Lifetime Pass',
  description: '6 Hours · English & Hindi · 10 Modules · 65 Lessons · Lifetime Access',
  splitLabel: 'One-Time Payment · 7-Day Refund Eligibility (<20% consumed)',
};

interface CoursesSectionProps {
  onNavigate: (path: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onNavigate }) => {
  const secRef = useRef<HTMLElement>(null);
  const [openModules, setOpenModules] = useState<string[]>(['01', '04', '05']);
  const [paySelection, setPaySelection] = useState<PaymentSelection | null>(null);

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
    trackEvent('courses_section_nav', { target: path });
    onNavigate(path);
  };

  return (
    <section
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] px-5 pb-24 pt-[100px] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
      id="courses"
      ref={secRef}
      style={{ background: 'var(--surface)' }}
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="rm-reveal text-center">
          <p
            className="handwriting text-[rgba(5,8,16,0.62)]"
            style={{ fontSize: 'clamp(1.35rem, 3vw, 2rem)' }}
          >
            {masterclassCourse.eyebrow}
          </p>
          <h2
            className="hero-heading--on-surface mt-1 font-black uppercase leading-none tracking-tight sm:mt-2"
            style={{ fontSize: 'clamp(2.5rem, 7.6vw, 96px)' }}
          >
            Courses
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
            {masterclassCourse.heroSubtitle}
          </p>
        </div>

        {/* Masterclass Hero White Bento Spotlight */}
        <div
          className="rm-reveal mt-10 grid grid-cols-1 gap-6 rounded-[28px] border border-slate-200/90 bg-white p-6 text-[#0F172A] sm:p-8 lg:grid-cols-12"
          style={{
            boxShadow:
              '0 22px 54px rgba(15, 23, 42, 0.1), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
          }}
        >
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">
                  <GraduationCap className="h-3.5 w-3.5" /> Masterclass Pass
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.08em] text-slate-700">
                  <Clock className="h-3 w-3" /> {masterclassCourse.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-700">
                  <Languages className="h-3 w-3" /> English &amp; Hindi
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-black leading-tight text-[#0F172A] sm:text-3xl">
                {masterclassCourse.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {masterclassCourse.fullDescription}
              </p>

              {/* 8 Topic Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {masterclassCourse.topicPills.map((tp) => (
                  <span
                    className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-bold text-[#0F172A]"
                    key={tp.label}
                  >
                    {tp.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B1220] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-white transition-colors hover:bg-blue-700"
                type="button"
                onClick={() => {
                  trackEvent('courses_enroll_modal_open', { location: 'home_courses_section' });
                  setPaySelection(HOME_COURSE_PAY);
                }}
              >
                Get Lifetime Access — {masterclassCourse.priceInr} ↗
              </button>
              <a
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#0F172A] transition-colors hover:border-[#0B1220]"
                href="/courses"
                onClick={(e) => handleNav(e, '/courses')}
              >
                Open Full Courses Page <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-[22px] border border-blue-200/80 bg-[#070C18] p-5 text-white sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  Lifetime Access
                </span>
                <span className="rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 label-ui text-[10px] text-[#7DD3FC]">
                  One-Time Fee
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">
                  {masterclassCourse.priceInr}
                </span>
                <span className="text-base font-semibold text-[#94A3B8]">
                  ( {masterclassCourse.priceUsd} ) Lifetime
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#BAE6FF]">
                {masterclassCourse.moduleSummary}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-emerald-400">
                ✓ 7-Day Money-Back Guarantee (&lt;20% watched)
              </p>

              <ul className="mt-5 space-y-2.5">
                {masterclassCourse.passHighlights.map((h) => (
                  <li className="flex items-center gap-2.5 text-sm font-medium text-[#E2E8F0]" key={h}>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <a
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-5 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                href="/courses/meta-ads-mastery-bootcamp"
                onClick={(e) => handleNav(e, '/courses/meta-ads-mastery-bootcamp')}
              >
                Inspect Full 10-Module Syllabus <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Track Cards Slider with Real Promo Banners */}
        <div className="rm-reveal -mx-5 mt-7 overflow-hidden px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0">
          <div className="rm-marquee-wrap">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="rm-marquee-track"
                key={`cs-trk-${dup}`}
              >
                {masterclassCourse.trackCards.map((tr) => (
                  <div
                    className="w-[285px] shrink-0 overflow-hidden rounded-[22px] border border-slate-200/90 bg-white text-[#0F172A] shadow-[0_14px_34px_rgba(15,23,42,0.07)] sm:w-[320px]"
                    key={`${dup}-${tr.badge}`}
                  >
                    <img
                      alt={tr.title}
                      className="h-[170px] w-full bg-white object-contain"
                      loading="lazy"
                      src={tr.image}
                    />
                    <div className="p-4">
                      <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 label-ui text-[9px] font-bold uppercase tracking-[0.1em] text-blue-700">
                        {tr.badge}
                      </span>
                      <h4 className="mt-2.5 text-sm font-extrabold text-[#0F172A]">{tr.title}</h4>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {tr.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 10-Module Curriculum */}
        <div className="rm-reveal mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="hero-heading--on-surface text-2xl font-black uppercase tracking-tight sm:text-3xl">
                Interactive 10-Module Curriculum
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600">
                10 Modules · 6 Hours · Click any module to inspect exact lessons
              </p>
            </div>
            <button
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 label-ui text-[11px] font-bold uppercase tracking-[0.08em] text-[#0F172A] shadow-sm transition hover:bg-[#0B1220] hover:text-white"
              type="button"
              onClick={toggleAll}
            >
              {allExpanded ? 'Collapse All Modules' : 'Expand All 10 Modules'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {masterclassCourse.modules.map((mod) => {
              const isOpen = openModules.includes(mod.number);
              return (
                <div
                  className="overflow-hidden rounded-[20px] border border-slate-200/90 bg-white shadow-[0_10px_26px_rgba(15,23,42,0.06)]"
                  key={mod.number}
                >
                  <button
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left sm:p-5"
                    type="button"
                    onClick={() => toggleModule(mod.number)}
                  >
                    <div className="min-w-0">
                      <span className="label-ui text-[10px] font-bold uppercase tracking-[0.12em] text-blue-700">
                        Module {mod.number} · {mod.duration}
                      </span>
                      <h4 className="mt-1 text-sm font-extrabold leading-snug text-[#0F172A] sm:text-base">
                        {mod.title}
                      </h4>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="space-y-2 border-t border-slate-100 bg-[#F8FAFC] px-4 py-4 sm:px-5">
                      {mod.lessons.map((lesson) => (
                        <li
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 font-medium sm:text-sm"
                          key={lesson}
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <PaymentModal selection={paySelection} onClose={() => setPaySelection(null)} />
    </section>
  );
};
