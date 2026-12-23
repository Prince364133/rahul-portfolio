import React, { useCallback, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProofGallerySection } from './components/ProofGallerySection';
import { SeoDirectoryBand } from './components/SeoDirectoryBand';
import { ConnectFooter } from './components/ConnectFooter';
import { SubPageView } from './components/SubPageView';
import { ToolsView } from './components/ToolsView';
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
  const subPage = !isPolicyTool && !isRoasTool && pathname !== '/' ? (
    <SubPageView pathname={pathname} onNavigate={navigate} />
  ) : null;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <main>
        {isPolicyTool && (
          <ToolsView toolSlug="meta-ad-policy-checker" onNavigate={navigate} />
        )}
        {isRoasTool && (
          <ToolsView toolSlug="roas-scaling-calculator" onNavigate={navigate} />
        )}
        {!isPolicyTool && !isRoasTool && subPage}
        {!isPolicyTool && !isRoasTool && !subPage && (
          <>
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <ExpertiseSection />
            <TestimonialsSection />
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
