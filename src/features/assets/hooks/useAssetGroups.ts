import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { assetsApi } from "../api/assets.api";
import { useAssetsStore } from "../store/assets.store";
import { AssetGroup, CreateAssetGroupData } from "../types/assets.types";
import { cleanDeliveredUrlCookieUp } from "./useAutoAsset";

export const useAssetGroups = () => {
  const queryClient = useQueryClient();
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(10);
  const { searchQuery, assetGroupPage, setAssetGroupPage } = useAssetsStore(
    (state) => ({
      searchQuery: state.searchQuery,
      assetGroupPage: state.assetGroupPage,
      setAssetGroupPage: state.setAssetGroupPage,
    })
  );
  const [sortParams, setSortParams] = useState({
    column: "updated_at",
    direction: "desc",
  });

  const getOrdering = () => {
    return sortParams.direction === "desc"
      ? `-${sortParams.column}`
      : sortParams.column;
  };

  const { data, isLoading, isFetching } = useQuery({
    queryKey: [
      "assetGroups",
      assetGroupPage,
      pageSize,
      searchQuery,
      sortParams,
    ],
    queryFn: () => {
      const ordering = getOrdering();
      return assetsApi.getAssetGroups(
        searchQuery,
        assetGroupPage,
        pageSize,
        ordering
      );
    },
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });

  const invalidateAndRefetch = () => {
    queryClient.invalidateQueries({ queryKey: ["assetGroups"] });
  };

  const handleSort = (column: string) => {
    setSortParams((prev) => ({
      column,
      direction:
        prev.column === column && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  // Helper function for schedule management
  const handleScheduleOperation = async (
    operation: "create" | "update" | "delete",
    data: CreateAssetGroupData,
    enumerationId: number,
    scheduleId?: number
  ) => {
    const shouldHaveSchedule = data.scan_frequency !== "none";

    if (shouldHaveSchedule) {
      const scheduleData = {
        enumeration: enumerationId,
        scan_frequency: data.scan_frequency,
        custom_start_time: data.custom_start_time,
        custom_weekdays: data.custom_weekdays,
      };

      if (
        operation === "create" ||
        (operation === "update" && (!scheduleId || scheduleId === null))
      ) {
        return await assetsApi.createSchedule(scheduleData);
      } else if (operation === "update" && scheduleId && scheduleId !== null) {
        return await assetsApi.updateEnumerationSchedule(
          scheduleId,
          scheduleData
        );
      }
    } else {
      // User wants no schedule
      if (scheduleId && scheduleId !== null) {
        await assetsApi.deleteEnumerationSchedule(scheduleId);
      }
    }
  };

  const createAssetGroup = useMutation({
    mutationFn: async (data: CreateAssetGroupData) => {
      // Step 1: Create asset group
      const newAssetGroup = await assetsApi.createAssetGroup({
        name: data.name,
        root_domains: data.root_domains,
        worker_group: data.worker_group,
      });

      // Step 2: Create enumeration
      const newEnumeration = await assetsApi.createEnumeration({
        asset_group: newAssetGroup.data.id,
        enumeration_ports: data.enumeration_ports,
        enumeration_custom_ports: data.enumeration_custom_ports,
        auto_discovery: data.auto_discovery,
      });

      // Step 3: Handle schedule
      await handleScheduleOperation("create", data, newEnumeration.data.id);

      return {
        newAssetGroup: newAssetGroup.data,
        newEnumeration: newEnumeration.data,
      };
    },
    onSuccess: ({ newAssetGroup, newEnumeration }) => {
      setSnackbar({
        open: true,
        message: "Asset group created successfully!",
        severity: "success",
      });
      invalidateAndRefetch();
      navigate(
        `/assets/${newAssetGroup.id}/loading?history_id=${newEnumeration.enumeration_history_id}&asset_name=${newAssetGroup.name}&enumeration_id=${newEnumeration.id}`
      );

      cleanDeliveredUrlCookieUp();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message,
        severity: "error",
      });
    },
  });

  const updateAssetGroup = useMutation({
    mutationFn: async (variables: {
      id: string;
      data: CreateAssetGroupData;
      enumerationId?: number;
      scheduleId?: number;
    }) => {
      const { id, data, enumerationId, scheduleId } = variables;

      // Step 1: Update asset group
      const updatedAssetGroup = await assetsApi.updateAssetGroup(id, {
        name: data.name,
        root_domains: data.root_domains,
        worker_group: data.worker_group,
      });

      // Step 2: Update enumeration if it exists
      if (enumerationId) {
        await assetsApi.updateEnumeration(enumerationId, {
          asset_group: Number(id),
          enumeration_ports: data.enumeration_ports,
          enumeration_custom_ports: data.enumeration_custom_ports,
          auto_discovery: data.auto_discovery,
        });

        // Step 3: Handle schedule using helper function
        await handleScheduleOperation(
          "update",
          data,
          enumerationId,
          scheduleId
        );
      }

      return updatedAssetGroup;
    },
    onSuccess: (_, variables) => {
      setSnackbar({
        open: true,
        message: "Asset group updated successfully!",
        severity: "success",
      });

      invalidateAndRefetch();

      queryClient.invalidateQueries({
        queryKey: ["assetGroupDetails", variables.id],
      });

      if (variables.enumerationId) {
        queryClient.invalidateQueries({
          queryKey: ["enumerationDetails", variables.enumerationId],
        });
        //  Invalidate schedule query on success
        queryClient.invalidateQueries({
          queryKey: ["enumerationSchedule", variables.enumerationId],
        });
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message,
        severity: "error",
      });
    },
  });

  const deleteAssetGroup = useMutation({
    mutationFn: (id: string) => assetsApi.deleteAssetGroup(id),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Asset group deleted.",
        severity: "success",
      });
      invalidateAndRefetch();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to delete asset group.",
        severity: "error",
      });
    },
  });

  const bulkScanAssetGroups = useMutation({
    mutationFn: (data: any) => assetsApi.bulkScan(data),
    onSuccess: (response: any) => {
      const scanId = response.data.scan_id;
      const historyId = response.data.scan_history_id;
      setSnackbar({
        open: true,
        message: "Bulk scan started successfully!",
        severity: "success",
      });
      navigate(`/scans/${scanId}/loading?historyID=${historyId}`);
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to start bulk scan.",
        severity: "error",
      });
    },
  });
  const rediscoverAssetGroup = useMutation({
    mutationFn: (group: AssetGroup) => assetsApi.rediscoverAssetGroup(group.id),
    onSuccess: (response: any, group: AssetGroup) => {
      setSnackbar({
        open: true,
        message: `Rediscovery started for ${group.name}!`,
        severity: "success",
      });
      invalidateAndRefetch();
      const newHistoryId = response?.data?.history_id;
      if (group.enumeration && newHistoryId) {
        navigate(
          `/assets/${group.id}/loading?history_id=${newHistoryId}&asset_name=${group.name}&enumeration_id=${group.enumeration.enumeration_id}`
        );
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to start rediscovery.",
        severity: "error",
      });
    },
  });

  const cancelScan = useMutation({
    mutationFn: (variables: { enumerationId: number; historyId: string }) =>
      assetsApi.cancelScan(variables.enumerationId, variables.historyId),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Scan successfully cancelled.",
        severity: "success",
      });
      invalidateAndRefetch();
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
    assetGroups: data?.results || [],
    pagination: {
      page: data?.current_page || 1,
      total: data?.total_pages || 0,
      pageSize: data?.result_count || 10,
    },
    isLoading: isLoading || isFetching,
    setPage: setAssetGroupPage,
    setPageSize,
    createAssetGroup: createAssetGroup.mutate,
    isCreating: createAssetGroup.isPending,
    updateAssetGroup: updateAssetGroup.mutate,
    isUpdating: updateAssetGroup.isPending,
    deleteAssetGroup: deleteAssetGroup.mutate,
    isDeleting: deleteAssetGroup.isPending,
    bulkScanAssetGroups: bulkScanAssetGroups.mutate,
    isBulkScanning: bulkScanAssetGroups.isPending,
    rediscoverAssetGroup: rediscoverAssetGroup.mutate,
    isRediscovering: rediscoverAssetGroup.isPending,
    cancelScan: cancelScan.mutate,
    isCancelling: cancelScan.isPending,
    handleSort,
    sortParams,
  };
};
