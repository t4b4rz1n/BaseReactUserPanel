// src/features/scans/hooks/useScanDetails.ts

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { scansApi } from "../api/scans.api";

export const useScanDetails = (scanId: string) => {
  const [vulnerabilitiesPage, setVulnerabilitiesPage] = useState(1);
  const { data: scan, isLoading: isLoadingScan } = useQuery({
    queryKey: ["scanDetails", scanId],
    queryFn: () => scansApi.getScanDetails(scanId),
    enabled: !!scanId,
    select: (res) => res.data,
  });

  const historyId = scan?.history?.id.toString();

  const { data: vulnerabilitiesData, isLoading: isLoadingVulns } = useQuery({
    queryKey: ["vulnerabilities", scanId, historyId, vulnerabilitiesPage],
    queryFn: () =>
      scansApi.getVulnerabilities(scanId, historyId!, vulnerabilitiesPage, 5),
    enabled: !!historyId,
    select: (res) => res.data,
  });

  return {
    scan,
    historyId,
    vulnerabilities: vulnerabilitiesData?.results || [],
    vulnerabilitiesPagination: {
      total: vulnerabilitiesData?.total_pages || 0,
      page: vulnerabilitiesData?.current_page || 1,
      pageSize: 5,
    },
    setVulnerabilitiesPage,
    isLoading: isLoadingScan || isLoadingVulns,
  };
};