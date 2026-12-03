import { useEffect } from 'react';
import { ApplicationFormSection } from './components/ApplicationFormSection';
import { FaqAccordion } from './components/FaqAccordion';
import { FeatureCards } from './components/FeatureCards';
import { FinalCta } from './components/FinalCta';
import { FlowSteps } from './components/FlowSteps';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OverviewGrid } from './components/OverviewGrid';
import { PricingCard } from './components/PricingCard';
import { StickyMobileCta } from './components/StickyMobileCta';
import { TimeSlotGrid } from './components/TimeSlotGrid';
import { UseCaseCards } from './components/UseCaseCards';
import { VenueSection } from './components/VenueSection';
import { eventConfig } from './data/eventConfig';
import { buildEventJsonLd } from './utils/jsonLd';

export function App() {
  useEffect(() => {
    document.title = eventConfig.seo.title;

    const existingScript = document.getElementById('event-jsonld');
    const script = existingScript ?? document.createElement('script');
    script.id = 'event-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(buildEventJsonLd(eventConfig));
    if (!existingScript) {
      document.head.appendChild(script);
    }

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#162B4D] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        本文へスキップ
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <OverviewGrid />
        <UseCaseCards />
        <FeatureCards />
        <FlowSteps />
        <PricingCard />
        <TimeSlotGrid />
        <VenueSection />
        <FaqAccordion />
        <FinalCta />
        <ApplicationFormSection />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
}

export default App;
