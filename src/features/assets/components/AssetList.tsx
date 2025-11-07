import React from "react";
import { Asset } from "../types/assets.types";
import { AnimatePresence, motion } from "framer-motion";
import { useAssetsStore } from "../store/assets.store";
import { Server } from "lucide-react";
import { AssetListItem } from "./AssetListItem";
import { AssetTableView } from "./AssetTableView";

interface AssetListProps {
  assets: Asset[];
  isLoading?: boolean;
  onDeleteAsset?: (asset: Asset) => void;
}

const AssetList: React.FC<AssetListProps> = ({
  assets,
  isLoading = false,
  onDeleteAsset,
}) => {
  const { selectedAssetIds, toggleAssetSelection, assetViewType } =
    useAssetsStore((state) => ({
      selectedAssetIds: state.selectedAssetIds,
      toggleAssetSelection: state.toggleAssetSelection,
      assetViewType: state.assetViewType,
    }));

  const handleToggleSelectAll = () => {
    const allSelected =
      assets.length > 0 &&
      assets.every((asset) => selectedAssetIds.has(asset.id));
    if (allSelected) {
      assets.forEach((asset) => {
        if (selectedAssetIds.has(asset.id)) {
          toggleAssetSelection(asset.id);
        }
      });
    } else {
      assets.forEach((asset) => {
        if (!selectedAssetIds.has(asset.id)) {
          toggleAssetSelection(asset.id);
        }
      });
    }
  };

  if (isLoading) {
    if (assetViewType === "table") {
      return (
        <AssetTableView
          assets={[]}
          selectedAssetIds={selectedAssetIds}
          onToggleSelection={toggleAssetSelection}
          onToggleSelectAll={handleToggleSelectAll}
          onDeleteAsset={onDeleteAsset}
          isLoading={true}
        />
      );
    }

    return (
      <motion.div
        className="space-y-3"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.05 } },
        }}
        initial="hidden"
        animate="show"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <motion.div
            key={`card-skeleton-${index}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl border-2 border-white/10 bg-white/5 flex gap-4"
          >
            <div className="flex items-start pt-1">
              <div className="skeleton w-4 h-4 rounded bg-white/10 animate-pulse"></div>
            </div>
            <div className="flex-1 flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="skeleton w-4 h-4 rounded bg-white/10 animate-pulse"></div>
                    <div className="skeleton h-5 w-48 bg-white/10 animate-pulse"></div>
                  </div>
                  <div className="skeleton h-4 w-32 mt-2 bg-white/5 animate-pulse"></div>
                </div>
                <div className="skeleton w-8 h-8 rounded-full bg-white/10 animate-pulse"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-3">
                <div className="space-y-2">
                  <div className="skeleton h-4 w-24 bg-white/10 animate-pulse"></div>
                  <div className="skeleton h-3 w-32 bg-white/5 animate-pulse"></div>
                </div>
                <div className="space-y-2">
                  <div className="skeleton h-4 w-20 bg-white/10 animate-pulse"></div>
                  <div className="skeleton h-3 w-16 bg-white/5 animate-pulse"></div>
                </div>
                <div className="space-y-2">
                  <div className="skeleton h-4 w-28 bg-white/10 animate-pulse"></div>
                  <div className="skeleton h-3 w-24 bg-white/5 animate-pulse"></div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (assets.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16 text-white/60"
      >
        <Server size={48} className="mx-auto mb-4 text-primary/40" />
        <p className="font-semibold">No Assets Found</p>
        <p className="text-sm">
          This asset group is empty or the selected scan history has no assets.
        </p>
      </motion.div>
    );
  }

  if (assetViewType === "table") {
    return (
      <AssetTableView
        assets={assets}
        selectedAssetIds={selectedAssetIds}
        onToggleSelection={toggleAssetSelection}
        onToggleSelectAll={handleToggleSelectAll}
        onDeleteAsset={onDeleteAsset}
        isLoading={false}
      />
    );
  }

  return (
    <motion.div
      className="space-y-3"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } },
      }}
      initial="hidden"
      animate="show"
    >
      <AnimatePresence>
        {assets.map((asset: Asset) => (
          <AssetListItem
            key={asset.id}
            asset={asset}
            isSelected={selectedAssetIds.has(asset.id)}
            onSelect={() => toggleAssetSelection(asset.id)}
            onDelete={onDeleteAsset}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default AssetList;
