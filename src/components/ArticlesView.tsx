import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock, User } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import { SeoArticle, seoArticles } from '../data/seoArticlesData';

interface ArticlesViewProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export const ArticlesView: React.FC<ArticlesViewProps> = ({ slug, onNavigate }) => {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!slug) {
    return (
      <div className="min-h-screen bg-[#050810] text-white">
        <header className="px-5 pb-14 pt-24 sm:px-8 sm:pt-28 md:pt-32">
          <div className="mx-auto max-w-[1080px]">
            <a
              className="inline-flex items-center gap-1.5 label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
              href="/"
              onClick={(e) => handleNav(e, '/')}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </a>
            <p className="handwriting mt-4 text-2xl text-[#BAE6FF]">
              Guides, Compliance &amp; Server CAPI Playbooks
            </p>
            <h1 className="hero-heading mt-1 text-3xl font-black uppercase tracking-tight sm:text-5xl">
              Meta Ads Blog &amp; Technical Guides
            </h1>
            <p className="mt-3 max-w-[740px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Practical, evidence-backed articles by {rahulProfile.fullName} (@{rahulProfile.brandHandle}) covering rejected Meta ad fixes, disabled Business Manager recovery, Server-Side CAPI deduplication, and Hindi/English Meta Ads training.
            </p>
          </div>
        </header>

        <section
          className="rounded-t-[40px] px-5 py-14 text-[#0F172A] sm:rounded-t-[50px] sm:px-8"
          style={{ background: 'var(--surface)' }}
        >
          <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-5 md:grid-cols-2">
            {seoArticles.map((art) => (
              <article
                className="flex flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm"
                key={art.slug}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 label-ui text-[10px] uppercase tracking-[0.1em] text-blue-700">
                      {art.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3 w-3" /> {art.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-black leading-snug text-[#0F172A]">
                    <a
                      className="hover:text-blue-700"
                      href={`/blog/${art.slug}`}
                      onClick={(e) => handleNav(e, `/blog/${art.slug}`)}
                    >
                      {art.h1}
                    </a>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {art.directAnswer}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-semibold text-slate-500">Updated {art.updatedDate}</span>
                  <a
                    className="inline-flex items-center gap-1 font-extrabold text-blue-700 hover:underline"
                    href={`/blog/${art.slug}`}
                    onClick={(e) => handleNav(e, `/blog/${art.slug}`)}
                  >
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const art: SeoArticle | undefined = seoArticles.find((a) => a.slug === slug);
  if (!art) return null;

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      <header className="px-5 pb-12 pt-24 sm:px-8 sm:pt-28 md:pt-32">
        <div className="mx-auto max-w-[920px]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <a className="hover:text-white" href="/" onClick={(e) => handleNav(e, '/')}>
              Home
            </a>
            <span>/</span>
            <a className="hover:text-white" href="/blog" onClick={(e) => handleNav(e, '/blog')}>
              Blog
            </a>
            <span>/</span>
            <span className="font-semibold text-[#38BDF8]">{art.category}</span>
          </div>

          <h1 className="hero-heading mt-4 text-3xl font-black leading-tight sm:text-5xl">
            {art.h1}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <User className="h-3.5 w-3.5 text-[#38BDF8]" />
              By {rahulProfile.fullName} (@{rahulProfile.brandHandle})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
              {art.readTime}
            </span>
            <span>Updated {art.updatedDate}</span>
          </div>

          <div className="mt-6 rounded-2xl border border-[#38BDF8]/35 bg-[#090E1A] p-5">
            <span className="label-ui text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
              Quick Answer
            </span>
            <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
              {art.directAnswer}
            </p>
          </div>
        </div>
      </header>

      <section
        className="rounded-t-[40px] px-5 py-14 text-[#0F172A] sm:rounded-t-[50px] sm:px-8"
        style={{ background: 'var(--surface)' }}
      >
        <article className="mx-auto max-w-[920px] space-y-6 rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {art.sections.map((sec) => (
            <section className="space-y-2.5" key={sec.heading}>
              <h2 className="text-xl font-black text-[#0F172A]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]" key={p}>
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pl-5 text-sm text-slate-700 list-disc">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="border-t border-slate-200 pt-5">
            <h3 className="label-ui text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
              Related Guides &amp; Tools
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm font-semibold text-blue-700">
              {art.relatedLinks.map((lnk) => (
                <li key={lnk.href}>
                  <a
                    className="hover:underline"
                    href={lnk.href}
                    onClick={(e) => handleNav(e, lnk.href)}
                  >
                    {lnk.label} →
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0B1220] p-5 text-white">
            <p className="text-sm font-semibold text-[#E2E8F0]">
              Need hands-on help from {rahulProfile.fullName} (@{rahulProfile.brandHandle})?
            </p>
            <a
              className="rounded-full bg-[#38BDF8] px-5 py-2.5 label-ui text-xs uppercase tracking-[0.08em] text-[#050810]"
              href={art.ctaHref}
              onClick={(e) => handleNav(e, art.ctaHref)}
            >
              {art.ctaText}
            </a>
          </div>
        </article>
      </section>
    </div>
  );
};
