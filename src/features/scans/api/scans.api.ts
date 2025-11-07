import { ApiService } from "../../../core/api/apiService";
import {
  AffectedAsset,
  Scan,
  ScanFormData,
  ScanSchedule,
  ScanStatistics,
  Vulnerability,
  VulnerabilityDetails,
} from "../types/scans.types";

interface AssetGroupRes {
  id: number;
  name: string;
}
interface TemplateRes {
  id: number;
  name: string;
}
interface TemplateTagRes {
  id: number;
  name: string;
}

const SCANS_ENDPOINTS = {
  SCANS: "panel/scans/",
  SCAN_DETAILS: (id: string) => `panel/scans/${id}/`,
  SCAN_SCHEDULES: "panel/scan-schedules/",
  SCAN_SCHEDULE_DETAILS: (id: string) => `panel/scan-schedules/${id}/`,
  SCAN_STATISTICS: "panel/scans/statistics",
  SCAN_FILTER_VALUES: "panel/scans/filter-values/",
  CANCEL_SCAN: (scanId: string, historyId: string) =>
    `panel/scans/${scanId}/histories/${historyId}/cancel-scan/`,
  SCAN_STATUS: (scanId: string, historyId: string) =>
    `panel/scans/${scanId}/histories/${historyId}/status`,
  VULNERABILITIES: (scanId: string, historyId: string) =>
    `panel/scans/${scanId}/histories/${historyId}/vulnerabilities/`,
  VULNERABILITY_DETAILS: (scanId: string, historyId: string, vulnId: string) =>
    `panel/scans/${scanId}/histories/${historyId}/vulnerabilities/${vulnId}/`,
  AFFECTED_ASSETS: (scanId: string, historyId: string, templateId: string) =>
    `panel/scans/${scanId}/histories/${historyId}/vulnerabilities/${templateId}/affected-assets/`,
};

export const scansApi = {
  getScans: (search?: string, page?: number, pageSize?: number, filters?: Record<string, any>) => {
    return ApiService.getList<Scan[]>(SCANS_ENDPOINTS.SCANS, {
      params: { search, page, page_size: pageSize, ...filters },
    });
  },

  getScanFilterValues: (fieldName: string, search?: string) => {
    return ApiService.get<Array<{ [key: string]: any; count: number }>>(
      SCANS_ENDPOINTS.SCAN_FILTER_VALUES,
      {
        params: {
          field: fieldName,
          search: search,
        },
      }
    );
  },

  getScanDetails: (id: string) => {
    return ApiService.get<Scan>(SCANS_ENDPOINTS.SCAN_DETAILS(id));
  },

  getScanStatistics: () => {
    return ApiService.get<ScanStatistics>(SCANS_ENDPOINTS.SCAN_STATISTICS);
  },

  getVulnerabilities: (
    scanId: string,
    historyId: string,
    page?: number,
    pageSize?: number
  ) => {
    return ApiService.getList<Vulnerability[]>(
      SCANS_ENDPOINTS.VULNERABILITIES(scanId, historyId),
      {
        params: { page, page_size: pageSize },
      }
    );
  },

  getAffectedAssets: (
    scanId: string,
    historyId: string,
    templateId: string,
    page?: number,
    pageSize?: number
  ) => {
    return ApiService.getList<AffectedAsset[]>(
      SCANS_ENDPOINTS.AFFECTED_ASSETS(scanId, historyId, templateId),
      {
        params: { page, page_size: pageSize },
      }
    );
  },
  getVulnerabilityDetails: (
    scanId: string,
    historyId: string,
    vulnId: string
  ) => {
    return ApiService.get<VulnerabilityDetails>(
      SCANS_ENDPOINTS.VULNERABILITY_DETAILS(scanId, historyId, vulnId)
    );
  },

  getScanStatus: (scanId: string, historyId: string) => {
    return ApiService.get(SCANS_ENDPOINTS.SCAN_STATUS(scanId, historyId)).then(
      (res) => res.data
    );
  },

  getAssetGroups: (search?: string, page?: number, pageSize?: number) => {
    return ApiService.getList<AssetGroupRes[]>("panel/assets/", {
      params: { search, page, page_size: pageSize },
    });
  },

  getTemplates: (search?: string, page?: number, pageSize?: number) => {
    return ApiService.getList<TemplateRes[]>("panel/templates/", {
      params: { search, page, page_size: pageSize },
    });
  },

  getTemplateTags: (search?: string, page?: number, pageSize?: number) => {
    return ApiService.getList<TemplateTagRes[]>("panel/template-tags/", {
      params: { search, page, page_size: pageSize },
    });
  },

  createScan: (data: ScanFormData) => {
    const { scan_frequency, custom_start_time, custom_weekdays, ...scanData } =
      data;

    const payload = {
      ...scanData,
      asset_group: data.asset_group ? [data.asset_group.value] : [],
      template_ids: data.template_ids?.map((t) => t.value) || [],
      template_tags: data.template_tags?.map((t) => t.value) || [],
    };

    return ApiService.post<{ id: number; scan_history_id: number }>(
      SCANS_ENDPOINTS.SCANS,
      payload
    );
  },

  updateScan: (id: string, data: Partial<ScanFormData>) => {
    const { scan_frequency, custom_start_time, custom_weekdays, ...scanData } =
      data;

    const payload = {
      ...scanData,
      asset_group: data.asset_group ? [data.asset_group.value] : undefined,
      template_ids: data.template_ids?.map((t: any) => t.value),
      template_tags: data.template_tags?.map((t: any) => t.value),
    };

    return ApiService.patch<Scan>(SCANS_ENDPOINTS.SCAN_DETAILS(id), payload);
  },

  createScanSchedule: (data: Partial<ScanSchedule> & { scan: number }) => {
    return ApiService.post<ScanSchedule>(SCANS_ENDPOINTS.SCAN_SCHEDULES, data);
  },

  updateScanSchedule: (id: string, data: Partial<ScanSchedule>) => {
    return ApiService.patch<ScanSchedule>(
      SCANS_ENDPOINTS.SCAN_SCHEDULE_DETAILS(id),
      data
    );
  },
  deleteScan: (id: string) => {
    return ApiService.delete(SCANS_ENDPOINTS.SCAN_DETAILS(id));
  },

  cancelScan: (scanId: string, historyId: string) => {
    return ApiService.post(SCANS_ENDPOINTS.CANCEL_SCAN(scanId, historyId));
  },
};
