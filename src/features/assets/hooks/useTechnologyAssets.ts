import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { assetsApi } from "../api/assets.api";
import { ApiResponse, ApiResponseList } from "../../../core/api/apiService";
import { Asset } from "../types/assets.types";

export const useTechnologyAssets = (
  technologyId: number | null,
  page: number,
  pageSize: number = 10
) => {
  const { data, isLoading, isFetching, isError } = useQuery<
    ApiResponse<ApiResponseList<Asset[]>>,
    Error,
    ApiResponseList<Asset[]>
  >({
    queryKey: ["technologyAssets", technologyId, page],
    queryFn: () => {
      if (!technologyId) {
        return Promise.reject(new Error("Technology ID is required."));
      }
      return assetsApi.getAssetsByTechnology(technologyId, page, pageSize);
    },
    select: (res) => res.data,
    enabled: !!technologyId,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  return {
    data: data?.results || [],
    pagination: {
      page: data?.current_page || 1,
      total: data?.total_pages || 0,
      pageSize: data?.result_count || pageSize,
    },
    isLoading: isLoading || isFetching,
    isError,
  };
};
