'use client';

import { LanguageProvider } from './language-context';
import { Navbar } from './navbar';
import { Hero } from './hero';
import { StatsStrip } from './stats-strip';
import { ProblemSection } from './problem-section';
import { HowItWorks } from './how-it-works';
import { Features } from './features';
import { AudienceSegments } from './audience-segments';
import { TrustSafety } from './trust-safety';
import { Testimonials } from './testimonials';
import { FinalCta } from './final-cta';
import { Footer } from './footer';

export default function LandingPage() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-cream text-ink">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <StatsStrip />
          <ProblemSection />
          <HowItWorks />
          <Features />
          <AudienceSegments />
          <TrustSafety />
          <Testimonials />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
