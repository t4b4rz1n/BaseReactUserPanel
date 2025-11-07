export interface Severity {
  critical: number;
  total: number;
  high: number;
  medium: number;
  low: number;
  info: number;
  unknown: number;
}

export interface ScanHistory {
  id: number;
  status: "initializing" | "running" | "finished" | "failed" | "cancelled";
  scan_time_elapsed: string;
  total_templates: number;
  total_target: number;
  effected_assets: number;
  completed_at: string;
}

export interface TemplateItem {
  id: number;
  name: string;
}

export interface AssetGroup {
  id: number;
  name: string;
}

export interface ScanSchedule {
  id?: number;
  scan_frequency?: string;
  custom_start_time?: string | null;
  custom_weekdays?: string | null;
}

export interface Scan {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  severity: Severity;
  history: ScanHistory;
  template_ids: TemplateItem[];
  template_tags: TemplateItem[];
  worker_group?: number;
  asset_group: AssetGroup[];
  schedule?: ScanSchedule;
}

export interface ScanFormData extends ScanSchedule {
  name: string;
  asset_group: { value: number; label: string } | null;
  template_ids?: { value: number; label: string }[];
  template_tags?: { value: number; label: string }[];
  worker_group?: number;
}

export interface Vulnerability {
  template_id: string;
  name: string;
  severity: "critical" | "high" | "medium" | "low" | "info";
  effected_assets: number;
  vulnerability_id: number;
}

export interface VulnerabilityDetails {
  id: number;
  host: string;
  template_id: string;
  template_path: string;
  name: string;
  author: string;
  tags: string;
  description: string;
  reference: string;
  severity: "critical" | "high" | "medium" | "low" | "info" | "unknown";
  max_request: number;
  cwe_id: string;
  cvss_metrics: string;
  type: string;
  matched_at: string;
  extracted_results: string;
  request: string;
  response: string;
  timestamp: string;
  curl_command: string;
  matcher_status: boolean;
  scan_history: number;
  asset: number;
}

export interface ScanStatistics {
  completed_scan: number;
  running_scan: number;
  scheduled_scan: number;
  total_scan: number;
}

export interface ScanStatusHistory {
  status: string;
  created_at: string;
}

export interface AffectedAsset {
  vulnerability_id: number;
  asset_id: number;
  host: string;
  founded_at: string;
  first_seen: string;
}
