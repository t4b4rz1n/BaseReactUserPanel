import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import AssetList from "../components/AssetList";
import AssetListToolbar from "../components/AssetListToolbar";
import AssetBulkToolbar from "../components/AssetBulkToolbar";
import DeleteAssetModal from "../components/DeleteAssetModal";
import Pagination from "../../../components/Pagination";
import { useAssetsStore } from "../store/assets.store";
import { useInventory } from "../hooks/useInventory";
import { useManageAssets } from "../hooks/useManageAssets";
import { Asset } from "../types/assets.types";

const InventoryPage: React.FC = () => {
  const { assets, pagination, isLoading } = useInventory();
  const queryClient = useQueryClient();
  const [assetToDelete, setAssetToDelete] = useState<Asset | null>(null);

  const { deleteAsset, isDeleting } = useManageAssets(() => {
    setAssetToDelete(null);
  });

  const {
    assetPage,
    setAssetPage,
    assetPageSize,
    setAssetPageSize,
    resetAssetContext,
    selectedAssetIds,
  } = useAssetsStore((state) => ({
    assetPage: state.assetPage,
    assetPageSize: state.assetPageSize,
    setAssetPage: state.setAssetPage,
    setAssetPageSize: state.setAssetPageSize,
    resetAssetContext: state.resetAssetContext,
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
    resetAssetContext();
    queryClient.invalidateQueries({ queryKey: ["inventory-assets"] });
  }, [resetAssetContext, queryClient]);

  return (
    <div className="relative z-10 pt-12 pb-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative z-20">
          <AssetListToolbar />
        </div>
      </motion.div>

      <AssetBulkToolbar selectedAssets={selectedAssets} />

      <div className="mt-6 relative z-10">
        <AssetList
          assets={assets}
          isLoading={isLoading}
          onDeleteAsset={handleDeleteAsset}
        />
        {!isLoading && (
          <Pagination
            currentPage={assetPage}
            totalPage={pagination.total}
            pageSize={assetPageSize}
            onPageChange={setAssetPage}
            onPageSizeChange={setAssetPageSize}
          />
        )}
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

export default InventoryPage;
