// src/features/scans/components/ScanCard.tsx

import React from "react";
import { useTranslation } from "react-i18next";
import { Scan } from "../types/scans.types";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  FileClock,
  ShieldOff,
  Target,
} from "lucide-react";
import { FormatDuration } from "../../../core/FormatDuration";

interface ScanCardProps {
  scan: Scan;
}

export const ScanCard: React.FC<ScanCardProps> = ({ scan }) => {
  const { t } = useTranslation("scans");

  const statusMap = {
    finished: {
      icon: <CheckCircle className="text-success" size={18} />,
      text: t("scans.status.finished"),
      color: "text-success",
    },
    running: {
      icon: <Clock className="text-warning animate-spin" size={18} />,
      text: t("scans.status.running"),
      color: "text-warning",
    },
    initializing: {
      icon: <Clock className="text-info animate-pulse" size={18} />,
      text: t("scans.status.initializing"),
      color: "text-info",
    },
    failed: {
      icon: <AlertTriangle className="text-error" size={18} />,
      text: t("scans.status.failed"),
      color: "text-error",
    },
    cancelled: {
      icon: <ShieldOff className="text-gray-500" size={18} />,
      text: t("scans.status.cancelled"),
      color: "text-gray-500",
    },
  };

  const history = scan.history;
  const status = history ? statusMap[history.status] : statusMap.cancelled;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-6">
      <div>
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-white mb-1">{scan.name}</h3>
          <div
            className={`badge badge-outline ${status?.color} border-current`}
          >
            {status.icon}
            {status?.text}
          </div>
        </div>
      </div>

      <div className="space-y-4 text-sm border-t border-white/5 pt-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-white/60 flex items-center gap-2">
            <Target size={16} /> {t("scans.targets")}
          </span>
          <span className="font-mono text-white/80">
            {history?.total_target || 0}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-white/60 flex items-center gap-2">
            <FileClock size={16} /> {t("scans.duration")}
          </span>
          <span className="font-mono text-white/80">
            {FormatDuration(history?.scan_time_elapsed || "0:0:0")}
          </span>
        </div>
      </div>
    </div>
  );
};
