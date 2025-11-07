import { ApiService } from "../../../core/api/apiService";
import {
  Asset,
  AssetGroup,
  AssetScanHistory,
  AssetsOverviewType,
  CompareResult,
  CreateEnumerationPayload,
  CreateSchedulePayload,
  Technology,
} from "../types/assets.types";

const ASSETS_ENDPOINTS = {
  ASSET_GROUPS: "panel/assets/",
  ASSET_GROUP_DETAILS: (id: string) => `panel/assets/${id}/`,
  ASSETS_IN_GROUP: (groupId: string) => `panel/asset-groups/${groupId}/assets/`,
  ASSET_DETAILS: (id: string) => `panel/all-assets/${id}/`,
  ALL_ASSETS: "panel/all-assets/",
  BULK_SCAN: "panel/scans/bulk-create/",
  // Endpoint for getting the list of histories for a specific enumeration setup
  ENUMERATION_DETAILS: (enumerationId: number) =>
    `panel/enumerations/${enumerationId}/`,

  // Endpoint for comparing two specific history versions
  COMPARE_HISTORIES: (version1: number, version2: number) =>
    `panel/compare_histories/${version1}/${version2}/`,

  ENUMERATIONS: "panel/enumerations/",
  ENUMERATION_SCHEDULES: "panel/enumerations-schedules/",
  ASSET_REDISCOVERY: "panel/asset-rediscovery/",
  ASSET_STATUS: (historyId: string) => `panel/enumeration-status/${historyId}`,

  TECHNOLOGIES: (endpoint: string) => endpoint,
  ASSETS_BY_TECHNOLOGY: (technologyId: number) =>
    `panel/all-assets/filter-by-technology?technology_id=${technologyId}`,
  CANCEL_SCAN: (enumerationId: number, historyId: string) =>
    `panel/enumerations/${enumerationId}/histories/${historyId}/cancel-scan/`,
  ASSETS_OVERVIEW: "panel/overview/assets/",
};

