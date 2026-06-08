'use client';

import React, { useMemo } from 'react';
import { REGIONS, RegionData } from '../data';
import { getColorForValue, getMinMaxForViewMode } from '../utils';
import { ViewMode } from '../types';

interface AbstractMapProps {
  selectedRegion: string | null;
  highlightRegion: string | null;
  viewMode: ViewMode;
  onRegionClick: (id: string) => void;
  onRegionHover: (id: string | null) => void;
  searchQuery: string;
}

export default function AbstractMap({
  selectedRegion,
  highlightRegion,
  viewMode,
  onRegionClick,
  onRegionHover,
  searchQuery
}: AbstractMapProps) {
  const { min, max, invert } = useMemo(
    () => getMinMaxForViewMode(viewMode, REGIONS),
    [viewMode]
  );

  const getRegionValue = (region: RegionData): number => {
    switch (viewMode) {
      case 'survivors': return region.cancerSurvivors;
      case 'survival-rate': return region.fiveYearSurvivalRate;
      case 'anxiety': return region.psychImpact.anxietyRate;
      case 'depression': return region.psychImpact.depressionRate;
      case 'mhi': return region.psychImpact.overallMentalHealthIndex;
      default: return region.cancerSurvivors;
    }
  };

  const getRegionLabel = (region: RegionData): string => {
    const val = getRegionValue(region);
    switch (viewMode) {
      case 'survivors': return `${region.name}: ${(val / 1000000).toFixed(1)}M survivors`;
      case 'survival-rate': return `${region.name}: ${val}% 5-yr survival`;
      case 'anxiety': return `${region.name}: ${val}% anxiety`;
      case 'depression': return `${region.name}: ${val}% depression`;
      case 'mhi': return `${region.name}: MHI ${val}/100`;
      default: return region.name;
    }
  };

  const matchesSearch = (region: RegionData): boolean => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      region.name.toLowerCase().includes(q) ||
      region.dominantConcern.toLowerCase().includes(q)
    );
  };

  return (
    <svg
      viewBox="0 0 520 560"
      className="w-full h-full"
      style={{ maxHeight: '80vh', minHeight: '400px' }}
      aria-label="Map of the United States regions showing cancer survivorship mental health impact"
    >
      {/* Background */}
      <rect x="0" y="0" width="520" height="560" fill="#0f172a" />

      {/* Grid lines for geographic feel */}
      {Array.from({ length: 11 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={i * 52}
          y1={0}
          x2={i * 52}
          y2={560}
          stroke="#1e293b"
          strokeWidth="0.5"
        />
      ))}
      {Array.from({ length: 11 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * 56}
          x2={520}
          y2={i * 56}
          stroke="#1e293b"
          strokeWidth="0.5"
        />
      ))}

      {/* Regions */}
      {REGIONS.map((region) => {
        const value = getRegionValue(region);
        const color = getColorForValue(value, min, max, invert);
        const isSelected = selectedRegion === region.id;
        const isHighlighted = highlightRegion === region.id;
        const isSearchMatch = matchesSearch(region);
        const opacity = isSearchMatch ? 1 : 0.2;

        return (
          <g key={region.id}>
            {/* Shadow/glow for selected */}
            {isSelected && (
              <path
                d={region.pathData}
                fill="none"
                stroke="white"
                strokeWidth="3"
                opacity="0.8"
                filter="url(#glow)"
              />
            )}
            {/* Region path */}
            <path
              d={region.pathData}
              fill={color}
              opacity={opacity}
              stroke={isHighlighted ? '#e2e8f0' : '#334155'}
              strokeWidth={isSelected ? 2.5 : isHighlighted ? 2 : 1.5}
              className="cursor-pointer transition-all duration-200 hover:opacity-90"
              style={{ 
                opacity: isSearchMatch ? (isHighlighted ? 0.95 : 0.85) : 0.2,
                filter: isHighlighted ? 'brightness(1.2)' : 'none'
              }}
              onClick={() => onRegionClick(region.id)}
              onMouseEnter={() => onRegionHover(region.id)}
              onMouseLeave={() => onRegionHover(null)}
            >
              <title>{getRegionLabel(region)}</title>
            </path>
            {/* Label */}
            <text
              x={region.boundingBox.x + region.boundingBox.width / 2}
              y={region.boundingBox.y + region.boundingBox.height / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fill="white"
              fontSize="10"
              fontWeight="bold"
              style={{ pointerEvents: 'none', textShadow: '0 0 3px rgba(0,0,0,0.8)' }}
              opacity={isSearchMatch ? 0.9 : 0.2}
            >
              {region.name}
            </text>
          </g>
        );
      })}

      {/* Glow filter definition */}
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Mini axis legend */}
      <g transform="translate(20, 520)">
        <rect x="0" y="0" width="200" height="20" rx="4" fill="rgba(0,0,0,0.7)" />
        <defs>
          <linearGradient id="legendGrad" x1="0" y1="0" x2="1" y2="0">
            {Array.from({ length: 10 }).map((_, i) => (
              <stop
                key={i}
                offset={`${i * 10}%`}
                stopColor={getColorForValue(
                  min + (i * (max - min)) / 10,
                  min,
                  max,
                  invert
                )}
              />
            ))}
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="190" height="10" fill="url(#legendGrad)" rx="2" />
        <text x="5" y="28" fill="#94a3b8" fontSize="8">
          {min.toLocaleString()}
        </text>
        <text x="195" y="28" fill="#94a3b8" fontSize="8" textAnchor="end">
          {max.toLocaleString()}
        </text>
      </g>
    </svg>
  );
}
