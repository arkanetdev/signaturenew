'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { JOB_OPENINGS } from '@/data/jobOpenings';
import { getStoredJobs, syncCareersWithServer } from '@/lib/careerStorage';
import { JobApplicationModal, JobPosition } from './JobApplicationModal';

interface CareerDetailContentProps {
  jobId: string;
}

export function CareerDetailContent({ jobId }: CareerDetailContentProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);

  const [job, setJob] = useState<JobPosition>(() => {
    return JOB_OPENINGS.find((j) => j.id === jobId) || JOB_OPENINGS[0];
  });

  useEffect(() => {
    const sync = () => {
      const stored = getStoredJobs();
      const found =
        stored.find((j) => j.id === jobId) ||
        JOB_OPENINGS.find((j) => j.id === jobId);
      if (found) {
        setJob(found);
      }
    };
    sync();
    syncCareersWithServer();
    window.addEventListener('sillage_careers_updated', sync);
    return () => window.removeEventListener('sillage_careers_updated', sync);
  }, [jobId]);

  const handleApplyClick = () => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000] pt-28 pb-24 px-6 md:px-12 font-body">
      <div className="max-w-5xl mx-auto text-left">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-3 text-sm text-[#666666] font-light">
          <Link href="/" className="hover:text-black transition-colors cursor-pointer">Home</Link>
          <span className="text-black/30">/</span>
          <Link href="/careers" className="hover:text-black transition-colors cursor-pointer">Careers</Link>
          <span className="text-black/30">/</span>
          <span className="text-black font-medium tracking-wide">{job.title}</span>
        </nav>

        {/* Top Header Card */}
        <div className="bg-[#fafafa] border border-black/10 p-8 sm:p-10 rounded-[2px] mb-10 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="eyebrow-serif text-[#000000] tracking-[0.25em] text-xs uppercase font-medium block mb-2">
              CAREER OPPORTUNITY
            </span>
            <h1 className="font-body font-semibold text-3xl sm:text-4xl text-[#000000] leading-tight mb-3">
              {job.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#666666] font-body tracking-wider font-light">
              <span>{job.department}</span>
              <span className="text-black/30">&bull;</span>
              <span>{job.location}</span>
              <span className="text-black/30">&bull;</span>
              <span className="px-2.5 py-0.5 bg-[#f2f2f2] text-[#000000] rounded-[1px] font-semibold text-[11px] uppercase">
                {job.type}
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <button
              onClick={handleApplyClick}
              className="w-full md:w-auto px-8 py-4 bg-[#000000] hover:bg-[#222222] text-white button-text transition-all duration-300 rounded-[2px] shadow-sm cursor-pointer"
            >
              APPLY FOR THIS ROLE
            </button>
          </div>
        </div>

        {/* 2-Column Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Job Description Details (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* About The Role */}
            <div className="bg-[#fafafa] border border-black/10 p-8 sm:p-10 rounded-[2px]">
              <h2 className="eyebrow-label text-[#000000] text-xs mb-4 uppercase font-semibold tracking-widest border-b border-black/10 pb-3">
                ABOUT THE ROLE
              </h2>
              <p className="body-text !text-base sm:!text-[16px] text-[#333333] leading-relaxed font-body font-light">
                {job.description}
              </p>
            </div>

            {/* Key Responsibilities */}
            <div className="bg-[#fafafa] border border-black/10 p-8 sm:p-10 rounded-[2px]">
              <h2 className="eyebrow-label text-[#000000] text-xs mb-5 uppercase font-semibold tracking-widest border-b border-black/10 pb-3">
                KEY RESPONSIBILITIES
              </h2>
              <ul className="space-y-4">
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 body-text !text-base sm:!text-[16px] text-[#444444] font-body leading-relaxed font-light">
                    <span className="text-black font-bold text-sm mt-1">&bull;</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desired Profile & Experience */}
            <div className="bg-[#fafafa] border border-black/10 p-8 sm:p-10 rounded-[2px]">
              <h2 className="eyebrow-label text-[#000000] text-xs mb-5 uppercase font-semibold tracking-widest border-b border-black/10 pb-3">
                DESIRED PROFILE &amp; EXPERIENCE
              </h2>
              <ul className="space-y-4">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 body-text !text-base sm:!text-[16px] text-[#444444] font-body leading-relaxed font-light">
                    <span className="text-black font-bold text-sm mt-1">&bull;</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What We Offer */}
            {job.benefits && job.benefits.length > 0 && (
              <div className="bg-[#fafafa] border border-black/10 p-8 sm:p-10 rounded-[2px]">
                <h2 className="eyebrow-label text-[#000000] text-xs mb-5 uppercase font-semibold tracking-widest border-b border-black/10 pb-3">
                  WHAT WE OFFER
                </h2>
                <ul className="space-y-4">
                  {job.benefits.map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 body-text !text-base sm:!text-[16px] text-[#444444] font-body leading-relaxed font-light">
                      <span className="text-black font-bold text-sm mt-1">&bull;</span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          {/* Right Column: Quick Overview Card (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#fafafa] border border-black/10 p-7 rounded-[2px]">
              <h3 className="eyebrow-label text-[#000000] text-xs font-semibold mb-5 tracking-widest uppercase border-b border-black/10 pb-3">
                JOB OVERVIEW
              </h3>
              
              <div className="space-y-5 text-left text-xs font-body">
                <div>
                  <span className="text-[#888888] uppercase tracking-wider block mb-1 font-light">Department</span>
                  <span className="text-[#000000] font-medium text-sm">{job.department}</span>
                </div>
                <div>
                  <span className="text-[#888888] uppercase tracking-wider block mb-1 font-light">Location</span>
                  <span className="text-[#000000] font-medium text-sm">{job.location}</span>
                </div>
                <div>
                  <span className="text-[#888888] uppercase tracking-wider block mb-1 font-light">Employment Type</span>
                  <span className="text-[#000000] font-medium text-sm">{job.type}</span>
                </div>
                <div>
                  <span className="text-[#888888] uppercase tracking-wider block mb-1 font-light">Posted</span>
                  <span className="text-[#000000] font-medium text-sm">Active &bull; Accepting Applications</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10">
                <button
                  onClick={handleApplyClick}
                  className="w-full py-3.5 bg-[#000000] hover:bg-[#222222] text-white button-text text-xs transition-colors rounded-[2px] cursor-pointer shadow-xs"
                >
                  APPLY NOW
                </button>
              </div>
            </div>

            {/* Back to Careers CTA */}
            <div className="pt-2">
              <Link
                href="/careers"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 border border-black text-black hover:bg-black hover:text-white button-text text-xs transition-colors rounded-[2px]"
              >
                <span>&larr; BACK TO ALL OPENINGS</span>
              </Link>
            </div>
          </aside>

        </div>

        {/* Application Modal */}
        <JobApplicationModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          selectedJob={selectedJob}
        />

      </div>
    </div>
  );
}
