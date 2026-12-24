import React, { useCallback, useEffect, useState } from 'react';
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
import { SubPageView } from './components/SubPageView';
import { ToolsView } from './components/ToolsView';
import { ServicesPage, ServicePackageDetailView } from './components/ServicesPage';
import { CoursesPage, CourseDetailView } from './components/CoursesPage';
import { ArticlesView } from './components/ArticlesView';
import { LegalPageView } from './components/LegalPages';
import { servicePackages } from './data/growthServicesAndCoursesData';
import { applyDocumentSeo } from './utils/seoHead';
import { captureUtmParams, trackEvent } from './utils/analytics';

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
    Boolean(matchedServicePkg);
  const subPage = !isCustomPage && pathname !== '/' ? (
    <SubPageView pathname={pathname} onNavigate={navigate} />
  ) : null;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <SiteHeader pathname={pathname} onNavigate={navigate} />
      <main>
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
        <SeoDirectoryBand onNavigate={navigate} />
        <ConnectFooter />
      </main>
    </div>
  );
};

export default App;
