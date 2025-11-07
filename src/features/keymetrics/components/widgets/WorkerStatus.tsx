// src/features/keymetrics/components/widgets/WorkerStatus.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import { Cog, Wifi, WifiOff } from "lucide-react";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { mockData } from "../../utils/mockData";

interface WorkerStatusProps {
  navigate: (path: string) => void;
}

const ProgressBar: React.FC<{ value: number; colorClass: string }> = ({
  value,
  colorClass,
}) => (
  <div className="w-full bg-zinc-700/50 rounded-full h-1.5 overflow-hidden">
    <div
      className={`h-full rounded-full ${colorClass}`}
      style={{ width: `${value}%` }}
    />
  </div>
);

export const WorkerStatus: React.FC<WorkerStatusProps> = ({ navigate }) => {
  const { t } = useTranslation("keymetrics");

  return (
    <Widget id="worker-status" onClick={() => navigate("workers-details")}>
      <WidgetHeader
        title={t("widgets.workerStatus.title")}
        icon={<Cog size={18} />}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        {mockData.workers.map((worker) => (
          <div
            key={worker.name}
            className="bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 p-3 rounded-lg border border-zinc-700/60 space-y-2.5 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-zinc-100 truncate">
                {worker.name}
              </span>
              <div
                className={`flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full ${
                  worker.status === "active"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {worker.status === "active" ? (
                  <Wifi size={12} />
                ) : (
                  <WifiOff size={12} />
                )}
                <span className="font-medium">
                  {worker.status === "active"
                    ? t("widgets.workerStatus.active")
                    : t("widgets.workerStatus.inactive")}
                </span>
              </div>
            </div>
            {/* CPU Usage */}
            <div>
              <ProgressBar value={worker.cpu} colorClass="bg-indigo-500/80" />
              <div className="text-xs text-zinc-400 mt-1">
                {t("widgets.workerStatus.cpuUsage")}
              </div>
            </div>
            {/* Memory Usage */}
            <div>
              <ProgressBar
                value={worker.memory}
                colorClass="bg-purple-500/80"
              />
              <div className="text-xs text-zinc-400 mt-1">
                {t("widgets.workerStatus.memoryUsage")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Widget>
  );
};
