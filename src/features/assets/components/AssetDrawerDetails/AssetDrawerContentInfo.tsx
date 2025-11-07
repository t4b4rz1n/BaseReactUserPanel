import { ArrowRightLeft, FileText, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const AssetDrawerContentInfo = ({
  cname,
  content_length,
  scanned_count,
}: {
  cname: string | null;
  content_length: number;
  scanned_count: number;
}) => {
  const { t } = useTranslation("assets");
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <ArrowRightLeft size={18} className="text-white/50 flex-shrink-0 pb-0.5" />
        <span className="font-semibold text-base">CNAME:</span>
        <span className="text-white/70 truncate text-base">
          {cname || t("common.na")}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <FileText size={18} className="text-white/50 flex-shrink-0 pb-0.5" />
        <span className="font-semibold text-base">
          {t("assetDetails.contentLength")}:
        </span>
        <span className="text-white/70 truncate text-base">
          {content_length || t("common.na")}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <CheckCircle size={18} className="text-white/50 flex-shrink-0 pb-0.5" />
        <span className="font-semibold text-base">
          {t("assetDetails.scannedCountTitle")}:
        </span>
        <span className="text-white/70 truncate text-base">
          {scanned_count}
        </span>
      </div>
    </div>
  );
};

export default AssetDrawerContentInfo;
