import { useQuery } from "@tanstack/react-query";
import { homeApi } from "../api/home.api";

interface AggregatedWorkers {
  [countryCode: string]: {
    count: number;
    name: string;
  };
}

interface WorkerDistributionItem {
  country_code: string;
  count: number;
}

export const useWorkerMapData = () => {
  const { data: aggregatedData, isLoading } = useQuery<
    AggregatedWorkers,
    Error
  >({
    queryKey: ["workerDistributionForMap"],
    queryFn: async () => {
      const { data: workerList } = await homeApi.getWorkerDistribution();
      const aggregated = workerList.reduce(
        (acc: AggregatedWorkers, worker: WorkerDistributionItem) => {
          const code = worker.country_code.toUpperCase();

          if (!acc[code]) {
            acc[code] = { count: 0, name: code };
          }

          acc[code].count += worker.count;

          return acc;
        },
        {}
      );

      return aggregated;
    },
  });

  return {
    data: aggregatedData || {},
    isLoading: isLoading,
  };
};
