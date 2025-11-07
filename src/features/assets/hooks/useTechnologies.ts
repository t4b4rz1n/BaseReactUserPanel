import { useQuery } from "@tanstack/react-query";
import { assetsApi } from "../api/assets.api";
import { ApiResponse } from "../../../core/api/apiService";
import { Technology } from "../types/assets.types";
import { useDebounce } from "../../../hooks/useDebounce";

export const useTechnologies = (assetId?: string, search?: string) => {
  const debouncedSearch = useDebounce(search, 500); // Debounce the search term

  const { data, isLoading, isError } = useQuery({
    queryKey: ["technologies", assetId, debouncedSearch], // Add debouncedSearch to queryKey
    queryFn: () => {
      const endpoint = assetId
        ? `panel/all-assets/asset-group-technologies/?asset_group_id=${assetId}`
        : "panel/all-assets/technologies/";
      return assetsApi.getTechnologies(endpoint, debouncedSearch); // Pass debouncedSearch to API call
    },
    select: (res: ApiResponse<Technology[]>) => res.data,
  });

  return {
    data,
    isLoading,
    isError,
  };
};
