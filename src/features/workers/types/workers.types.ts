export interface LinkedObject {
  id: number;
  name: string;
  type: string;
}

export interface WorkerGroup {
  id: number;
  name: string;
  photo: string;
  worker_count: number;
  linked_object: LinkedObject;
  worker_group_type: "is_tabarzin" | "is_private"
}

export interface Worker {
  id: number;
  name: string;
  ip_address: string;
  country: string;
  country_code: string;
  updated_at: string;
  is_public:boolean
}

export interface WorkerGroupDetails extends WorkerGroup {
  workers: Worker[];
}

export interface CreateWorkerGroupData {
  name: string;
  photo?: File | null;
}

export interface CreateWorkerData {
  user_id: number;
  name: string;
  ip_address: string;
  worker_group_id: number;
}

export interface UpdateWorkerData {
  name?: string;
  ip_address?: string;
  worker_group_id: number;
}

export interface TransferWorkerData {
  worker_id: number;
  new_group_id: number;
}
