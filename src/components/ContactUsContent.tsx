'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CommonHeroSection } from './common/CommonHeroSection';
import { BrandPillarsBar } from './BrandPillarsBar';
export function ContactUsContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
          from_name: "Signature by Sillage d'Orient",
          subject: `New Contact Inquiry: ${formData.subject || 'Website Message'}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          subject_title: formData.subject,
          message: formData.message,
          to_email: 'hello@signatureparis.com',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormData({
          name: '',
          email: '',
          subject: '',
          phone: '',
          message: '',
        });
        setIsSent(true);
        setTimeout(() => {
          setIsSent(false);
        }, 4000);
      } else {
        setErrorMessage(result.message || 'Unable to send message. Please try again or email hello@signatureparis.com.');
      }
    } catch {
      setErrorMessage('Network error occurred. Please check your connection or email hello@signatureparis.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#ffffff] text-[#000000]">
      
      {/* 1. HERO SECTION (Using CommonHeroSection for exact layout alignment) */}
      <CommonHeroSection
        title={<>WE&apos;D LOVE TO<br />HEAR FROM YOU</>}
        titleClassName="text-[21px] sm:text-[28px] md:text-[40px] lg:text-hero"
        description={<>Our concierge team is here to assist you<br className="hidden sm:inline" /> with bespoke collections and inquiries.</>}
        descriptionClassName="max-w-[17.5rem] sm:max-w-[480px] text-[13px] sm:text-[15px]"
        buttonText="SEND A MESSAGE"
        buttonHref="#form"
        bgImage="/hero-contact.webp"
        bgAlt="Signature Perfume Collection Contact Us Hero"
        hideSubFooter={true}
        imageClassName="hero-img-contact"
      />

      {/* 2. CONTACT US SECTION (Redesigned to match model) */}
      <section id="form" className="py-16 sm:py-20 lg:py-24 px-6 md:px-12 lg:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-20 items-start">
          
          {/* Left Column: Editorial Heading & 2x2 Contact Info Grid */}
          <div className="lg:col-span-7 flex flex-col justify-start">

            {/* Main Statement Heading */}
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-normal leading-[1.15] text-[#000000] mb-6 tracking-tight">
              We are always ready to help you and answer your questions
            </h2>

            {/* Editorial Description */}
            <p className="body-text text-sm sm:text-base leading-relaxed text-[#666666] font-light mb-10 sm:mb-14 max-w-xl">
              Whether you have a question about our collections, need assistance with a private presentation, or wish to collaborate with Sillage d&apos;Orient, our team is at your service.
            </p>

            {/* 2-Column Information Grid (2 columns on mobile & desktop) */}
            <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-10 sm:gap-y-10 pt-6 border-t border-black/10">
              
              {/* Item 1: Call Center */}
              <div>
                <h3 className="font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase font-medium text-[#000000] mb-2.5">
                  Call Center
                </h3>
                <div className="body-text text-sm text-[#555555] font-light space-y-1 leading-relaxed">
                  <p>
                    <a href="tel:+33142685300" className="hover:text-black transition-colors">
                      +33 1 42 68 53 00
                    </a>
                  </p>
                  <p>
                    <a href="tel:+33142685301" className="hover:text-black transition-colors">
                      +33 1 42 68 53 01
                    </a>
                  </p>
                </div>
              </div>

              {/* Item 2: Our Location */}
              <div>
                <h3 className="font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase font-medium text-[#000000] mb-2.5">
                  Our Location
                </h3>
                <div className="body-text text-sm text-[#555555] font-light space-y-1 leading-relaxed">
                  <p>123 Rue de la Paix</p>
                  <p>75002 Paris, France</p>
                </div>
              </div>

              {/* Item 3: Email */}
              <div>
                <h3 className="font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase font-medium text-[#000000] mb-2.5">
                  Email
                </h3>
                <div className="body-text text-sm text-[#555555] font-light leading-relaxed">
                  <p>
                    <a href="mailto:hello@signatureparis.com" className="hover:text-black transition-colors">
                      hello@signatureparis.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Item 4: Social network */}
              <div>
                <h3 className="font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase font-medium text-[#000000] mb-2.5">
                  Social network
                </h3>
                <div className="flex items-center gap-4 pt-1 text-[#000000]">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/sillagedorient"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="hover:opacity-60 transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                    </svg>
                  </a>
                  {/* X / Twitter */}
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="hover:opacity-60 transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/company/sillagedorient"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:opacity-60 transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.69 1.69 0 0 0 1.69-1.69c0-.93-.76-1.69-1.69-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.69 1.69 1.69m1.4 9.74v-8.37H5.06v8.37z"/>
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/sillagedorient"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="hover:opacity-60 transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Modern Contact Card (Full width on mobile, rounded-[2px] on desktop) */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#f8f8f8] -mx-6 sm:mx-0 rounded-none sm:rounded-[2px] px-6 py-8 sm:p-9 lg:p-11">
              
              <h3 className="font-display text-2xl sm:text-[26px] font-normal tracking-[0.04em] text-[#000000] mb-2">
                Get in Touch
              </h3>
              
              <p className="body-text text-xs sm:text-[13px] leading-relaxed text-[#666666] font-light mb-8">
                Define your goals and let our concierge assist with your bespoke inquiries.
              </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Full Name Field */}
                  <div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className="w-full bg-transparent border-b border-black/15 focus:border-black py-3 text-sm text-[#000000] placeholder-neutral-400 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="w-full bg-transparent border-b border-black/15 focus:border-black py-3 text-sm text-[#000000] placeholder-neutral-400 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                      className="w-full bg-transparent border-b border-black/15 focus:border-black py-3 text-sm text-[#000000] placeholder-neutral-400 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Message"
                      className="w-full bg-transparent border-b border-black/15 focus:border-black py-3 text-sm text-[#000000] placeholder-neutral-400 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button (Matching Project Button Model) */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={submitting || isSent}
                      className={`w-full sm:w-auto px-8 py-3.5 sm:py-4 transition-all duration-300 rounded-[2px] shadow-sm cursor-pointer inline-flex items-center justify-center gap-3 button-text ${
                        isSent
                          ? 'bg-[#000000] text-white cursor-default'
                          : 'bg-[#000000] hover:bg-[#222222] active:bg-[#333333] text-white disabled:opacity-60'
                      }`}
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-1 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>SENDING...</span>
                        </>
                      ) : isSent ? (
                        <>
                          <svg className="w-4 h-4 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>SENT</span>
                        </>
                      ) : (
                        <>
                          <span>SEND A MESSAGE</span>
                          <span className="text-sm">&rarr;</span>
                        </>
                      )}
                    </button>

                    {isSent && (
                      <p className="mt-3 text-xs text-neutral-600 font-light animate-fade-in">
                        Thank you. Your message has been delivered to our concierge team.
                      </p>
                    )}

                    {errorMessage && (
                      <p className="mt-3 text-xs text-red-600 font-light">
                        {errorMessage}
                      </p>
                    )}
                  </div>

                </form>
              </div>
            </div>

          </div>
        </section>

      {/* 3. VISIT OUR BOUTIQUE / EXPERIENCE OUR FRAGRANCES */}
      <section className="bg-[#fafafa]">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] lg:min-h-[520px]">
          
          {/* Left Side: Centered Content */}
          <div className="lg:col-span-6 p-10 sm:p-14 lg:p-20 flex flex-col items-center justify-center text-center relative bg-[#fafafa] overflow-hidden">

            <div className="relative z-10 flex flex-col items-center max-w-md mx-auto">
              
              <h2 className="heading-section uppercase mb-4 text-[#000000]">
                EXPERIENCE OUR FRAGRANCES
              </h2>

              <p className="body-text max-w-md mx-auto leading-relaxed mb-8 font-light text-[#666666]">
                We welcome you to visit our boutique in Paris and explore the world of Signature.
              </p>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#000000] hover:bg-[#222222] active:bg-[#333333] text-white button-text px-8 py-4 transition-all duration-300 rounded-[2px] shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>FIND OUR LOCATION</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

          {/* Right Side: Full Height Rose Fragrance Packaging Image */}
          <div className="lg:col-span-6 aspect-[1398/1080] lg:aspect-auto lg:min-h-full relative border-t lg:border-t-0 lg:border-l border-black/10">
            <Image
              src="/images/pdf-extracted-named/power-of-scent-rose-packaging-black.webp"
              alt="Signature perfume bottle on a palette of pigments"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain object-center bg-[#eee]"
            />
          </div>

        </div>
      </section>

      {/* 4. BRAND PILLARS */}
      <BrandPillarsBar />

    </div>
  );
}
