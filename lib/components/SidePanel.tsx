'use client';

import React, { useMemo } from 'react';
import { REGIONS, RegionData, NATIONAL_STATS } from '../data';
import { ViewMode } from '../types';

interface SidePanelProps {
  selectedRegion: string | null;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  shareUrl: string | null;
}

export default function SidePanel({
  selectedRegion,
  viewMode,
  onViewModeChange,
  shareUrl
}: SidePanelProps) {
  const region = useMemo(
    () => REGIONS.find((r) => r.id === selectedRegion) || null,
    [selectedRegion]
  );

  const viewModeLabels: { value: ViewMode; label: string }[] = [
    { value: 'survivors', label: 'Survivor Count' },
    { value: 'survival-rate', label: '5-Yr Survival' },
    { value: 'anxiety', label: 'Anxiety %' },
    { value: 'depression', label: 'Depression %' },
    { value: 'mhi', label: 'Mental Health Index' }
  ];

  const getRegionValueForView = (r: RegionData): string => {
    switch (viewMode) {
      case 'survivors': return `${(r.cancerSurvivors / 1000000).toFixed(2)}M`;
      case 'survival-rate': return `${r.fiveYearSurvivalRate}%`;
      case 'anxiety': return `${r.psychImpact.anxietyRate}%`;
      case 'depression': return `${r.psychImpact.depressionRate}%`;
      case 'mhi': return `${r.psychImpact.overallMentalHealthIndex}/100`;
      default: return '';
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100 overflow-y-auto border-l border-slate-700">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white mb-1">
          {region ? region.name : 'United States'}
        </h2>
        <p className="text-xs text-slate-400">
          {region
            ? 'Regional psychological impact data'
            : 'National overview • Click a region for details'}
        </p>
      </div>

      {/* View mode toggle */}
      <div className="p-3 border-b border-slate-700">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
          Map Layer
        </label>
        <div className="flex flex-wrap gap-1.5">
          {viewModeLabels.map((mode) => (
            <button
              key={mode.value}
              onClick={() => onViewModeChange(mode.value)}
              className={`px-2.5 py-1 text-xs rounded-full transition-colors ${
                viewMode === mode.value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {region ? (
          <>
            {/* Key Stats */}
            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Key Statistics
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-800 rounded-lg p-3">
                  <div className="text-xs text-slate-400">Cancer Survivors</div>
                  <div className="text-lg font-bold text-white">
                    {region.cancerSurvivors.toLocaleString()}
                  </div>
                </div>
                <div className="bg-slate-800 rounded-lg p-3">
                  <div className="text-xs text-slate-400">5-Year Survival</div>
                  <div className="text-lg font-bold text-emerald-400">
                    {region.fiveYearSurvivalRate}%
                  </div>
                </div>
                <div className="bg-slate-800 rounded-lg p-3">
                  <div className="text-xs text-slate-400">Psych Referral Rate</div>
                  <div className="text-lg font-bold text-amber-400">
                    {region.referralRateToPsychOncology}%
                  </div>
                </div>
                <div className="bg-slate-800 rounded-lg p-3">
                  <div className="text-xs text-slate-400">Support Groups</div>
                  <div className="text-lg font-bold text-blue-400">
                    {region.supportGroupsPerCapita}/100k
                  </div>
                </div>
              </div>
            </div>

            {/* Mental health breakdown */}
            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Psychological Impact
              </h3>
              <div className="space-y-2">
                {[
                  { label: 'Anxiety', value: region.psychImpact.anxietyRate, color: 'bg-orange-500' },
                  { label: 'Depression', value: region.psychImpact.depressionRate, color: 'bg-red-500' },
                  { label: 'PTSD', value: region.psychImpact.ptsdRate, color: 'bg-purple-500' },
                  { label: 'Guilt', value: region.psychImpact.guiltRate, color: 'bg-pink-500' }
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-sm ${item.color}`} />
                    <span className="text-sm text-slate-300 flex-1">{item.label}</span>
                    <span className="text-sm font-mono font-bold text-white">{item.value}%</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-1 border-t border-slate-700">
                  <div className="w-3 h-3 rounded-sm bg-slate-500" />
                  <span className="text-sm text-slate-300 flex-1">Overall MHI</span>
                  <span className="text-sm font-mono font-bold text-white">
                    {region.psychImpact.overallMentalHealthIndex}/100
                  </span>
                </div>
              </div>
            </div>

            {/* Mini bar chart */}
            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Timeline: Survival vs. Mental Health Cases
              </h3>
              <div className="flex h-24 items-end gap-1">
                {region.timeline.map((point) => (
                  <div key={point.year} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col gap-0.5">
                      <div
                        className="w-full bg-emerald-600 rounded-t"
                        style={{ height: `${(point.survivalRate / 80) * 40}px` }}
                        title={`Survival: ${point.survivalRate}%`}
                      />
                      <div
                        className="w-full bg-orange-600 rounded-t"
                        style={{ height: `${(point.mentalHealthCases / 1200) * 30}px` }}
                        title={`MH cases: ${point.mentalHealthCases}/100k`}
                      />
                    </div>
                    <span className="text-xs text-slate-500">{point.year}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-emerald-400">■ Survival Rate</span>
                <span className="text-xs text-orange-400">■ MH Cases</span>
              </div>
            </div>

            {/* Dominant concern & quote */}
            <div className="bg-slate-800 rounded-lg p-3">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Dominant Concern
              </h3>
              <p className="text-sm text-white font-medium">{region.dominantConcern}</p>
              <p className="text-xs text-slate-400 mt-2 italic leading-relaxed">
                {region.highlightQuote}
              </p>
            </div>
          </>
        ) : (
          <>
            {/* National Stats */}
            <div className="bg-slate-800 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                National Overview
              </h3>
              <div className="text-3xl font-bold text-indigo-400 mb-1">
                {NATIONAL_STATS.totalSurvivors.toLocaleString()}
              </div>
              <div className="text-sm text-slate-400 mb-4">cancer survivors in the U.S.</div>
              <div className="text-2xl font-bold text-emerald-400 mb-1">
                {NATIONAL_STATS.fiveYearSurvivalRate}%
              </div>
              <div className="text-sm text-slate-400 mb-4">5-year survival rate (all cancers)</div>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700">
                <div>
                  <div className="text-lg font-bold text-orange-400">~{NATIONAL_STATS.anxietyPrevalence}%</div>
                  <div className="text-xs text-slate-400">experience anxiety</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-red-400">~{NATIONAL_STATS.depressionPrevalence}%</div>
                  <div className="text-xs text-slate-400">experience depression</div>
                </div>
              </div>
            </div>

            {/* Source */}
            <div className="bg-slate-800 rounded-lg p-3">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                News Source
              </h3>
              <a
                href={NATIONAL_STATS.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-400 hover:underline"
              >
                {NATIONAL_STATS.headline}
              </a>
              <p className="text-xs text-slate-500 mt-1">
                {NATIONAL_STATS.sourceName} • {NATIONAL_STATS.sourceDate}
              </p>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {NATIONAL_STATS.summary}
              </p>
            </div>

            {/* Legend */}
            <div className="bg-slate-800 rounded-lg p-3">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                How to Use
              </h3>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc pl-4">
                <li>Click a region to view detailed psychological impact data</li>
                <li>Use the Map Layer buttons to switch between metrics</li>
                <li>Hover over regions to preview</li>
                <li>Press <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-xs">Ctrl+K</kbd> to search regions</li>
                <li>Click <span className="text-indigo-400 font-semibold">Share</span> to copy a permalink to this view</li>
              </ul>
            </div>
          </>
        )}
      </div>

      {/* Share button */}
      {shareUrl && (
        <div className="p-3 border-t border-slate-700">
          <button
            onClick={() => {
              navigator.clipboard.writeText(shareUrl).then(() => {
                alert('Share link copied to clipboard!');
              });
            }}
            className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            📋 Copy Share Link
          </button>
        </div>
      )}
    </div>
  );
}
