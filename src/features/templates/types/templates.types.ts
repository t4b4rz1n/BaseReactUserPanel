// src/features/templates/types/templates.types.ts
export interface Template {
  id: number;
  uid: string;
  name: string;
  author: string;
  content: string;
  created_at: string;
  updated_at: string;
  path: string;
  severity: string;
  tags: { id: number; name: string }[];
}

export interface MyTemplate {
  id: number;
  name: string;
}

export interface SubfolderInfo {
  path?: string;
  base_path?: string;
  count: number;
}

export interface TemplateFolderStructure {
  subfolders: Record<string, SubfolderInfo>;
  templates: MyTemplate[];
}

export interface ScanCreateResponse {
  scan_history_id: number;
  scan_id: number;
}

export interface YamlKeyword {
  label: string;
  type: "keyword" | "variable";
  info: string;
}