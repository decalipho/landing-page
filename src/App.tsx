import { useState } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceShowcase } from './components/ExperienceShowcase';
import { WhyCalipho } from './components/WhyCalipho';
import { LocationsSection } from './components/LocationsSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { LegalModal, type LegalDocType } from './components/LegalModal';

export default function App() {
  const [activeLegal, setActiveLegal] = useState<LegalDocType>(null);

  return (
    <div className="min-h-screen bg-[#0E0B10] text-[#EDEDED]">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <MarqueeBand />
        <ServicesSection />
        <ExperienceShowcase />
        <WhyCalipho />
        <LocationsSection />
        <InquirySection />
      </main>
      <Footer onOpenLegal={setActiveLegal} />
      <LegalModal activeDoc={activeLegal} onClose={() => setActiveLegal(null)} />
    </div>
  );
}
