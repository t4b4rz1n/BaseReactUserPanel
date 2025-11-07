import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { assetsApi } from "../api/assets.api";

interface BulkScanPayload {
  name: string;
  template_ids: number[];
  template_tags: number[];
  assets?: number[];
  asset_groups?: number[];
}

export const useBulkScan = (
  onSuccess?: () => void,
  onClearSelection?: () => void
) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { setSnackbar } = useAlert((state) => state);

  const handleSuccess = (scanId: number, historyId: number) => {
    queryClient.invalidateQueries({ queryKey: ["scans"] });
    queryClient.invalidateQueries({ queryKey: ["assetGroups"] });
    setSnackbar({
      open: true,
      message: "Bulk scan started successfully!",
      severity: "success",
    });

    if (onClearSelection) {
      onClearSelection();
    }

    navigate(`/scans/${scanId}/loading?historyID=${historyId}`);
    if (onSuccess) {
      onSuccess();
    }
  };

  const bulkScanMutation = useMutation({
    mutationFn: async (data: BulkScanPayload) => {
      const scanResponse = await assetsApi.bulkScan(data);
      const scanId = scanResponse.data?.scan_id;

      if (!scanId) {
        throw new Error("No scan ID returned from bulk scan creation");
      }

      let historyId = scanResponse.data?.scan_history_id;

      if (!historyId) {
        const historiesResponse = await assetsApi.getScanHistories(scanId);

        historyId = historiesResponse.data.results[0]?.id;

        if (!historyId) {
          throw new Error("Could not retrieve scan history ID");
        }
      }

      return { scanId, historyId };
    },
    onSuccess: ({ scanId, historyId }) => handleSuccess(scanId, historyId),
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to create bulk scan",
        severity: "error",
      });
    },
  });

  return {
    bulkScan: bulkScanMutation.mutate,
    isBulkScanning: bulkScanMutation.isPending,
  };
};
