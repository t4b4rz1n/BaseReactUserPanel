import { useQuery } from "@tanstack/react-query";
import { assetsApi } from "../api/assets.api";

export const useOverview = () => {
  const {
    data: overviewAssets,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["assets-overview"],
    queryFn: () => assetsApi.getAssetsOverview(),

    retry: 2,
    retryDelay: 500,
  });
  return { overviewAssets, isLoading, error };
};
