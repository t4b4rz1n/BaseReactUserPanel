import { Calendar, Bug, Hammer } from "lucide-react";
import { useTranslation } from "react-i18next";
import AssetDrawerTabSection from "./AssetDrawerTabSection";

interface VulnerabilityType {
  id: number;
  assetId: number;
  severity: "high" | "low" | "medium";
  title: string;
  status: "open" | "inProgress" | "fixed";
  discoveredAt: string;
  cvssScore: number;
}

const fakeVulnerabilities: VulnerabilityType[] = [
  {
    id: 1,
    assetId: 101,
    severity: "high",
    title: "SQLi",
    status: "open",
    discoveredAt: "2025-07-15",
    cvssScore: 9.0,
  },
  {
    id: 2,
    assetId: 101,
    severity: "medium",
    title: "XSS",
    status: "inProgress",
    discoveredAt: "2025-06-10",
    cvssScore: 6.5,
  },
  {
    id: 3,
    assetId: 102,
    severity: "low",
    title: "Info Leak",
    status: "fixed",
    discoveredAt: "2025-05-20",
    cvssScore: 3.1,
  },
];

const AssetDrawerVulnerabilitiesTab = () => {
  const { t } = useTranslation("assets");

  return (
    <AssetDrawerTabSection
      title={t("assetDetails.tabs.Vulnerabilities")}
      icon={<Bug className="w-6 h-6 text-primary" />}
    >
      <div className="w-full text-white">
        {/* Header */}
        <div className="grid grid-cols-4 px-4 py-2 text-sm font-semibold border-b border-white/10">
          <div>{t("assetDetails.title")}</div>
          <div>{t("assetDetails.severity")}</div>
          <div>{t("assetDetails.date")}</div>
          <div>{t("assetDetails.status")}</div>
        </div>

        {fakeVulnerabilities.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-4 px-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors text-white/80 text-sm"
          >
            <span className="text-white">{item.title}</span>
            <span
              className={`font-bold ${
                item.severity === "low"
                  ? "text-success"
                  : item.severity === "high"
                  ? "text-error"
                  : "text-info"
              }`}
            >
              {t(`assetDetails.${item.severity}`)}
            </span>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-white/50 pb-0.5" />
              <span>{new Date(item.discoveredAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Hammer size={14} className="text-white/50 pb-0.5" />
              <span>{t(`assetDetails.${item.status}`)}</span>
            </div>
          </div>
        ))}
      </div>
    </AssetDrawerTabSection>
  );
};

export default AssetDrawerVulnerabilitiesTab;
