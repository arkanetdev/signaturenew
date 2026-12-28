'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { setUserAuthenticated } from '@/lib/productStorage';

interface AdminLoginProps {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [shake, setShake] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password,remember})});
    if (res.ok) {
      setError(false);
      setUserAuthenticated(true, remember);
      onSuccess();
    } else {
      setError(true);
      setErrorMessage((await res.json()).message);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white flex flex-col justify-between items-center px-4 py-8 relative overflow-hidden font-body selection:bg-[#c5a059] selection:text-black">
      {/* Background Decorative Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#c5a059]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-white/[0.03] rounded-full blur-[90px] pointer-events-none" />

      {/* Top Bar: Return to Website */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between z-10">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.24em] text-neutral-400 hover:text-white transition-colors flex items-center gap-2 font-display"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Return to Boutique</span>
        </Link>

        <div className="text-[10px] tracking-[0.28em] uppercase text-[#c5a059] font-display border border-[#c5a059]/30 px-3 py-1 rounded-[1px] bg-[#c5a059]/5">
          Restricted Access
        </div>
      </header>

      {/* Center Card: Login Form */}
      <main className="w-full max-w-md my-auto z-10">
        <div
          className={`bg-[#141414] border border-white/10 rounded-[4px] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md transition-transform duration-200 ${
            shake ? 'translate-x-[-10px] animate-pulse border-red-500/50' : ''
          }`}
        >
          {/* Brand Emblem & Header */}
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="w-14 h-14 relative mb-4 flex items-center justify-center p-2 rounded-full border border-[#c5a059]/30 bg-[#c5a059]/5">
              <Image
                src="/images/logo.png"
                alt="Signature Sillage d'Orient"
                width={40}
                height={40}
                className="w-8 h-8 object-contain filter drop-shadow-md"
                priority
              />
            </div>

            <h1 className="font-display text-2xl sm:text-[26px] tracking-[0.16em] uppercase font-light text-white mb-1.5">
              CMS Studio
            </h1>
            <p className="text-xs tracking-[0.22em] uppercase text-neutral-400 font-display">
              Signature by Sillage d&apos;Orient
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-[11px] uppercase tracking-[0.22em] text-neutral-400 font-display mb-2"
              >
                Studio Username
              </label>

              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(false);
                }}
                placeholder="Enter studio username"
                autoFocus
                required
                autoComplete="username"
                className={`w-full bg-[#1b1b1b] border ${
                  error
                    ? 'border-red-500 text-red-300'
                    : 'border-white/15 focus:border-[#c5a059]'
                } px-4 py-3 text-sm text-white placeholder:text-neutral-600 rounded-[2px] transition-colors outline-none tracking-wider`}
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] uppercase tracking-[0.22em] text-neutral-400 font-display mb-2"
              >
                Studio Passcode
              </label>

              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder="Enter passcode"
                  required
                  autoComplete="current-password"
                  className={`w-full bg-[#1b1b1b] border ${
                    error
                      ? 'border-red-500 text-red-300'
                      : 'border-white/15 focus:border-[#c5a059]'
                  } px-4 py-3 pr-12 text-sm text-white placeholder:text-neutral-600 rounded-[2px] transition-colors outline-none tracking-widest`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors p-1"
                  aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {error && (
                <p className="mt-2 text-xs text-red-400 tracking-wider flex items-center gap-1.5 animate-fadeIn">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errorMessage || 'Invalid credentials. Please try again.'}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-400">
              <label className="flex items-center gap-2 cursor-pointer hover:text-neutral-300">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded bg-[#1b1b1b] border-white/20 text-[#c5a059] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <span className="tracking-wide">Keep me signed in</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-[#c5a059] hover:bg-[#d8b46e] text-black font-display text-xs tracking-[0.26em] uppercase font-medium rounded-[2px] transition-all duration-300 shadow-[0_4px_20px_rgba(197,160,89,0.25)] hover:shadow-[0_4px_25px_rgba(197,160,89,0.45)] cursor-pointer"
            >
              Enter CMS Studio
            </button>
          </form>
        </div>
      </main>

      {/* Footer Note */}
      <footer className="w-full text-center text-neutral-500 text-[11px] tracking-wider py-4 z-10">
        &copy; {new Date().getFullYear()} Signature by Sillage d&apos;Orient &bull; All Rights Reserved
      </footer>
    </div>
  );
}
