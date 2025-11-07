import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { AssetGroup } from "../types/assets.types";
import { AssetGroupCard } from "./AssetGroupCard";
import Pagination from "../../../components/Pagination";
import { Database } from "lucide-react";
import AssetGroupToolbar from "./AssetGroupToolbar";
import { useAssetsStore } from "../store/assets.store";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { assetsApi } from "../api/assets.api";
import DeleteAssetGroupModal from "./DeleteAssetGroupModal";
import RediscoverModal from "./RediscoverModal";
import CreateScanModal from "../../scans/components/CreateScanModal";
import { fetchAndDownloadJSON } from "../../../core/JsonExport";
import { fetchAndDownloadCSV } from "../../../core/CsvExport";

const AssetGroupSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="mt-6 space-y-4">
    {Array.from({ length: count }).map((_, index) => (
      <div
        key={index}
        className="skeleton h-24 w-full bg-white/5 rounded-xl"
      ></div>
    ))}
  </div>
);

interface AssetGroupListProps {
  assetGroups: AssetGroup[];
  isLoading: boolean;
  pagination: { page: number; total: number; pageSize: number };
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  deleteAssetGroup: (id: string) => void;
  isDeleting: boolean;
  rediscoverAssetGroup: (group: AssetGroup) => void;
  isRediscovering: boolean;
  cancelScan: (variables: { enumerationId: number; historyId: string }) => void;
  onEditRequest: (group: AssetGroup) => void;
}

const AssetGroupList: React.FC<AssetGroupListProps> = ({
  assetGroups,
  isLoading,
  pagination,
  setPage,
  setPageSize,
  deleteAssetGroup,
  isDeleting,
  rediscoverAssetGroup,
  isRediscovering,
  cancelScan,
  onEditRequest,
}) => {
  const { t } = useTranslation("assets");
  const { selectedGroupIds, toggleSelection, clearSelection } =
    useAssetsStore();
  const queryClient = useQueryClient();
  const { setSnackbar } = useAlert((state) => state);

  const [deleteTargets, setDeleteTargets] = useState<AssetGroup[]>([]);
  const [scanTarget, setScanTarget] = useState<AssetGroup | null>(null);
  const [rediscoverTarget, setRediscoverTarget] = useState<AssetGroup | null>(
    null
  );
  const deletingRef = useRef(false);

  useEffect(() => {
    if (deletingRef.current && !isDeleting && deleteTargets.length === 1) {
      setDeleteTargets([]);
      deletingRef.current = false;
    }
  }, [isDeleting, deleteTargets.length]);

  const selectedGroups = useMemo(
    () => assetGroups.filter((g) => selectedGroupIds.has(g.id)),
    [assetGroups, selectedGroupIds]
  );

  const handleDeleteConfirm = async () => {
    if (deleteTargets.length === 1) {
      deletingRef.current = true;
      deleteAssetGroup(String(deleteTargets[0].id));
    } else {
      const idsToDelete = deleteTargets.map((g) => g.id);
      try {
        const deletePromises = idsToDelete.map((id) =>
          assetsApi.deleteAssetGroup(String(id))
        );
        await Promise.all(deletePromises);

        setSnackbar({
          open: true,
          message: `${idsToDelete.length} asset groups deleted successfully.`,
          severity: "success",
        });

        setDeleteTargets([]);
        clearSelection();

        queryClient.invalidateQueries({ queryKey: ["assetGroups"] });
      } catch (error: any) {
        setSnackbar({
          open: true,
          message: error.message || "Failed to delete asset groups.",
          severity: "error",
        });
      }
    }
  };

  const handleRediscoverConfirm = () => {
    if (rediscoverTarget) {
      rediscoverAssetGroup(rediscoverTarget);
      setRediscoverTarget(null);
    }
  };

  const handleCancelScan = (group: AssetGroup) => {
    if (group.enumeration) {
      cancelScan({
        enumerationId: group.enumeration.enumeration_id,
        historyId: String(group.enumeration.history_id),
      });
    }
  };

  if (isLoading) {
    return <AssetGroupSkeleton />;
  }

  return (
    <>
      <div className="space-y-4">
        <AssetGroupToolbar
          selectedGroups={selectedGroups}
          onBulkDelete={() => setDeleteTargets(selectedGroups)}
          isDeleting={isDeleting && deleteTargets.length > 1}
        />
        <AnimatePresence>
          {assetGroups.length > 0 ? (
            assetGroups.map((group) => {
              const handleExport = (format: "json" | "csv") => {
                const endpoint = `panel/asset-groups/${group.id}/assets/`;
                const fileName = `${group.name}-assets`;
                if (format === "json") {
                  fetchAndDownloadJSON(endpoint, fileName);
                } else {
                  fetchAndDownloadCSV(endpoint, fileName);
                }
              };

              return (
                <AssetGroupCard
                  key={group.id}
                  group={group}
                  isSelected={selectedGroupIds.has(group.id)}
                  onToggleSelect={() => toggleSelection(group.id)}
                  onDelete={() => setDeleteTargets([group])}
                  onRediscover={() => setRediscoverTarget(group)}
                  onEdit={() => onEditRequest(group)}
                  onExport={handleExport}
                  onScan={() => setScanTarget(group)}
                  onCancelScan={() => handleCancelScan(group)}
                />
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-white/60 py-20"
            >
              <Database size={48} className="mx-auto mb-4 text-primary/50" />
              <p className="font-semibold">{t("assetGroups.noGroupsFound")}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <Pagination
          currentPage={pagination.page}
          totalPage={pagination.total}
          pageSize={pagination.pageSize}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>

      <DeleteAssetGroupModal
        isOpen={deleteTargets.length > 0}
        onClose={() => setDeleteTargets([])}
        onConfirm={handleDeleteConfirm}
        groups={deleteTargets}
        isLoading={isDeleting}
      />
      <RediscoverModal
        isOpen={!!rediscoverTarget}
        onClose={() => setRediscoverTarget(null)}
        onConfirm={handleRediscoverConfirm}
        group={rediscoverTarget}
        isLoading={isRediscovering}
      />
      <CreateScanModal
        isOpen={!!scanTarget}
        onClose={() => setScanTarget(null)}
        preselectedAssetGroup={
          scanTarget ? { value: scanTarget.id, label: scanTarget.name } : null
        }
      />
    </>
  );
};

export default AssetGroupList;
