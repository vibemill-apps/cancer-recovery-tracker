'use client';

import React, { useState, useCallback, useEffect } from 'react';
import AbstractMap from '../lib/components/AbstractMap';
import SidePanel from '../lib/components/SidePanel';
import SearchDialog from '../lib/components/SearchDialog';
import { ViewMode } from '../lib/types';
import { encodeSharePayload, decodeSharePayload, getShareUrl } from '../lib/utils';

export default function HomePage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [highlightRegion, setHighlightRegion] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('anxiety');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize from URL if available
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stateParam = params.get('state');
    if (stateParam) {
      const decoded = decodeSharePayload(stateParam);
      if (decoded) {
        if (decoded.selectedRegion) setSelectedRegion(decoded.selectedRegion);
        if (decoded.viewMode) setViewMode(decoded.viewMode as ViewMode);
        if (decoded.highlightRegion) setHighlightRegion(decoded.highlightRegion);
      }
    }
  }, []);

  // Listen for global toggle-search event from SearchDialog
  useEffect(() => {
    const handler = () => setSearchOpen(prev => !prev);
    window.addEventListener('toggle-search', handler);
    return () => window.removeEventListener('toggle-search', handler);
  }, []);

  const handleRegionClick = useCallback((id: string) => {
    setSelectedRegion(id);
    // Also set highlight so the region stays highlighted
    setHighlightRegion(id);
  }, []);

  const handleSearchSelect = useCallback((id: string) => {
    setSelectedRegion(id);
    setHighlightRegion(id);
    setSearchQuery('');
  }, []);

  const sharePayload = encodeSharePayload({
    selectedRegion,
    viewMode,
    highlightRegion
  });

  const shareUrl = getShareUrl(sharePayload);

  return (
    <div className="flex flex-col h-screen bg-slate-750 text-white overflow-hidden">
      {/* Minimal Header */}
      <header className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold text-white tracking-tight">
            <span className="text-indigo-400">Survivorship</span> Tracker
          </h1>
          <span className="hidden sm:inline text-xs text-slate-500 border-l border-slate-700 pl-3">
            Mapping the mental health impact of cancer survival
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSearchOpen(true)}
            className="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Search Regions</span>
            <kbd className="hidden sm:inline px-1.5 py-0.5 bg-slate-700 rounded text-xs text-slate-400">Ctrl+K</kbd>
          </button>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-block w-2 h-2 rounded-full bg-orange-400"></span>
            <span>Higher impact</span>
            <span className="inline-block w-2 h-2 rounded-full bg-purple-700"></span>
            <span>Lower impact</span>
          </div>
        </div>
      </header>

      {/* Main Layout: Map + Side Panel */}
      <main className="flex flex-1 overflow-hidden">
        {/* Map area (60-80%) */}
        <div className="flex-1 relative min-w-0">
          <AbstractMap
            selectedRegion={selectedRegion}
            highlightRegion={highlightRegion}
            viewMode={viewMode}
            onRegionClick={handleRegionClick}
            onRegionHover={setHighlightRegion}
            searchQuery={searchQuery}
          />
          {/* Inline search for map */}
          <div className="absolute top-3 left-3 z-10">
            <input
              type="text"
              placeholder="Filter regions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-900/80 backdrop-blur border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-indigo-500 w-40"
            />
          </div>
        </div>

        {/* Side panel (25-35%) */}
        <div className="w-80 lg:w-96 shrink-0 border-l border-slate-800">
          <SidePanel
            selectedRegion={selectedRegion}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            shareUrl={shareUrl}
          />
        </div>
      </main>

      {/* Search Dialog */}
      <SearchDialog
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectRegion={handleSearchSelect}
      />
    </div>
  );
}
// fix later
// not sure why
// adjust
// recheck this
// idk
