import { Crown, Hash, History, Layers } from "lucide-react";
import { useTranslation } from "react-i18next";

const AssetDrawerBasicInfo = ({
  port,
  group,
  enumeration_history,
}: {
  port: string | null;
  group: number;
  enumeration_history: number;
}) => {
  const { t } = useTranslation("assets");
  return (
    <div className="flex gap-8 items-start">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <Hash size={18} className="text-white/50 pb-0.5" />
          <span className="font-semibold text-base">
            {t("assetDetails.ports")}:
          </span>
          <span className="text-white/70 text-base">
            {port || t("common.na")}
          </span>
          <Crown size={18} className="text-primary pb-0.5" />
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Layers size={18} className="text-white/50 pb-0.5" />
          <span className="font-semibold text-base ">
            {t("assetDetails.group")}:
          </span>
          <span className="text-white/70 text-base">{group}</span>
        </div>{" "}
        <div className="flex items-center gap-2 text-sm">
          <History size={18} className="text-white/50 pb-0.5" />
          <span className="font-semibold text-base ">
            {t("assetDetails.historyID")}:
          </span>
          <span className="text-white/70 text-base">
            {enumeration_history || t("common.na")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AssetDrawerBasicInfo;
