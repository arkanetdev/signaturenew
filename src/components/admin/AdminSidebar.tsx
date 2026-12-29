'use client';

import React from 'react';
import Image from 'next/image';

export type AdminView =
  | 'overview'
  | 'all-products'
  | 'add-product'
  | 'all-blogs'
  | 'add-blog'
  | 'blog'
  | 'careers'
  | 'all-careers'
  | 'add-career';

interface AdminSidebarProps {
  currentView: AdminView;
  onNavigate: (view: AdminView) => void;
  onLogout: () => void;
  productsCount: number;
  articlesCount?: number;
  careersCount?: number;
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({
  currentView,
  onNavigate,
  onLogout,
  productsCount,
  articlesCount = 0,
  careersCount = 0,
  isOpen = false,
  onClose,
}: AdminSidebarProps) {
  const handleNav = (view: AdminView) => {
    onNavigate(view);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile & Tablet Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar Drawer */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-72 lg:w-64 h-full lg:h-screen bg-[#111111] text-white flex flex-col justify-between shrink-0 border-r border-white/5 select-none font-body overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Brand Lockup */}
        <div>
          <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <Image
                src="/images/signature-crest-black.webp"
                alt="Sillage Emblem"
                width={32}
                height={32}
                className="w-8 h-8 object-contain filter invert opacity-90"
              />
              <div className="flex flex-col">
                <span className="font-display text-sm tracking-[0.22em] uppercase text-white font-medium">
                  SILLAGE
                </span>
                <span className="text-[9px] tracking-[0.26em] uppercase text-[#c5a059] font-display font-light">
                  CMS STUDIO
                </span>
              </div>
            </div>

            {/* Mobile / Tablet Close Drawer Button */}
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-2 -mr-2 text-neutral-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              aria-label="Close navigation sidebar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Menu Links */}
          <nav className="p-4 space-y-1.5 text-xs font-display tracking-widest uppercase">
            {/* Dashboard Overview */}
            <button
              type="button"
              onClick={() => handleNav('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-[3px] transition-all cursor-pointer text-left ${
                currentView === 'overview'
                  ? 'bg-white/15 text-white font-medium border-l-2 border-white'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Dashboard</span>
            </button>

            {/* Products Group */}
            <div>
              <button
                type="button"
                onClick={() => handleNav('all-products')}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-[3px] transition-all cursor-pointer text-left ${
                  currentView === 'all-products' || currentView === 'add-product'
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <span>Products</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-neutral-300 font-mono">
                  {productsCount}
                </span>
              </button>

              {/* Sub-menu */}
              <div className="pl-9 pr-2 py-2 space-y-1 text-[11px] text-neutral-400">
                <button
                  type="button"
                  onClick={() => handleNav('all-products')}
                  className={`w-full text-left py-1.5 px-2 rounded-[2px] transition-colors cursor-pointer flex items-center gap-2 ${
                    currentView === 'all-products' ? 'text-white font-medium bg-white/5' : 'hover:text-white'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full ${currentView === 'all-products' ? 'bg-[#c5a059]' : 'bg-neutral-600'}`} />
                  <span>All Products</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('add-product')}
                  className={`w-full text-left py-1.5 px-2 rounded-[2px] transition-colors cursor-pointer flex items-center gap-2 ${
                    currentView === 'add-product' ? 'text-white font-medium bg-white/5' : 'hover:text-white'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full ${currentView === 'add-product' ? 'bg-[#c5a059]' : 'bg-neutral-600'}`} />
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            {/* Blog / Journal Group */}
            <div>
              <button
                type="button"
                onClick={() => handleNav('all-blogs')}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-[3px] transition-all cursor-pointer text-left ${
                  currentView === 'all-blogs' || currentView === 'add-blog' || currentView === 'blog'
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <span>Blog</span>
                </div>
                {typeof articlesCount === 'number' && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-neutral-300 font-mono">
                    {articlesCount}
                  </span>
                )}
              </button>

              {/* Sub-menu */}
              <div className="pl-9 pr-2 py-2 space-y-1 text-[11px] text-neutral-400">
                <button
                  type="button"
                  onClick={() => handleNav('all-blogs')}
                  className={`w-full text-left py-1.5 px-2 rounded-[2px] transition-colors cursor-pointer flex items-center gap-2 ${
                    currentView === 'all-blogs' || currentView === 'blog' ? 'text-white font-medium bg-white/5' : 'hover:text-white'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full ${currentView === 'all-blogs' || currentView === 'blog' ? 'bg-[#c5a059]' : 'bg-neutral-600'}`} />
                  <span>All Blogs</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('add-blog')}
                  className={`w-full text-left py-1.5 px-2 rounded-[2px] transition-colors cursor-pointer flex items-center gap-2 ${
                    currentView === 'add-blog' ? 'text-white font-medium bg-white/5' : 'hover:text-white'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full ${currentView === 'add-blog' ? 'bg-[#c5a059]' : 'bg-neutral-600'}`} />
                  <span>Add Blog</span>
                </button>
              </div>
            </div>

            {/* Careers Group */}
            <div>
              <button
                type="button"
                onClick={() => handleNav('all-careers')}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-[3px] transition-all cursor-pointer text-left ${
                  currentView === 'all-careers' || currentView === 'add-career' || currentView === 'careers'
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Careers</span>
                </div>
                {typeof careersCount === 'number' && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-neutral-300 font-mono">
                    {careersCount}
                  </span>
                )}
              </button>

              {/* Sub-menu */}
              <div className="pl-9 pr-2 py-2 space-y-1 text-[11px] text-neutral-400">
                <button
                  type="button"
                  onClick={() => handleNav('all-careers')}
                  className={`w-full text-left py-1.5 px-2 rounded-[2px] transition-colors cursor-pointer flex items-center gap-2 ${
                    currentView === 'all-careers' || currentView === 'careers' ? 'text-white font-medium bg-white/5' : 'hover:text-white'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full ${currentView === 'all-careers' || currentView === 'careers' ? 'bg-[#c5a059]' : 'bg-neutral-600'}`} />
                  <span>All Openings</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('add-career')}
                  className={`w-full text-left py-1.5 px-2 rounded-[2px] transition-colors cursor-pointer flex items-center gap-2 ${
                    currentView === 'add-career' ? 'text-white font-medium bg-white/5' : 'hover:text-white'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full ${currentView === 'add-career' ? 'bg-[#c5a059]' : 'bg-neutral-600'}`} />
                  <span>Add Opening</span>
                </button>
              </div>
            </div>
          </nav>
        </div>

        <a className="px-6 py-3 text-sm text-white border-t border-white/10" href="/admin?inbox=1">Inbox</a>
        {/* Bottom User Profile Section */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between bg-black/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center font-display text-xs font-semibold">
              AD
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-white font-medium">Studio Admin</span>
              <span className="text-[10px] text-neutral-400">Super Admin</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="text-neutral-400 hover:text-white p-1.5 transition-colors cursor-pointer"
            title="Sign Out"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
}
