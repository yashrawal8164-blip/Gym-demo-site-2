import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProgramsSection } from './components/ProgramsSection';
import { StatsAndAbout } from './components/StatsAndAbout';
import { TrainersSection } from './components/TrainersSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [selectedTier, setSelectedTier] = useState('');

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProgram = (programTitle: string) => {
    setSelectedProgram(programTitle);
    scrollToInquiry();
  };

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    scrollToInquiry();
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F5F2]">
      <Navbar />

      <main>
        <HeroSection />
        <StatsAndAbout />
        <ProgramsSection onSelectProgramForInquiry={handleSelectProgram} />
        <TrainersSection />
        <PricingSection onSelectTierForInquiry={handleSelectTier} />
        <GallerySection />
        <WhyChooseUsSection />
        <InquirySection
          preselectedProgram={selectedProgram}
          preselectedTier={selectedTier}
        />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
