// src/features/assets/types/assets.types.ts

export interface TechnologyGroup {
  id: number;
  name: string;
}

export interface TechnologyCategory {
  id: number;
  name: string;
  groups: TechnologyGroup[];
}

export interface TechnologyPlatform {
  id: number;
  name: string;
  website: string;
  icon: string;
  categories: TechnologyCategory[];
  description_en: string;
  description_fa: string | null;
}

export interface Technology {
  id: number;
  platform: TechnologyPlatform;
  version: string | null;
}

interface KatanaResponse {
  body: string;
  headers: Record<string, string>;
  content_type: string
}

// --- Main Asset Type ---
export interface Asset {
  id: number;
  host: string;
  port: string | null;
  ip: string | null;
  status: string | null;
  title: string | null;
  cname: string | null;
  content_length: number;
  is_root: boolean;
  technologies: Technology[];
  scanned_count: number;
  updated_at: string;
  created_at: string;
  group: number;
  enumeration_history: number;
  katana_results: KatanaResponse;
  screenshot: string | null
}

// --- Scan History and Comparison Types ---
export interface AssetScanHistory {
  id: number;
  duration: string;
  completed_at: string;
  new_assets: number;
}

export type FieldChange<T> = {
  old?: T;
  new?: T;
  default: T;
};

export interface ChangedAsset {
  host: string;
  port: string | null | FieldChange<string | null>;
  ip: string | null | FieldChange<string | null>;
  status: string | null | FieldChange<string | null>;
  title: string | null | FieldChange<string | null>;
  cname: string | null | FieldChange<string | null>;
  content_length: number | FieldChange<number | null>;
  technologies?: Technology[] | FieldChange<Technology[]>;
}

export interface CompareResult {
  news: Asset[];
  deletes: Asset[];
  change: ChangedAsset[];
}

// --- Asset Group & Enumeration Types ---
export interface EnumerationDetails {
  history_id: number;
  duration: string;
  last_scan: string | null;
  status: string;
  failure_reason: string | null;
  enumeration_id: number;
  ports?: string;
  custom_ports?: string;
  subdomain_bruteforce?: boolean;
  custom_wordlist?: string;
  katana_discovery?: boolean;
}

export type PortScanType = "100" | "1000" | "custom";
export type ScanFrequency = "none" | "daily" | "weekly" | "monthly" | "custom";

export interface AssetGroup {
  id: number;
  name: string;
  updated_at: string;
  created_at: string;
  root_domains: { id: number; host: string }[];
  worker_group: number;
  asset_count: number;
  enumeration: EnumerationDetails | null;
  auto_discovery: boolean;
  schedule?: {
    scan_frequency: ScanFrequency;
  };
}

export interface CreateAssetGroupData {
  name: string;
  root_domains: string;
  enumeration_ports?: PortScanType | null;
  enumeration_custom_ports?: string;
  auto_discovery?: boolean;
  scan_frequency: ScanFrequency;
  custom_start_time?: string;
  custom_weekdays?: string;
  worker_group?: number;
}

// --- Filter Types ---
export type FilterValue = string | number | boolean;

// MODIFIED: Use an intersection type for better type safety
type BaseFilters = {
  [key: string]: FilterValue[] | undefined;
};

type DateFilters = {
  created_at_after?: string;
  created_at_before?: string;
};

export type AssetFilters = BaseFilters & DateFilters;

export interface FilterOption {
  value: string;
  count: number;
}

export interface FilterDefinition {
  key: string;
  label: string;
  icon: React.ReactNode;
  type: "text" | "select" | "date";
  responseKey?: string;
}

// --- API Payload Types ---
export interface CreateEnumerationPayload {
  asset_group: number;
  enumeration_ports?: string | null;
  enumeration_custom_ports?: string;
  auto_discovery?: boolean;
}

export interface CreateSchedulePayload {
  enumeration: number;
  scan_frequency: "daily" | "weekly" | "monthly" | "none" | "custom";
  custom_start_time?: string;
  custom_weekdays?: string;
}

export interface AssetsOverviewType {
  total_assets: number;
  vulnerable_assets: number;
  secure_assets: number;
  newly_discovered_assets: number;
  vulnerability_count_per_severity: {
    info?: number;
    low?: number;
    medium?: number;
  };
  most_vulnerable_assets: Record<string, number>;
  most_used_technologies: Record<string, number>;
}
