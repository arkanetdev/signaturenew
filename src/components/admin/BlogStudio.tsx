'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleData } from '@/data/blogArticles';
import {
  getStoredArticles,
  deleteStoredArticle,
  addStoredArticle,
  updateStoredArticle,
  PRESET_ARTICLE_CATEGORIES,
  getStoredBlogCategories,
} from '@/lib/blogStorage';
import { ArticleAddEdit } from './ArticleAddEdit';
import { CustomSelect } from './CustomSelect';

interface BlogStudioProps {
  onAddNew?: () => void;
  onEdit?: (article: ArticleData) => void;
  articles?: ArticleData[];
}

export function BlogStudio({ onAddNew, onEdit, articles: controlledArticles }: BlogStudioProps = {}) {
  const [articles, setArticles] = useState<ArticleData[]>(() => controlledArticles || []);
  const [view, setView] = useState<'list' | 'editor'>('list');
  const [editingArticle, setEditingArticle] = useState<ArticleData | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [articleToDelete, setArticleToDelete] = useState<ArticleData | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [blogCategories, setBlogCategories] = useState<string[]>([]);

  useEffect(() => {
    const loadCats = () => {
      setBlogCategories(getStoredBlogCategories().map((c) => c.name));
    };
    loadCats();
    window.addEventListener('sillage_blog_categories_updated', loadCats);
    return () => window.removeEventListener('sillage_blog_categories_updated', loadCats);
  }, []);

  // Load articles from storage on mount & sync on events
  const loadArticles = () => {
    const list = getStoredArticles();
    setArticles(list);
  };

  useEffect(() => {
    if (controlledArticles && controlledArticles.length > 0) {
      setArticles(controlledArticles);
      return;
    }
    loadArticles();
    window.addEventListener('sillage_articles_updated', loadArticles);
    return () => window.removeEventListener('sillage_articles_updated', loadArticles);
  }, [controlledArticles]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleStartAddNew = () => {
    try {
      sessionStorage.removeItem('sillage_admin_article_draft');
    } catch {
      // ignore
    }
    if (onAddNew) {
      onAddNew();
      return;
    }
    setEditingArticle(null);
    setView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartEdit = (article: ArticleData) => {
    if (onEdit) {
      onEdit(article);
      return;
    }
    setEditingArticle(article);
    setView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveArticle = (article: ArticleData) => {
    if (editingArticle) {
      const updated = updateStoredArticle(editingArticle.slug, article);
      setArticles(updated);
      showToast(`Updated "${article.title}" successfully.`);
    } else {
      const updated = addStoredArticle(article);
      setArticles(updated);
      showToast(`Published "${article.title}" to editorial journal.`);
    }
    setEditingArticle(null);
    setView('list');
  };

  const confirmDelete = () => {
    if (articleToDelete) {
      const updated = deleteStoredArticle(articleToDelete.slug);
      setArticles(updated);
      showToast(`Removed "${articleToDelete.title}" from articles.`);
      setArticleToDelete(null);
    }
  };


  // Distinct category list
  const categoryOptions = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    blogCategories.forEach((c) => set.add(c));
    PRESET_ARTICLE_CATEGORIES.forEach((c) => set.add(c));
    return Array.from(set);
  }, [articles, blogCategories]);

  // Filtered articles
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q) ||
        Boolean(a.tags && a.tags.some((t) => t.toLowerCase().includes(q)));

      const matchesCat =
        selectedCategory === 'all' ||
        a.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCat;
    });
  }, [articles, search, selectedCategory]);

  // If in editor view, render ArticleAddEdit
  if (view === 'editor') {
    return (
      <ArticleAddEdit
        key={editingArticle?.slug || 'new-article'}
        initialArticle={editingArticle}
        onSave={handleSaveArticle}
        onCancel={() => {
          setEditingArticle(null);
          setView('list');
        }}
        onAddNew={handleStartAddNew}
      />
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-950 text-white px-5 py-3 rounded-xl shadow-2xl text-xs font-medium tracking-wide flex items-center gap-3 animate-fadeIn border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-neutral-900 font-semibold tracking-tight">
            Editorial &amp; Journal
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Publish fragrance guides, olfactory stories, notes breakdowns, and editorial features.
          </p>
        </div>

        <div className="flex items-center gap-2.5">

          <Link
            href="/blog"
            target="_blank"
            className="px-4 py-2 rounded-xl border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 bg-white shadow-2xs"
          >
            <span>Live Journal</span>
            <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={handleStartAddNew}
            className="px-5 py-2 bg-black hover:bg-neutral-800 text-white text-xs font-medium rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>+ Add Article</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-3 sm:p-4 bg-white border border-neutral-200/80 rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, authors, SEO tags..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-black rounded-xl outline-none transition-all text-neutral-900"
            />
            <svg
              className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Category Filter Dropdown */}
          <CustomSelect
            size="sm"
            value={selectedCategory}
            onChange={(val) => setSelectedCategory(val)}
            className="w-48"
            options={[
              { value: 'all', label: 'All Categories' },
              ...categoryOptions.map((cat) => ({ value: cat, label: cat })),
            ]}
            placeholder="All Categories"
          />
        </div>

        {/* Counter */}
        <div className="flex items-center justify-end shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
          <span className="text-xs text-neutral-400 font-medium">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          </span>
        </div>
      </div>

      {/* Articles Listing */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-12 text-center shadow-xs">
          <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center mb-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-base font-medium text-neutral-900 mb-1">No Articles Found</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-4">
            No articles match your current search query or category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 bg-neutral-900 text-white rounded-xl text-xs font-medium hover:bg-black transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs divide-y divide-neutral-100 overflow-hidden">
          {filtered.map((a) => (
            <div
              key={a.slug}
              className="p-4 sm:px-6 sm:py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
            >
              {/* Column 1: Image & Title & Path */}
              <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-2">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-neutral-100 rounded-xl relative overflow-hidden shrink-0 border border-neutral-200/60 shadow-2xs">
                  <Image
                    src={a.image || a.heroImage || '/roseimage.webp'}
                    alt={a.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-medium text-neutral-900 tracking-tight leading-snug truncate">
                    {a.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 font-mono truncate">
                    /blog/{a.slug}
                  </p>
                </div>
              </div>

              {/* Column 2: Category & SEO Tags Indicator */}
              <div className="sm:w-40 shrink-0">
                <span className="inline-block px-2.5 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-lg">
                  {a.category}
                </span>
                {a.tags && a.tags.length > 0 && (
                  <span
                    className="block text-[11px] text-neutral-400 mt-1 truncate"
                    title={a.tags.join(', ')}
                  >
                    🏷️ {a.tags.length} SEO {a.tags.length === 1 ? 'tag' : 'tags'}
                  </span>
                )}
              </div>

              {/* Column 3: Author & Date */}
              <div className="sm:w-44 shrink-0">
                <span className="text-xs sm:text-sm text-neutral-700 font-normal block truncate">
                  {a.author || "Sillage D'Orient"}
                </span>
                <span className="text-xs text-neutral-400 font-light block mt-0.5">
                  {a.date}
                </span>
              </div>

              {/* Column 4: Read Time */}
              <div className="sm:w-28 shrink-0">
                <span className="text-xs text-neutral-400 font-light">
                  {a.readTime || '5 min read'}
                </span>
              </div>

              {/* Column 5: Actions (Edit, Live Link, Delete) */}
              <div className="flex items-center gap-1.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                <button
                  type="button"
                  onClick={() => handleStartEdit(a)}
                  className="px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Edit
                </button>

                <Link
                  href={`/blog/${a.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-neutral-400 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
                  title="View Live Article"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>

                <button
                  type="button"
                  onClick={() => setArticleToDelete(a)}
                  className="p-1.5 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete Article"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {articleToDelete && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>

            <div>
              <h3 className="text-base font-semibold text-neutral-900 tracking-tight">
                Remove Article?
              </h3>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Are you sure you want to delete <strong>&ldquo;{articleToDelete.title}&rdquo;</strong>? This will remove the article from the public journal.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setArticleToDelete(null)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

