// Lokasi file: app/page.tsx
"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import PromoBanner from "./components/PromoBanner";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import FacilitiesSection from "./components/FacilitiesSection";
import ProgramsSection from "./components/ProgramsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FaqSection from "./components/FaqSection";
import CareerBanner from "./components/CareerBanner";
import Footer from "./components/Footer";
import FreeTrialModal from "./components/FreeTrialModal";
import SpecialClassModal from "./components/SpecialClassModal";
import CareerModal from "./components/CareerModal";

export default function Home() {
  const [isFreeTrialOpen, setIsFreeTrialOpen] = useState(false);
  const [isSpecialClassOpen, setIsSpecialClassOpen] = useState(false);
  const [isCareerOpen, setIsCareerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar onOpenFreeTrial={() => setIsFreeTrialOpen(true)} />
      <main className="flex-1">
        <PromoBanner onOpenSpecialClass={() => setIsSpecialClassOpen(true)} />
        <HeroSection />
        <AboutSection />
        <FacilitiesSection />
        <ProgramsSection
          onOpenFreeTrial={() => setIsFreeTrialOpen(true)}
          onOpenSpecialClass={() => setIsSpecialClassOpen(true)}
        />
        <TestimonialsSection />
        <FaqSection />
        <CareerBanner onOpenCareer={() => setIsCareerOpen(true)} />
      </main>
      <Footer />

      {/* 3 Pop-up Form Interaktif */}
      <FreeTrialModal
        isOpen={isFreeTrialOpen}
        onClose={() => setIsFreeTrialOpen(false)}
      />
      <SpecialClassModal
        isOpen={isSpecialClassOpen}
        onClose={() => setIsSpecialClassOpen(false)}
      />
      <CareerModal
        isOpen={isCareerOpen}
        onClose={() => setIsCareerOpen(false)}
      />
    </div>
  );
}