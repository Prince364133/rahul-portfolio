import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Languages,
} from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import { masterclassCourse } from '../data/growthServicesAndCoursesData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface CoursesPageProps {
  onNavigate: (path: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ onNavigate }) => {
  const [openModules, setOpenModules] = useState<string[]>(['01', '04', '05']);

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

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      {/* Dark Hero */}
      <header className="px-5 pb-16 pt-24 sm:px-8 sm:pt-28 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <a
            className="inline-flex items-center gap-1.5 label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => handleNav(e, '/')}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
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
                style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}
              >
                {masterclassCourse.title}
              </h1>
              <p className="mt-4 max-w-[680px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {masterclassCourse.fullDescription}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {masterclassCourse.topicPills.map((tp) => (
                  <div
                    className="rounded-xl border border-white/[0.12] bg-[#090E1A] px-3 py-2.5"
                    key={tp.label}
                  >
                    <p className="text-xs font-extrabold text-white">{tp.label}</p>
                    <p className="mt-0.5 text-[10px] text-[#7DD3FC]">{tp.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[26px] border border-[#38BDF8]/45 p-6 sm:p-7"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(14, 34, 58, 0.94) 0%, rgba(9, 14, 26, 0.96) 100%)',
                  boxShadow:
                    '0 24px 70px rgba(0,0,0,0.55), 0 0 42px rgba(56,189,248,0.14)',
                }}
              >
                <span aria-hidden="true" className="edge-light pointer-events-none" />
                <div className="relative z-10">
                  <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                    All-In-One Course Pass
                  </span>
                  <h2 className="mt-1.5 text-2xl font-black text-white">
                    {masterclassCourse.passTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[#BAE6FF]">
                    {masterclassCourse.moduleSummary}
                  </p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-4xl font-black text-[#38BDF8]">
                      {masterclassCourse.priceInr}
                    </span>
                    <span className="text-base font-semibold text-[#CBD5E1]">
                      ( {masterclassCourse.priceUsd} ) Lifetime
                    </span>
                  </div>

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
                    <a
                      className="flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC]"
                      href={buildWhatsAppHref(
                        rahulProfile.whatsappUrl,
                        `Hi RahulAdsFixer, I want to enroll in the ${masterclassCourse.priceInr} (${masterclassCourse.priceUsd}) English & Hindi Masterclass.`
                      )}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Enroll Now ( {masterclassCourse.priceInr} ) ↗
                    </a>
                    <a
                      className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 label-ui text-[11px] uppercase tracking-[0.08em] text-white hover:border-[#38BDF8]"
                      href="/courses/meta-ads-mastery-bootcamp"
                      onClick={(e) => handleNav(e, '/courses/meta-ads-mastery-bootcamp')}
                    >
                      Course Terms &amp; Full Syllabus <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Light Surface Band: Tracks + Interactive 10-Module Curriculum + Student Testimonials */}
      <section
        className="rounded-t-[40px] px-5 py-16 text-[#0F172A] sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10"
        style={{ background: 'var(--surface)' }}
      >
        <div className="mx-auto max-w-[1120px] space-y-16">
          {/* 3 Track Cards */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)] sm:text-2xl">
                Included Inside The ₹999 English &amp; Hindi Masterclass
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Core Track, Operator Blueprint &amp; Mastery Pass
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {masterclassCourse.trackCards.map((tr, i) => {
                const badgeCls = [
                  'bg-blue-50 text-blue-700 border-blue-200',
                  'bg-emerald-50 text-emerald-700 border-emerald-200',
                  'bg-indigo-50 text-indigo-700 border-indigo-200',
                ][i % 3];
                return (
                  <article
                    className="flex flex-col justify-between rounded-[24px] border border-slate-200/90 bg-white p-6 shadow-[0_16px_38px_rgba(15,23,42,0.08)]"
                    key={tr.badge}
                  >
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 label-ui text-[10px] font-bold uppercase tracking-[0.1em] ${badgeCls}`}
                      >
                        <GraduationCap className="h-3.5 w-3.5" /> {tr.badge}
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">
                        {tr.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {tr.description}
                      </p>
                    </div>
                    <a
                      className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0B1220] px-4 py-2 label-ui text-[11px] uppercase tracking-[0.08em] text-white hover:bg-blue-700"
                      href={buildWhatsAppHref(
                        rahulProfile.whatsappUrl,
                        `Hi RahulAdsFixer, I want to enroll in "${tr.title}" (${masterclassCourse.priceInr}).`
                      )}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Enroll ₹999 ↗
                    </a>
                  </article>
                );
              })}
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
                  10 Modules · 6 Hours · Click any module below to inspect exact lessons &amp; playbooks taught in English &amp; Hindi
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

          {/* Student Testimonials */}
          <div>
            <div className="text-center">
              <p className="handwriting text-xl text-[rgba(5,8,16,0.62)]">
                Student Testimonials
              </p>
              <h2 className="hero-heading--on-surface mt-1 text-2xl font-black tracking-tight sm:text-4xl">
                “From Students Who Scaled With the Masterclass”
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {masterclassCourse.studentTestimonials.map((t) => (
                <article
                  className="flex flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm"
                  key={t.name}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full label-ui text-[11px]"
                        style={{ background: t.bg, color: t.color }}
                      >
                        {t.initials}
                      </span>
                      <div>
                        <p className="label-ui text-sm text-[#0F172A]">{t.name}</p>
                        <p className="text-xs text-slate-500">{t.role}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{t.quote}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 label-ui text-[10px] font-bold text-emerald-700">
                      {t.metricBadge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {t.label}
                    </span>
                  </div>
                </article>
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
    </div>
  );
};

export const CourseDetailView: React.FC<CoursesPageProps> = ({ onNavigate }) => {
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
            {masterclassCourse.fullTitle}
          </h1>
          <p className="mt-4 max-w-[800px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {masterclassCourse.fullDescription}
          </p>

          <div className="mt-7 rounded-[24px] border border-[#38BDF8]/35 bg-[#090E1A] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  Enrollment Fee · One-Time Lifetime Access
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
              <a
                className="rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] hover:bg-[#7DD3FC]"
                href={buildWhatsAppHref(
                  rahulProfile.whatsappUrl,
                  `Hi RahulAdsFixer, I want to reserve my seat / request syllabus for "${masterclassCourse.fullTitle}" (${masterclassCourse.priceInr}).`
                )}
                rel="noreferrer noopener"
                target="_blank"
              >
                Reserve Seat / Request Syllabus ↗
              </a>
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
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 font-medium sm:text-sm"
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

          <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black text-[#0F172A]">Course FAQs</h2>
            <div className="mt-4 space-y-4">
              {masterclassCourse.faqs.map((f) => (
                <div className="border-t border-slate-100 pt-3 first:border-0 first:pt-0" key={f.q}>
                  <h3 className="text-base font-extrabold text-[#0F172A]">{f.q}</h3>
                  <p className="mt-1 text-sm text-slate-600">{f.a}</p>
                </div>
              ))}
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
    </div>
  );
};
