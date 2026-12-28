'use client';

import React, { useState, useEffect } from 'react';
import { JOB_OPENINGS, JobPosition } from '@/data/jobOpenings';
import { getStoredJobs, syncCareersWithServer } from '@/lib/careerStorage';

export { JOB_OPENINGS };

interface CareerOpeningsSectionProps {
  onSelectJob: (job: JobPosition) => void;
  onOpenGeneralApplication: () => void;
}

export function CareerOpeningsSection({
  onSelectJob,
  onOpenGeneralApplication,
}: CareerOpeningsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [jobs, setJobs] = useState<JobPosition[]>(JOB_OPENINGS);

  useEffect(() => {
    const loadOpenPositions = () => {
      const stored = getStoredJobs();
      // Exclude Closed openings from public view
      const active = stored.filter((j) => j.status !== 'Closed');
      if (active.length > 0) {
        setJobs(active);
      } else if (stored.length > 0) {
        setJobs(stored);
      }
    };
    loadOpenPositions();
    syncCareersWithServer();
    window.addEventListener('sillage_careers_updated', loadOpenPositions);
    return () => window.removeEventListener('sillage_careers_updated', loadOpenPositions);
  }, []);

  const displayedJobs = showAll ? jobs : jobs.slice(0, 5);

  return (
    <section id="openings" className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#f7f7f7]">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Eyebrow Label */}
        <span className="eyebrow-serif text-[#000000] block mb-2 font-light">
          JOIN OUR TEAM
        </span>

        {/* Heading Section */}
        <h2 className="heading-section uppercase text-[#000000] mb-10">
          OPEN POSITIONS
        </h2>

        {/* Job Rows Container (Responsive card on mobile, table row on desktop) */}
        <div className="w-full bg-[#ffffff] rounded-[2px] sm:rounded-[4px] border border-black/[0.08] shadow-[0_2px_16px_rgba(0,0,0,0.03)] text-left mb-10 sm:mb-12 divide-y divide-black/[0.07] overflow-hidden">
          {displayedJobs.map((job) => (
            <button
              key={job.id}
              onClick={() => onSelectJob(job)}
              type="button"
              className="w-full py-5 sm:py-9 lg:py-10 px-5 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-10 group hover:bg-[#fafafa] active:bg-[#f5f5f5] transition-colors duration-200 cursor-pointer text-left"
            >
              {/* Mobile Top Meta Bar: Job Type Badge & Arrow */}
              <div className="flex items-center justify-between sm:hidden w-full">
                <span className="font-body text-[11px] tracking-[0.16em] uppercase text-[#666666] font-normal bg-[#f4f4f4] px-2.5 py-0.5 rounded-[2px]">
                  {job.type}
                </span>
                <span className="text-black/50 group-hover:text-black group-hover:translate-x-1 transition-transform duration-200">
                  <svg
                    className="w-5 h-5 stroke-[1.5]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </div>

              {/* Desktop Left Column: Job Type (hidden on mobile) */}
              <div className="hidden sm:block w-32 sm:w-36 lg:w-44 flex-shrink-0">
                <span className="font-body text-sm sm:text-[15px] text-[#777777] font-light tracking-wide">
                  {job.type}
                </span>
              </div>

              {/* Main Column: Title & Location (Full width on mobile without awkward wraps) */}
              <div className="flex-1 min-w-0 pr-0 sm:pr-6">
                <h3 className="font-body font-medium text-[16.5px] sm:text-xl lg:text-[22px] text-[#000000] tracking-[0.01em] group-hover:text-black transition-colors leading-snug">
                  {job.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#777777] font-light mt-1 sm:mt-1.5 tracking-wide flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#999999] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{job.location}</span>
                </p>
              </div>

              {/* Desktop Right Column: Sleek Arrow (hidden on mobile) */}
              <div className="hidden sm:flex flex-shrink-0 items-center justify-end pl-2">
                <span className="w-10 h-10 rounded-full flex items-center justify-center text-black/50 group-hover:text-black group-hover:translate-x-1.5 transition-all duration-200">
                  <svg
                    className="w-6 h-6 stroke-[1.5]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* View All Openings / Spontaneous Application Button */}
        <div>
          {!showAll ? (
            <button
              onClick={() => setShowAll(true)}
              className="w-full sm:w-auto px-10 py-3.5 sm:py-4 bg-[#000000] hover:bg-[#222222] text-white button-text transition-all duration-300 rounded-[2px] shadow-sm hover:shadow-md cursor-pointer"
            >
              VIEW ALL OPENINGS
            </button>
          ) : (
            <button
              onClick={onOpenGeneralApplication}
              className="w-full sm:w-auto px-10 py-3.5 sm:py-4 bg-[#000000] hover:bg-[#222222] text-white button-text transition-all duration-300 rounded-[2px] shadow-sm hover:shadow-md cursor-pointer"
            >
              SPONTANEOUS APPLICATION
            </button>
          )}
        </div>

      </div>
    </section>
  );
}

