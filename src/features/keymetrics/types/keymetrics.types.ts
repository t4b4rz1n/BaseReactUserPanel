import { Layout } from "react-grid-layout"; // Import Layout type

export interface Filters {
  dateRange: string;
  severity: string[];
  assetType: string[];
  portStatus: string[];
  changeType: string[];
}

// REMOVED: Unused LayoutItem interface
export interface LayoutItem {
  id: string;
  size: string;
}

export interface SavedLayout {
  name: string;
  // Use Layout[] from react-grid-layout directly
  layout: Layout[];
}
