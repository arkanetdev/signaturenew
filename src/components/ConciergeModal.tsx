'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';

interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export function ConciergeModal({ isOpen, onClose, productName }: ConciergeModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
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
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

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
          from_name: "Signature by Sillage d'Orient Concierge",
          subject: `New Concierge Inquiry${productName ? `: ${productName}` : ''}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'N/A',
          product: productName || 'General Collection',
          message: formData.message,
          to_email: 'hello@signatureparis.com',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormData({ name: '', email: '', phone: '', message: '' });
        setIsSent(true);
        setTimeout(() => {
          setIsSent(false);
          onClose();
        }, 3500);
      } else {
        setErrorMessage(result.message || 'Unable to submit request. Please email hello@signatureparis.com.');
      }
    } catch {
      setErrorMessage('Network error occurred. Please email hello@signatureparis.com.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSent(false);
    setSubmitting(false);
    setErrorMessage('');
    setFormData({ name: '', email: '', phone: '', message: '' });
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-[#ffffff] border border-black/10 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-[#111111] rounded-[2px] max-h-[90vh] overflow-y-auto my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-black p-2 text-xl leading-none transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          &times;
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6 border-b border-black/10 pb-5">
          <Image
            src="/images/logo.webp"
            alt="Signature by Sillage d'Orient emblem"
            width={40}
            height={40}
            className="w-10 h-10 object-contain mb-2"
          />
          <span className="font-display text-sm tracking-[0.22em] text-[#111111] uppercase font-semibold leading-tight">
            SIGNATURE
          </span>
          <span className="font-body text-[9px] tracking-[0.18em] text-neutral-500 uppercase mb-3">
            by Sillage d&apos;Orient
          </span>

          <h2 className="eyebrow-label text-[#111111] text-[11px] tracking-[0.2em] font-medium uppercase">
            BOUTIQUE CONCIERGE INQUIRY
          </h2>
        </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block small-text text-neutral-600 mb-1 font-medium">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Jean Dupont"
                className="w-full px-4 py-2.5 bg-[#ffffff] text-[#111111] border border-black/15 focus:outline-none focus:border-black small-text rounded-[2px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block small-text text-neutral-600 mb-1 font-medium">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="concierge@example.com"
                  className="w-full px-4 py-2.5 bg-[#ffffff] text-[#111111] border border-black/15 focus:outline-none focus:border-black small-text rounded-[2px]"
                />
              </div>

              <div>
                <label className="block small-text text-neutral-600 mb-1 font-medium">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+33 1 42 68 55 00"
                  className="w-full px-4 py-2.5 bg-[#ffffff] text-[#111111] border border-black/15 focus:outline-none focus:border-black small-text rounded-[2px]"
                />
              </div>
            </div>

            <div>
              <label className="block small-text text-neutral-600 mb-1 font-medium">Inquiry / Request *</label>
              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Please share details about your inquiry or desired boutique service..."
                className="w-full px-4 py-2.5 bg-[#ffffff] text-[#111111] border border-black/15 focus:outline-none focus:border-black small-text rounded-[2px] resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting || isSent}
                className={`w-full py-3.5 button-text transition-all duration-300 rounded-[2px] flex items-center justify-center gap-2 shadow-md ${
                  isSent
                    ? 'bg-[#111111] text-white cursor-default'
                    : 'bg-[#111111] hover:bg-[#2b2b2b] text-white cursor-pointer disabled:opacity-60'
                }`}
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>SUBMITTING REQUEST...</span>
                  </>
                ) : isSent ? (
                  <>
                    <svg className="w-4 h-4 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>REQUEST SUBMITTED</span>
                  </>
                ) : (
                  <span>SUBMIT CONCIERGE REQUEST</span>
                )}
              </button>

              {isSent && (
                <p className="mt-3 text-xs text-neutral-600 font-light text-center animate-fade-in">
                  Thank you. Our Boutique Concierge will contact you within 24 hours.
                </p>
              )}

              {errorMessage && (
                <p className="mt-2 text-xs text-red-600 font-light text-center">
                  {errorMessage}
                </p>
              )}
            </div>
          </form>
      </div>
    </div>,
    document.body
  );
}
