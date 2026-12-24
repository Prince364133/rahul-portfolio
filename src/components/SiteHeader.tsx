import React from 'react';
import { rahulProfile } from '../data/rahulData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface SiteHeaderProps {
  pathname: string;
  onNavigate: (path: string) => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ pathname, onNavigate }) => {
  const isServices = pathname === '/services' || pathname.startsWith('/services/');
  const isCourses = pathname === '/courses' || pathname.startsWith('/courses/');
  const isHome = pathname === '/';

  const handleLink = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    trackEvent('header_nav_clicked', { target });
    onNavigate(target);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3">
      <nav
        aria-label="Primary navigation"
        className="glass-nav pointer-events-auto mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-3 py-2 sm:px-4"
        style={{ borderRadius: '9999px' }}
      >
        <a
          className="flex items-center gap-2 shrink-0 group"
          href="/"
          onClick={(e) => handleLink(e, '/')}
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full label-ui text-[11px] font-black text-[#050810] sm:h-8 sm:w-8"
            style={{
              background:
                'linear-gradient(123deg, rgb(56, 189, 248) 7%, rgb(186, 230, 255) 100%)',
            }}
          >
            {rahulProfile.initials}
          </span>
          <span className="hidden label-ui text-xs uppercase tracking-[0.12em] text-white transition-colors group-hover:text-[#38BDF8] sm:inline">
            {rahulProfile.brandHandle}
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <a
            className={`rounded-full px-2.5 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] transition-colors sm:px-3.5 sm:text-[11px] ${
              isHome
                ? 'bg-white/[0.12] text-white'
                : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
            }`}
            href="/"
            onClick={(e) => handleLink(e, '/')}
          >
            Home
          </a>
          <a
            className={`rounded-full px-2.5 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] transition-colors sm:px-3.5 sm:text-[11px] ${
              isServices
                ? 'bg-[#38BDF8] text-[#050810]'
                : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
            }`}
            href="/services"
            onClick={(e) => handleLink(e, '/services')}
          >
            Services
          </a>
          <a
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] transition-colors sm:px-3.5 sm:text-[11px] ${
              isCourses
                ? 'bg-[#38BDF8] text-[#050810]'
                : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
            }`}
            href="/courses"
            onClick={(e) => handleLink(e, '/courses')}
          >
            <span>Courses</span>
            <span
              className={`hidden rounded-full px-1.5 py-0.5 text-[9px] font-bold sm:inline ${
                isCourses
                  ? 'bg-[#050810]/15 text-[#050810]'
                  : 'bg-[#38BDF8]/15 text-[#38BDF8]'
              }`}
            >
              ₹999
            </span>
          </a>
          <a
            className="hidden rounded-full px-3 py-1.5 label-ui text-[11px] uppercase tracking-[0.08em] text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white md:inline"
            href="/tools/meta-ad-policy-checker"
            onClick={(e) => handleLink(e, '/tools/meta-ad-policy-checker')}
          >
            Tools
          </a>
          <a
            className="ml-0.5 rounded-full bg-[#38BDF8] px-3 py-1.5 label-ui text-[10px] uppercase tracking-[0.08em] text-[#050810] transition-transform hover:scale-[1.03] hover:bg-[#7DD3FC] sm:px-4 sm:text-[11px]"
            href={buildWhatsAppHref(
              rahulProfile.whatsappUrl,
              `Hi RahulAdsFixer, I'm reaching out from ${pathname || '/'}.`
            )}
            rel="noreferrer noopener"
            target="_blank"
            onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'header_nav', route: pathname })}
          >
            WhatsApp ↗
          </a>
        </div>
      </nav>
    </header>
  );
};
