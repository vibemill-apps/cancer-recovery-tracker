import { RegionData, REGIONS } from './data';

export function getColorForValue(
  value: number,
  min: number,
  max: number,
  invert: boolean = false
): string {
  const ratio = (value - min) / (max - min);
  const clampedRatio = Math.max(0, Math.min(1, ratio));
  const effectiveRatio = invert ? 1 - clampedRatio : clampedRatio;

  const orangeToPurple = [
    { r: 255, g: 140, b: 50 },
    { r: 220, g: 90, b: 70 },
    { r: 180, g: 60, b: 120 },
    { r: 130, g: 50, b: 170 },
    { r: 80, g: 40, b: 190 }
  ];

  const index = Math.min(orangeToPurple.length - 1, Math.floor(effectiveRatio * orangeToPurple.length));
  const nextIndex = Math.min(orangeToPurple.length - 1, index + 1);
  const segmentRatio = (effectiveRatio * orangeToPurple.length) - index;

  const a = orangeToPurple[index];
  const b = orangeToPurple[nextIndex];

  const r = Math.round(a.r + (b.r - a.r) * segmentRatio);
  const g = Math.round(a.g + (b.g - a.g) * segmentRatio);
  const bl = Math.round(a.b + (b.b - a.b) * segmentRatio);

  return `rgb(${r}, ${g}, ${bl})`;
}

export function getMinMaxForViewMode(
  viewMode: string,
  regions: RegionData[]
): { min: number; max: number; invert: boolean } {
  let values: number[] = [];
  let invert = false;

  switch (viewMode) {
    case 'survivors':
      values = regions.map(r => r.cancerSurvivors);
      break;
    case 'survival-rate':
      values = regions.map(r => r.fiveYearSurvivalRate);
      invert = true; // higher survival rate is better, so invert
      break;
    case 'anxiety':
      values = regions.map(r => r.psychImpact.anxietyRate);
      break;
    case 'depression':
      values = regions.map(r => r.psychImpact.depressionRate);
      break;
    case 'mhi':
      values = regions.map(r => r.psychImpact.overallMentalHealthIndex);
      break;
    default:
      values = regions.map(r => r.cancerSurvivors);
  }

  return {
    min: Math.min(...values),
    max: Math.max(...values),
    invert
  };
}

export function encodeSharePayload(data: {
  selectedRegion: string | null;
  viewMode: string;
  highlightRegion: string | null;
}): string {
  const json = JSON.stringify(data);
  const encoded = btoa(unescape(encodeURIComponent(json)));
  return encoded;
}

export function decodeSharePayload(encoded: string | null): {
  selectedRegion: string | null;
  viewMode: string;
  highlightRegion: string | null;
} | null {
  if (!encoded) return null;
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function getShareUrl(payload: string): string {
  const url = new URL(window.location.href);
  url.searchParams.set('state', payload);
  return url.toString();
}
