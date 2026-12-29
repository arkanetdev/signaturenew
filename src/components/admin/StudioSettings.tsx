'use client';

import React, { useRef, useState } from 'react';
import { Product } from '@/data/products';
import { saveStoredProducts } from '@/lib/productStorage';

interface StudioSettingsProps {
  products: Product[];
  onResetCatalog: () => void;
  onExportJSON: () => void;
  onRefreshProducts: () => void;
  showToast: (msg: string) => void;
}

export function StudioSettings({
  products,
  onResetCatalog,
  onExportJSON,
  onRefreshProducts,
  showToast,
}: StudioSettingsProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed) && parsed.length > 0) {
            saveStoredProducts(parsed);
            onRefreshProducts();
            showToast(`Successfully imported ${parsed.length} fragrances into catalog.`);
          } else {
            alert('Invalid JSON structure. Expected an array of products.');
          }
        } catch {
          alert('Could not parse JSON file. Please check format.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body">
      <div>
        <nav className="flex items-center gap-2 text-xs font-display tracking-widest uppercase text-neutral-400 mb-1.5">
          <span>Studio</span>
          <span>&gt;</span>
          <span className="text-black font-medium">Settings</span>
        </nav>
        <h1 className="font-display text-2xl sm:text-3xl text-black font-normal tracking-wide">
          Studio Configuration
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Catalog backups, storage management, and studio security credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Security / Access Card */}
        <div className="bg-white border border-black/[0.08] rounded-[4px] p-6 shadow-xs space-y-4">
          <h2 className="font-display text-sm tracking-widest uppercase font-semibold text-black border-b border-black/5 pb-3">
            Access Security
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-2 border-b border-black/5">
              <span className="text-neutral-500">Access Mode</span>
              <span className="font-display uppercase tracking-wider text-black font-medium">Credentials Authentication</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-black/5">
              <a href="/admin?inbox=1" target="_blank" className="underline">View enquiries, applications and subscriptions</a>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-neutral-500">Session Status</span>
              <span className="text-emerald-600 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Authenticated
              </span>
            </div>
          </div>
        </div>

        {/* Catalog Data Management */}
        <div className="bg-white border border-black/[0.08] rounded-[4px] p-6 shadow-xs space-y-4">
          <h2 className="font-display text-sm tracking-widest uppercase font-semibold text-black border-b border-black/5 pb-3">
            Catalog Backup &amp; Sync
          </h2>

          <p className="text-xs text-neutral-600 leading-relaxed">
            Your catalog is persisted directly in browser LocalStorage ({products.length} fragrances indexed). You can export backups or restore defaults at any time.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onExportJSON}
              className="px-4 py-2 bg-black text-white text-xs font-display tracking-widest uppercase rounded-[2px] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Export Catalog JSON
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 border border-black/20 text-neutral-800 hover:border-black text-xs font-display tracking-widest uppercase rounded-[2px] transition-colors cursor-pointer"
            >
              Import JSON Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportJSON}
              className="hidden"
            />

            <button
              onClick={onResetCatalog}
              className="px-4 py-2 border border-red-300 text-red-600 hover:bg-red-50 text-xs font-display tracking-widest uppercase rounded-[2px] transition-colors cursor-pointer ml-auto"
            >
              Reset to Factory Seed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
