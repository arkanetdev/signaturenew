'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/data/products';
import {
  syncCategoriesWithServer, syncProductsWithServer,
  isUserAuthenticated,
  setUserAuthenticated,
  getStoredProducts,
  addStoredProduct,
  updateStoredProduct,
  deleteStoredProduct,
  resetStoredProducts,
  exportProductsAsJSON,
} from '@/lib/productStorage';
import { AdminLogin } from './AdminLogin';
import { AdminSidebar, AdminView } from './AdminSidebar';
import { AdminTopNav } from './AdminTopNav';
import { DashboardOverview } from './DashboardOverview';
import { ProductList } from './ProductList';
import { ProductAddEdit } from './ProductAddEdit';
import { BlogStudio } from './BlogStudio';
import { ArticleAddEdit } from './ArticleAddEdit';
import { CareerStudio } from './CareerStudio';
import { JobAddEdit } from './JobAddEdit';
import { ArticleData } from '@/data/blogArticles';
import {
  getStoredArticles,
  addStoredArticle,
  updateStoredArticle,
} from '@/lib/blogStorage';
import {
  StoredJobPosition,
  getStoredJobs,
  addStoredJob,
  updateStoredJob,
  deleteStoredJob,
} from '@/lib/careerStorage';

export function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [articles, setArticles] = useState<ArticleData[]>([]);
  const [careers, setCareers] = useState<StoredJobPosition[]>([]);
  const [currentView, setCurrentView] = useState<AdminView>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingArticle, setEditingArticle] = useState<ArticleData | null>(null);
  const [editingJob, setEditingJob] = useState<StoredJobPosition | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Stack of previous views visited in this admin session to guarantee accurate back-navigation
  const viewHistoryRef = React.useRef<{ view: AdminView; slug?: string | null }[]>([]);

  // Centralized navigation handler supporting both browser history push and in-page back
  const navigateTo = (view: AdminView, slug: string | null = null, pushHistory = true) => {
    if (typeof window === 'undefined') return;

    if (pushHistory) {
      const currentSlug = editingProduct?.slug || editingArticle?.slug || editingJob?.id || null;
      // Don't push duplicates of identical view & slug
      if (currentView !== view || currentSlug !== slug) {
        viewHistoryRef.current.push({ view: currentView, slug: currentSlug });
      }
    }

    try {
      sessionStorage.setItem('sillage_admin_view', view);
      if (slug) {
        sessionStorage.setItem('sillage_admin_editing_slug', slug);
      } else {
        sessionStorage.removeItem('sillage_admin_editing_slug');
      }

      const url = new URL(window.location.href);
      url.searchParams.set('view', view);
      if (slug) {
        url.searchParams.set('slug', slug);
      } else {
        url.searchParams.delete('slug');
      }

      const stateObj = { sillageAdmin: true, view, slug };
      if (pushHistory) {
        window.history.pushState(stateObj, '', url.toString());
      } else {
        window.history.replaceState(stateObj, '', url.toString());
      }
    } catch {
      // ignore storage errors
    }

    // Update view state and active editing targets
    setCurrentView(view);

    if (view === 'add-product') {
      if (slug) {
        const found = getStoredProducts().find((p) => p.slug === slug);
        setEditingProduct(found || null);
      } else {
        setEditingProduct(null);
      }
      setEditingArticle(null);
      setEditingJob(null);
    } else if (view === 'add-blog') {
      if (slug) {
        const found = getStoredArticles().find((a) => a.slug === slug);
        setEditingArticle(found || null);
      } else {
        setEditingArticle(null);
      }
      setEditingProduct(null);
      setEditingJob(null);
    } else if (view === 'add-career') {
      if (slug) {
        const found = getStoredJobs().find((j) => j.id === slug);
        setEditingJob(found || null);
      } else {
        setEditingJob(null);
      }
      setEditingProduct(null);
      setEditingArticle(null);
    } else {
      setEditingProduct(null);
      setEditingArticle(null);
      setEditingJob(null);
    }
  };

  // Dedicated back-navigation handler: returns to previous view (Dashboard or list) without leaving Admin
  const handleNavigateBack = () => {
    if (viewHistoryRef.current.length > 0) {
      const prev = viewHistoryRef.current.pop()!;
      navigateTo(prev.view, prev.slug || null, false);
      // Also sync browser history backward by 1 if possible
      try {
        if (window.history.state?.sillageAdmin) {
          // If already aligned, replace state to match prev
          const url = new URL(window.location.href);
          url.searchParams.set('view', prev.view);
          if (prev.slug) url.searchParams.set('slug', prev.slug);
          else url.searchParams.delete('slug');
          window.history.replaceState({ sillageAdmin: true, view: prev.view, slug: prev.slug }, '', url.toString());
        }
      } catch {
        // ignore
      }
    } else {
      // Logical parent fallback when no history in stack
      if (currentView === 'add-product') {
        navigateTo('all-products', null, false);
      } else if (currentView === 'add-blog') {
        navigateTo('all-blogs', null, false);
      } else if (currentView === 'add-career') {
        navigateTo('all-careers', null, false);
      } else {
        navigateTo('overview', null, false);
      }
    }
  };

  useEffect(() => {
    if (authenticated) {
      Promise.all([syncCategoriesWithServer(), syncProductsWithServer()])
        .then(() => setProducts(getStoredProducts()))
        .catch(console.error);
    }
  }, [authenticated]);

  // Initialize auth & products with real-time sync, history state tagging, and popstate handling
  useEffect(() => {
    const auth = isUserAuthenticated();
    fetch("/api/session").then(r=>r.json()).then(d=>setAuthenticated(d.authenticated));
    
    if (auth) {
      const allProds = getStoredProducts();
      setProducts(allProds);
      const allArts = getStoredArticles();
      setArticles(allArts);
      const allJobs = getStoredJobs();
      setCareers(allJobs);

      // Restore active view & editing product/article/job when refreshed
      if (typeof window !== 'undefined') {
        try {
          const params = new URLSearchParams(window.location.search);
          const urlView = params.get('view') as AdminView | null;
          const urlSlug = params.get('slug');

          const savedView = (sessionStorage.getItem('sillage_admin_view') || urlView || 'overview') as AdminView;
          const targetView: AdminView = urlView || savedView;
          const targetSlug = urlSlug || sessionStorage.getItem('sillage_admin_editing_slug');

          setCurrentView(targetView);

          if (targetView === 'add-product' && targetSlug) {
            const found = allProds.find((p) => p.slug === targetSlug);
            setEditingProduct(found || null);
          } else if (targetView === 'add-product') {
            setEditingProduct(null);
          } else if (targetView === 'add-blog' && targetSlug) {
            const found = allArts.find((a) => a.slug === targetSlug);
            setEditingArticle(found || null);
          } else if (targetView === 'add-blog') {
            setEditingArticle(null);
          } else if (targetView === 'add-career' && targetSlug) {
            const found = allJobs.find((j) => j.id === targetSlug);
            setEditingJob(found || null);
          } else if (targetView === 'add-career') {
            setEditingJob(null);
          }

          // Mark initial history state so browser Back button navigates inside Admin
          const initUrl = new URL(window.location.href);
          initUrl.searchParams.set('view', targetView);
          if (targetSlug) initUrl.searchParams.set('slug', targetSlug);
          else initUrl.searchParams.delete('slug');
          window.history.replaceState(
            { sillageAdmin: true, view: targetView, slug: targetSlug },
            '',
            initUrl.toString()
          );
        } catch {
          // ignore
        }
      }
    }

    // Listen to browser Back / Forward buttons and keep views in sync
    const handlePopState = (e: PopStateEvent) => {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      const urlView = (params.get('view') as AdminView) || 'overview';
      const urlSlug = params.get('slug');

      // Pop internal stack tracking
      if (viewHistoryRef.current.length > 0) {
        viewHistoryRef.current.pop();
      }

      setCurrentView(urlView);

      const allProds = getStoredProducts();
      const allArts = getStoredArticles();
      const allJobs = getStoredJobs();

      if (urlView === 'add-product') {
        if (urlSlug) {
          const found = allProds.find((p) => p.slug === urlSlug);
          setEditingProduct(found || null);
        } else {
          setEditingProduct(null);
        }
        setEditingArticle(null);
        setEditingJob(null);
      } else if (urlView === 'add-blog') {
        if (urlSlug) {
          const found = allArts.find((a) => a.slug === urlSlug);
          setEditingArticle(found || null);
        } else {
          setEditingArticle(null);
        }
        setEditingProduct(null);
        setEditingJob(null);
      } else if (urlView === 'add-career') {
        if (urlSlug) {
          const found = allJobs.find((j) => j.id === urlSlug);
          setEditingJob(found || null);
        } else {
          setEditingJob(null);
        }
        setEditingProduct(null);
        setEditingArticle(null);
      } else {
        setEditingProduct(null);
        setEditingArticle(null);
        setEditingJob(null);
      }

      try {
        sessionStorage.setItem('sillage_admin_view', urlView);
        if (urlSlug) sessionStorage.setItem('sillage_admin_editing_slug', urlSlug);
        else sessionStorage.removeItem('sillage_admin_editing_slug');
      } catch {
        // ignore
      }
    };

    window.addEventListener('popstate', handlePopState);

    const handleUpdate = () => {
      setProducts(getStoredProducts());
    };
    const handleArticlesUpdate = () => {
      setArticles(getStoredArticles());
    };
    const handleCareersUpdate = () => {
      setCareers(getStoredJobs());
    };
    window.addEventListener('sillage_products_updated', handleUpdate);
    window.addEventListener('sillage_articles_updated', handleArticlesUpdate);
    window.addEventListener('sillage_careers_updated', handleCareersUpdate);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('sillage_products_updated', handleUpdate);
      window.removeEventListener('sillage_articles_updated', handleArticlesUpdate);
      window.removeEventListener('sillage_careers_updated', handleCareersUpdate);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleLogout = () => {
    void fetch("/api/session",{method:"DELETE"});
    setUserAuthenticated(false);
    setAuthenticated(false);
  };

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      const updated = updateStoredProduct(editingProduct.slug, product);
      setProducts(updated);
      showToast(`Updated "${product.name}" successfully.`);
    } else {
      const updated = addStoredProduct(product);
      setProducts(updated);
      showToast(`Added "${product.name}" to catalog.`);
    }
    navigateTo('all-products', null, false);
  };

  const handleStartEdit = (product: Product) => {
    navigateTo('add-product', product.slug, true);
  };

  const handleStartAddNew = () => {
    navigateTo('add-product', null, true);
  };

  const handleDuplicate = (prod: Product) => {
    const duplicate: Product = {
      ...prod,
      name: `${prod.name} (Copy)`,
      slug: `${prod.slug}-copy`,
    };
    const updated = addStoredProduct(duplicate);
    setProducts(updated);
    showToast(`Duplicated "${prod.name}" successfully.`);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      const updated = deleteStoredProduct(productToDelete.slug);
      setProducts(updated);
      showToast(`Removed "${productToDelete.name}" from catalog.`);
      setProductToDelete(null);
    }
  };

  const handleToggleStatus = (product: Product) => {
    const currentStatus = product.status || 'Active';
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    const updated = updateStoredProduct(product.slug, { status: newStatus });
    setProducts(updated);
    showToast(`"${product.name}" marked as ${newStatus}.`);
  };

  const handleResetCatalog = () => {
    if (window.confirm('Reset all catalog data back to default factory settings? Any custom uploaded fragrances will be removed.')) {
      const reset = resetStoredProducts();
      setProducts(reset);
      showToast('Catalog restored to default seed products.');
    }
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
    navigateTo('all-blogs', null, false);
  };

  const handleStartEditArticle = (article: ArticleData) => {
    navigateTo('add-blog', article.slug, true);
  };

  const handleStartAddNewArticle = () => {
    navigateTo('add-blog', null, true);
  };

  const handleSaveJob = (job: StoredJobPosition) => {
    if (editingJob) {
      const updated = updateStoredJob(editingJob.id, job);
      setCareers(updated);
      showToast(`Updated position "${job.title}".`);
    } else {
      const updated = addStoredJob(job);
      setCareers(updated);
      showToast(`Created opening "${job.title}".`);
    }
    navigateTo('all-careers', null, false);
  };

  const handleStartEditJob = (job: StoredJobPosition) => {
    navigateTo('add-career', job.id, true);
  };

  const handleStartAddNewJob = () => {
    navigateTo('add-career', null, true);
  };

  // Loading state
  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-white" />
      </div>
    );
  }

  // Not authenticated: render luxury password gate
  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={() => {
          setAuthenticated(true);
          setProducts(getStoredProducts());
        }}
      />
    );
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-[#f8f7f5] text-[#000000] flex flex-row font-body selection:bg-black selection:text-white">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#000000] text-white px-5 py-3 rounded-[3px] shadow-2xl text-xs font-display tracking-widest uppercase flex items-center gap-3 border border-white/20 animate-fadeIn">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. LEFT SIDEBAR (Desktop permanent, Mobile/Tablet drawer with hamburger toggle) */}
      <AdminSidebar
        currentView={currentView}
        onNavigate={(view) => {
          navigateTo(view, null, true);
          setSidebarOpen(false);
        }}
        onLogout={handleLogout}
        productsCount={products.length}
        articlesCount={articles.length}
        careersCount={careers.length}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* 2. MAIN CONTENT CANVAS */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header Bar with Clean Breadcrumb & Mobile Hamburger */}
        <AdminTopNav
          currentView={currentView}
          onLogout={handleLogout}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />

        {/* Scrollable Page Canvas */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-6 lg:p-8">
          <div className="w-full max-w-[1600px] mx-auto">
            {/* View: Add or Edit Product (Matching Reference Image) */}
            {currentView === 'add-product' && (
              <ProductAddEdit
                key={editingProduct?.slug || 'new'}
                initialProduct={editingProduct}
                onSave={handleSaveProduct}
                onAddNew={handleStartAddNew}
                onCancel={handleNavigateBack}
              />
            )}

            {/* View: All Products Catalog Table */}
            {currentView === 'all-products' && (
              <ProductList
                products={products}
                onAddNew={handleStartAddNew}
                onEdit={handleStartEdit}
                onDuplicate={handleDuplicate}
                onDelete={(p) => setProductToDelete(p)}
                onToggleStatus={handleToggleStatus}
                onExportJSON={exportProductsAsJSON}
                onResetCatalog={handleResetCatalog}
                searchQuery={searchQuery}
                initialCategory={categoryFilter}
              />
            )}

            {/* View: Overview / Dashboard */}
            {currentView === 'overview' && (
              <DashboardOverview
                products={products}
                articles={articles}
                careers={careers}
                onAddNewProduct={handleStartAddNew}
                onViewAllProducts={() => {
                  navigateTo('all-products', null, true);
                }}
                onEditProduct={handleStartEdit}
                onAddNewArticle={handleStartAddNewArticle}
                onViewAllArticles={() => {
                  navigateTo('all-blogs', null, true);
                }}
                onEditArticle={handleStartEditArticle}
                onAddNewCareer={handleStartAddNewJob}
                onViewAllCareers={() => {
                  navigateTo('all-careers', null, true);
                }}
                onEditCareer={handleStartEditJob}
                onExportJSON={exportProductsAsJSON}
                onAddNew={handleStartAddNew}
                onViewAll={() => {
                  navigateTo('all-products', null, true);
                }}
                onEdit={handleStartEdit}
              />
            )}

            {/* View: Add or Edit Blog Article */}
            {currentView === 'add-blog' && (
              <ArticleAddEdit
                key={editingArticle?.slug || 'new-article'}
                initialArticle={editingArticle}
                onSave={handleSaveArticle}
                onAddNew={handleStartAddNewArticle}
                onCancel={handleNavigateBack}
              />
            )}

            {/* View: All Blog Articles List */}
            {(currentView === 'all-blogs' || currentView === 'blog') && (
              <BlogStudio
                articles={articles}
                onAddNew={handleStartAddNewArticle}
                onEdit={handleStartEditArticle}
              />
            )}

            {/* View: Add or Edit Career Opening */}
            {currentView === 'add-career' && (
              <JobAddEdit
                key={editingJob?.id || 'new-job'}
                initialJob={editingJob}
                onSave={handleSaveJob}
                onAddNew={handleStartAddNewJob}
                onCancel={handleNavigateBack}
              />
            )}

            {/* View: Careers Studio */}
            {(currentView === 'all-careers' || currentView === 'careers') && (
              <CareerStudio
                onAddNew={handleStartAddNewJob}
                onEdit={handleStartEditJob}
              />
            )}
          </div>
        </main>
      </div>

      {/* 3. DELETE CONFIRMATION MODAL */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[4px] p-6 max-w-md w-full shadow-2xl border border-black/10 text-center animate-fadeIn font-body">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 mx-auto flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>

            <h3 className="font-display text-lg uppercase tracking-wider text-black mb-1.5">
              Delete Fragrance
            </h3>
            <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
              Are you sure you want to remove <strong>&ldquo;{productToDelete.name}&rdquo;</strong> from your boutique catalog? This action will remove it from active storage.
            </p>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="px-5 py-2.5 border border-black/15 text-neutral-700 hover:border-black font-display text-xs tracking-widest uppercase rounded-[2px] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-white font-display text-xs tracking-widest uppercase rounded-[2px] transition-colors cursor-pointer shadow-sm"
              >
                Delete Fragrance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
