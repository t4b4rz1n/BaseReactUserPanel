import { ApiService } from "../../../core/api/apiService";
import {
  CreateWorkerData,
  TransferWorkerData,
  UpdateWorkerData,
  Worker,
  WorkerGroup,
  WorkerGroupDetails,
} from "../types/workers.types";

const WORKERS_ENDPOINTS = {
  GROUPS: "panel/worker-groups/",
  GROUP_DETAILS: (groupId: string) => `panel/worker-groups/${groupId}/`,
  WORKERS: "panel/workers/",
  WORKER_DETAILS: (workerId: string) => `panel/workers/${workerId}/`,
  TRANSFER_WORKER: "panel/worker-groups/transfer-worker/",
};

export const workersApi = {
  // Worker Groups
  getWorkerGroups: (search?: string, page?: number, page_size?: number) => {
    return ApiService.getList<WorkerGroup[]>(WORKERS_ENDPOINTS.GROUPS, {
      params: { search, page, page_size },
    });
  },
  getWorkerGroupDetails: (groupId: string) => {
    return ApiService.get<WorkerGroupDetails>(
      WORKERS_ENDPOINTS.GROUP_DETAILS(groupId)
    );
  },
  createWorkerGroup: (data: FormData) => {
    return ApiService.post<WorkerGroup>(WORKERS_ENDPOINTS.GROUPS, data);
  },
  updateWorkerGroup: (groupId: string, data: FormData) => {
    return ApiService.patch<WorkerGroup>(
      WORKERS_ENDPOINTS.GROUP_DETAILS(groupId),
      data
    );
  },
  deleteWorkerGroup: (groupId: string) => {
    return ApiService.delete(WORKERS_ENDPOINTS.GROUP_DETAILS(groupId));
  },

  // Workers
  createWorker: (data: CreateWorkerData) => {
    return ApiService.post<{ api_key: string }>(
      WORKERS_ENDPOINTS.WORKERS,
      data
    );
  },
  updateWorker: (workerId: string, data: UpdateWorkerData) => {
    return ApiService.patch<Worker>(
      WORKERS_ENDPOINTS.WORKER_DETAILS(workerId),
      data
    );
  },
  deleteWorker: (workerId: string) => {
    return ApiService.delete(WORKERS_ENDPOINTS.WORKER_DETAILS(workerId));
  },
  transferWorker: (data: TransferWorkerData) => {
    return ApiService.post(WORKERS_ENDPOINTS.TRANSFER_WORKER, data);
  },
};
