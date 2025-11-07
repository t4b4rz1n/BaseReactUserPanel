// src/features/assets/hooks/useAssets.ts

import {
  keepPreviousData,
  useQuery,
  UseQueryResult,
  Query,
} from "@tanstack/react-query";
import { useAssetsStore } from "../store/assets.store";
import { assetsApi } from "../api/assets.api";
import { useMemo } from "react";

export interface AssetLoadingStatus {
  steps: string[];
  current_step: number;
  total_tasks: number;
  tasks_done: number;
}

export const useAssets = (groupId: string | undefined) => {
  const { searchQuery, sortParams, filters, page, page_size, historyId } =
    useAssetsStore((state) => ({
      searchQuery: state.assetSearchQuery,
      sortParams: state.assetSortParams,
      filters: state.assetFilters,
      page: state.assetPage,
      page_size: state.assetPageSize,
      historyId: state.assetHistoryId,
    }));

  const queryParams = useMemo(() => {
    const params: Record<string, any> = { page, page_size };

    if (searchQuery) params.search = searchQuery;
    if (historyId) params.enumeration_history_id = historyId;

    if (sortParams.column) {
      params.ordering =
        sortParams.direction === "desc"
          ? `-${sortParams.column}`
          : sortParams.column;
    }

    // Separate date filters from other filters
    const { created_at_after, created_at_before, ...otherFilters } = filters;

    if (created_at_after) params.created_at_after = created_at_after;
    if (created_at_before) params.created_at_before = created_at_before;

    // Process other filters (which are arrays)
    Object.entries(otherFilters).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        params[key] = value.join(",");
      }
    });

    return params;
  }, [page, page_size, searchQuery, sortParams, filters, historyId]);

  const isQueryEnabled = !!groupId;

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["assets", groupId, queryParams],
    queryFn: () => {
      if (!groupId)
        throw new Error(
          "Asset Group ID is required but was not provided to useAssets hook."
        );
      return assetsApi.getAssets(groupId, queryParams);
    },
    enabled: isQueryEnabled,
    placeholderData: keepPreviousData,
    select: (res) => res.data,
  });

  const { data: assetGroupDetails, isLoading: isGroupDetailsLoading } =
    useQuery({
      queryKey: ["assetGroupDetails", groupId],
      queryFn: () =>
        assetsApi.getAssetGroupDetails(groupId!).then((res) => res.data),
      enabled: isQueryEnabled,
    });

  return {
    assets: data?.results || [],
    pagination: {
      page: data?.current_page || 1,
      total: data?.total_pages || 0,
      pageSize: data?.result_count || 10,
    },
    assetGroupDetails,
    isLoading: isLoading || isFetching,
    isGroupDetailsLoading,
  };
};

export const useAssetLoadingStatus = (
  historyId: string | null
): UseQueryResult<AssetLoadingStatus, Error> => {
  const query = useQuery<AssetLoadingStatus, Error, AssetLoadingStatus>({
    queryKey: ["assetLoadingStatus", historyId],
    queryFn: async (): Promise<AssetLoadingStatus> => {
      const response = await assetsApi.getAssetLoadingStatus(historyId!);
      return response.data;
    },
    enabled: !!historyId,
    refetchInterval: (
      query: Query<AssetLoadingStatus, Error, AssetLoadingStatus>
    ) => {
      const data = query.state.data;
      if (
        data &&
        data.steps.length > 0 &&
        data.current_step >= data.steps.length - 1
      ) {
        return false;
      }
      return 3000;
    },
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    staleTime: 0,
  });

  return query;
};
