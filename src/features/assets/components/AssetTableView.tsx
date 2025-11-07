import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Server,
  ShieldCheck,
  Hash,
  Clock,
  ArrowRightLeft,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { Asset } from "../types/assets.types";
import CopyButton from "../../../components/CopyButton";
import { getRelativeDate } from "../../../core/utils/getRelativeDate";
import AssetDetailsDrawer from "./AssetDrawerDetails/AssetDetailsDrawer"; // Import the drawer
import { AssetTechnologiesTooltip } from "./AssetTechnologiesTooltip"; // Import the better tooltip
import { IpCell } from "./IpCell";

interface AssetTableViewProps {
  assets: Asset[];
  selectedAssetIds: Set<number>;
  onToggleSelection: (id: number) => void;
  onToggleSelectAll?: () => void;
  onDeleteAsset?: (asset: Asset) => void;
  isLoading?: boolean;
}

const getStatusColor = (status: string | null) => {
  // ... (existing getStatusColor function)
  if (!status) return "badge-ghost";
  const statusCode = parseInt(status, 10);
  if (isNaN(statusCode)) return "badge-ghost";

  if (statusCode >= 200 && statusCode < 300) return "badge-success";
  if (statusCode >= 300 && statusCode < 400) return "badge-info";
  if (statusCode >= 400 && statusCode < 500) return "badge-warning";
  if (statusCode >= 500) return "badge-error";
  return "badge-ghost";
};

// No longer need TechIcon, AssetTechnologiesTooltip is better

const AssetTableRow: React.FC<{
  asset: Asset;
  isSelected: boolean;
  onToggleSelection: () => void;
  onDeleteAsset?: (asset: Asset) => void;
  onRowClick: () => void; // Add prop to handle row click
  index: number;
}> = ({
  asset,
  isSelected,
  onToggleSelection,
  onDeleteAsset,
  onRowClick, // Get row click handler
  index,
}) => {
  const { t } = useTranslation("assets");

  const protocol = asset.port === "443" ? "https" : "http";
  const portString =
    asset.port && asset.port !== "80" && asset.port !== "443"
      ? `:${asset.port}`
      : "";
  const fullUrl = `${protocol}://${asset.host}${portString}`;
  const displayHost = `${asset.host}${portString}`;

  return (
    <motion.tr
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      className={`hover:bg-white/10 transition-all duration-200 border-white/5 cursor-pointer ${
        isSelected ? "bg-primary/20 hover:bg-primary/25" : ""
      }`}
      onClick={onRowClick} // Add click handler to the row
    >
      {/* Checkbox */}
      <td
        className="w-12"
        onClick={(e) => e.stopPropagation()} // Prevent row click when clicking checkbox
      >
        <label className="cursor-pointer p-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary checkbox-sm"
            checked={isSelected}
            onChange={onToggleSelection}
          />
        </label>
      </td>

      {/* Host/URL */}
      <td className="min-w-0">
        <div className="flex items-center gap-2">
          <Globe size={16} className="text-primary flex-shrink-0" />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <a
                className="font-bold text-white hover:text-primary transition-colors truncate text-sm"
                href={fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()} // Prevent row click
              >
                {displayHost}
              </a>
              <div onClick={(e) => e.stopPropagation()}>
                <CopyButton textToCopy={displayHost} />
              </div>
              {asset.is_root && (
                <div className="badge badge-primary badge-xs">
                  {t("common.root")}
                </div>
              )}
            </div>
            <div
              className="tooltip tooltip-right"
              data-tip={asset.title || t("common.noTitleFound")}
            >
              <span className="text-xs text-white/60 truncate cursor-help block w-48 max-w-48">
                {asset.title || t("common.noTitleFound")}
              </span>
            </div>
          </div>
        </div>
      </td>

      {/* IP Addresses */}
      <td className="hidden md:table-cell">
        <IpCell ipString={asset.ip} />
      </td>

      {/* Status */}
      <td>
        <span className={`badge badge-sm ${getStatusColor(asset.status)}`}>
          {asset.status || t("common.na")}
        </span>
      </td>

      {/* Port */}
      <td className="hidden lg:table-cell">
        <span className="font-mono text-sm">
          {asset.port || t("common.na")}
        </span>
      </td>

      {/* CNAME */}
      <td className="max-w-32 hidden xl:table-cell">
        <div
          className={`tooltip tooltip-right`}
          data-tip={
            asset.cname && asset.cname.length > 20 ? asset.cname : undefined
          }
        >
          <span className="text-sm text-white/70 truncate block">
            {asset.cname || t("common.na")}
          </span>
        </div>
      </td>

      {/* Technologies */}
      <td className="hidden lg:table-cell">
        {/* Use the better tooltip component */}
        <AssetTechnologiesTooltip technologies={asset.technologies} />
      </td>

      {/* Last Updated */}
      <td className="hidden md:table-cell">
        <span className="text-xs text-white/60 whitespace-nowrap">
          {getRelativeDate(new Date(asset.updated_at))}
        </span>
      </td>

      {/* Actions */}
      <td onClick={(e) => e.stopPropagation()}>
        {" "}
        {/* Prevent row click */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-xs btn-circle">
            <MoreVertical size={14} />
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content menu p-2 shadow-xl bg-base-200 rounded-lg w-32 z-50 border border-white/20"
          >
            <li>
              <button
                className="text-error text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteAsset?.(asset);
                }}
              >
                <Trash2 size={12} /> {t("assetCard.delete")}
              </button>
            </li>
          </ul>
        </div>
      </td>
    </motion.tr>
  );
};

