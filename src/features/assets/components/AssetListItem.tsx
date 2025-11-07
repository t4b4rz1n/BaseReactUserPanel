// src/features/assets/components/AssetListItem.tsx
import {
  ArrowRightLeft,
  Calendar,
  Clock,
  Globe,
  Hash,
  MoreVertical,
  Server,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import CopyButton from "../../../components/CopyButton";
import { getRelativeDate } from "../../../core/utils/getRelativeDate";
import { Asset, Technology } from "../types/assets.types";
import AssetDetailsDrawer from "./AssetDrawerDetails/AssetDetailsDrawer";

interface AssetListItemProps {
  asset: Asset;
  isSelected: boolean;
  onSelect: () => void;
  onDelete?: (asset: Asset) => void;
}

export const getStatusColor = (status: string | null) => {
  if (!status) return "badge-ghost";
  const statusCode = parseInt(status, 10);
  if (isNaN(statusCode)) return "badge-ghost";

  if (statusCode >= 200 && statusCode < 300) return "badge-success";
  if (statusCode >= 300 && statusCode < 400) return "badge-info";
  if (statusCode >= 400 && statusCode < 500) return "badge-warning";
  if (statusCode >= 500) return "badge-error";
  return "badge-ghost";
};

const TechIcon: React.FC<{ tech: Technology }> = ({ tech }) => {
  const fallbackUrl = "/technology-default.svg";

  return (
    <div
      className="tooltip"
      data-tip={`${tech.platform.name} ${tech.version || ""}`}
    >
      <img
        src={tech.platform.icon}
        alt={tech.platform.name}
        className="w-5 h-5 object-contain"
        onError={(e) => {
          e.currentTarget.src = fallbackUrl;
        }}
      />
    </div>
  );
};

export const AssetListItem: React.FC<AssetListItemProps> = ({
  asset,
  isSelected,
  onSelect,
  onDelete,
}) => {
  const { t } = useTranslation("assets");
  const ipList = asset.ip ? asset.ip.split(",") : [];
  const [isShowDrawer, setIsShowDrawer] = useState<boolean>(false);
  useEffect(() => {
    if (isShowDrawer) document.documentElement.style.overflow = "hidden";
    else document.documentElement.removeAttribute("style");
  }, [isShowDrawer]);

  const protocol = asset.port === "443" ? "https" : "http";
  const portString =
    asset.port && asset.port !== "80" && asset.port !== "443"
      ? `:${asset.port}`
      : "";
  const fullUrl = `${protocol}://${asset.host}${portString}`;
  const displayHost = `${asset.host}${portString}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`p-4 rounded-xl border-2 transition-all duration-300 delay-200 flex gap-4 cursor-pointer
       ${
         isShowDrawer
           ? " shadow-[0_0_6px_rgba(255,255,255,0.2)] scale-[0.985]"
           : " hover:shadow-[0_0_6px_rgba(255,255,255,0.2)] hover:scale-[0.985]"
       }
    ${
      isSelected ? "bg-primary/10 border-primary" : "bg-white/5 border-white/10"
    }`}
      onClick={() => {
        if (!isShowDrawer) setIsShowDrawer(true);
      }}
    >
      <div
        className="flex items-start pt-1"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="checkbox"
          className="checkbox checkbox-primary"
          checked={isSelected}
          onChange={onSelect}
        />
      </div>

      <div className="flex-1 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            {" "}
            <div className="flex items-center gap-2">
              <Globe size={18} className="text-primary flex-shrink-0" />
              <a
                onClick={(e) => e.stopPropagation()}
                className="text-lg font-bold text-white truncate hover:underline"
                href={fullUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {displayHost}
              </a>
              <CopyButton textToCopy={displayHost} />
              {asset.is_root && (
                <div className="badge badge-primary badge-outline">
                  {t("common.root")}
                </div>
              )}
            </div>
            <p className="text-sm text-white/60 truncate ml-7">
              {asset.title || t("common.noTitleFound")}
            </p>
          </div>

          <div
            className="dropdown dropdown-end"
            onClick={(e) => e.stopPropagation()}
          >
            <label tabIndex={0} className="btn btn-ghost btn-sm btn-circle">
              <MoreVertical size={18} />
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu p-2 shadow-2xl bg-base-200 rounded-lg w-40 z-50 border border-white/20"
            >
              <li>
                <a className="text-error" onClick={() => onDelete?.(asset)}>
                  <Trash2 size={16} /> {t("assetCard.delete")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-3 text-sm">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Server size={14} className="text-white/50 mt-1 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-semibold">
                  {t("assetCard.ipAddresses")}:
                </span>
                {ipList.length > 0 ? (
                  ipList.map((ip, index) => (
                    <div key={index} className="flex items-center gap-1">
                      <span className="font-mono text-accent text-xs">
                        {ip}
                      </span>
                      <CopyButton textToCopy={ip} />
                    </div>
                  ))
                ) : (
                  <span className="text-white/70">{t("common.na")}</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRightLeft
                size={14}
                className="text-white/50 flex-shrink-0"
              />
              <span className="font-semibold">CNAME:</span>
              <span className="text-white/70 truncate">
                {asset.cname || t("common.na")}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-white/50" />
              <span className="font-semibold">{t("assetList.status")}:</span>
              <span className={`badge ${getStatusColor(asset.status)}`}>
                {asset.status || t("common.na")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Hash size={14} className="text-white/50" />
              <span className="font-semibold">{t("assetCard.ports")}:</span>
              <span className="text-white/70">
                {asset.port || t("common.na")}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-white/50" />
              <span className="font-semibold">{t("assetCard.updated")}</span>
              <span className="text-white/70">
                {getRelativeDate(new Date(asset.updated_at))}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-white/50" />
              <span className="font-semibold">{t("assetCard.created")}</span>
              <span className="text-white/70">
                {new Date(asset.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {asset.technologies && asset.technologies.length > 0 && (
          <div className="border-t border-white/10 pt-3 mt-2 flex items-center flex-wrap gap-2">
            <span className="text-sm font-semibold text-white/70">
              {t("assetCard.technologies")}:
            </span>
            {asset.technologies.map((tech) => (
              <TechIcon key={tech.id} tech={tech} />
            ))}
          </div>
        )}
      </div>
      <AnimatePresence mode="wait">
        {isShowDrawer && (
          <AssetDetailsDrawer asset={asset} setIsShow={setIsShowDrawer} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
