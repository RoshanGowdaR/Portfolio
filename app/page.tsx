'use client';

import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import JourneySection from '@/components/sections/JourneySection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import SkillsSection from '@/components/sections/SkillsSection';
import CredentialsSection from '@/components/sections/CredentialsSection';
import TravelSection from '@/components/sections/TravelSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import CvPreviewModal from '@/components/ui/CvPreviewModal';
import { ScrollProgressBar } from '@/components/ui/MotionPrimitives';

export default function Home() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <ScrollProgressBar />
        <Navbar onOpenCvModal={() => setIsCvModalOpen(true)} />

        <main id="main-content" className="flex-1">
          <HeroSection onOpenCvModal={() => setIsCvModalOpen(true)} />
          <ProjectsSection />
          <JourneySection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <CredentialsSection />
          <TravelSection />
          <ContactSection />
        </main>

        <Footer />

        <CvPreviewModal
          isOpen={isCvModalOpen}
          onClose={() => setIsCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