export const AssetTableView: React.FC<AssetTableViewProps> = ({
  assets,
  selectedAssetIds,
  onToggleSelection,
  onToggleSelectAll,
  onDeleteAsset,
  isLoading = false,
}) => {
  const { t } = useTranslation("assets");
  const allSelected =
    assets.length > 0 &&
    assets.every((asset) => selectedAssetIds.has(asset.id));
  const someSelected = assets.some((asset) => selectedAssetIds.has(asset.id));

  // State to manage the drawer
  const [drawerAsset, setDrawerAsset] = useState<Asset | null>(null);

  // Effect to lock body scroll when drawer is open
  useEffect(() => {
    if (drawerAsset) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.removeAttribute("style");
    }
  }, [drawerAsset]);

  // Loading skeleton rows
  const LoadingSkeleton = () => (
    <>
      {Array.from({ length: 8 }).map((_, index) => (
        <motion.tr
          key={`skeleton-${index}`}
          className="border-white/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
        >
          <td className="w-12">
            <div className="skeleton w-4 h-4 rounded bg-white/10 animate-pulse"></div>
          </td>
          <td>
            <div className="flex items-center gap-2">
              <div className="skeleton w-4 h-4 rounded bg-white/10 animate-pulse"></div>
              <div className="flex flex-col gap-1">
                <div className="skeleton h-4 w-40 bg-white/10 animate-pulse"></div>
                <div className="skeleton h-3 w-24 bg-white/5 animate-pulse"></div>
              </div>
            </div>
          </td>
          <td className="hidden md:table-cell">
            <div className="flex flex-col gap-1">
              <div className="skeleton h-3 w-28 bg-white/10 animate-pulse"></div>
              <div className="skeleton h-3 w-32 bg-white/5 animate-pulse"></div>
            </div>
          </td>
          <td>
            <div className="skeleton h-6 w-16 rounded-full bg-white/10 animate-pulse"></div>
          </td>
          <td className="hidden lg:table-cell">
            <div className="skeleton h-4 w-12 bg-white/10 animate-pulse"></div>
          </td>
          <td className="hidden xl:table-cell">
            <div className="skeleton h-4 w-20 bg-white/10 animate-pulse"></div>
          </td>
          <td className="hidden lg:table-cell">
            <div className="flex gap-1">
              <div className="skeleton w-4 h-4 rounded bg-white/10 animate-pulse"></div>
              <div className="skeleton w-4 h-4 rounded bg-white/10 animate-pulse"></div>
              <div className="skeleton w-4 h-4 rounded bg-white/5 animate-pulse"></div>
            </div>
          </td>
          <td className="hidden md:table-cell">
            <div className="skeleton h-4 w-16 bg-white/10 animate-pulse"></div>
          </td>
          <td>
            <div className="skeleton w-6 h-6 rounded-full bg-white/10 animate-pulse"></div>
          </td>
        </motion.tr>
      ))}
    </>
  );

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="overflow-x-auto bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 shadow-2xl"
      >
        <table className="table table-sm w-full">
          <thead className="sticky top-0 bg-black/50 backdrop-blur-sm z-10">
            <tr className="border-white/10">
              <th className="w-12 bg-black/30">
                <label className="cursor-pointer p-2">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary checkbox-sm"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected && !allSelected;
                    }}
                    onChange={onToggleSelectAll}
                  />
                </label>
              </th>
              <th className="text-white/80 font-semibold bg-black/30">
                <div className="flex items-center gap-2">
                  <Globe size={16} />
                  {t("assetTable.hostUrl")}
                </div>
              </th>
              <th className="text-white/80 font-semibold bg-black/30 hidden md:table-cell">
                <div className="flex items-center gap-2">
                  <Server size={16} />
                  {t("assetTable.ipAddresses")}
                </div>
              </th>
              <th className="text-white/80 font-semibold bg-black/30">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} />
                  {t("assetTable.status")}
                </div>
              </th>
              <th className="text-white/80 font-semibold bg-black/30 hidden lg:table-cell">
                <div className="flex items-center gap-2">
                  <Hash size={16} />
                  {t("assetTable.port")}
                </div>
              </th>
              <th className="text-white/80 font-semibold bg-black/30 hidden xl:table-cell">
                <div className="flex items-center gap-2">
                  <ArrowRightLeft size={16} />
                  {t("assetTable.cname")}
                </div>
              </th>
              <th className="text-white/80 font-semibold bg-black/30 hidden lg:table-cell">
                {t("assetTable.technologies")}
              </th>
              <th className="text-white/80 font-semibold bg-black/30 hidden md:table-cell">
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  {t("assetTable.updated")}
                </div>
              </th>
              <th className="text-white/80 font-semibold w-12 bg-black/30">
                {t("assetTable.actions")}
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <LoadingSkeleton />
            ) : (
              <AnimatePresence>
                {assets.map((asset, index) => (
                  <AssetTableRow
                    key={asset.id}
                    asset={asset}
                    isSelected={selectedAssetIds.has(asset.id)}
                    onToggleSelection={() => onToggleSelection(asset.id)}
                    onDeleteAsset={onDeleteAsset}
                    onRowClick={() => setDrawerAsset(asset)} // Set asset for drawer
                    index={index}
                  />
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </motion.div>

      {/* Render the drawer */}
      <AnimatePresence mode="wait">
        {drawerAsset && (
          <AssetDetailsDrawer
            asset={drawerAsset}
            setIsShow={() => setDrawerAsset(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};
