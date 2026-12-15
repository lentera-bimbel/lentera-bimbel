// Lokasi file: app/page.tsx
"use client";

import { useState, useCallback } from "react";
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
import LoginModal, { LoginModalMode } from "./components/LoginModal";

export default function Home() {
  const [isFreeTrialOpen, setIsFreeTrialOpen] = useState(false);
  const [isSpecialClassOpen, setIsSpecialClassOpen] = useState(false);
  const [isCareerOpen, setIsCareerOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<LoginModalMode>("login");

  const handleOpenLogin = () => {
    setLoginMode("login");
    setIsLoginOpen(true);
  };

  const handleOpenWithMode = useCallback((mode: LoginModalMode) => {
    setLoginMode(mode);
    setIsLoginOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar
        onOpenFreeTrial={() => setIsFreeTrialOpen(true)}
        onOpenLogin={handleOpenLogin}
      />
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

      {/* Pop-up Form & Autentikasi */}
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
      <LoginModal
        isOpen={isLoginOpen}
        initialMode={loginMode}
        onClose={() => setIsLoginOpen(false)}
        onOpenWithMode={handleOpenWithMode}
      />
    </div>
  );
}