import { useQuery } from "@tanstack/react-query";
import { GitCommit, Minus, Plus, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { assetsApi } from "../api/assets.api";
import {
  Asset,
  AssetGroup,
  ChangedAsset,
  FieldChange,
} from "../types/assets.types";
import { AssetListItem } from "./AssetListItem";
import { motion } from "framer-motion";
import Select from "../../../components/Select";

const ChangedField: React.FC<{
  label: string;
  change: FieldChange<any>;
  t: any;
}> = ({ label, change, t }) => (
  <div className="flex items-center gap-2 text-xs">
    <span className="font-semibold text-white/70">{label}:</span>
    <span className="font-mono text-error line-through">
      {String(change.old ?? t("common.na"))}
    </span>
    <ArrowRight size={12} className="text-white/50" />
    <span className="font-mono text-success">
      {String(change.new ?? t("common.na"))}
    </span>
  </div>
);

const UnchangedField: React.FC<{
  label: string;
  change: FieldChange<any>;
  t: any;
}> = ({ label, change, t }) => (
  <div className="flex items-center gap-2 text-xs">
    <span className="font-semibold text-white/70">{label}:</span>
    <span className="font-mono text-white/80">
      {String(change.default ?? t("common.na"))}
    </span>
  </div>
);

const ChangedAssetCard: React.FC<{ asset: ChangedAsset; t: any }> = ({
  asset,
  t,
}) => {
  const changedFields = Object.entries(asset).filter(
    ([key, value]) =>
      key !== "host" &&
      typeof value === "object" &&
      value !== null &&
      "old" in value &&
      "new" in value
  );

  const unchangedFields = Object.entries(asset).filter(
    ([key, value]) =>
      key !== "host" &&
      typeof value === "object" &&
      value !== null &&
      "default" in value &&
      !("old" in value) &&
      !("new" in value)
  );

  const hasChanges = changedFields.length > 0;
  const borderColor = hasChanges ? "border-warning/50" : "border-white/20";
  const bgColor = hasChanges ? "bg-warning/10" : "bg-white/5";

  return (
    <div className={`p-4 rounded-xl border-2 ${borderColor} ${bgColor}`}>
      <h4 className="font-bold text-white">{asset.host}</h4>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {changedFields.map(([key, value]) => (
          <ChangedField
            key={key}
            label={key}
            change={value as FieldChange<any>}
            t={t}
          />
        ))}
        {unchangedFields.map(([key, value]) => (
          <UnchangedField
            key={key}
            label={key}
            change={value as FieldChange<any>}
            t={t}
          />
        ))}
      </div>
    </div>
  );
};

interface CompareAssetsProps {
  groupId: string;
}

const CompareAssets: React.FC<CompareAssetsProps> = ({ groupId }) => {
  const { t } = useTranslation("assets");
  const [historyId1, setHistoryId1] = useState<number | null>(null);
  const [historyId2, setHistoryId2] = useState<number | null>(null);

  useEffect(() => {
    setHistoryId1(null);
    setHistoryId2(null);
  }, [groupId]);

  const { data: assetGroup } = useQuery<AssetGroup>({
    queryKey: ["assetGroupDetails", groupId],
    queryFn: () =>
      assetsApi.getAssetGroupDetails(groupId).then((res) => res.data),
    enabled: !!groupId,
  });

  const enumerationId = assetGroup?.enumeration?.enumeration_id;

  const { data: historiesData } = useQuery({
    queryKey: ["enumerationHistories", enumerationId],
    queryFn: () => assetsApi.getAssetScanHistories(enumerationId!),
    enabled: !!enumerationId,
    select: (res) => res.data.history,
  });

  const { data: comparison, isLoading: isComparing } = useQuery({
    queryKey: ["compareHistories", historyId1, historyId2],
    queryFn: () => assetsApi.compareHistories(historyId1!, historyId2!),
    select: (res) => res.data,
    enabled: !!historyId1 && !!historyId2,
  });

  const renderComparisonSection = (
    title: string,
    assets: Asset[] | ChangedAsset[],
    icon: React.ReactNode,
    color: string,
    isChangeSection = false
  ) => {
    if (!assets || assets.length === 0) return null;

    return (
      <div className={`mt-6 border-t ${color} pt-4`}>
        <h3
          className={`text-lg font-bold flex items-center gap-2 mb-4 ${color.replace(
            "border",
            "text"
          )}`}
        >
          {icon}
          {title} ({assets.length})
        </h3>
        <div className="space-y-3">
          {assets.map((asset, index) =>
            isChangeSection ? (
              <ChangedAssetCard
                key={index}
                asset={asset as ChangedAsset}
                t={t}
              />
            ) : (
              <AssetListItem
                key={(asset as Asset).id || index}
                asset={asset as Asset}
                isSelected={false}
                onSelect={() => {}}
              />
            )
          )}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 bg-black/30 backdrop-blur-sm rounded-xl border border-white/10"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{t("compareAssets.title")}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <Select
          value={historyId1?.toString() ?? ""}
          onChange={(e) => setHistoryId1(Number(e.target.value))}
          options={
            historiesData?.map((h: any) => ({
              label: new Date(h.completed_at).toLocaleString(),
              value: h.id.toString(),
            })) || []
          }
        />
        <Select
          value={historyId2?.toString() ?? ""}
          onChange={(e) => setHistoryId2(Number(e.target.value))}
          options={
            historiesData?.map((h: any) => ({
              label: new Date(h.completed_at).toLocaleString(),
              value: h.id.toString(),
            })) || []
          }
        />
      </div>

      {isComparing && (
        <div className="text-center p-10">
          <span className="loading loading-lg"></span>
        </div>
      )}

      {comparison && (
        <div className="mt-6">
          {renderComparisonSection(
            t("compareAssets.newAssets"),
            comparison.news,
            <Plus />,
            "border-success"
          )}
          {renderComparisonSection(
            t("compareAssets.deletedAssets"),
            comparison.deletes,
            <Minus />,
            "border-error"
          )}
          {renderComparisonSection(
            t("compareAssets.changedAssets"),
            comparison.change,
            <GitCommit />,
            "border-warning",
            true
          )}
        </div>
      )}
    </motion.div>
  );
};

export default CompareAssets;
