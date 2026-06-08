'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { REGIONS } from '../data';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRegion: (id: string) => void;
}

export default function SearchDialog({ isOpen, onClose, onSelectRegion }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredRegions = REGIONS.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.dominantConcern.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          Math.min(prev + 1, filteredRegions.length - 1)
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredRegions[selectedIndex]) {
          onSelectRegion(filteredRegions[selectedIndex].id);
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    },
    [isOpen, filteredRegions, selectedIndex, onSelectRegion, onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Global Ctrl+K listener
  useEffect(() => {
    const globalHandler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open by calling onClose's inverse — we need a state setter from parent
          // Actually, parent controls isOpen, so we need to bubble. But we can use a custom event.
          window.dispatchEvent(new CustomEvent('toggle-search'));
        }
      }
    };
    document.addEventListener('keydown', globalHandler);
    return () => document.removeEventListener('keydown', globalHandler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
        <div className="p-3 border-b border-slate-700">
          <input
            type="text"
            placeholder="Search regions or concerns..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            autoFocus
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-slate-500">
              {filteredRegions.length} region{filteredRegions.length !== 1 ? 's' : ''} found
            </span>
            <span className="text-xs text-slate-600">
              <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-xs">↑↓</kbd> navigate{' '}
              <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-xs">↵</kbd> select{' '}
              <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-xs">esc</kbd> close
            </span>
          </div>
        </div>
        <div className="max-h-64 overflow-y-auto">
          {filteredRegions.map((region, index) => (
            <div
              key={region.id}
              className={`px-4 py-3 cursor-pointer transition-colors flex items-center justify-between ${
                index === selectedIndex
                  ? 'bg-indigo-600/30 border-l-2 border-indigo-400'
                  : 'hover:bg-slate-800 border-l-2 border-transparent'
              }`}
              onClick={() => {
                onSelectRegion(region.id);
                onClose();
              }}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div>
                <div className="text-sm font-medium text-white">{region.name}</div>
                <div className="text-xs text-slate-400">{region.dominantConcern}</div>
              </div>
              <div className="text-xs font-mono text-slate-500">
                {region.fiveYearSurvivalRate}% surv.
              </div>
            </div>
          ))}
          {filteredRegions.length === 0 && (
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              No regions match &quot;{query}&quot;
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
