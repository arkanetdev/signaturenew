'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ArticleData, getArticleContentHtml, ALL_ARTICLES_DATA } from '@/data/blogArticles';
import {
  PRESET_ARTICLE_CATEGORIES,
  PRESET_BLOG_TAGS,
  BlogCategoryItem,
  getStoredBlogCategories,
  addStoredBlogCategory,
  deleteStoredBlogCategory,
  getStoredArticles,
} from '@/lib/blogStorage';
import { RichTextEditor } from './RichTextEditor';
import { CustomSelect } from './CustomSelect';
import { BrandPillarsBar } from '../BrandPillarsBar';

interface ArticleAddEditProps {
  initialArticle?: ArticleData | null;
  onSave: (article: ArticleData) => void;
  onCancel: () => void;
  onAddNew?: () => void;
}

function parseSectionsFromHtml(html: string): { number: string; heading: string; body: string }[] {
  if (typeof window === 'undefined' || !html) return [];
  try {
    const div = document.createElement('div');
    div.innerHTML = html;
    const h2s = div.querySelectorAll('h2');
    if (h2s.length === 0) {
      const text = div.textContent?.trim() || '';
      return [{ number: '01', heading: 'Editorial Narrative', body: text.slice(0, 300) }];
    }
    const sections: { number: string; heading: string; body: string }[] = [];
    h2s.forEach((h2, idx) => {
      let bodyText = '';
      let next = h2.nextElementSibling;
      while (next && next.tagName !== 'H2') {
        if (next.tagName === 'P') {
          bodyText += (bodyText ? ' ' : '') + (next.textContent || '');
        }
        next = next.nextElementSibling;
      }
      sections.push({
        number: String(idx + 1).padStart(2, '0'),
        heading: h2.textContent || `Section ${idx + 1}`,
        body: bodyText.trim() || 'Editorial insights.',
      });
    });
    return sections;
  } catch {
    return [];
  }
}

