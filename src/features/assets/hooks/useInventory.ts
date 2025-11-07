import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { assetsApi } from "../api/assets.api";
import { useAssetsStore } from "../store/assets.store";

export const useInventory = () => {
  const { searchQuery, sortParams, filters, page, page_size } = useAssetsStore(
    (state) => ({
      searchQuery: state.assetSearchQuery,
      sortParams: state.assetSortParams,
      filters: state.assetFilters,
      page: state.assetPage,
      page_size: state.assetPageSize,
    })
  );

  const queryParams = useMemo(() => {
    const params: Record<string, any> = {
      page,
      page_size,
    };

    if (searchQuery && searchQuery.trim() !== "") {
      params.search = searchQuery.trim();
    }

    if (sortParams.column) {
      params.ordering =
        sortParams.direction === "desc"
          ? `-${sortParams.column}`
          : sortParams.column;
    }

    const { created_at_after, created_at_before, ...otherFilters } = filters;

    if (created_at_after) params.created_at_after = created_at_after;
    if (created_at_before) params.created_at_before = created_at_before;

    Object.entries(otherFilters).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        params[key] = value.join(",");
      } else if (value !== undefined && value !== null ) {
        params[key] = value;
      }
    });

    return params;
  }, [page, page_size, searchQuery, sortParams, filters]);

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["inventory-assets", queryParams],
    queryFn: () => {
      return assetsApi.getAllAssets(queryParams);
    },
    placeholderData: keepPreviousData,
    select: (res) => res.data,
    retry: 2,
    retryDelay: 1000,
  });

  return {
    assets: data?.results || [],
    pagination: {
      page: data?.current_page || 1,
      total: data?.total_pages || 0,
      pageSize: data?.result_count || 10,
    },
    isLoading: isLoading || isFetching,
    error,
  };
};
