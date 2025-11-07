import { ApiService } from "../../../core/api/apiService";
import {  CreateEnumerationPayload } from "../../assets/types/assets.types";

interface WorkerDistributionItem {
  country_code: string;
  count: number;
}

export const homeApi = {
  createAsset: (data: {name:string,root_domain:string}) => {
    return ApiService.post<{ id: number; name: string }>(`panel/assets/`, data);
  },
  createEnumeration: (data: CreateEnumerationPayload) => {
    return ApiService.post<{ id: number; enumeration_history_id: number }>(
      `panel/enumerations/`,
      data
    );
  },
  getWorkerDistribution: () => {
    return ApiService.get<WorkerDistributionItem[]>(
      `panel/worker-distribution/`
    );
  },
};
