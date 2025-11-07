import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Clock, ShieldOff } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { FormatDuration } from "../../../core/FormatDuration";
import PassedTimeConverter from "../../../core/PassedTimeConverter";
import { Scan } from "../types/scans.types";
import ScanActionMenu from "./ScanActionMenu";
import SeverityBreakdown from "./SeverityBreakdown";

interface ScanListItemProps {
  scan: Scan;
  onEdit: () => void;
  onDelete: () => void;
  onCancel: () => void;
}

const ScanListItem: React.FC<ScanListItemProps> = ({
  scan,
  onEdit,
  onDelete,
  onCancel,
}) => {
  const { t } = useTranslation("scans");
  const navigate = useNavigate();

  const statusMap = {
    finished: {
      icon: <CheckCircle className="text-success" size={16} />,
      text: t("scans.status.finished"),
      color: "text-success",
    },
    running: {
      icon: <Clock className="text-warning animate-spin" size={16} />,
      text: t("scans.status.running"),
      color: "text-warning",
    },
    initializing: {
      icon: <Clock className="text-info animate-pulse" size={16} />,
      text: t("scans.status.initializing"),
      color: "text-info",
    },
    failed: {
      icon: <AlertTriangle className="text-error" size={16} />,
      text: t("scans.status.failed"),
      color: "text-error",
    },
    cancelled: {
      icon: <ShieldOff className="text-gray-500" size={16} />,
      text: t("scans.status.cancelled"),
      color: "text-gray-500",
    },
  };

  const history = scan.history || {
    status: "cancelled",
    scan_time_elapsed: "0:00:00",
  };
  const status =
    statusMap[history.status as keyof typeof statusMap] || statusMap.cancelled;

  const handleItemClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (history.status === "running" || history.status === "initializing") {
      navigate(`/scans/${scan.id}/loading?historyID=${history.id}`);
    } else {
      // Default action: go to scan details/results
      navigate(`/scans/${scan.id}`);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.07)" }}
      className={`bg-white/5 p-4 rounded-xl border border-white/10 cursor-pointer`}
      onClick={handleItemClick} // Use the new handler here
    >
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
        <div className="md:col-span-2">
          <p className="font-bold text-white truncate">{scan.name}</p>
        </div>
        <div className="md:col-span-2">
          {scan.severity && <SeverityBreakdown severity={scan.severity} />}
        </div>
        <div className="text-xs text-white/60 space-y-1 font-mono md:col-span-2">
          <p>
            {t("scans.scanListItem.duration")}:{" "}
            <span className="text-white/80">
              {FormatDuration(history.scan_time_elapsed)}
            </span>
          </p>
          <p>
            {t("scans.scanListItem.lastUpdate")}:{" "}
            <span className="text-white/80">
              {PassedTimeConverter(scan.updated_at)}
            </span>
          </p>
        </div>
        <div className="flex items-center justify-end gap-4">
          <div
            className={`flex items-center gap-2 text-sm font-medium ${status.color} transition-transform duration-200 hover:scale-105`}
          >
            {status.icon}
            <span>{status.text}</span>
          </div>
          <ScanActionMenu
            scan={scan}
            onEdit={onEdit}
            onDelete={onDelete}
            onCancel={onCancel}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ScanListItem;
