import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ApiResponse } from "../../../core/api/apiService";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { workersApi } from "../api/workers.api";
import {
  CreateWorkerData,
  TransferWorkerData,
  UpdateWorkerData,
} from "../types/workers.types";

export const useWorkers = (groupId: string) => {
  const queryClient = useQueryClient();
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const [deletingWorkerId, setDeletingWorkerId] = useState<string | null>(null);

  const invalidateWorkers = () => {
    queryClient.invalidateQueries({
      queryKey: ["workerGroupDetails", groupId],
    });
    queryClient.invalidateQueries({ queryKey: ["workerGroups"] });
  };

  const { data, isLoading } = useQuery({
    queryKey: ["workerGroupDetails", groupId],
    queryFn: () => workersApi.getWorkerGroupDetails(groupId),
    enabled: !!groupId,
    select: (res) => res.data,
  });

  const { mutate: createWorker, isPending: isCreating } = useMutation<
    ApiResponse<{ api_key: string }>,
    Error,
    CreateWorkerData
  >({
    mutationFn: (workerData: CreateWorkerData) =>
      workersApi.createWorker(workerData),
    onSuccess: (res) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      invalidateWorkers();
    },
    onError: (err: any) => {
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error",
      });
    },
  });

  const { mutate: updateWorker, isPending: isUpdating } = useMutation({
    mutationFn: ({
      workerId,
      data,
    }: {
      workerId: string;
      data: UpdateWorkerData;
    }) => workersApi.updateWorker(workerId, data),
    onSuccess: (res) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      invalidateWorkers();
    },
    onError: (err: any) => {
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error",
      });
    },
  });

  const { mutate: deleteWorker, isPending: isDeleting } = useMutation({
    mutationFn: (workerId: string) => {
      setDeletingWorkerId(workerId);
      return workersApi.deleteWorker(workerId);
    },
    onSuccess: (res) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      invalidateWorkers();
    },
    onError: (err: any) => {
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error",
      });
    },
    onSettled: () => {
      setDeletingWorkerId(null);
    },
  });

  const { mutate: transferWorker, isPending: isTransferring } = useMutation({
    mutationFn: (transferData: TransferWorkerData) =>
      workersApi.transferWorker(transferData),
    onSuccess: (res) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      invalidateWorkers();
    },
    onError: (err: any) => {
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error",
      });
    },
  });

  return {
    groupDetails: data,
    workers: data?.workers || [],
    isLoading,
    createWorker,
    isCreating,
    updateWorker,
    isUpdating,
    deleteWorker,
    isDeleting,
    deletingWorkerId,
    transferWorker,
    isTransferring,
  };
};
