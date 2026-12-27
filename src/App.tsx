import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServicesSection } from './components/ServicesSection';
import { CoursesSection } from './components/CoursesSection';
import { ProofGallerySection } from './components/ProofGallerySection';
import { SeoDirectoryBand } from './components/SeoDirectoryBand';
import { ConnectFooter } from './components/ConnectFooter';
import { servicePackages } from './data/growthServicesAndCoursesData';
import { applyDocumentSeo } from './utils/seoHead';
import { captureUtmParams, trackEvent } from './utils/analytics';

const SubPageView = lazy(() =>
  import('./components/SubPageView').then((m) => ({ default: m.SubPageView }))
);
const ToolsView = lazy(() =>
  import('./components/ToolsView').then((m) => ({ default: m.ToolsView }))
);
const ServicesPage = lazy(() =>
  import('./components/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServicePackageDetailView = lazy(() =>
  import('./components/ServicesPage').then((m) => ({ default: m.ServicePackageDetailView }))
);
const CoursesPage = lazy(() =>
  import('./components/CoursesPage').then((m) => ({ default: m.CoursesPage }))
);
const CourseDetailView = lazy(() =>
  import('./components/CoursesPage').then((m) => ({ default: m.CourseDetailView }))
);
const ArticlesView = lazy(() =>
  import('./components/ArticlesView').then((m) => ({ default: m.ArticlesView }))
);
const LegalPageView = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalPageView }))
);
const ThankYouPage = lazy(() =>
  import('./components/ThankYouPage').then((m) => ({ default: m.ThankYouPage }))
);

function normalizePath(p: string): string {
  if (!p || p === '/') return '/';
  return p.replace(/\/+$/, '');
}

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    captureUtmParams();
  }, []);

  useEffect(() => {
    applyDocumentSeo(pathname);
    trackEvent('page_view_virtual', { path: pathname });
  }, [pathname]);

  useEffect(() => {
    const onPop = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Mobile (<768px): auto-advance card sliders 1 full card at a time (pause while touching)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = () => window.innerWidth < 768;
    const wraps = Array.from(
      document.querySelectorAll<HTMLElement>('.rm-marquee-wrap:not(.rm-marquee-wrap--always-slide)')
    ).filter(
      (w) => w.querySelectorAll('.rm-marquee-track:not([aria-hidden="true"]) > article').length > 1
    );
    if (!wraps.length) return;

    const states = wraps.map((el) => ({
      el,
      index: 0,
      pausedUntil: 0,
    }));
    const cleanups: (() => void)[] = [];
    for (const st of states) {
      const onTouchStart = () => {
        st.pausedUntil = Date.now() + 5000;
      };
      st.el.addEventListener('touchstart', onTouchStart, { passive: true });
      st.el.addEventListener('pointerdown', onTouchStart, { passive: true });
      cleanups.push(() => {
        st.el.removeEventListener('touchstart', onTouchStart);
        st.el.removeEventListener('pointerdown', onTouchStart);
      });
    }

    const timer = window.setInterval(() => {
      if (!isMobile()) return;
      const now = Date.now();
      for (const st of states) {
        if (now < st.pausedUntil) continue;
        const cards = st.el.querySelectorAll<HTMLElement>(
          '.rm-marquee-track:not([aria-hidden="true"]) > article'
        );
        if (cards.length <= 1) continue;
        st.index = (st.index + 1) % cards.length;
        const target = cards[st.index];
        const targetLeft =
          target.offsetLeft - Math.max(0, (st.el.clientWidth - target.offsetWidth) / 2);
        st.el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    }, 2800);

    return () => {
      window.clearInterval(timer);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  const navigate = useCallback((nextPath: string) => {
    const norm = normalizePath(nextPath);
    if (window.location.pathname !== norm) {
      window.history.pushState(null, '', norm);
    }
    setPathname(norm);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const isPolicyTool = pathname === '/tools/meta-ad-policy-checker';
  const isRoasTool = pathname === '/tools/roas-scaling-calculator';
  const isServicesHub = pathname === '/services';
  const isCoursesHub = pathname === '/courses';
  const isCourseDetail = pathname === '/courses/meta-ads-mastery-bootcamp';
  const isBlogHub = pathname === '/blog';
  const blogSlug = pathname.startsWith('/blog/') ? pathname.replace('/blog/', '') : null;
  const isPrivacy = pathname === '/privacy';
  const isTerms = pathname === '/terms';
  const isRefund = pathname === '/refund-policy';
  const isThankYou = pathname === '/thank-you';
  const matchedServicePkg = servicePackages.find((p) => pathname === `/services/${p.slug}`) ?? null;
  const isCustomPage =
    isPolicyTool ||
    isRoasTool ||
    isServicesHub ||
    isCoursesHub ||
    isCourseDetail ||
    isBlogHub ||
    Boolean(blogSlug) ||
    isPrivacy ||
    isTerms ||
    isRefund ||
    isThankYou ||
    Boolean(matchedServicePkg);
  const subPage = !isCustomPage && pathname !== '/' ? (
    <SubPageView pathname={pathname} onNavigate={navigate} />
  ) : null;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <SiteHeader pathname={pathname} onNavigate={navigate} />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-[#050810]" />}>
        {isPolicyTool && (
          <ToolsView toolSlug="meta-ad-policy-checker" onNavigate={navigate} />
        )}
        {isRoasTool && (
          <ToolsView toolSlug="roas-scaling-calculator" onNavigate={navigate} />
        )}
        {isServicesHub && <ServicesPage onNavigate={navigate} />}
        {matchedServicePkg && (
          <ServicePackageDetailView pkg={matchedServicePkg} onNavigate={navigate} />
        )}
        {isCoursesHub && <CoursesPage onNavigate={navigate} />}
        {isCourseDetail && <CourseDetailView onNavigate={navigate} />}
        {isBlogHub && <ArticlesView onNavigate={navigate} />}
        {blogSlug && <ArticlesView slug={blogSlug} onNavigate={navigate} />}
        {isPrivacy && <LegalPageView type="privacy" onNavigate={navigate} />}
        {isTerms && <LegalPageView type="terms" onNavigate={navigate} />}
        {isRefund && <LegalPageView type="refund-policy" onNavigate={navigate} />}
        {isThankYou && <ThankYouPage onNavigate={navigate} />}
        {!isCustomPage && subPage}
        {!isCustomPage && !subPage && (
          <>
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <ExpertiseSection />
            <TestimonialsSection />
            <ServicesSection onNavigate={navigate} />
            <CoursesSection onNavigate={navigate} />
            <ProofGallerySection />
          </>
        )}
        </Suspense>
        <SeoDirectoryBand onNavigate={navigate} />
        <ConnectFooter />
      </main>
    </div>
  );
};

export default App;
