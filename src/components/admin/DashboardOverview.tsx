'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import { ArticleData } from '@/data/blogArticles';
import { getStoredArticles } from '@/lib/blogStorage';
import { StoredJobPosition, getStoredJobs } from '@/lib/careerStorage';

interface DashboardOverviewProps {
  products: Product[];
  articles?: ArticleData[];
  careers?: StoredJobPosition[];
  onAddNew?: () => void;
  onViewAll?: () => void;
  onEdit?: (product: Product) => void;
  onAddNewProduct?: () => void;
  onViewAllProducts?: () => void;
  onEditProduct?: (product: Product) => void;
  onAddNewArticle?: () => void;
  onViewAllArticles?: () => void;
  onEditArticle?: (article: ArticleData) => void;
  onAddNewCareer?: () => void;
  onViewAllCareers?: () => void;
  onEditCareer?: (job: StoredJobPosition) => void;
  onExportJSON?: () => void;
}

export function DashboardOverview({
  products,
  articles: propArticles,
  careers: propCareers,
  onAddNew,
  onViewAll,
  onEdit,
  onAddNewProduct,
  onViewAllProducts,
  onEditProduct,
  onAddNewArticle,
  onViewAllArticles,
  onEditArticle,
  onAddNewCareer,
  onViewAllCareers,
  onEditCareer,
}: DashboardOverviewProps) {
  const handleAddProduct = onAddNewProduct || onAddNew || (() => {});
  const handleViewAllProducts = onViewAllProducts || onViewAll || (() => {});
  const handleEditProduct = onEditProduct || onEdit || (() => {});

  const [articles, setArticles] = useState<ArticleData[]>(() => propArticles || []);
  const [careers, setCareers] = useState<StoredJobPosition[]>(() => propCareers || []);

  useEffect(() => {
    if (propArticles && propArticles.length > 0) {
      setArticles(propArticles);
    } else {
      setArticles(getStoredArticles());
    }
  }, [propArticles]);

  useEffect(() => {
    if (propCareers && propCareers.length > 0) {
      setCareers(propCareers);
    } else {
      setCareers(getStoredJobs());
    }
  }, [propCareers]);

  const recentProducts = useMemo(() => products.slice(0, 4), [products]);
  const recentArticles = useMemo(() => articles.slice(0, 4), [articles]);
  const recentCareers = useMemo(() => careers.slice(0, 4), [careers]);

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body max-w-6xl mx-auto">
      {/* 1. REFINED TOP HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1 border-b border-black/[0.06] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl text-neutral-900 font-medium tracking-tight">
            Studio Overview
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Signature by Sillage d&apos;Orient &bull; Fragrance Management Suite
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2 rounded-xl border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 bg-white shadow-2xs"
          >
            <span>Live Boutique</span>
            <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
      </div>

      {/* 2. THREE MINIMAL METRIC CARDS (Exact match to screenshot) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {/* Card 1: Total Fragrances */}
        <div
          onClick={handleViewAllProducts}
          className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-xs hover:border-neutral-300 transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.6}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-neutral-900 block leading-tight">
              {products.length}
            </span>
            <span className="text-xs text-neutral-500 font-medium">Total Fragrances</span>
          </div>
        </div>

        {/* Card 2: Editorial Articles */}
        <div
          onClick={onViewAllArticles}
          className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-xs hover:border-neutral-300 transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.6}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-neutral-900 block leading-tight">
              {articles.length}
            </span>
            <span className="text-xs text-neutral-500 font-medium">Editorial Articles</span>
          </div>
        </div>

        {/* Card 3: Career Openings */}
        <div
          onClick={onViewAllCareers}
          className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-xs hover:border-neutral-300 transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.6}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-neutral-900 block leading-tight">
              {careers.length}
            </span>
            <span className="text-xs text-neutral-500 font-medium">Career Openings</span>
          </div>
        </div>
      </div>

      {/* 3. SECTION 1: ALL PRODUCTS / FRAGRANCES (MODEL CARD WITHOUT COLOR DOT/HEX) */}
      <section className="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm sm:text-base font-semibold text-neutral-900 tracking-tight uppercase font-display">
              Fragrances
            </h2>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
              {products.length} Products
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddProduct}
              className="px-3.5 py-1.5 border border-neutral-200 text-xs font-display tracking-wider uppercase rounded-lg text-neutral-700 hover:text-black hover:border-black transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add</span>
            </button>

            <button
              type="button"
              onClick={handleViewAllProducts}
              className="px-4 py-1.5 bg-black text-white text-xs font-display tracking-wider uppercase font-medium rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>All Products</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>

        {/* Product Items matching Model Card (Clean - Color Swatch Removed as requested) */}
        <div className="divide-y divide-neutral-100">
          {recentProducts.map((p) => (
            <div
              key={p.slug}
              className="py-3.5 flex items-center justify-between hover:bg-neutral-50/60 px-2.5 rounded-lg transition-colors gap-4"
            >
              {/* Column 1: Image Inside */}
              <div className="w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-200/80 overflow-hidden relative shrink-0 flex items-center justify-center p-1">
                <Image
                  src={p.image || '/images/products/diamond-og-bottle.webp'}
                  alt={p.name}
                  fill
                  className="object-contain p-0.5"
                />
              </div>

              {/* Column 2: Title & Tagline */}
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="text-sm sm:text-base font-medium text-neutral-900 tracking-tight leading-snug truncate font-display">
                  {p.name}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5 italic truncate font-light">
                  &ldquo;{p.tagline}&rdquo;
                </p>
              </div>

              {/* Column 3: Category */}
              <div className="w-36 sm:w-44 shrink-0">
                <span className="text-xs sm:text-sm text-neutral-700 font-normal truncate block">
                  {p.category || 'Gemstones Collection'}
                </span>
              </div>

              {/* Column 4: Action Button */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEditProduct(p)}
                  className="px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SECTION 2: ALL BLOGS / EDITORIAL */}
      <section className="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm sm:text-base font-semibold text-neutral-900 tracking-tight uppercase font-display">
              Blog &amp; Journal
            </h2>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
              {articles.length} Articles
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onAddNewArticle && (
              <button
                type="button"
                onClick={onAddNewArticle}
                className="px-3.5 py-1.5 border border-neutral-200 text-xs font-display tracking-wider uppercase rounded-lg text-neutral-700 hover:text-black hover:border-black transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Write</span>
              </button>
            )}

            {onViewAllArticles && (
              <button
                type="button"
                onClick={onViewAllArticles}
                className="px-4 py-1.5 bg-black text-white text-xs font-display tracking-wider uppercase font-medium rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>All Blogs</span>
                <span>&rarr;</span>
              </button>
            )}
          </div>
        </div>

        {/* Blog Items matching Model Card */}
        {recentArticles.length === 0 ? (
          <p className="text-xs text-neutral-400 italic py-2">No articles published yet.</p>
        ) : (
          <div className="divide-y divide-neutral-100">
            {recentArticles.map((art) => (
              <div
                key={art.slug}
                className="py-3.5 flex items-center justify-between hover:bg-neutral-50/60 px-2.5 rounded-lg transition-colors gap-4"
              >
                {/* Column 1: Image Inside */}
                <div className="w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-200/80 overflow-hidden relative shrink-0">
                  {art.image || art.heroImage ? (
                    <Image
                      src={art.image || art.heroImage}
                      alt={art.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Column 2: Title & Date */}
                <div className="flex-1 min-w-0 pr-2">
                  <h3 className="text-sm sm:text-base font-medium text-neutral-900 tracking-tight leading-snug truncate">
                    {art.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5 flex items-center gap-1 font-light">
                    <svg className="w-3.5 h-3.5 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{art.date}</span>
                    <span>&bull;</span>
                    <span>{art.readTime}</span>
                  </p>
                </div>

                {/* Column 3: Category */}
                <div className="w-36 sm:w-44 shrink-0">
                  <span className="text-xs sm:text-sm text-neutral-700 font-normal truncate block">
                    {art.category}
                  </span>
                </div>

                {/* Column 4: Action Button */}
                <div className="flex items-center gap-2 shrink-0">
                  {onEditArticle && (
                    <button
                      type="button"
                      onClick={() => onEditArticle(art)}
                      className="px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. SECTION 3: ALL CAREERS */}
      <section className="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm sm:text-base font-semibold text-neutral-900 tracking-tight uppercase font-display">
              Careers &amp; Openings
            </h2>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
              {careers.length} Positions
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onAddNewCareer && (
              <button
                type="button"
                onClick={onAddNewCareer}
                className="px-3.5 py-1.5 border border-neutral-200 text-xs font-display tracking-wider uppercase rounded-lg text-neutral-700 hover:text-black hover:border-black transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Add</span>
              </button>
            )}

            {onViewAllCareers && (
              <button
                type="button"
                onClick={onViewAllCareers}
                className="px-4 py-1.5 bg-black text-white text-xs font-display tracking-wider uppercase font-medium rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>All Careers</span>
                <span>&rarr;</span>
              </button>
            )}
          </div>
        </div>

        {/* Careers Items matching Model Card without image and fully responsive */}
        {recentCareers.length === 0 ? (
          <p className="text-xs text-neutral-400 italic py-2">No job positions open yet.</p>
        ) : (
          <div className="divide-y divide-neutral-100">
            {recentCareers.map((job) => (
              <div
                key={job.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:bg-neutral-50/60 px-2.5 rounded-lg transition-colors"
              >
                {/* Column 1: Contract Type (matching CareerStudio) */}
                <div className="sm:w-24 shrink-0">
                  <span className="text-xs text-neutral-500 font-light px-2 py-0.5 sm:px-0 sm:py-0 bg-neutral-100 sm:bg-transparent rounded sm:rounded-none inline-block sm:block">
                    {job.type || 'Full time'}
                  </span>
                </div>

                {/* Column 2: Title & Location (Main Column) */}
                <div className="flex-1 min-w-0 pr-2">
                  <h3 className="text-sm sm:text-base font-medium text-neutral-900 tracking-tight leading-snug truncate">
                    {job.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 flex items-center gap-1 font-light">
                    <svg className="w-3.5 h-3.5 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{job.location}</span>
                  </p>
                </div>

                {/* Column 3: Department */}
                <div className="sm:w-36 md:w-44 shrink-0">
                  <span className="text-xs sm:text-sm text-neutral-700 font-normal truncate block">
                    {job.department}
                  </span>
                </div>

                {/* Column 4: Role Scope (Responsibilities & Profile) */}
                <div className="hidden md:block w-44 lg:w-48 shrink-0">
                  <span className="text-xs text-neutral-400 font-light truncate block">
                    {job.responsibilities?.length || 5} Responsibilities &bull; {job.requirements?.length || 5} Profile
                  </span>
                </div>

                {/* Column 5: Action Button */}
                <div className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                  {onEditCareer && (
                    <button
                      type="button"
                      onClick={() => onEditCareer(job)}
                      className="px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
