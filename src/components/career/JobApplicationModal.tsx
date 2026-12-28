'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

interface JobApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedJob?: JobPosition | null;
}

export function JobApplicationModal({ isOpen, onClose, selectedJob }: JobApplicationModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    portfolio: '',
    coverNote: '',
    position: '',
  });

  const [isSent, setIsSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'apply'>('details');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedJob) {
      setFormData((prev) => ({
        ...prev,
        position: selectedJob.title,
      }));
      setActiveTab('details');
    } else {
      setFormData((prev) => ({
        ...prev,
        position: 'General / Spontaneous Application',
      }));
      setActiveTab('apply');
    }
  }, [selectedJob]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const handleClose = () => {
    setIsSent(false);
    setSubmitting(false);
    setErrorMessage('');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      linkedin: '',
      portfolio: '',
      coverNote: '',
      position: '',
    });
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) return;

    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/inbox', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          from_name: "Signature by Sillage d'Orient Careers",
          subject: `New Career Application: ${formData.position || selectedJob?.title || 'General Application'}`,
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          position: formData.position || selectedJob?.title || 'General Application',
          department: selectedJob?.department || 'General',
          linkedin: formData.linkedin || 'Not provided',
          portfolio: formData.portfolio || 'Not provided',
          cover_note: formData.coverNote || 'Not provided',
          to_email: 'hello@signatureparis.com',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          linkedin: '',
          portfolio: '',
          coverNote: '',
          position: selectedJob?.title || 'General / Spontaneous Application',
        });
        setIsSent(true);
        setTimeout(() => {
          setIsSent(false);
        }, 4000);
      } else {
        setErrorMessage(result.message || 'Unable to submit application. Please email hello@signatureparis.com.');
      }
    } catch {
      setErrorMessage('Network error occurred. Please check your connection or email hello@signatureparis.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 bg-black/40 backdrop-blur-xs"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-[#ffffff] border border-black/10 max-w-4xl w-full flex flex-col shadow-2xl relative text-[#000000] rounded-[2px] max-h-[88vh] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header (Fixed at top of modal) */}
        <div className="relative px-6 sm:px-8 pt-6 pb-4 border-b border-black/10 bg-[#ffffff] flex-shrink-0">
          
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-[#666666] hover:text-[#000000] p-2 text-2xl leading-none transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            &times;
          </button>

          {/* Brand Emblem & Subtitle */}
          <div className="flex flex-col items-center text-center">
            <Image
              src="/images/logo.webp"
              alt="Signature by Sillage d'Orient emblem"
              width={40}
              height={40}
              className="w-10 h-10 object-contain mb-1.5 filter drop-shadow-xs"
            />
            <span className="font-display text-sm tracking-[0.22em] text-[#000000] uppercase font-semibold leading-tight">
              SIGNATURE
            </span>
            <span className="font-body text-[9px] tracking-[0.18em] text-[#666666] uppercase mb-1 font-light">
              by Sillage d&apos;Orient &bull; Paris
            </span>
            <h2 className="eyebrow-label text-[#000000] text-[10px] sm:text-[11px] tracking-[0.25em] font-medium uppercase">
              {selectedJob ? 'CAREER OPPORTUNITY' : 'TALENT NETWORK APPLICATION'}
            </h2>
          </div>

          {/* Position Title & Tab Navigation */}
          {selectedJob && (
            <div className="mt-4 pt-3.5 border-t border-black/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex-1 pr-2">
                <h3 className="font-body font-medium text-[22px] sm:text-2xl text-[#000000] leading-tight">
                  {selectedJob.title}
                </h3>
                <p className="small-text !text-xs text-[#666666] mt-1 font-body font-light">
                  {selectedJob.department} &bull; {selectedJob.location} &bull; {selectedJob.type}
                </p>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-1.5 shrink-0 self-start md:self-auto bg-[#f2f2f2] p-1 rounded-[2px] border border-black/10">
                <button
                  type="button"
                  onClick={() => setActiveTab('details')}
                  className={`px-4 py-1.5 text-[11px] font-semibold tracking-wider uppercase rounded-[1px] transition-all cursor-pointer ${
                    activeTab === 'details'
                      ? 'bg-[#000000] text-white shadow-xs'
                      : 'text-[#666666] hover:text-[#000000]'
                  }`}
                >
                  Role Details
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('apply')}
                  className={`px-4 py-1.5 text-[11px] font-semibold tracking-wider uppercase rounded-[1px] transition-all cursor-pointer ${
                    activeTab === 'apply'
                      ? 'bg-[#000000] text-white shadow-xs'
                      : 'text-[#666666] hover:text-[#000000]'
                  }`}
                >
                  Apply Now
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Content Body with Custom Neutral Scrollbar */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-grow text-left space-y-6 custom-scrollbar font-body">
          <div>
            {/* TAB 1: Role Details View */}
              {selectedJob && activeTab === 'details' && (
                <div className="space-y-7 animate-fade-in font-body">
                  <div>
                    <h4 className="eyebrow-label text-[#000000] text-xs mb-2.5 uppercase font-medium tracking-widest">
                      About The Role
                    </h4>
                    <p className="body-text !text-base sm:!text-[16px] text-[#333333] leading-relaxed font-body font-light">
                      {selectedJob.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#000000] text-xs mb-3 uppercase font-medium tracking-widest">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-3">
                      {selectedJob.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-3 body-text !text-base sm:!text-[16px] text-[#444444] font-body leading-relaxed font-light">
                          <span className="text-black font-bold text-xs mt-1">&bull;</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#000000] text-xs mb-3 uppercase font-medium tracking-widest">
                      Desired Profile &amp; Experience
                    </h4>
                    <ul className="space-y-3">
                      {selectedJob.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-3 body-text !text-base sm:!text-[16px] text-[#444444] font-body leading-relaxed font-light">
                          <span className="text-black font-bold text-xs mt-1">&bull;</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedJob.benefits && selectedJob.benefits.length > 0 && (
                    <div>
                      <h4 className="eyebrow-label text-[#000000] text-xs mb-3 uppercase font-medium tracking-widest">
                        What We Offer
                      </h4>
                      <ul className="space-y-3">
                        {selectedJob.benefits.map((ben, idx) => (
                          <li key={idx} className="flex items-start gap-3 body-text !text-base sm:!text-[16px] text-[#444444] font-body leading-relaxed font-light">
                            <span className="text-black font-bold text-xs mt-1">&bull;</span>
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4 border-t border-black/10 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveTab('apply')}
                      className="w-full sm:w-auto px-8 py-3.5 bg-[#000000] hover:bg-[#222222] text-white button-text transition-all rounded-[2px] shadow-sm cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>APPLY FOR THIS ROLE</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: Application Form View */}
              {(!selectedJob || activeTab === 'apply') && (
                <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
                  {!selectedJob && (
                    <div className="mb-4">
                      <h3 className="font-display text-xl text-[#000000]">
                        Submit Your Application
                      </h3>
                      <p className="small-text text-[#666666] font-light">
                        Join our talent circle. We will match your experience with ongoing and future luxury maison opportunities.
                      </p>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label className="block small-text text-[#666666] mb-1 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Alexandra Dubois"
                      className="w-full px-4 py-2.5 bg-[#ffffff] text-[#000000] border border-black/15 focus:border-black focus:outline-none small-text rounded-[2px]"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block small-text text-[#666666] mb-1 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alexandra@example.com"
                        className="w-full px-4 py-2.5 bg-[#ffffff] text-[#000000] border border-black/15 focus:border-black focus:outline-none small-text rounded-[2px]"
                      />
                    </div>

                    <div>
                      <label className="block small-text text-[#666666] mb-1 font-medium">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 123 4567"
                        className="w-full px-4 py-2.5 bg-[#ffffff] text-[#000000] border border-black/15 focus:border-black focus:outline-none small-text rounded-[2px]"
                      />
                    </div>
                  </div>

                  {/* LinkedIn & Portfolio */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block small-text text-[#666666] mb-1 font-medium">
                        LinkedIn Profile (Optional)
                      </label>
                      <input
                        type="url"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/username"
                        className="w-full px-4 py-2.5 bg-[#ffffff] text-[#000000] border border-black/15 focus:border-black focus:outline-none small-text rounded-[2px]"
                      />
                    </div>

                    <div>
                      <label className="block small-text text-[#666666] mb-1 font-medium">
                        Portfolio / Website (Optional)
                      </label>
                      <input
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                        placeholder="https://myportfolio.com"
                        className="w-full px-4 py-2.5 bg-[#ffffff] text-[#000000] border border-black/15 focus:border-black focus:outline-none small-text rounded-[2px]"
                      />
                    </div>
                  </div>

                  {/* Cover Note */}
                  <div>
                    <label className="block small-text text-[#666666] mb-1 font-medium">
                      Why Sillage d&apos;Orient? / Cover Note
                    </label>
                    <textarea
                      rows={4}
                      value={formData.coverNote}
                      onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                      placeholder="Tell us briefly about your passion for luxury fragrance and why you'd like to work with us..."
                      className="w-full px-4 py-2.5 bg-[#ffffff] text-[#000000] border border-black/15 focus:border-black focus:outline-none small-text rounded-[2px] resize-none"
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={submitting || isSent}
                      className={`w-full py-4 transition-all duration-300 rounded-[2px] flex items-center justify-center gap-2 shadow-md button-text ${
                        isSent
                          ? 'bg-[#000000] text-white cursor-default'
                          : 'bg-[#000000] hover:bg-[#222222] text-white cursor-pointer disabled:opacity-60'
                      }`}
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>SUBMITTING APPLICATION...</span>
                        </>
                      ) : isSent ? (
                        <>
                          <svg className="w-4 h-4 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>APPLICATION SUBMITTED</span>
                        </>
                      ) : (
                        <>
                          <span>SUBMIT APPLICATION</span>
                          <span>&rarr;</span>
                        </>
                      )}
                    </button>

                    {isSent && (
                      <p className="mt-3 text-xs text-neutral-600 font-light text-center animate-fade-in">
                        Thank you. Your application has been received by our Talent Acquisition team.
                      </p>
                    )}

                    {errorMessage && (
                      <p className="mt-2 text-xs text-red-600 font-light text-center">
                        {errorMessage}
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
