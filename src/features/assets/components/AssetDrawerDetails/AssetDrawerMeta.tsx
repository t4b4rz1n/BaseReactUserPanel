import { Calendar, Clock } from "lucide-react";
import PassedTimeConverter from "../../../../core/PassedTimeConverter";
import { useTranslation } from "react-i18next";

const AssetDrawerMeta = ({
  created_at,
  updated_at,
}: {
  updated_at: string;
  created_at: string;
}) => {
  const { t } = useTranslation("assets");
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <Clock size={18} className="text-white/50 pb-0.5" />
        <span className="font-semibold text-base">{t("assetDetails.updated")}</span>
        <span className="text-white/70 text-base">{PassedTimeConverter(updated_at)}</span>
      </div>
      <div className="flex items-center gap-2">
        <Calendar size={18} className="text-white/50 pb-0.5" />
        <span className="font-semibold text-base">{t("assetDetails.created")}</span>
        <span className="text-white/70 text-base">
          {new Date(created_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default AssetDrawerMeta;
