// src/features/assets/hooks/useAssetGroupEdit.ts

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { assetsApi } from "../api/assets.api";
import {
  AssetGroup,
  CreateAssetGroupData,
  ScanFrequency,
} from "../types/assets.types";

export interface AssetGroupEditData {
  assetGroup: AssetGroup;
  enumeration?: {
    id: number;
    asset_group: number;
    ports: string;
    custom_ports: string;
    auto_discovery: boolean;
  };
  schedule?: {
    id: number;
    enumeration: number;
    scan_frequency: string;
    custom_start_time: string;
    custom_weekdays: string;
  };
}

export const useAssetGroupEdit = (
  assetGroupId: string | null,
  isOpen: boolean
) => {
  // Step 1: Get asset group details
  const {
    data: assetGroup,
    isLoading: isLoadingGroup,
    error: groupError,
  } = useQuery({
    queryKey: ["assetGroupDetails", assetGroupId],
    queryFn: () =>
      assetsApi.getAssetGroupDetails(assetGroupId!).then((res) => {
        return res.data;
      }),
    enabled: !!assetGroupId && isOpen,
    staleTime: 0,
  });

  // Step 2: Get enumeration details if enumeration exists
  const {
    data: enumeration,
    isLoading: isLoadingEnumeration,
    error: enumerationError,
  } = useQuery({
    queryKey: ["enumerationDetails", assetGroup?.enumeration?.enumeration_id],
    queryFn: () =>
      assetsApi
        .getEnumerationDetails(assetGroup!.enumeration!.enumeration_id)
        .then((res) => {
          return res.data;
        }),
    enabled: !!assetGroup?.enumeration?.enumeration_id && isOpen,
    staleTime: 0,
  });

  // Step 3: Get enumeration schedule by enumeration ID
  const {
    data: schedule,
    isLoading: isLoadingSchedule,
    error: scheduleError,
  } = useQuery({
    queryKey: ["enumerationSchedule", enumeration?.id],
    queryFn: () =>
      assetsApi.getEnumerationSchedule(enumeration!.schedule_id).then((res) => {
        return res.data;
      }),
    enabled: !!enumeration?.id && !!enumeration?.schedule_id && enumeration.schedule_id !== null && isOpen,
    staleTime: 0,
  });

  const isLoading = isLoadingGroup || isLoadingEnumeration || isLoadingSchedule;
  const hasError = groupError || enumerationError || scheduleError;

  // Transform data into form format with useMemo
  const formData = useMemo((): CreateAssetGroupData | null => {
    if (!assetGroup) return null;

    let rootDomains = "";
    if (assetGroup.root_domains) {
      if (
        Array.isArray(assetGroup.root_domains) &&
        assetGroup.root_domains.length > 0
      ) {
        const domains = assetGroup.root_domains
          .filter((domain: any) => {
            if (typeof domain === "string") {
              return domain.trim() !== "";
            }
            return (
              domain &&
              typeof domain === "object" &&
              (domain.host || domain.name)
            );
          })
          .map((domain: any) => {
            if (typeof domain === "string") {
              return domain.trim();
            }
            return domain.host || domain.name || String(domain);
          })
          .filter(Boolean);

        rootDomains = domains.join("\n");
      } else if (typeof assetGroup.root_domains === "string") {
        rootDomains = (assetGroup.root_domains as string).trim();
      }
    }

    const hasCustomPorts =
      enumeration?.enumeration_custom_ports &&
      enumeration.enumeration_custom_ports.trim() !== "";
    const portScanType = hasCustomPorts
      ? "custom"
      : (enumeration?.enumeration_ports as any) || "1000";

    // [Populate form with schedule data if it exists
    const finalFormData = {
      name: assetGroup.name,
      root_domains: rootDomains,
      enumeration_ports: hasCustomPorts ? "custom" : portScanType,
      enumeration_custom_ports: enumeration?.enumeration_custom_ports || "",
      auto_discovery: enumeration?.auto_discovery || false,
      scan_frequency: (schedule?.scan_frequency as ScanFrequency) || "none",
      custom_start_time: schedule?.custom_start_time || "",
      custom_weekdays: schedule?.custom_weekdays || "",
      worker_group: assetGroup.worker_group,
    };

    return finalFormData;
  }, [assetGroup, enumeration, schedule]);

  return {
    data: assetGroup
      ? {
          assetGroup,
          enumeration,
          schedule,
        }
      : null,
    formData,
    isLoading,
    hasError,
    error: hasError ? groupError || enumerationError || scheduleError : null,
  };
};
