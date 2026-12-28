'use client';

import React, { useState } from 'react';
import { CommonHeroSection } from './common/CommonHeroSection';
import { CareerOpeningsSection } from './career/CareerOpeningsSection';
import { CareerWhyJoinSection } from './career/CareerWhyJoinSection';
import { BrandPillarsBar } from './BrandPillarsBar';
import { JobApplicationModal, JobPosition } from './career/JobApplicationModal';

export function CareerContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);

  const handleSelectJob = (job: JobPosition) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  const handleOpenGeneralApplication = () => {
    setSelectedJob(null);
    setModalOpen(true);
  };

  const scrollToOpenings = () => {
    const openingsElement = document.getElementById('openings');
    if (openingsElement) {
      openingsElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleOpenGeneralApplication();
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000]">
      {/* 1. Hero Section */}
      <CommonHeroSection
        title={<>GROW WITH<br />PASSION</>}
        description={<>Join a team dedicated to creativity, craftsmanship,<br className="hidden sm:inline" /> and the art of fine French fragrances.</>}
        descriptionClassName="max-w-[20rem] sm:max-w-[480px]"
        buttonText="EXPLORE OPPORTUNITIES"
        onButtonClick={scrollToOpenings}
        bgImage="/hero-career.webp"
        bgAlt="Signature Sillage D'Orient Careers luxury perfume hero background"
        hideSubFooter={true}
        imageClassName="hero-img-career"
      />

      {/* 2. Open Positions Section */}
      <CareerOpeningsSection
        onSelectJob={handleSelectJob}
        onOpenGeneralApplication={handleOpenGeneralApplication}
      />

      {/* 4. Why Join Us / Journey Section (Temporarily commented out) */}
      {/* <CareerWhyJoinSection /> */}

      {/* 5. Brand Pillars Bar (Reused from Home section) */}
      <BrandPillarsBar />

      {/* 6. Interactive Job Details & Application Modal */}
      <JobApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedJob={selectedJob}
      />
    </div>
  );
}
