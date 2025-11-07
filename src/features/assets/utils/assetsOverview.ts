import { TFunction } from "i18next";
export const getVulnerabilitiesBySeverity = (
  vulnerabilitiesBySeverity: {
    info?: number;
    low?: number;
    medium?: number;
  },
  t: TFunction<"assets">
) => {
  const severityCounts: Record<keyof typeof vulnerabilitiesBySeverity, number> =
    {
      info: vulnerabilitiesBySeverity.info || 0,
      low: vulnerabilitiesBySeverity.low || 0,
      medium: vulnerabilitiesBySeverity.medium || 0,
    };

  return Object.entries(severityCounts).map(([label, value]) => ({
    label: t(`overview.${label.charAt(0) + label.slice(1)}`),
    value,
  }));
};

export const getTopRiskiestAssetsChartData = (
  topRiskiest: Record<string, number>
) => {
  return Object.entries(topRiskiest)
    .map(([label, value]) => ({ label, value }))
    .slice(0, 5);
};

export const getMostUsedTechnologies = (
  mostUsedTechnologies: Record<string, number>
) => {
  return Object.entries(mostUsedTechnologies).map(([label, value]) => ({
    label,
    value,
  }));
};
