import { AlertCircle, AlertTriangle, Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import AssetDrawerTabSection from "./AssetDrawerTabSection";

interface ExposureType {
  id: number;
  assetId: number;
  type: "openPort" | "sensitiveFile" | "publicAdminPanel";
  discoveredAt: string;
  riskLevel: "low" | "medium" | "high";
}

const fakeExposures: ExposureType[] = [
  {
    id: 1,
    assetId: 101,
    type: "openPort",
    discoveredAt: "2025-07-20",
    riskLevel: "medium",
  },
  {
    id: 2,
    assetId: 101,
    type: "publicAdminPanel",
    discoveredAt: "2025-07-21",
    riskLevel: "high",
  },
  {
    id: 3,
    assetId: 102,
    type: "sensitiveFile",
    discoveredAt: "2025-06-12",
    riskLevel: "low",
  },
];

const AssetDrawerExposuresTab = () => {
  const { t } = useTranslation("assets");

  return (
    <AssetDrawerTabSection
      title={t("assetDetails.tabs.Exposures")}
      icon={<AlertTriangle className="w-6 h-6 text-primary" />}
    >
      <div className="w-full text-white">
        <div className="grid grid-cols-3 px-4 py-2 text-sm font-semibold border-b border-white/10">
          <div>{t("assetDetails.type")}</div>
          <div>{t("assetDetails.severity")}</div>
          <div>{t("assetDetails.date")}</div>
        </div>
        {fakeExposures.map((item) => (
          <div className="grid grid-cols-3 px-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors text-white/80 text-sm">
            <div className="text-white ">{t(`assetDetails.${item.type}`)}</div>

            <div
              className={`font-bold ${
                item.riskLevel === "low"
                  ? "text-success"
                  : item.riskLevel === "high"
                  ? "text-error"
                  : "text-info"
              } flex items-center gap-2`}
            >
              <AlertCircle size={16} className="text-white/50 pb-0.5" />
              {t(`assetDetails.${item.riskLevel}`)}
            </div>

            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Calendar size={16} className="text-white/50 pb-0.5" />
              {new Date(item.discoveredAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </AssetDrawerTabSection>
  );
};

export default AssetDrawerExposuresTab;
