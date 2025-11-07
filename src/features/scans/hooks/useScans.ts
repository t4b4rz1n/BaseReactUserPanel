import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { scansApi } from "../api/scans.api";
import { useDebounce } from "../../../hooks/useDebounce";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { useScansStore } from "../store/scans.store";

export const useScans = (
  onDeleteSuccess?: () => void,
  onCancelSuccess?: () => void
) => {
  const queryClient = useQueryClient();
  const { setSnackbar } = useAlert();

  const { page, pageSize, searchTerm, scanFilters, setPage, setPageSize, setSearchTerm } =
    useScansStore();

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    data: scansData,
    isLoading: isLoadingScans,
    isFetching: isFetchingScans,
  } = useQuery({
    queryKey: ["scans", page, pageSize, debouncedSearchTerm, scanFilters],
    queryFn: () => scansApi.getScans(debouncedSearchTerm, page, pageSize, scanFilters),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });

  const { data: statsData, isLoading: isLoadingStats } = useQuery({
    queryKey: ["scanStats"],
    queryFn: () => scansApi.getScanStatistics(),
    select: (res) => res.data,
  });

  const { mutate: deleteScan, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => scansApi.deleteScan(id),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Scan deleted successfully.",
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["scans"] });
      queryClient.invalidateQueries({ queryKey: ["scanStats"] });
      if (onDeleteSuccess) {
        onDeleteSuccess();
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to delete scan.",
        severity: "error",
      });
    },
  });

  const { mutate: cancelScan, isPending: isCanceling } = useMutation({
    mutationFn: ({
      scanId,
      historyId,
    }: {
      scanId: string;
      historyId: string;
    }) => scansApi.cancelScan(scanId, historyId),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Scan cancel request sent.",
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["scans"] });
      queryClient.invalidateQueries({ queryKey: ["scanStats"] });
      if (onCancelSuccess) {
        onCancelSuccess();
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to cancel scan.",
        severity: "error",
      });
    },
  });

  return {
    scans: scansData?.results || [],
    pagination: {
      total: scansData?.total_pages || 0,
      page: scansData?.current_page || 1,
      pageSize: pageSize,
    },
    stats: statsData,
    setPage,
    setPageSize,
    setSearchTerm,
    searchTerm,
    isLoading: isLoadingScans || isLoadingStats || isFetchingScans,
    deleteScan,
    isDeleting,
    cancelScan,
    isCanceling,
  };
};
