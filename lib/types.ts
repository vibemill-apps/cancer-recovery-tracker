import { RegionId, RegionData } from './data';

export type ViewMode = 'survivors' | 'survival-rate' | 'anxiety' | 'depression' | 'mhi';

export interface LegendItem {
  label: string;
  color: string;
  range: [number, number];
}

export interface SharedLinkPayload {
  selectedRegion: RegionId | null;
  viewMode: ViewMode;
  highlightRegion: RegionId | null;
  searchQuery: string;
}
