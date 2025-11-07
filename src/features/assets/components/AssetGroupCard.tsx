import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { AssetGroup } from "../types/assets.types";
import {
  CheckCircle,
  Edit,
  MoreVertical,
  RefreshCw,
  Trash2,
  FileJson,
  FileText,
  Scan,
  XCircle,
} from "lucide-react";
import { FormatDuration } from "../../../core/FormatDuration";
import PassedTimeConverter from "../../../core/PassedTimeConverter";
import { useNavigate } from "react-router-dom";

interface AssetGroupCardProps {
  group: AssetGroup;
  isSelected: boolean;
  onToggleSelect: () => void;
  onDelete: () => void;
  onRediscover: () => void;
  onEdit: () => void;
  onExport: (format: "csv" | "json") => void;
  onScan: () => void;
  onCancelScan: () => void;
}

const getStatusChip = (status?: string, t?: any) => {
  if (!status)
    return (
      <div className="badge badge-ghost badge-sm gap-2">
        <FileText size={14} /> {t("assetGroupCard.notScanned")}
      </div>
    );
  switch (status) {
    case "finished":
      return (
        <div className="badge badge-success badge-sm badge-outline gap-1 text-xs">
          <CheckCircle size={12} />
          {t("assetGroupCard.finished")}
        </div>
      );
    case "scanning":
      return (
        <div className="badge badge-warning badge-sm badge-outline gap-1 text-xs">
          <span className="loading loading-spinner loading-xs"></span>
          {t("assetGroupCard.scanning")}
        </div>
      );
    case "cancelled":
      return (
        <div className="badge badge-error badge-sm badge-outline gap-1 text-xs">
          <XCircle size={12} />
          {t("assetGroupCard.statusTypes.cancelled")}
        </div>
      );
    case "failed":
      return (
        <div className="badge badge-error badge-sm badge-outline gap-1 text-xs">
          <XCircle size={12} />
          {t("assetGroupCard.statusTypes.failed")}
        </div>
      );
    case "running":
      return (
        <div className="badge badge-info badge-sm badge-outline gap-1 text-xs">
          <span className="loading loading-spinner loading-xs"></span>
          {t("assetGroupCard.statusTypes.running")}
        </div>
      );
    case "initializing":
      return (
        <div className="badge badge-info badge-sm badge-outline gap-1 text-xs">
          <span className="loading loading-spinner loading-xs"></span>
          {t("assetGroupCard.statusTypes.initializing")}
        </div>
      );
    default:
      return (
        <div className="badge badge-ghost badge-sm badge-outline gap-1 text-xs">
          {status}
        </div>
      );
  }
};

export const AssetGroupCard: React.FC<AssetGroupCardProps> = ({
  group,
  isSelected,
  onToggleSelect,
  onDelete,
  onRediscover,
  onEdit,
  onExport,
  onScan,
  onCancelScan,
}) => {
  const { t } = useTranslation("assets");
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleStatusClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (group.enumeration?.status === "scanning") {
      navigate(
        `/assets/${group.id}/loading?history_id=${group.enumeration.history_id}&asset_name=${group.name}&enumeration_id=${group.enumeration.enumeration_id}`
      );
    } else {
      navigate(`/assets/${group.id}`);
    }
  };

  const handleScanClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onScan();
  };

  return (
    <motion.div
      layout
      variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`relative p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-4
        ${
          isSelected
            ? "bg-primary/10 border-primary"
            : "bg-white/5 border-white/10 hover:border-white/20"
        }
        ${isMenuOpen ? "z-20" : "z-10"}`}
    >
      <div className="flex items-center" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          className="checkbox checkbox-primary"
          checked={isSelected}
          onChange={onToggleSelect}
        />
      </div>

      <div
        className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4 items-center cursor-pointer"
        // CHANGE 2: The main card area ALWAYS navigates to the details page.
        onClick={() => navigate(`/assets/${group.id}`)}
      >
        <div className="md:col-span-2">
          <p className="font-bold text-white truncate">{group.name}</p>
          <p className="text-xs text-white/50">
            {t("assetGroupCard.lastUpdated")}:{" "}
            {PassedTimeConverter(group.updated_at)}
          </p>
        </div>
        <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
          <div className="font-mono">
            <p className="text-xs text-white/60">
              {t("assetGroupCard.assets")}
            </p>
            <p className="text-lg font-bold text-white">{group.asset_count}</p>
          </div>
          <div className="font-mono">
            <p className="text-xs text-white/60">
              {t("assetGroupCard.duration")}
            </p>
            <p className="text-lg font-bold text-white">
              {FormatDuration(group.enumeration?.duration)}
            </p>
          </div>
          <div className="font-mono hidden md:block">
            <p className="text-xs text-white/60">
              {t("assetGroupCard.status")}
            </p>
            <div
              className="mt-1 flex justify-center"
              onClick={handleStatusClick}
            >
              {getStatusChip(group.enumeration?.status, t)}
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-end gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ... (rest of the component remains the same) ... */}
        <button
          onClick={handleScanClick}
          className="btn btn-primary btn-sm hidden md:inline-flex items-center gap-1.5"
        >
          <Scan size={16} />
          {t("assetGroupCard.actions.scan")}
        </button>

        <div
          className="dropdown dropdown-end"
          onFocus={() => setIsMenuOpen(true)}
          onBlur={() => setIsMenuOpen(false)}
        >
          <label tabIndex={0} className="btn btn-ghost btn-sm btn-circle">
            <MoreVertical size={18} />
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content menu p-2 shadow-2xl bg-base-200 rounded-lg w-52 z-[999] border border-white/20"
          >
            <li className="md:hidden">
              <button onClick={onScan}>
                <Scan size={16} /> {t("assetGroupCard.scanGroup")}
              </button>
            </li>
            <li>
              <button onClick={onEdit}>
                <Edit size={16} /> {t("assetGroupCard.editGroup")}
              </button>
            </li>
            {group.enumeration?.status == "scanning" ? (
              <li>
                <button
                  className="text-red-500 hover:bg-red-500/10"
                  onClick={onCancelScan}
                >
                  <XCircle size={16} /> {t("assetGroupCard.cancelScan")}
                </button>
              </li>
            ) : (
              <li>
                <button onClick={onRediscover}>
                  <RefreshCw size={16} /> {t("assetGroupCard.rediscoverAssets")}
                </button>
              </li>
            )}
            <div className="divider my-1 h-px bg-white/10"></div>
            <li className="menu-title px-4 pt-2 pb-1 text-xs">
              <span>{t("assetGroupCard.exportAssets")}</span>
            </li>
            <li>
              <button onClick={() => onExport("json")}>
                <FileJson size={16} /> {t("assetGroupCard.exportAsJson")}
              </button>
            </li>
            <li>
              <button onClick={() => onExport("csv")}>
                <FileText size={16} /> {t("assetGroupCard.exportAsCsv")}
              </button>
            </li>
            <div className="divider my-1 h-px bg-white/10"></div>
            <li>
              <button
                className="text-red-500 hover:bg-red-500/10"
                onClick={onDelete}
              >
                <Trash2 size={16} /> {t("assetGroupCard.deleteGroup")}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
