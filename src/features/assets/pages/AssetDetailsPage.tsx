import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, Database } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import Button from "../../../components/Button";
import AssetList from "../components/AssetList";
import AssetListToolbar from "../components/AssetListToolbar";
import AssetBulkToolbar from "../components/AssetBulkToolbar";
import DeleteAssetModal from "../components/DeleteAssetModal";
import Pagination from "../../../components/Pagination";
import CompareAssets from "../components/CompareAssets";
import { useAssets } from "../hooks/useAssets";
import { useManageAssets } from "../hooks/useManageAssets";
import { useAssetsStore } from "../store/assets.store";
import { Asset } from "../types/assets.types";

const AssetDetailsPage: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [assetToDelete, setAssetToDelete] = useState<Asset | null>(null);

  const { deleteAsset, isDeleting } = useManageAssets(() => {
    setAssetToDelete(null);
  });

  useEffect(() => {
    if (!groupId) {
      navigate("/assets", { replace: true });
    }
  }, [groupId, navigate]);

  const {
    assets,
    pagination,
    isLoading,
    assetGroupDetails,
    isGroupDetailsLoading,
  } = useAssets(groupId);

  const {
    assetPage,
    setAssetPage,
    isCompareMode,
    assetPageSize,
    setAssetPageSize,
    setCompareMode,
    clearAssetSelection,
    selectedAssetIds,
  } = useAssetsStore((state) => ({
    assetPage: state.assetPage,
    assetPageSize: state.assetPageSize,
    setAssetPage: state.setAssetPage,
    setAssetPageSize: state.setAssetPageSize,
    isCompareMode: state.isCompareMode,
    setCompareMode: state.setCompareMode,
    clearAssetSelection: state.clearAssetSelection,
    selectedAssetIds: state.selectedAssetIds,
  }));

  const selectedAssets = assets.filter((asset) =>
    selectedAssetIds.has(asset.id)
  );

  const handleDeleteAsset = (asset: Asset) => {
    setAssetToDelete(asset);
  };

  const handleDeleteConfirm = () => {
    if (assetToDelete) {
      deleteAsset(assetToDelete.id.toString());
    }
  };

  useEffect(() => {
    return () => {
      setCompareMode(false);
      clearAssetSelection();
    };
  }, [setCompareMode, clearAssetSelection]);

  const handleBackNavigation = () => {
    queryClient.invalidateQueries({ queryKey: ["inventory-assets"] });
    queryClient.invalidateQueries({ queryKey: ["assetGroups"] });
    navigate("/assets");
  };

  if (!groupId) {
    return (
      <div className="text-center p-20">
        <span className="loading loading-lg"></span>
      </div>
    );
  }

  const isLoadingData = isLoading || isGroupDetailsLoading;
  return (
    <div className="relative min-h-screen text-white pt-12 pb-10 overflow-x-hidden">
      <div className="relative z-10 pb-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <Button variant="secondary" onClick={handleBackNavigation}>
              <ChevronLeft size={15} className="rtl:rotate-180" />
            </Button>
            {isGroupDetailsLoading && !assetGroupDetails ? (
              <div className="skeleton h-10 w-52 bg-white/10"></div>
            ) : (
              <h1 className="text-3xl font-bold font-mono tracking-wide flex items-center gap-3">
                <Database size={24} />
                {assetGroupDetails?.name}
              </h1>
            )}
          </div>
        </motion.div>

        <div className="relative z-20">
          <AssetListToolbar groupId={groupId} />
        </div>

        {!isCompareMode && <AssetBulkToolbar selectedAssets={selectedAssets} />}

        <div className="mt-6 relative z-10">
          {isCompareMode ? (
            <CompareAssets groupId={groupId} />
          ) : (
            <>
              <AssetList
                assets={assets}
                isLoading={isLoadingData}
                onDeleteAsset={handleDeleteAsset}
              />
              {!isLoadingData && (
                <Pagination
                  currentPage={assetPage}
                  totalPage={pagination.total}
                  pageSize={assetPageSize}
                  onPageChange={setAssetPage}
                  onPageSizeChange={setAssetPageSize}
                />
              )}
            </>
          )}
        </div>
      </div>

      <DeleteAssetModal
        isOpen={!!assetToDelete}
        onClose={() => setAssetToDelete(null)}
        onConfirm={handleDeleteConfirm}
        asset={assetToDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default AssetDetailsPage;
