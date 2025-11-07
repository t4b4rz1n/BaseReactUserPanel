// src/features/assets/components/HistoryMenu.tsx

import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { History, ServerOff, Check } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { assetsApi } from "../api/assets.api";
import { useAssetsStore } from "../store/assets.store";
import { AssetGroup, AssetScanHistory } from "../types/assets.types";
import PassedTimeConverter from "../../../core/PassedTimeConverter";
import Button from "../../../components/Button";
import CustomMenu from "../../../components/CustomMenu";

const SkeletonMenuItem: React.FC = () => (
  <motion.div
    className="flex items-center justify-between p-2 space-x-4"
    initial={{ opacity: 0.5 }}
    animate={{ opacity: [0.5, 1, 0.5] }}
    transition={{ duration: 1.5, repeat: Infinity }}
  >
    <div className="flex flex-col gap-2 flex-grow">
      <div className="skeleton h-4 w-3/4 rounded bg-white/10"></div>
      <div className="skeleton h-3 w-1/2 rounded bg-white/10"></div>
    </div>
  </motion.div>
);

interface HistoryMenuProps {
  groupId: string;
}

export const HistoryMenu: React.FC<HistoryMenuProps> = ({ groupId }) => {
  const { t } = useTranslation("assets");
  const { assetHistoryId, setAssetHistoryId } = useAssetsStore();
  const [hoveredHistory, setHoveredHistory] =
    useState<AssetScanHistory | null>();

  const { data: assetGroup } = useQuery<AssetGroup>({
    queryKey: ["assetGroupDetails", groupId],
    queryFn: () =>
      assetsApi.getAssetGroupDetails(groupId).then((res) => res.data),
    enabled: !!groupId,
  });

  const enumerationId = assetGroup?.enumeration?.enumeration_id;

  const { data: historiesData, status: historiesStatus } = useQuery({
    queryKey: ["enumerationHistories", enumerationId],
    queryFn: () => assetsApi.getAssetScanHistories(enumerationId!),
    enabled: !!enumerationId,
    select: (res) => res.data.history,
  });

  const handleApplyHistory = (id: number | null) => {
    setAssetHistoryId(id);
    setHoveredHistory(null);
  };

  const activeHistory = assetHistoryId
    ? historiesData?.find((h) => h.id === assetHistoryId)
    : null;

  const triggerButton = (
    <Button
      variant="ghost"
      icon={<History size={18} />}
      className="relative py-6"
    >
      <span className="truncate max-w-28">
        {activeHistory
          ? new Date(activeHistory.completed_at).toLocaleDateString()
          : t("historyMenu.history")}
      </span>
    </Button>
  );

  const menuContent = (
    <div className="flex w-auto min-w-[32rem] max-w-[40rem] bg-zinc-800/95 backdrop-blur-sm rounded-lg border border-white/10">
      {/* Panel 1: History List */}
      <div className="w-64 p-2 border-r border-white/10 flex-shrink-0">
        <p className="p-2 text-xs font-bold text-center text-white/50">
          {t("historyMenu.selectVersion")}
        </p>
        <ul className="space-y-1 max-h-60 overflow-y-auto">
          {historiesStatus === "pending" ? (
            <div className="space-y-1 p-2">
              <SkeletonMenuItem />
              <SkeletonMenuItem />
              <SkeletonMenuItem />
            </div>
          ) : (
            <>
              <li>
                <a
                  onMouseEnter={() => setHoveredHistory(null)}
                  onClick={() => handleApplyHistory(null)}
                  className={`flex items-center justify-between p-2 rounded-md transition-colors ${
                    assetHistoryId === null
                      ? "bg-primary/20 text-primary-content font-semibold"
                      : "hover:bg-white/10"
                  }`}
                >
                  <span>{t("historyMenu.latestScan")}</span>
                  {assetHistoryId === null && <Check size={16} />}
                </a>
              </li>
              <div className="divider my-1"></div>
              {historiesData?.map((h: AssetScanHistory) => (
                <li key={h.id}>
                  <a
                    onMouseEnter={() => setHoveredHistory(h)}
                    onClick={() => handleApplyHistory(h.id)}
                    className={`flex items-center justify-between p-2 rounded-md transition-colors ${
                      assetHistoryId === h.id
                        ? "bg-primary/20 text-primary-content font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    <span>
                      {new Date(h.completed_at).toLocaleDateString()}
                      <span className="text-sm text-white/85">
                        ({PassedTimeConverter(h.completed_at)})
                      </span>
                    </span>
                    {assetHistoryId === h.id && <Check size={16} />}
                  </a>
                </li>
              ))}
            </>
          )}

          {historiesStatus === "success" &&
            (!historiesData || historiesData.length === 0) && (
              <li className="p-4 text-center text-white/50">
                <ServerOff className="mx-auto mb-2" />
                <span className="text-sm">
                  {t("historyMenu.noScanHistory")}
                </span>
              </li>
            )}
        </ul>
      </div>

      {/* Panel 2: History Details */}
      <div className="w-64 flex-shrink-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredHistory ? hoveredHistory.id : "latest"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full p-4 flex flex-col justify-between"
          >
            {hoveredHistory ? (
              <>
                <div className="min-w-0">
                  <p className="font-bold text-white break-words">
                    {t("historyMenu.scanDetails")}
                  </p>
                  <p className="text-xs text-white/60 mb-4 break-words">
                    {new Date(hoveredHistory.completed_at).toLocaleString()}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/70">
                        {t("historyMenu.duration")}:
                      </span>
                      <span className="font-mono text-white/90">
                        {hoveredHistory.duration.split(".")[0]}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">
                        {t("historyMenu.newAssets")}:
                      </span>
                      <span
                        className={`font-mono ${
                          hoveredHistory.new_assets > 0
                            ? "text-success"
                            : hoveredHistory.new_assets < 0
                            ? "text-error"
                            : ""
                        }`}
                      >
                        {hoveredHistory.new_assets > 0
                          ? `+${hoveredHistory.new_assets}`
                          : hoveredHistory.new_assets}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center h-full flex flex-col justify-between">
                <div>
                  <p className="font-bold text-white">
                    {t("historyMenu.latestScan")}
                  </p>
                  <p className="text-xs text-white/60">
                    {t("historyMenu.viewingLiveData")}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full mt-4"
                  onClick={() => handleApplyHistory(null)}
                >
                  {t("historyMenu.switchToLive")}
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <CustomMenu
      trigger={triggerButton}
      className=""
      position="dropdown-end"
      customContent={true}
    >
      {menuContent}
    </CustomMenu>
  );
};
