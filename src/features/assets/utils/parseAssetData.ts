import { CreateAssetGroupData } from "../types/assets.types";

export const parseAssetData = (data: CreateAssetGroupData) => {
  const transformedRootDomains = data.root_domains
    ? data.root_domains
        .split(/[,\n]/)
        .map((domain) => domain.trim())
        .filter(Boolean)
        .join(",")
    : "";

  const isCustomPorts = data.enumeration_ports === "custom";

  const submitData: CreateAssetGroupData = {
    ...data,
    root_domains: transformedRootDomains,
    enumeration_ports: isCustomPorts ? null : data.enumeration_ports,
    enumeration_custom_ports: isCustomPorts
      ? data.enumeration_custom_ports || ""
      : "",
    custom_start_time:
      data.scan_frequency === "custom" ? data.custom_start_time : undefined,
    custom_weekdays:
      data.scan_frequency === "custom" ? data.custom_weekdays : undefined,
  };

  return submitData;
};
