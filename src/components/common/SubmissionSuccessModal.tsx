'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface SubmissionSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  subMessage?: string;
  buttonText?: string;
}

export function SubmissionSuccessModal({
  isOpen,
  onClose,
  title = 'Thank You!',
  message = 'Your details has been successfully submitted. Thanks!',
  subMessage,
  buttonText = 'OK',
}: SubmissionSuccessModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs transition-all duration-300 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative bg-[#ffffff] text-[#000000] w-full max-w-sm sm:max-w-md rounded-[2px] p-7 sm:p-9 shadow-2xl border border-black/10 text-center transform transition-all duration-300 scale-100 animate-slide-down flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sleek Luxury Black Circular Checkmark Badge */}
        <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#000000] text-white flex items-center justify-center shadow-lg shadow-black/15 mb-5 sm:mb-6">
          <svg
            className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.2]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h3 className="font-display text-2xl sm:text-[28px] font-medium tracking-[0.03em] text-[#000000] mb-2.5">
          {title}
        </h3>

        {/* Description / Message */}
        <p className="font-body text-sm sm:text-[15px] text-[#555555] font-light leading-relaxed max-w-xs sm:max-w-sm mb-2">
          {message}
        </p>

        {/* Optional Secondary Note */}
        {subMessage && (
          <p className="font-body text-xs text-[#888888] font-light italic mb-4">
            {subMessage}
          </p>
        )}

        {/* Luxury Black Action Button */}
        <div className="w-full pt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 sm:py-4 bg-[#000000] hover:bg-[#222222] active:bg-[#333333] text-white font-body text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase rounded-[2px] transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
