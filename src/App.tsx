import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProgress } from './components/ScrollProgress';

// 15 Sections in exact specified order
import { AnnouncementBar } from './components/sections/AnnouncementBar';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { TrustStrip } from './components/sections/TrustStrip';
import { WhyBrain } from './components/sections/WhyBrain';
import { FeatureTabs } from './components/sections/FeatureTabs';
import { AISection } from './components/sections/AISection';
import { Integrations } from './components/sections/Integrations';
import { StatsAndProof } from './components/sections/StatsAndProof';
import { Testimonials } from './components/sections/Testimonials';
import { UseCases } from './components/sections/UseCases';
import { FAQ } from './components/sections/FAQ';
import { FinalCTA } from './components/sections/FinalCTA';
import { Footer } from './components/sections/Footer';
import { CookieBanner } from './components/sections/CookieBanner';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-dvh overflow-x-hidden bg-surface-light dark:bg-ink-950 text-ink dark:text-ink-50 transition-colors duration-200 flex flex-col font-sans selection:bg-brain-100 dark:selection:bg-brain-900 selection:text-brain-800 dark:selection:text-brain-200">
        {/* Scroll Progress Indicator */}
        <ScrollProgress />

        {/* 1. AnnouncementBar */}
        <AnnouncementBar />

        {/* 2. Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-1">
          {/* 3. Hero */}
          <Hero />

          {/* 4. TrustStrip */}
          <TrustStrip />

          {/* 5. WhyBrain */}
          <WhyBrain />

          {/* 6. FeatureTabs */}
          <FeatureTabs />

          {/* 7. AISection */}
          <AISection />

          {/* 8. Integrations */}
          <Integrations />

          {/* 9. StatsAndProof */}
          <StatsAndProof />

          {/* 10. Testimonials */}
          <Testimonials />

          {/* 11. UseCases */}
          <UseCases />

          {/* 12. FAQ */}
          <FAQ />

          {/* 13. FinalCTA */}
          <FinalCTA />
        </main>

        {/* 14. Footer */}
        <Footer />

        {/* 15. CookieBanner */}
        <CookieBanner />
      </div>
    </ThemeProvider>
  );
};

export default App;
