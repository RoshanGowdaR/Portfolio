'use client';

import React, { useState } from 'react';
import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import MetricsRibbon from '@/components/sections/MetricsRibbon';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ArchitecturePlayground from '@/components/sections/ArchitecturePlayground';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import CvPreviewModal from '@/components/ui/CvPreviewModal';

export default function Home() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  return (
    <main className="relative flex-1 flex flex-col w-full overflow-hidden">
      <Navbar onOpenCvModal={() => setIsCvModalOpen(true)} />
      
      {/* Bespoke Hero Section */}
      <HeroSection onOpenCvModal={() => setIsCvModalOpen(true)} />
      
      {/* Verified Engineering Metrics */}
      <MetricsRibbon />

      {/* Production Case Studies */}
      <ProjectsSection />

      {/* Interactive System Architecture & Code Inspector */}
      <ArchitecturePlayground />

      {/* Production Skills & Competencies */}
      <SkillsSection />

      {/* Engineering Trajectory: Industry & University */}
      <ExperienceSection />

      {/* Direct Contact Channel */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* In-Browser PDF Resume / CV Viewer */}
      <CvPreviewModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </main>
  );
}
