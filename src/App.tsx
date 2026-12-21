import React from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProofGallerySection } from './components/ProofGallerySection';
import { ConnectFooter } from './components/ConnectFooter';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExpertiseSection />
        <TestimonialsSection />
        <ProofGallerySection />
        <ConnectFooter />
      </main>
    </div>
  );
};

export default App;