export function ArticleAddEdit({
  initialArticle,
  onSave,
  onCancel,
  onAddNew,
}: ArticleAddEditProps) {
  const isEditing = Boolean(initialArticle);

  const defaultDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const initialContentHtml = useMemo(() => {
    if (initialArticle) {
      return getArticleContentHtml(initialArticle);
    }
    return `<h2>Pristine Natural Botanical Extracts</h2>
<p>At Sillage d’Orient, every flacon is a homage to the earth’s most precious botanicals, rare resins, and sacred essences gathered across continents.</p>

<h3>What You'll Learn:</h3>
<ul>
  <li><strong>Why Botanical Origins Matter:</strong> Understand the distinct richness and depth that pure natural extracts bring compared to synthetic substitutes.</li>
  <li><strong>Mastering the Extraction Ritual:</strong> Learn how steam distillation, cold expression, and enfleurage preserve delicate floral oils.</li>
  <li><strong>Sourcing Ethics & Sustainability:</strong> Discover how responsible harvesting protects ancient ecosystems while securing rare perfumery harvests.</li>
</ul>

<h2>Artisanal Extraction Techniques</h2>
<p>From wild Assam Oud harvested deep in Asian forests to cold-pressed Calabrian Bergamot and hand-picked Bulgarian Rose petals, natural raw ingredients impart living depth.</p>

<h2>French Parfumerie Mastery</h2>
<p>Our master perfumers in Grasse and Paris balance these precious raw materials with centuries of French artisanal expertise.</p>`;
  }, [initialArticle]);

  const [formData, setFormData] = useState<ArticleData>(() => {
    if (initialArticle) {
      const seed = ALL_ARTICLES_DATA[initialArticle.slug];
      const resolvedTags = initialArticle.tags || seed?.tags || [];
      return {
        ...initialArticle,
        tags: resolvedTags,
        conclusion: initialArticle.conclusion ?? '',
        contentHtml: initialArticle.contentHtml || initialContentHtml,
      };
    }
    // Check if there is an unsaved new article draft in sessionStorage
    if (typeof window !== 'undefined') {
      try {
        const savedDraft = sessionStorage.getItem('sillage_admin_article_draft');
        if (savedDraft) {
          const parsed = JSON.parse(savedDraft);
          if (parsed && typeof parsed === 'object') {
            // Ensure no legacy/stale default tags leak into new articles
            const rawDraftTags: string[] = Array.isArray(parsed.tags) ? parsed.tags : [];
            const isOldDefaultTags =
              rawDraftTags.length === 4 &&
              rawDraftTags.includes('Precious Gemstone Fragrances') &&
              rawDraftTags.includes('French Haute Parfumerie');
            const cleanTags = isOldDefaultTags ? [] : rawDraftTags;

            return {
              slug: parsed.slug || '',
              title: parsed.title || '',
              category: parsed.category || 'The Signature Collection',
              author: parsed.author || "Sillage D'Orient",
              date: parsed.date || defaultDate,
              readTime: parsed.readTime || '5 min read',
              excerpt: parsed.excerpt || '',
              quote: parsed.quote || '',
              tags: cleanTags,
              image: parsed.image || '',
              heroImage: parsed.heroImage || '',
              contentHtml: parsed.contentHtml || initialContentHtml,
              conclusion: parsed.conclusion || '',
              sections: parsed.sections || [],
              whatYouWillLearn: parsed.whatYouWillLearn || [],
            };
          }
        }
      } catch {
        // ignore
      }
    }
    return {
      slug: '',
      title: '',
      category: 'The Signature Collection',
      author: "Sillage D'Orient",
      date: defaultDate,
      readTime: '5 min read',
      excerpt: '',
      quote: '',
      tags: [],
      image: '',
      heroImage: '',
      contentHtml: initialContentHtml,
      conclusion: '',
      sections: [],
      whatYouWillLearn: [],
    };
  });

  const [isUploading, setIsUploading] = useState(false);

  // Sync when initialArticle prop changes or reset when starting fresh article
  useEffect(() => {
    if (initialArticle) {
      const seed = ALL_ARTICLES_DATA[initialArticle.slug];
      const resolvedTags = initialArticle.tags || seed?.tags || [];
      setFormData({
        ...initialArticle,
        tags: resolvedTags,
        conclusion: initialArticle.conclusion ?? '',
        contentHtml: initialArticle.contentHtml || getArticleContentHtml(initialArticle),
      });
    } else {
      // Clean slate for new article: ZERO default tags selected
      try {
        sessionStorage.removeItem('sillage_admin_article_draft');
      } catch {
        // ignore
      }
      setFormData({
        slug: '',
        title: '',
        category: 'The Signature Collection',
        author: "Sillage D'Orient",
        date: defaultDate,
        readTime: '5 min read',
        excerpt: '',
        quote: '',
        tags: [],
        image: '',
        heroImage: '',
        contentHtml: initialContentHtml,
        conclusion: '',
        sections: [],
        whatYouWillLearn: [],
      });
    }
  }, [initialArticle, defaultDate, initialContentHtml]);

  const [newTagInput, setNewTagInput] = useState('');

  // Selected tags are always prioritized and placed at the FIRST position
  const displayedPresetTags = useMemo(() => {
    const currentTags = formData.tags || [];
    const currentLower = new Set(currentTags.map((t) => t.toLowerCase()));

    // 1. Any selected tag appears first
    const selectedList = currentTags;

    // 2. Remaining presets follow
    const unselectedPresets = PRESET_BLOG_TAGS.filter(
      (p) => !currentLower.has(p.toLowerCase())
    );

    return [...selectedList, ...unselectedPresets];
  }, [formData.tags]);

  const handleAddTag = (tagToAdd?: string) => {
    const raw = typeof tagToAdd === 'string' ? tagToAdd : newTagInput;
    const trimmed = raw.trim().replace(/^#/, '');
    if (!trimmed) return;
    const currentTags = formData.tags || [];
    if (!currentTags.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...(prev.tags || []), trimmed],
      }));
    }
    setNewTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: (prev.tags || []).filter((t) => t !== tagToRemove),
    }));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Auto-persist new article draft so reloading never loses progress
  useEffect(() => {
    if (!isEditing && typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('sillage_admin_article_draft', JSON.stringify(formData));
      } catch {
        // ignore
      }
    }
  }, [formData, isEditing]);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showNoChangesModal, setShowNoChangesModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const previewNextArticles = useMemo(() => {
    const list = getStoredArticles();
    const source = list.length > 0 ? list : Object.values(ALL_ARTICLES_DATA);
    return source.filter((a) => a.slug !== formData.slug).slice(0, 3);
  }, [formData.slug]);

  // Category management state
  const [availableCategories, setAvailableCategories] = useState<BlogCategoryItem[]>([]);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  useEffect(() => {
    const loadCats = () => setAvailableCategories(getStoredBlogCategories());
    loadCats();
    window.addEventListener('sillage_blog_categories_updated', loadCats);
    return () => window.removeEventListener('sillage_blog_categories_updated', loadCats);
  }, []);

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const updated = addStoredBlogCategory(newCatName.trim());
    setAvailableCategories(updated);
    setFormData((prev) => ({ ...prev, category: newCatName.trim() }));
    setNewCatName('');
  };

  const handleDeleteCategory = (catId: string, catName: string) => {
    if (window.confirm(`Are you sure you want to remove the category "${catName}"?`)) {
      const updated = deleteStoredBlogCategory(catId);
      setAvailableCategories(updated);
      if (formData.category === catName) {
        const fallback = updated.length > 0 ? updated[0].name : 'Fragrance Guide';
        setFormData((prev) => ({ ...prev, category: fallback }));
      }
    }
  };

  // Auto-generate slug when title changes (only if adding new)
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!isEditing) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      setFormData((prev) => ({ ...prev, title: val, slug: generatedSlug }));
    } else {
      setFormData((prev) => ({ ...prev, title: val }));
    }
  };

  // Custom File Upload
  const uploadArticleImage = async (file: File) => {
    setIsUploading(true);
    try {
      const data = new FormData();
      data.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: data,
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success && result.url) {
          setFormData((prev) => ({
            ...prev,
            image: result.url,
            heroImage: result.url,
          }));
          setIsUploading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Server upload failed, falling back to local data URL:', err);
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setFormData((prev) => ({
        ...prev,
        image: dataUrl,
        heroImage: dataUrl,
      }));
      setIsUploading(false);
    };
    reader.onerror = () => {
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadArticleImage(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadArticleImage(file);
    }
  };

  // Change Detection
  const hasChanges = useMemo(() => {
    if (!initialArticle) return true;

    const basicChanged =
      formData.title.trim() !== (initialArticle.title || '').trim() ||
      formData.slug.trim() !== (initialArticle.slug || '').trim() ||
      formData.category.trim() !== (initialArticle.category || '').trim() ||
      formData.author.trim() !== (initialArticle.author || '').trim() ||
      formData.date.trim() !== (initialArticle.date || '').trim() ||
      formData.readTime.trim() !== (initialArticle.readTime || '').trim() ||
      formData.excerpt.trim() !== (initialArticle.excerpt || '').trim() ||
      formData.quote.trim() !== (initialArticle.quote || '').trim() ||
      (formData.conclusion || '').trim() !== (initialArticle.conclusion || '').trim() ||
      formData.image !== (initialArticle.image || '') ||
      formData.heroImage !== (initialArticle.heroImage || '');

    if (basicChanged) return true;

    const initialTags = initialArticle.tags || [];
    const currentTags = formData.tags || [];
    const tagsChanged =
      initialTags.length !== currentTags.length ||
      currentTags.some((t, i) => t !== initialTags[i]);

    if (tagsChanged) return true;

    const contentChanged =
      (formData.contentHtml || '').trim() !== (initialArticle.contentHtml || initialContentHtml).trim();

    return contentChanged;
  }, [formData, initialArticle, initialContentHtml]);

  // Diff summary
  const diffList = useMemo(() => {
    if (!initialArticle) return [];
    const diffs: string[] = [];

    if (formData.title.trim() !== (initialArticle.title || '').trim()) {
      diffs.push(`Title: "${formData.title}"`);
    }
    if (formData.slug.trim() !== (initialArticle.slug || '').trim()) {
      diffs.push(`Slug: /blog/${formData.slug}`);
    }
    if (formData.category.trim() !== (initialArticle.category || '').trim()) {
      diffs.push(`Category: ${formData.category}`);
    }
    const initialTags = initialArticle.tags || [];
    const currentTags = formData.tags || [];
    const tagsChanged =
      initialTags.length !== currentTags.length ||
      currentTags.some((t, i) => t !== initialTags[i]);
    if (tagsChanged) {
      diffs.push(`SEO Tags updated (${currentTags.length} active keywords)`);
    }
    if (formData.excerpt.trim() !== (initialArticle.excerpt || '').trim()) {
      diffs.push('Hook Excerpt updated');
    }
    if (formData.quote.trim() !== (initialArticle.quote || '').trim()) {
      diffs.push('Signature Pull Quote updated');
    }
    if (
      (formData.contentHtml || '').trim() !== (initialArticle.contentHtml || initialContentHtml).trim()
    ) {
      diffs.push('Article Body Content (Rich Text updated)');
    }
    if (formData.image !== initialArticle.image) {
      diffs.push('Thumbnail Image updated');
    }
    if (formData.heroImage !== initialArticle.heroImage) {
      diffs.push('Hero Banner Image updated');
    }
    if ((formData.conclusion || '').trim() !== (initialArticle.conclusion || '').trim()) {
      diffs.push('Editorial Conclusion updated');
    }

    return diffs;
  }, [formData, initialArticle, initialContentHtml]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.slug.trim()) {
      alert('Please provide both an Article Title and a URL Slug.');
      return;
    }

    if (isEditing && !hasChanges) {
      setShowNoChangesModal(true);
      return;
    }

    setShowConfirmModal(true);
  };

  const confirmAndSave = () => {
    setShowConfirmModal(false);
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('sillage_admin_article_draft');
      } catch {
        // ignore
      }
    }
    const parsed = parseSectionsFromHtml(formData.contentHtml || '');
    const finalArticle: ArticleData = {
      ...formData,
      sections: parsed.length > 0 ? parsed : formData.sections,
    };
    onSave(finalArticle);
  };

  const handleCancelAction = () => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('sillage_admin_article_draft');
      } catch {
        // ignore
      }
    }
    onCancel();
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body">
      {/* 1. TOP HEADER & CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0 shadow-xs">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.7}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl text-neutral-900 font-medium tracking-tight">
              {isEditing ? `Edit: ${formData.title || 'Article'}` : 'Write New Article'}
            </h1>
            <p className="text-xs text-neutral-400 mt-0.5">
              {isEditing
                ? 'Update fragrance stories, master perfumer notes, and editorial guides'
                : 'Publish a new fragrance guide, behind-the-craft story, or insight'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          {isEditing && onAddNew && (
            <button
              type="button"
              onClick={onAddNew}
              className="px-4 py-2 rounded-full border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer bg-white"
            >
              + New Article
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowPreviewModal(true)}
            className="px-4 py-2 rounded-full border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 bg-white"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>Live Preview</span>
          </button>

          <button
            type="button"
            onClick={handleCancelAction}
            className="px-4 py-2 rounded-full border border-neutral-200 hover:bg-neutral-100 text-neutral-700 text-xs font-medium transition-colors cursor-pointer bg-white"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-medium transition-all shadow-xs cursor-pointer flex items-center gap-2"
          >
            <span>{isEditing ? 'Save Changes' : 'Publish Article'}</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 2. MAIN FORM LAYOUT */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* TOP ROW: CLASSIFICATION (Left) + UPLOAD IMG (Right, Non-sticky) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* LEFT 2 COLS: ARTICLE CLASSIFICATION & METADATA */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-5 h-full">
              <h2 className="text-base font-medium text-neutral-900 tracking-tight border-b border-black/[0.05] pb-3">
                Article Classification
              </h2>

              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-2">
                  Article Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={handleTitleChange}
                  placeholder="e.g. Pristine Natural Botanical Extracts"
                  className="w-full px-4 py-2.5 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-sm outline-none transition-all font-medium text-neutral-900"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-2">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center px-4 py-2.5 bg-neutral-100/75 focus-within:bg-white border border-transparent focus-within:border-neutral-300 rounded-xl transition-all">
                  <span className="text-neutral-400 text-xs font-mono select-none">/blog/</span>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.trim().toLowerCase() })}
                    placeholder="pristine-natural-botanical-extracts"
                    className="w-full bg-transparent text-xs font-mono text-neutral-800 outline-none pl-1"
                  />
                </div>
              </div>

              {/* Category & Author & Read Time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center justify-between h-[20px] mb-2">
                    <label className="text-xs font-medium text-neutral-700">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setNewCatName('');
                        setShowCategoryModal(true);
                      }}
                      className="text-[11px] text-neutral-500 hover:text-black font-medium underline cursor-pointer"
                    >
                      Manage
                    </button>
                  </div>
                  <CustomSelect
                    value={formData.category}
                    onChange={(val) => setFormData({ ...formData, category: val })}
                    options={
                      availableCategories.length > 0
                        ? availableCategories.map((cat) => ({ value: cat.name, label: cat.name }))
                        : PRESET_ARTICLE_CATEGORIES.map((cat) => ({ value: cat, label: cat }))
                    }
                    placeholder="Select Category..."
                  />
                </div>

                <div>
                  <div className="flex items-center h-[20px] mb-2">
                    <label className="text-xs font-medium text-neutral-700">
                      Author
                    </label>
                  </div>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Sillage D'Orient"
                    className="w-full px-4 py-2.5 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none transition-all"
                  />
                </div>

                <div>
                  <div className="flex items-center h-[20px] mb-2">
                    <label className="text-xs font-medium text-neutral-700">
                      Read Time
                    </label>
                  </div>
                  <input
                    type="text"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    placeholder="5 min read"
                    className="w-full px-4 py-2.5 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 1 COL: UPLOAD IMG (Non-sticky, sits beside Classification) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-4 h-full flex flex-col">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-neutral-900 tracking-tight">
                  Upload Img
                </h2>
                <span className="text-[11px] font-medium text-neutral-400">
                  Article Cover
                </span>
              </div>

              {/* Main Large Image Container */}
              <div className="relative rounded-2xl bg-[#f4f4f5] border border-neutral-200/50 flex-1 min-h-[260px] flex items-center justify-center p-4 overflow-hidden group">
                {formData.image || formData.heroImage ? (
                  <div className="w-full h-full relative flex items-center justify-center">
                    <img
                      src={formData.heroImage || formData.image}
                      alt="Article Cover"
                      className="max-h-full max-w-full object-cover rounded-xl drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
                    />
                    {/* Top-left Category Badge */}
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-neutral-900/80 backdrop-blur-xs text-[10px] uppercase font-mono tracking-wider text-white font-medium">
                      {formData.category || 'Article'}
                    </span>
                    {/* Top-right Actions */}
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      <label
                        className="p-1.5 bg-white/90 hover:bg-white text-neutral-700 hover:text-black rounded-lg shadow-2xs cursor-pointer transition-colors"
                        title="Change image"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                          />
                        </svg>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isUploading}
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, image: '', heroImage: '' })}
                        className="p-1.5 bg-white/90 hover:bg-white text-neutral-400 hover:text-red-500 rounded-lg shadow-2xs transition-colors cursor-pointer"
                        title="Remove image"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                    {/* Re-upload loading overlay */}
                    {isUploading && (
                      <div className="absolute inset-0 bg-white/85 backdrop-blur-xs flex flex-col items-center justify-center z-20 rounded-xl transition-opacity">
                        <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin mb-2" />
                        <span className="text-xs font-semibold text-neutral-800">Uploading new image...</span>
                        <span className="text-[11px] text-neutral-500 mt-0.5">Please wait</span>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Empty Upload Zone */
                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className="w-full h-full border-2 border-dashed border-neutral-300 hover:border-neutral-500 rounded-xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-colors relative"
                  >
                    {isUploading ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin mb-2.5" />
                        <span className="text-xs font-semibold text-neutral-800 block">
                          Uploading image...
                        </span>
                        <span className="text-[11px] text-neutral-400 mt-0.5 block">
                          Processing &amp; optimizing asset
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-neutral-200/60 flex items-center justify-center text-neutral-600 mb-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold text-neutral-800 block">
                          Upload Article Cover
                        </span>
                        <span className="text-[11px] text-neutral-400 mt-1 block">
                          Click to browse gallery/files or drag &amp; drop
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploading}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* SEO & SEARCH ENGINE TAGS CARD (Invisible on public reading layout) */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-black/[0.05] pb-3">
            <h2 className="text-base font-medium text-neutral-900 tracking-tight">
              SEO Keywords &amp; Search Tags
            </h2>
            <div className="text-xs text-neutral-500 font-medium shrink-0 bg-neutral-100/80 px-3 py-1 rounded-lg">
              {(formData.tags || []).length} {(formData.tags || []).length === 1 ? 'tag' : 'tags'} active
            </div>
          </div>

          {/* Active Tags Pills */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-neutral-700">
              Active Article Tags
            </label>
            {(formData.tags || []).length === 0 ? (
              <p className="text-xs text-neutral-400 italic py-1">
                No SEO tags assigned yet. Add custom keywords or select from suggested perfume tags below.
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(formData.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-xs font-medium shadow-2xs group"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-neutral-400 hover:text-white rounded-full p-0.5 hover:bg-neutral-800 transition-colors cursor-pointer"
                      title={`Remove tag "${tag}"`}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Add Custom Tag Bar */}
          <div className="pt-2">
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">
              Add Custom Keyword / Tag
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="e.g. Signature Sapphire, The Power of Scent, Signature Jade (press Enter to add)..."
                  className="w-full px-4 py-2.5 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                />
              </div>
              <button
                type="button"
                onClick={() => handleAddTag()}
                disabled={!newTagInput.trim()}
                className="px-4 py-2.5 bg-neutral-900 hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium rounded-xl transition-all cursor-pointer shrink-0 flex items-center gap-1.5 shadow-2xs"
              >
                <span>+ Add Tag</span>
              </button>
            </div>
          </div>

          {/* Curated Suggestions */}
          <div className="pt-3 border-t border-black/[0.04] space-y-2">
            <span className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
              Official Sillage d&apos;Orient Signature Tags (Click to toggle)
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {displayedPresetTags.map((preset) => {
                const isSelected = (formData.tags || []).some(
                  (t) => t.toLowerCase() === preset.toLowerCase()
                );
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        handleRemoveTag(preset);
                      } else {
                        handleAddTag(preset);
                      }
                    }}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-neutral-900 text-white border-neutral-900 font-medium shadow-2xs'
                        : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border-neutral-200/80 hover:border-neutral-300 font-normal'
                    }`}
                  >
                    {isSelected && (
                      <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                    <span>{preset}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: FULL-WIDTH RICH TEXT CONTENT WYSIWYG EDITOR */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-black/[0.05] pb-3">
            <h2 className="text-base font-medium text-neutral-900 tracking-tight">
              Article Content
            </h2>
            <span className="text-[11px] text-neutral-400">
              Rich Text &amp; Media Canvas
            </span>
          </div>
          <RichTextEditor
            initialValue={formData.contentHtml}
            value={formData.contentHtml}
            onChange={(html) => setFormData((prev) => ({ ...prev, contentHtml: html }))}
            placeholder="Type your content here"
            minHeight="480px"
          />
        </div>

        {/* CARD: CONCLUSION */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-4">
          <h2 className="text-base font-medium text-neutral-900 tracking-tight border-b border-black/[0.05] pb-3">
            Conclusion
          </h2>

          <textarea
            rows={4}
            value={formData.conclusion || ''}
            onChange={(e) => setFormData({ ...formData, conclusion: e.target.value })}
            placeholder="Enter conclusion..."
            className="w-full p-4 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none resize-none leading-relaxed transition-all"
          />
        </div>
      </form>

      {/* 3. ORIGINAL ("OG") BLOG FULLSCREEN PREVIEW */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-white w-full h-full overflow-hidden flex flex-col animate-fadeIn font-body">
          {/* Simple Floating Close Icon */}
          <button
            type="button"
            onClick={() => setShowPreviewModal(false)}
            className="fixed top-5 right-6 sm:top-7 sm:right-10 z-50 w-10 h-10 rounded-full bg-white/90 hover:bg-black text-neutral-600 hover:text-white border border-black/10 shadow-md backdrop-blur-md flex items-center justify-center transition-all cursor-pointer group"
            title="Close Preview"
            aria-label="Close Preview"
          >
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Fullscreen Scrollable OG Blog Article Section */}
          <div className="flex-1 overflow-y-auto w-full luxury-scrollbar bg-white">
            <div className="min-h-full bg-[#ffffff] text-[#000000] font-body">
              {/* ARTICLE WRAPPER (Exact 1400px - 1580px max-width container matching BlogArticleDetailContent) */}
              <div className="w-full max-w-[1400px] min-[1600px]:max-w-[1580px] mx-auto px-6 sm:px-8 md:px-[40px]">
                
                {/* 1. HEADER SECTION (2-Column: Title Left, Date & Category Right) */}
                <header className="pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-12 text-left">
                  {/* Breadcrumb Navigation */}
                  <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase font-body text-[#888888] tracking-widest font-light mb-6 sm:mb-8 pr-14">
                    <span>HOME</span>
                    <span className="text-black/20">/</span>
                    <span>BLOG</span>
                    <span className="text-black/20">/</span>
                    <span className="text-black font-medium truncate max-w-[240px] sm:max-w-md">
                      {formData.title || 'Untitled Article'}
                    </span>
                  </nav>

                  {/* Header Lockup: Title Left, Category Far Right */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-10">
                    {/* Title (Left Side) */}
                    <div className="max-w-3xl lg:max-w-4xl min-[1600px]:max-w-5xl">
                      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[48px] min-[1600px]:text-[52px] font-normal text-[#000000] leading-[1.14] tracking-tight">
                        {formData.title || 'Untitled Article'}
                      </h1>
                    </div>

                    {/* Category (Far Right Edge) */}
                    <div className="shrink-0 text-left md:text-right pt-1 md:pt-2">
                      <span className="font-display text-xs sm:text-[13px] uppercase tracking-[0.24em] text-[#888888] font-medium block mb-1.5">
                        CATEGORY
                      </span>
                      <span className="font-display text-base sm:text-lg md:text-[19px] text-[#000000] font-normal block leading-tight">
                        {formData.category || 'Fragrance Guide'}
                      </span>
                    </div>
                  </div>
                </header>

                {/* 2. FULL-WIDTH HERO IMAGE BANNER (Exact OG Blog Aspect Ratio & Styling, NO dark gradient) */}
                <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[2/1] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#f5f5f5] mb-12 sm:mb-16 shadow-[0_4px_25px_rgba(0,0,0,0.04)]">
                  {formData.heroImage || formData.image ? (
                    <img
                      src={formData.heroImage || formData.image}
                      alt={formData.title || 'Article Banner'}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 gap-2">
                      <svg className="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs">No cover image uploaded</span>
                    </div>
                  )}
                </div>

                {/* 3. MAIN ARTICLE LAYOUT (Sticky Social Sidebar Left + Article Content Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 border-b border-black/10">
                  
                  {/* LEFT: Sticky Share Sidebar */}
                  <aside className="lg:col-span-1 hidden lg:flex flex-col items-center sticky top-20 space-y-3.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#888888] font-medium block text-center">
                      SHARE
                    </span>
                    <div className="flex flex-col gap-2.5">
                      <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-[#555555] cursor-default">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-[#555555] cursor-default">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.82 0-1.611.233-2.029.624-.419.39-.516 1.077-.516 2.062v1.294h4.425l-.579 3.667h-3.846v7.98c5.441-1.22 9.5-6.07 9.5-11.858C23.187 5.253 18.064.13 11.691.13 5.318.13.195 5.253.195 11.833c0 5.788 4.059 10.638 9.506 11.858z" />
                        </svg>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-[#555555] cursor-default">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      </div>
                    </div>
                  </aside>

                  {/* RIGHT: Article Reading Body */}
                  <article className="lg:col-span-11 max-w-3xl text-left">
                    {formData.excerpt && (
                      <p className="body-text text-base sm:text-[17px] text-[#444444] leading-[1.8] font-light mb-8 italic border-l-2 border-black pl-4">
                        {formData.excerpt}
                      </p>
                    )}

                    {/* Rich Article HTML Content */}
                    <div
                      className="article-rich-content text-left"
                      dangerouslySetInnerHTML={{ __html: formData.contentHtml || '' }}
                    />

                    {/* Mobile Share Bar */}
                    <div className="flex lg:hidden items-center justify-between py-4 border-y border-black/10 my-6">
                      <span className="text-xs uppercase tracking-widest text-[#777777] font-medium">
                        SHARE ARTICLE
                      </span>
                      <span className="text-xs text-neutral-400 font-light">Twitter &bull; Facebook &bull; Copy Link</span>
                    </div>

                    {/* Conclusion Box (Exact OG Blog Layout) */}
                    {Boolean(formData.conclusion?.trim()) && (
                      <div className="bg-[#f8f9fa] rounded-[14px] p-6 sm:p-8 mt-12 border border-black/5 text-left">
                        <h3 className="font-display text-xl sm:text-2xl text-[#000000] font-normal mb-3">
                          Conclusion
                        </h3>
                        <p className="body-text text-sm sm:text-[15px] text-[#555555] leading-relaxed font-light mb-6">
                          {formData.conclusion}
                        </p>
                        
                        {/* Author Row inside Conclusion Box */}
                        <div className="flex items-center gap-3 pt-4 border-t border-black/10">
                          <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center font-display text-sm font-normal shrink-0">
                            {(formData.author || 'SI').slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="block text-xs sm:text-[13px] font-medium text-[#111111]">
                              {formData.author || "Sillage D'Orient"}
                            </span>
                            <span className="block text-[11px] text-[#777777] font-light">
                              Haute Parfumerie Paris &bull; {formData.readTime || '5 min read'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                </div>

                {/* 4. READ OUR NEXT ARTICLES (Exact OG 3-Column Grid) */}
                <section className="mt-16 sm:mt-20 pt-10 text-left">
                  <div className="flex items-center justify-between pb-4 mb-8 border-b border-black/10">
                    <h2 className="heading-section uppercase text-[#000000] text-xl sm:text-2xl font-normal tracking-wide">
                      READ OUR NEXT ARTICLES
                    </h2>
                    <span className="text-xs uppercase font-body tracking-widest text-[#000000]">
                      VIEW ALL &rarr;
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
                    {previewNextArticles.map((nextArt) => (
                      <article
                        key={nextArt.slug}
                        className="group flex flex-col justify-between text-left"
                      >
                        <div className="relative w-full aspect-[16/11] bg-[#f5f5f5] rounded-[8px] overflow-hidden mb-3.5 block">
                          <img
                            src={nextArt.image || nextArt.heroImage || '/roseimage.webp'}
                            alt={nextArt.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <span className="text-[11.5px] text-[#888888] font-light mb-1.5 block">
                          {nextArt.date}
                        </span>

                        <h3 className="font-display text-[15px] sm:text-[16px] text-[#000000] font-normal leading-[1.4] mb-3 line-clamp-2">
                          {nextArt.title}
                        </h3>

                        <div className="mt-auto pt-1">
                          <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#475569]">
                            <span>Read Article</span>
                            <span>&rarr;</span>
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

              </div>

              {/* 5. BRAND TRUST STRIP */}
              <div className="mt-20">
                <BrandPillarsBar bgColor="bg-[#f6f5f3]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. "NO CHANGES DETECTED" MODAL */}
      {showNoChangesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4 animate-scaleUp">
            <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-500 mx-auto flex items-center justify-center shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-neutral-900 tracking-tight">
                No Changes Detected
              </h3>
              <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                No modifications were made to <strong>&ldquo;{formData.title}&rdquo;</strong>. The article is already up to date.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowNoChangesModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 text-xs font-medium transition-colors cursor-pointer"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNoChangesModal(false);
                  handleCancelAction();
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-medium transition-all shadow-xs cursor-pointer"
              >
                Back to Journal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. CONFIRMATION MODAL ("Apply these changes?") */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4 animate-scaleUp">
            <div className="w-12 h-12 rounded-full bg-[#fbf5ed] text-[#b8864a] mx-auto flex items-center justify-center shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-neutral-900 tracking-tight">
                {isEditing ? 'Apply These Changes?' : 'Publish This Article?'}
              </h3>
              <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                {isEditing ? (
                  <>
                    Do you want to apply the updates to <strong>&ldquo;{formData.title}&rdquo;</strong> in your journal?
                  </>
                ) : (
                  <>
                    Do you want to publish <strong>&ldquo;{formData.title}&rdquo;</strong> to your live blog?
                  </>
                )}
              </p>

              {diffList.length > 0 && (
                <div className="mt-3 p-2.5 bg-neutral-50 rounded-lg text-left text-[11px] text-neutral-600 max-h-32 overflow-y-auto space-y-1">
                  <span className="font-semibold text-neutral-800 block mb-0.5">Modified fields:</span>
                  {diffList.map((d, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b8864a] shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmAndSave}
                className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-medium transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>{isEditing ? 'Apply Changes' : 'Confirm & Publish'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sleek Minimalist Category Modal */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl border border-black/10 font-body flex flex-col p-5 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                  Categories
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-medium">
                  {availableCategories.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowCategoryModal(false);
                  setNewCatName('');
                }}
                className="w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black flex items-center justify-center transition-colors cursor-pointer text-base leading-none"
                title="Close"
              >
                &times;
              </button>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={handleCreateCategory} className="flex items-center gap-2">
              <input
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="New category name..."
                className="flex-1 px-3.5 py-2 bg-neutral-100 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!newCatName.trim()}
                className="px-4 py-2 bg-black hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                + Add
              </button>
            </form>

            {/* List of categories */}
            <div className="max-h-64 overflow-y-auto divide-y divide-neutral-100 pr-1 luxury-scrollbar">
              {availableCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between py-2.5 px-2 hover:bg-neutral-50 rounded-lg transition-colors group"
                >
                  <span className="text-xs sm:text-sm font-medium text-neutral-800 truncate pr-2">
                    {cat.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id, cat.name)}
                    className="text-neutral-300 group-hover:text-neutral-400 hover:!text-rose-600 p-1 transition-colors cursor-pointer"
                    title={`Delete ${cat.name}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
