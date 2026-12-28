'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface RichTextEditorProps {
  initialValue?: string;
  value?: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: string;
}

interface SelectedMediaInfo {
  type: 'video' | 'table' | 'image' | 'element';
  element: HTMLElement;
  label: string;
}

export function RichTextEditor({
  initialValue = '',
  value,
  onChange,
  placeholder = 'Type your content here',
  minHeight = '360px',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTag, setActiveTag] = useState<string>('p');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSourceMode, setIsSourceMode] = useState<boolean>(false);
  const [sourceHtml, setSourceHtml] = useState<string>(value ?? initialValue);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [showStatsModal, setShowStatsModal] = useState<boolean>(false);
  const [showQuickInsertMenu, setShowQuickInsertMenu] = useState<boolean>(false);
  const [showBlocksMenu, setShowBlocksMenu] = useState<boolean>(false);
  const [selectedFormat, setSelectedFormat] = useState<string>('p');

  // Interactive Click & Remove State
  const [selectedMedia, setSelectedMedia] = useState<SelectedMediaInfo | null>(null);
  const [overlayPos, setOverlayPos] = useState<{ top: number; right: number } | null>(null);

  // Sync initial content once
  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML && (value || initialValue)) {
      editorRef.current.innerHTML = value || initialValue;
    }
  }, [value, initialValue]);

  // Track cursor position & active HTML tag
  const updateActiveTag = useCallback(() => {
    if (typeof window === 'undefined') return;
    const selection = window.getSelection();
    if (!selection || !selection.anchorNode) return;

    let node: Node | null = selection.anchorNode;
    if (node.nodeType === Node.TEXT_NODE) {
      node = node.parentNode;
    }

    const tags: string[] = [];
    while (node && node !== editorRef.current && node !== document.body) {
      if (node.nodeName) {
        tags.unshift(node.nodeName.toLowerCase());
      }
      node = node.parentNode;
    }

    const currentPath = tags.length > 0 ? tags.join(' > ') : 'p';
    setActiveTag(currentPath);

    const primaryTag = tags[tags.length - 1] || 'p';
    if (['h1', 'h2', 'h3', 'h4', 'blockquote', 'pre', 'p'].includes(primaryTag)) {
      setSelectedFormat(primaryTag);
    } else {
      setSelectedFormat('p');
    }
  }, []);

  // Highlight selection helper
  // Highlight selection helper - no black outline or border
  const highlightElement = (el: HTMLElement) => {
    clearHighlight();
    el.classList.add('sillage-editor-selected');
  };

  const clearHighlight = () => {
    if (!editorRef.current) return;
    const previouslySelected = editorRef.current.querySelectorAll('.sillage-editor-selected');
    previouslySelected.forEach((node) => {
      const el = node as HTMLElement;
      el.classList.remove('sillage-editor-selected');
    });
  };

  // Content change handler
  const handleContentChange = () => {
    if (editorRef.current) {
      const clone = editorRef.current.cloneNode(true) as HTMLElement;
      const selected = clone.querySelectorAll('.sillage-editor-selected');
      selected.forEach((node) => {
        const el = node as HTMLElement;
        el.classList.remove('sillage-editor-selected');
        el.style.outline = '';
        el.style.outlineOffset = '';
        el.style.borderRadius = '';
      });
      const html = clone.innerHTML;
      setSourceHtml(html);
      onChange(html);
    }
  };

  // Execute formatting commands
  const execCmd = (cmd: string, val: string | undefined = undefined) => {
    if (isSourceMode) return;
    if (editorRef.current) {
      editorRef.current.focus();
    }
    try {
      document.execCommand(cmd, false, val);
    } catch (err) {
      console.warn('execCommand failed:', err);
    }
    handleContentChange();
    updateActiveTag();
  };

  // Format block (Paragraph, Heading 1, 2, 3, etc.)
  const handleFormatBlock = (tag: string) => {
    setSelectedFormat(tag);
    if (tag === 'p') {
      execCmd('formatBlock', '<p>');
    } else if (tag.startsWith('h')) {
      execCmd('formatBlock', `<${tag}>`);
    } else if (tag === 'blockquote') {
      execCmd('formatBlock', '<blockquote>');
    }
  };

  // Handle source mode toggle
  const toggleSourceMode = () => {
    if (!isSourceMode) {
      if (editorRef.current) {
        setSourceHtml(editorRef.current.innerHTML);
      }
      setIsSourceMode(true);
      clearHighlight();
      setSelectedMedia(null);
      setOverlayPos(null);
    } else {
      setIsSourceMode(false);
      setTimeout(() => {
        if (editorRef.current) {
          editorRef.current.innerHTML = sourceHtml;
          onChange(sourceHtml);
        }
      }, 50);
    }
  };

  const handleSourceChange = (newHtml: string) => {
    setSourceHtml(newHtml);
    onChange(newHtml);
  };

  // Link Insertion
  const handleInsertLink = () => {
    const url = window.prompt('Enter link URL (e.g. https://... or /collection/onyx):', 'https://');
    if (url) {
      execCmd('createLink', url);
    }
  };

  // Open native file picker to upload image from PC
  const handleInsertImage = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  // Handle local device image selection and insert directly into editor
  const handleDeviceUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const altText = file.name.replace(/\.[^/.]+$/, '');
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
          const htmlSnippet = `<figure class="my-6 block text-center max-w-2xl mx-auto"><img src="${result.url}" alt="${altText}" class="w-full max-h-[480px] object-cover rounded-lg shadow-sm border border-black/5 mx-auto" /></figure><p><br></p>`;
          insertCustomHtml(htmlSnippet);
          return;
        }
      }
    } catch (err) {
      console.warn('Server upload failed, falling back to local data URL:', err);
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        const htmlSnippet = `<figure class="my-6 block text-center max-w-2xl mx-auto"><img src="${dataUrl}" alt="${altText}" class="w-full max-h-[480px] object-cover rounded-lg shadow-sm border border-black/5 mx-auto" /></figure><p><br></p>`;
        insertCustomHtml(htmlSnippet);
      }
    };
    reader.readAsDataURL(file);
  };

  // Insert custom HTML snippet at cursor
  const insertCustomHtml = (htmlSnippet: string) => {
    if (isSourceMode) {
      handleSourceChange(sourceHtml + '\n' + htmlSnippet);
      return;
    }
    if (editorRef.current) {
      editorRef.current.focus();
    }
    try {
      document.execCommand('insertHTML', false, htmlSnippet);
    } catch {
      if (editorRef.current) {
        editorRef.current.innerHTML += htmlSnippet;
      }
    }
    handleContentChange();
  };

  // Insert Table
  const insertTable = (rows: number, cols: number) => {
    let tableHtml = '<table class="w-full border-collapse my-4 border border-black/15 text-xs text-left">';
    tableHtml += '<thead><tr class="bg-neutral-100">';
    for (let c = 0; c < cols; c++) {
      tableHtml += `<th class="p-2.5 border border-black/15 font-semibold">Header ${c + 1}</th>`;
    }
    tableHtml += '</tr></thead><tbody>';
    for (let r = 0; r < rows; r++) {
      tableHtml += '<tr>';
      for (let c = 0; c < cols; c++) {
        tableHtml += `<td class="p-2.5 border border-black/15">Cell ${r + 1},${c + 1}</td>`;
      }
      tableHtml += '</tr>';
    }
    tableHtml += '</tbody></table><p><br></p>';
    insertCustomHtml(tableHtml);
    setActiveMenu(null);
  };

  // ─── CLICK & REMOVE ONLY ──────────────────────────────────────
  // Detect clicks on video / iframe / image / table
  const handleEditorClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (!target || !editorRef.current) return;

    // 1. Check for Video / Iframe (handles both raw iframe & wrapped figure)
    const iframe = target.tagName === 'IFRAME' ? target : target.querySelector('iframe') || target.closest('iframe');
    const videoFigure = target.closest<HTMLElement>('figure[data-media-type="video"], .sillage-media-video, figure:has(iframe)');
    const anyVideoWrapper = videoFigure || (iframe ? (iframe.closest('figure') || iframe.parentElement || iframe) : null);

    if (anyVideoWrapper && editorRef.current.contains(anyVideoWrapper)) {
      e.stopPropagation();
      highlightElement(anyVideoWrapper);
      setSelectedMedia({
        type: 'video',
        element: anyVideoWrapper,
        label: 'Video Embed',
      });
      return;
    }

    // 2. Check for Table
    const table = target.closest<HTMLTableElement>('table');
    if (table && editorRef.current.contains(table)) {
      highlightElement(table);
      setSelectedMedia({
        type: 'table',
        element: table,
        label: 'Table',
      });
      return;
    }

    // 3. Check for Image
    const imgFigure = target.closest<HTMLElement>('figure:has(img)');
    const imgTag = target.tagName === 'IMG' ? (target as HTMLImageElement) : target.querySelector('img');
    const anyImg = imgFigure || (imgTag ? (imgTag.parentElement || imgTag) : null);

    if (anyImg && editorRef.current.contains(anyImg)) {
      e.stopPropagation();
      highlightElement(anyImg);
      setSelectedMedia({
        type: 'image',
        element: anyImg,
        label: 'Image',
      });
      return;
    }

    // Regular text click: clear selection
    clearHighlight();
    setSelectedMedia(null);
    setOverlayPos(null);
  };

  // Remove the currently selected element
  const handleRemoveSelected = (elemToRemove?: HTMLElement) => {
    const target = elemToRemove || selectedMedia?.element;
    if (!target || !editorRef.current) return;

    target.remove();
    clearHighlight();
    setSelectedMedia(null);
    setOverlayPos(null);
    handleContentChange();
  };

  // Keyboard shortcut: Backspace or Delete to remove selected element
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Backspace' || e.key === 'Delete') && selectedMedia) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
        
        e.preventDefault();
        handleRemoveSelected();
      }
      if (e.key === 'Escape' && selectedMedia) {
        clearHighlight();
        setSelectedMedia(null);
        setOverlayPos(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMedia]);

  // Position quick remove button right at the top-right corner of the clicked element
  useEffect(() => {
    if (!selectedMedia || !editorRef.current) {
      setOverlayPos(null);
      return;
    }
    const updatePos = () => {
      if (!selectedMedia.element || !editorRef.current) return;
      const editorRect = editorRef.current.getBoundingClientRect();
      const elemRect = selectedMedia.element.getBoundingClientRect();
      setOverlayPos({
        top: Math.max(12, elemRect.top - editorRect.top + 12),
        right: Math.max(12, editorRect.right - elemRect.right + 12),
      });
    };
    updatePos();
    window.addEventListener('resize', updatePos);
    return () => window.removeEventListener('resize', updatePos);
  }, [selectedMedia]);

  // Templates & Block presets
  const insertWhatYouWillLearnBlock = () => {
    const snippet = `
<h3>What You'll Learn:</h3>
<ul>
  <li><strong>Why Botanical Origins Matter:</strong> Understand the distinct richness and depth that pure natural extracts bring compared to synthetic substitutes.</li>
  <li><strong>Mastering the Extraction Ritual:</strong> Learn how steam distillation, cold expression, and enfleurage preserve delicate floral oils.</li>
  <li><strong>Sourcing Ethics & Sustainability:</strong> Discover how responsible harvesting protects ancient ecosystems while securing rare perfumery harvests.</li>
</ul>
<p><br></p>`;
    insertCustomHtml(snippet);
    setShowQuickInsertMenu(false);
    setShowBlocksMenu(false);
  };

  const insertPullQuoteBlock = () => {
    const snippet = `
<blockquote>
  "A great fragrance is the finishing touch to an unforgettable presence."
</blockquote>
<p><br></p>`;
    insertCustomHtml(snippet);
    setShowQuickInsertMenu(false);
    setShowBlocksMenu(false);
  };

  const insertChapterSection = () => {
    const snippet = `
<h2>Artisanal Extraction Techniques</h2>
<p>From wild Assam Oud harvested deep in Asian forests to cold-pressed Calabrian Bergamot and hand-picked Bulgarian Rose petals, natural raw ingredients impart living depth.</p>
<p><br></p>`;
    insertCustomHtml(snippet);
    setShowQuickInsertMenu(false);
    setShowBlocksMenu(false);
  };

  // Word & Character count calculation
  const getCounts = () => {
    const text = editorRef.current ? editorRef.current.innerText || '' : '';
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const chars = text.length;
    return { words, chars };
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleWindowClick = () => {
      setActiveMenu(null);
      setShowQuickInsertMenu(false);
      setShowBlocksMenu(false);
    };
    window.addEventListener('click', handleWindowClick);
    return () => window.removeEventListener('click', handleWindowClick);
  }, []);

  return (
    <div className="space-y-2 font-body">
      {/* 1. LABEL */}
      <div className="flex items-center justify-between">
        <label className="block text-sm font-normal text-neutral-800">
          Content
        </label>
        {isSourceMode && (
          <span className="text-[11px] font-mono text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            HTML Source Mode Active
          </span>
        )}
      </div>

      {/* 2. EDITOR BOX */}
      <div
        className="border border-neutral-300 rounded-[6px] bg-white overflow-hidden shadow-xs flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ─── TOP MENU BAR: File Edit View Insert Format Tools Table Help ─── */}
        <div className="flex items-center gap-1 px-3 py-1.5 border-b border-neutral-200 bg-white text-[13px] text-neutral-700 select-none relative">
          {/* File Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'file' ? null : 'file')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              File
            </button>
            {activeMenu === 'file' && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Clear all content and start a new editorial?')) {
                      if (editorRef.current) editorRef.current.innerHTML = '<p><br></p>';
                      handleContentChange();
                    }
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center justify-between"
                >
                  <span>New Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Clear content?')) {
                      if (editorRef.current) editorRef.current.innerHTML = '';
                      handleContentChange();
                    }
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 text-red-600"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {/* Edit Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'edit' ? null : 'edit')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              Edit
            </button>
            {activeMenu === 'edit' && (
              <div className="absolute left-0 top-full mt-1 w-48 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    execCmd('undo');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center justify-between"
                >
                  <span>Undo</span>
                  <span className="text-neutral-400 font-mono text-[10px]">Ctrl+Z</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    execCmd('redo');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center justify-between"
                >
                  <span>Redo</span>
                  <span className="text-neutral-400 font-mono text-[10px]">Ctrl+Y</span>
                </button>
                <div className="my-1 border-t border-neutral-100" />
                <button
                  type="button"
                  onClick={() => {
                    execCmd('selectAll');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center justify-between"
                >
                  <span>Select All</span>
                  <span className="text-neutral-400 font-mono text-[10px]">Ctrl+A</span>
                </button>
                {selectedMedia && (
                  <button
                    type="button"
                    onClick={() => {
                      handleRemoveSelected();
                      setActiveMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600 flex items-center justify-between"
                  >
                    <span>Remove Selected</span>
                    <span className="text-neutral-400 font-mono text-[10px]">Del</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* View Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'view' ? null : 'view')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              View
            </button>
            {activeMenu === 'view' && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    toggleSourceMode();
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center justify-between"
                >
                  <span>Source Code</span>
                  <span className="text-neutral-400 font-mono text-[10px]">&lt;&gt;</span>
                </button>
              </div>
            )}
          </div>

          {/* Insert Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'insert' ? null : 'insert')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              Insert
            </button>
            {activeMenu === 'insert' && (
              <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    handleInsertLink();
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Insert Link...
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleInsertImage();
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Insert Image...
                </button>
                <button
                  type="button"
                  onClick={() => {
                    execCmd('insertHorizontalRule');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Horizontal Line
                </button>
                <div className="my-1 border-t border-neutral-100" />
                <button
                  type="button"
                  onClick={() => {
                    insertWhatYouWillLearnBlock();
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 font-medium text-black"
                >
                  + What You&apos;ll Learn Box
                </button>
                <button
                  type="button"
                  onClick={() => {
                    insertPullQuoteBlock();
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 font-medium text-black"
                >
                  + Luxury Pull Quote
                </button>
              </div>
            )}
          </div>

          {/* Format Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'format' ? null : 'format')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              Format
            </button>
            {activeMenu === 'format' && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    execCmd('bold');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 font-bold"
                >
                  Bold
                </button>
                <button
                  type="button"
                  onClick={() => {
                    execCmd('italic');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 italic"
                >
                  Italic
                </button>
                <button
                  type="button"
                  onClick={() => {
                    execCmd('underline');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 underline"
                >
                  Underline
                </button>
                <button
                  type="button"
                  onClick={() => {
                    execCmd('strikeThrough');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 line-through"
                >
                  Strikethrough
                </button>
                <div className="my-1 border-t border-neutral-100" />
                <button
                  type="button"
                  onClick={() => {
                    execCmd('removeFormat');
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 text-neutral-500"
                >
                  Clear Formatting
                </button>
              </div>
            )}
          </div>

          {/* Tools Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'tools' ? null : 'tools')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              Tools
            </button>
            {activeMenu === 'tools' && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setShowStatsModal(true);
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Word Count &amp; Stats
                </button>
              </div>
            )}
          </div>

          {/* Table Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'table' ? null : 'table')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              Table
            </button>
            {activeMenu === 'table' && (
              <div className="absolute left-0 top-full mt-1 w-48 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => insertTable(2, 2)}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Insert 2 &times; 2 Table
                </button>
                <button
                  type="button"
                  onClick={() => insertTable(3, 3)}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Insert 3 &times; 3 Table
                </button>
                {selectedMedia && selectedMedia.type === 'table' && (
                  <>
                    <div className="my-1 border-t border-neutral-100" />
                    <button
                      type="button"
                      onClick={() => {
                        handleRemoveSelected();
                        setActiveMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600 font-medium"
                    >
                      Delete Table
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Help Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'help' ? null : 'help')}
              className="px-2 py-0.5 rounded hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
            >
              Help
            </button>
            {activeMenu === 'help' && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setShowHelpModal(true);
                    setActiveMenu(null);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Shortcuts &amp; Guide
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ─── TOOLBAR ROW ─── */}
        <div className="flex flex-wrap items-center gap-1 px-3 py-2 border-b border-neutral-200 bg-[#fbfbfb] text-neutral-700">
          {/* 1. Format Block Dropdown: Paragraph, Heading 1, 2, 3 */}
          <select
            value={selectedFormat}
            onChange={(e) => handleFormatBlock(e.target.value)}
            className="px-2.5 py-1 text-xs border border-neutral-200 bg-white rounded hover:border-neutral-400 outline-none cursor-pointer text-neutral-800 font-medium"
            title="Formatting Style"
          >
            <option value="p">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="h4">Heading 4</option>
            <option value="blockquote">Blockquote</option>
          </select>

          {/* Bold Button */}
          <button
            type="button"
            onClick={() => execCmd('bold')}
            className="w-7 h-7 flex items-center justify-center font-bold text-sm text-neutral-800 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Bold (Ctrl+B)"
          >
            B
          </button>

          {/* Italic Button */}
          <button
            type="button"
            onClick={() => execCmd('italic')}
            className="w-7 h-7 flex items-center justify-center italic font-serif text-sm text-neutral-800 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Italic (Ctrl+I)"
          >
            I
          </button>

          {/* Link Icon */}
          <button
            type="button"
            onClick={handleInsertLink}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Insert Link"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </button>

          {/* Image Icon */}
          <button
            type="button"
            onClick={handleInsertImage}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Upload Image from PC"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>

          {/* Table Dropdown Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'tableBtn' ? null : 'tableBtn')}
              className="h-7 px-1.5 flex items-center gap-0.5 text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
              title="Table"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M3 14h18M10 3v18M14 3v18M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
              </svg>
              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            {activeMenu === 'tableBtn' && (
              <div className="absolute left-0 top-full mt-1 w-36 bg-white border border-neutral-200 rounded shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => insertTable(2, 2)}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  2 &times; 2 Table
                </button>
                <button
                  type="button"
                  onClick={() => insertTable(3, 3)}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  3 &times; 3 Table
                </button>
              </div>
            )}
          </div>

          <div className="w-px h-4 bg-neutral-300 mx-1" />

          {/* Bulleted List */}
          <button
            type="button"
            onClick={() => execCmd('insertUnorderedList')}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Bulleted List"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16M2 6h.01M2 12h.01M2 18h.01" />
            </svg>
          </button>

          {/* Numbered List */}
          <button
            type="button"
            onClick={() => execCmd('insertOrderedList')}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Numbered List"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 6h13M7 12h13M7 18h13M3 6h.01M3 12h.01M3 18h.01" />
            </svg>
          </button>

          {/* Outdent */}
          <button
            type="button"
            onClick={() => execCmd('outdent')}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Decrease Indent"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14v-2a4 4 0 00-4-4H5" />
            </svg>
          </button>

          {/* Indent */}
          <button
            type="button"
            onClick={() => execCmd('indent')}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Increase Indent"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5v2a4 4 0 004 4h10" />
            </svg>
          </button>

          {/* Lightning Bolt (Quick Templates) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowQuickInsertMenu(!showQuickInsertMenu)}
              className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
              title="Insert Luxury Section Templates"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </button>
            {showQuickInsertMenu && (
              <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                  Quick Templates
                </div>
                <button
                  type="button"
                  onClick={insertWhatYouWillLearnBlock}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-black shrink-0" />
                  <span>&quot;What You&apos;ll Learn&quot; Block</span>
                </button>
                <button
                  type="button"
                  onClick={insertChapterSection}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-neutral-500 shrink-0" />
                  <span>Editorial Chapter Section</span>
                </button>
                <button
                  type="button"
                  onClick={insertPullQuoteBlock}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-[#c5a059] shrink-0" />
                  <span>Signature Pull Quote</span>
                </button>
              </div>
            )}
          </div>

          {/* Undo */}
          <button
            type="button"
            onClick={() => execCmd('undo')}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Undo (Ctrl+Z)"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a5 5 0 015 5v2m-15-7l4-4m-4 4l4 4" />
            </svg>
          </button>

          {/* Redo */}
          <button
            type="button"
            onClick={() => execCmd('redo')}
            className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-200 rounded transition-colors cursor-pointer"
            title="Redo (Ctrl+Y)"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a5 5 0 00-5 5v2m15-7l-4-4m4 4l-4 4" />
            </svg>
          </button>

          {/* Blocks Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowBlocksMenu(!showBlocksMenu)}
              className="px-2.5 py-1 text-xs border border-neutral-200 bg-white rounded hover:border-neutral-400 flex items-center gap-1.5 cursor-pointer text-neutral-800"
            >
              <span>Blocks</span>
              <svg className="w-2.5 h-2.5 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            {showBlocksMenu && (
              <div className="absolute left-0 top-full mt-1 w-52 bg-white border border-neutral-200 rounded-md shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={insertWhatYouWillLearnBlock}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Key Takeaways List
                </button>
                <button
                  type="button"
                  onClick={insertPullQuoteBlock}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100"
                >
                  Pull-Quote Block
                </button>
                <button
                  type="button"
                  onClick={() => {
                    execCmd('formatBlock', '<pre>');
                    setShowBlocksMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-neutral-100 font-mono text-[11px]"
                >
                  Preformatted Text
                </button>
              </div>
            )}
          </div>

          {/* More (...) Button -> Source Code toggle */}
          <button
            type="button"
            onClick={toggleSourceMode}
            className={`w-7 h-7 flex items-center justify-center text-xs font-mono rounded transition-colors cursor-pointer ${
              isSourceMode ? 'bg-black text-white' : 'text-neutral-700 hover:bg-neutral-200'
            }`}
            title="Toggle HTML Source Code View (<>)"
          >
            &lt;&gt;
          </button>
        </div>

        {/* ─── MAIN EDITABLE CANVAS / SOURCE CODE TEXTAREA ─── */}
        <div className="p-5 overflow-y-auto bg-white relative" style={{ minHeight }}>
          {/* Direct Floating Remove Button right on top of the clicked element */}
          {selectedMedia && overlayPos && (
            <button
              type="button"
              onClick={() => handleRemoveSelected()}
              style={{ top: `${overlayPos.top}px`, right: `${overlayPos.right}px` }}
              className="absolute z-30 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-xl text-xs font-semibold flex items-center gap-1.5 transition-all transform hover:scale-105 cursor-pointer animate-fadeIn"
              title="Click here to remove this element immediately"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span>Remove</span>
            </button>
          )}

          {isSourceMode ? (
            <textarea
              value={sourceHtml}
              onChange={(e) => handleSourceChange(e.target.value)}
              className="w-full h-full min-h-[300px] font-mono text-xs text-neutral-800 bg-neutral-50 p-4 border border-neutral-300 rounded outline-none leading-relaxed resize-y"
              placeholder="Edit raw HTML code..."
            />
          ) : (
            <div
              ref={editorRef}
              contentEditable
              onClick={handleEditorClick}
              onInput={handleContentChange}
              onKeyUp={updateActiveTag}
              onMouseUp={updateActiveTag}
              className="article-rich-content article-editor-canvas min-h-[320px] outline-none text-neutral-800 leading-relaxed font-body selection:bg-neutral-200"
              data-placeholder={placeholder}
            />
          )}
        </div>
      </div>

      {/* ─── HELP & SHORTCUTS MODAL ─── */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-2xl border border-neutral-300 text-left font-body animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 mb-4">
              <h3 className="font-display text-base font-semibold text-black">
                Editor Shortcuts &amp; Guide
              </h3>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="text-neutral-400 hover:text-black text-lg leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs text-neutral-700">
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="font-medium">Bold</span>
                <kbd className="px-2 py-0.5 bg-neutral-100 rounded font-mono text-[11px]">Ctrl + B</kbd>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="font-medium">Italic</span>
                <kbd className="px-2 py-0.5 bg-neutral-100 rounded font-mono text-[11px]">Ctrl + I</kbd>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="font-medium">Underline</span>
                <kbd className="px-2 py-0.5 bg-neutral-100 rounded font-mono text-[11px]">Ctrl + U</kbd>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="font-medium">Undo / Redo</span>
                <kbd className="px-2 py-0.5 bg-neutral-100 rounded font-mono text-[11px]">Ctrl + Z / Ctrl + Y</kbd>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="font-medium">Remove Clicked Element</span>
                <kbd className="px-2 py-0.5 bg-neutral-100 rounded font-mono text-[11px]">Click item + Click &quot;Remove&quot; or Del</kbd>
              </div>
              <div className="flex justify-between py-1">
                <span className="font-medium">Toggle HTML View</span>
                <kbd className="px-2 py-0.5 bg-neutral-100 rounded font-mono text-[11px]">&lt;&gt; Button</kbd>
              </div>
            </div>

            <div className="mt-5 text-right">
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-1.5 bg-black text-white text-xs font-display uppercase tracking-wider rounded cursor-pointer hover:bg-neutral-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── WORD COUNT STATS MODAL ─── */}
      {showStatsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-xs w-full shadow-2xl border border-neutral-300 text-center font-body animate-fadeIn">
            <h3 className="font-display text-base font-semibold text-black mb-4">
              Article Content Statistics
            </h3>
            {(() => {
              const { words, chars } = getCounts();
              const readingTime = Math.max(1, Math.ceil(words / 200));
              return (
                <div className="space-y-2 text-xs text-neutral-700 mb-5">
                  <div className="flex justify-between py-1.5 border-b border-neutral-100">
                    <span>Words:</span>
                    <strong className="font-mono">{words}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-neutral-100">
                    <span>Characters:</span>
                    <strong className="font-mono">{chars}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-neutral-100">
                    <span>Est. Read Time:</span>
                    <strong className="font-mono">{readingTime} min</strong>
                  </div>
                </div>
              );
            })()}
            <button
              type="button"
              onClick={() => setShowStatsModal(false)}
              className="w-full py-2 bg-black text-white text-xs font-display uppercase tracking-wider rounded cursor-pointer hover:bg-neutral-800"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Hidden File Input to trigger native OS file upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleDeviceUpload}
        className="hidden"
      />
    </div>
  );
}
