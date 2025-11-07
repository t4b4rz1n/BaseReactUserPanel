import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { assetsApi } from "../api/assets.api";

export const useManageAssets = (onDeleteSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const { setSnackbar } = useAlert((state) => state);

  const deleteAsset = useMutation({
    mutationFn: (id: string) => assetsApi.deleteAsset(id),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Asset deleted successfully!",
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      queryClient.invalidateQueries({ queryKey: ["assetGroups"] });
      queryClient.invalidateQueries({ queryKey: ["allAssets"] });
      queryClient.invalidateQueries({ queryKey: ["inventory-assets"] });
      if (onDeleteSuccess) {
        onDeleteSuccess();
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to delete asset.",
        severity: "error",
      });
    },
  });

  return {
    deleteAsset: deleteAsset.mutate,
    isDeleting: deleteAsset.isPending,
  };
};
