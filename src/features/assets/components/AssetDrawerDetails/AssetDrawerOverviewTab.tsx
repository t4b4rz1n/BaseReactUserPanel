import { useTranslation } from "react-i18next";
import { Asset } from "../../types/assets.types";
import AssetDrawerBasicInfo from "./AssetDrawerBasicInfo";
import AssetDrawerContentInfo from "./AssetDrawerContentInfo";
import AssetDrawerMeta from "./AssetDrawerMeta";
import AssetDrawerOverviewHttpResponse from "./AssetDrawerOverviewHttpResponse";
import AssetDrawerTabSection from "./AssetDrawerTabSection";
import { Server, FileText } from "lucide-react";

const AssetDrawerOverviewTab = ({ asset }: { asset: Asset }) => {
  const { t } = useTranslation("assets");

  return (
    <div>
      <AssetDrawerTabSection
        icon={<Server size={20} className="text-primary" />}
        title={t("assetDetails.networkInformation")}
      >
        <div className="flex items-start justify-between gap-10">
          <AssetDrawerBasicInfo
            enumeration_history={asset.enumeration_history}
            group={asset.group}
            port={asset.port}
          />
          <AssetDrawerContentInfo
            scanned_count={asset.scanned_count}
            cname={asset.cname}
            content_length={asset.content_length}
          />
          <AssetDrawerMeta
            created_at={asset.created_at}
            updated_at={asset.updated_at}
          />
        </div>
      </AssetDrawerTabSection>
      <AssetDrawerTabSection
        icon={<FileText size={20} className="text-primary" />}
        title={t("assetDetails.httpResponse")}
      >
        <AssetDrawerOverviewHttpResponse />
      </AssetDrawerTabSection>
    </div>
  );
};

export default AssetDrawerOverviewTab;
