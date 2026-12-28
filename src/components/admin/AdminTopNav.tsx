'use client';

import React from 'react';
import { AdminView } from './AdminSidebar';

interface AdminTopNavProps {
  currentView: AdminView;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onLogout: () => void;
  onToggleSidebar?: () => void;
}

export function AdminTopNav({ currentView, onLogout, onToggleSidebar }: AdminTopNavProps) {
  const getBreadcrumb = () => {
    switch (currentView) {
      case 'overview':
        return { section: 'Dashboard', page: 'Performance Overview' };
      case 'all-products':
        return { section: 'Catalog', page: 'All Fragrances' };
      case 'add-product':
        return { section: 'Catalog', page: 'Product Editor' };
      case 'all-blogs':
      case 'blog':
        return { section: 'Editorial', page: 'All Blogs' };
      case 'add-blog':
        return { section: 'Editorial', page: 'Article Editor' };
      case 'all-careers':
      case 'careers':
        return { section: 'Organization', page: 'All Openings' };
      case 'add-career':
        return { section: 'Organization', page: 'Position Editor' };
      default:
        return { section: 'Studio', page: 'Dashboard' };
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header className="h-16 bg-[#ffffff] border-b border-black/[0.08] px-4 sm:px-6 lg:px-10 flex items-center justify-between shrink-0 font-body select-none">
      {/* Left: Mobile/Tablet Hamburger Toggle + Clean Studio Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="lg:hidden p-2 -ml-2 rounded-lg text-neutral-700 hover:text-black hover:bg-neutral-100 transition-colors cursor-pointer flex items-center justify-center"
          aria-label="Open navigation sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-display tracking-[0.16em] uppercase text-neutral-400">
          <span className="text-neutral-500 font-medium hidden xs:inline">Studio</span>
          <span className="text-black/25 font-light hidden xs:inline">&rsaquo;</span>
          <span className="text-neutral-500">{breadcrumb.section}</span>
          <span className="text-black/25 font-light">&rsaquo;</span>
          <span className="text-black font-semibold truncate max-w-[130px] sm:max-w-none">{breadcrumb.page}</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* User Profile Pill */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-display text-[11px] font-medium shadow-xs">
            AD
          </div>
          <span className="text-xs font-display tracking-wider text-black font-medium hidden sm:inline">
            Admin
          </span>
        </div>
      </div>
    </header>
  );
}