export const assetsApi = {
  getTechnologies: (endpoint: string, search?: string) => {
    return ApiService.get<Technology[]>(
      ASSETS_ENDPOINTS.TECHNOLOGIES(endpoint),
      {
        params: { search },
      }
    );
  },

  // UPDATED: Added page and pageSize parameters for pagination.
  getAssetsByTechnology: (
    technologyId: number,
    page: number,
    pageSize: number
  ) => {
    return ApiService.getList<Asset[]>(
      ASSETS_ENDPOINTS.ASSETS_BY_TECHNOLOGY(technologyId),
      {
        params: { page, page_size: pageSize },
      }
    );
  },
  getAssetsOverview: () => {
    return ApiService.get<AssetsOverviewType>(ASSETS_ENDPOINTS.ASSETS_OVERVIEW);
  },
  getAssetGroups: (
    search?: string,
    page?: number,
    pageSize?: number,
    ordering?: string
  ) => {
    return ApiService.getList<AssetGroup[]>(ASSETS_ENDPOINTS.ASSET_GROUPS, {
      params: { search, page, page_size: pageSize, ordering },
    });
  },

  getAssets: (groupId: string, params: Record<string, any>) => {
    return ApiService.getList<Asset[]>(
      ASSETS_ENDPOINTS.ASSETS_IN_GROUP(groupId),
      { params }
    );
  },

  getAllAssets: (params: Record<string, any>) => {
    return ApiService.getList<Asset[]>(ASSETS_ENDPOINTS.ALL_ASSETS, { params });
  },

  getAssetFilterValues: (
    groupId: string | undefined,
    fieldName: string,
    search?: string
  ) => {
    const endpoint = groupId
      ? `${ASSETS_ENDPOINTS.ASSETS_IN_GROUP(groupId)}`
      : ASSETS_ENDPOINTS.ALL_ASSETS;

    return ApiService.get<{ [key: string]: string }[]>(endpoint, {
      params: {
        fieldname: fieldName,
        search: search,
      },
    });
  },

  getAssetScanHistories: (enumerationId: number) => {
    return ApiService.get<{ history: AssetScanHistory[] }>(
      ASSETS_ENDPOINTS.ENUMERATION_DETAILS(enumerationId)
    );
  },

  compareHistories: (version1: number, version2: number) => {
    return ApiService.get<CompareResult>(
      ASSETS_ENDPOINTS.COMPARE_HISTORIES(version1, version2)
    );
  },

  getAssetGroupDetails: (id: string) => {
    return ApiService.get<AssetGroup>(ASSETS_ENDPOINTS.ASSET_GROUP_DETAILS(id));
  },

  // Get enumeration details by ID
  getEnumerationDetails: (id: number) => {
    return ApiService.get<{
      id: number;
      asset_group: number;
      enumeration_ports: string;
      enumeration_custom_ports: string;
      auto_discovery: boolean;
      schedule_id: number;
    }>(`panel/enumerations/${id}/`);
  },

  // Get enumeration schedule by enumeration ID
  getEnumerationSchedule: (scheduleId: number) => {
    if (!scheduleId || scheduleId === null) {
      throw new Error(
        "Schedule ID is required for getting enumeration schedule"
      );
    }
    return ApiService.get<{
      id: number;
      enumeration: number;
      scan_frequency: string;
      custom_start_time: string;
      custom_weekdays: string;
    }>(`panel/enumerations-schedules/${scheduleId}/`);
  },

  // Update enumeration
  updateEnumeration: (id: number, data: CreateEnumerationPayload) => {
    return ApiService.patch(`panel/enumerations/${id}/`, data);
  },

  // Update enumeration schedule
  updateEnumerationSchedule: (id: number, data: CreateSchedulePayload) => {
    return ApiService.patch(`panel/enumerations-schedules/${id}/`, data);
  },

  // Delete enumeration schedule
  deleteEnumerationSchedule: (id: number) => {
    return ApiService.delete(`panel/enumerations-schedules/${id}/`);
  },

  createAssetGroup: (data: {
    name: string;
    root_domains: string;
    worker_group?: number | null;
  }) => {
    return ApiService.post<AssetGroup>(ASSETS_ENDPOINTS.ASSET_GROUPS, data);
  },

  createEnumeration: (data: CreateEnumerationPayload) => {
    return ApiService.post<{ id: number; enumeration_history_id: number }>(
      ASSETS_ENDPOINTS.ENUMERATIONS,
      data
    );
  },

  createSchedule: (data: CreateSchedulePayload) => {
    return ApiService.post(ASSETS_ENDPOINTS.ENUMERATION_SCHEDULES, data);
  },

  updateAssetGroup: (
    id: string,
    data: Partial<{
      name: string;
      root_domains: string;
      worker_group: number | null;
    }>
  ) => {
    return ApiService.patch<AssetGroup>(
      ASSETS_ENDPOINTS.ASSET_GROUP_DETAILS(id),
      data
    );
  },

  deleteAssetGroup: (id: string) => {
    return ApiService.delete(ASSETS_ENDPOINTS.ASSET_GROUP_DETAILS(id));
  },

  deleteAsset: (id: string) => {
    return ApiService.delete(ASSETS_ENDPOINTS.ASSET_DETAILS(id));
  },
  bulkScan: (data: any) => {
    return ApiService.post(ASSETS_ENDPOINTS.BULK_SCAN, data);
  },

  getScanHistories: (scanId: number) => {
    return ApiService.getList<{ id: number }[]>(
      `panel/scans/${scanId}/histories`
    );
  },
  rediscoverAssetGroup: (assetGroupId: number) => {
    return ApiService.post(ASSETS_ENDPOINTS.ASSET_REDISCOVERY, {
      asset_group_id: assetGroupId,
    });
  },

  getAssetLoadingStatus: (historyId: string) => {
    return ApiService.get<{
      steps: string[];
      current_step: number;
      total_tasks: number;
      tasks_done: number;
      status: string;
    }>(ASSETS_ENDPOINTS.ASSET_STATUS(historyId));
  },
  cancelScan: (enumerationId: number, historyId: string) => {
    return ApiService.post(
      ASSETS_ENDPOINTS.CANCEL_SCAN(enumerationId, historyId),
      {}
    );
  },
};
