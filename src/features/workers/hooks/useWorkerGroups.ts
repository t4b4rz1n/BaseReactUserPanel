import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { useState } from "react";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { useWorkersStore } from "../store/workers.store";
import { workersApi } from "../api/workers.api";
import { ApiResponse, ApiResponseList } from "../../../core/api/apiService";
import { WorkerGroup } from "../types/workers.types";

export const useWorkerGroups = () => {
  const queryClient = useQueryClient();
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const { searchQuery, page, pageSize, setPage, setPageSize } =
    useWorkersStore();

  const [deletingGroupId, setDeletingGroupId] = useState<string | null>(null);

  const invalidateGroups = () => {
    queryClient.invalidateQueries({ queryKey: ["workerGroups"] });
  };

  const { data, isLoading, isFetching } = useQuery<
    ApiResponse<ApiResponseList<WorkerGroup[]>>,
    Error,
    ApiResponseList<WorkerGroup[]>
  >({
    queryKey: ["workerGroups", searchQuery, page, pageSize],
    queryFn: () => workersApi.getWorkerGroups(searchQuery, page, pageSize),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });

  const { mutate: createGroup, isPending: isCreating } = useMutation({
    mutationFn: (data: FormData) => workersApi.createWorkerGroup(data),
    onSuccess: (res) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      invalidateGroups();
    },
    onError: (err: any) => {
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error",
      });
    },
  });

  const { mutate: deleteGroup, isPending: isDeleting } = useMutation({
    mutationFn: (groupId: string) => {
      setDeletingGroupId(groupId);
      return workersApi.deleteWorkerGroup(groupId);
    },
    onSuccess: (res) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      if (data?.results.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        invalidateGroups();
      }
    },
    onError: (err: any) => {
      setSnackbar({
        open: true,
        message: err.message,
        severity: "error",
      });
    },
    onSettled: () => {
      setDeletingGroupId(null);
    },
  });

  return {
    groups: data?.results || [],
    pagination: {
      total: data?.total_pages || 0,
      page: data?.current_page || 1,
      pageSize: pageSize,
    },
    setPage,
    setPageSize,
    isLoading: isLoading || isFetching,
    createGroup,
    isCreating,
    deleteGroup,
    isDeleting,
    deletingGroupId,
  };
};
