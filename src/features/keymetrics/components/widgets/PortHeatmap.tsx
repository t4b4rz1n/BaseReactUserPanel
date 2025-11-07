// src/features/keymetrics/components/widgets/PortHeatmap.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Grid, Zap, ShieldOff, AlertTriangle } from "lucide-react";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { mockData } from "../../utils/mockData";
import { Filters } from "../../types/keymetrics.types";

interface PortHeatmapProps {
  navigate: (path: string) => void;
  filters: Filters;
}

interface PortRowProps {
  port: number;
  service: string;
  status: "open" | "filtered" | "closed";
  onClick: () => void;
}

const PortRow: React.FC<PortRowProps> = ({
  port,
  service,
  status,
  onClick,
}) => {
  const { t } = useTranslation("keymetrics"); // Added useTranslation
  const getStatusVisuals = () => {
    switch (status) {
      case "open":
        return {
          icon: <Zap size={16} className="text-red-400" />,
          textColor: "text-red-400",
          bgColor: "bg-red-500/10",
          hoverBg: "hover:bg-red-500/20",
          dotColor: "bg-red-500",
          ping: true,
        };
      case "filtered":
        return {
          icon: <AlertTriangle size={16} className="text-yellow-400" />,
          textColor: "text-yellow-400",
          bgColor: "bg-yellow-500/10",
          hoverBg: "hover:bg-yellow-500/20",
          dotColor: "bg-yellow-500",
          ping: false,
        };
      case "closed":
      default:
        return {
          icon: <ShieldOff size={16} className="text-zinc-400" />,
          textColor: "text-zinc-400",
          bgColor: "bg-zinc-700/20",
          hoverBg: "hover:bg-zinc-700/30",
          dotColor: "bg-zinc-600",
          ping: false,
        };
    }
  };

  const visuals = getStatusVisuals();
  const translatedStatus = t(`widgets.portHeatmap.${status}`); // Translate the status

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 },
      }}
      whileHover={{ scale: 1.01, zIndex: 10, x: 2 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-150 ${visuals.bgColor} ${visuals.hoverBg} border border-transparent hover:border-white/10`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative flex items-center justify-center w-4 h-4 flex-shrink-0">
          {visuals.ping && (
            <motion.div
              className={`absolute w-full h-full rounded-full ${visuals.dotColor} opacity-50`}
              animate={{
                scale: [1, 2, 1],
                opacity: [0.7, 0, 0.7],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
          <div
            className={`w-2 h-2 rounded-full ${visuals.dotColor} relative z-10`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <span className="font-mono font-bold text-white text-sm">{port}</span>
          <span className="text-xs text-zinc-400 ml-2 truncate">{service}</span>
        </div>
      </div>

      <div
        className={`text-xs font-semibold capitalize flex-shrink-0 ${visuals.textColor}`}
      >
        {translatedStatus} {/* Use translated status */}
      </div>
    </motion.div>
  );
};

export const PortHeatmap: React.FC<PortHeatmapProps> = ({
  navigate,
  filters,
}) => {
  const { t } = useTranslation("keymetrics");
  const filteredPorts = filters.portStatus
    ? mockData.ports.filter((port) => filters.portStatus!.includes(port.status))
    : mockData.ports;

  const sortedPorts = [...filteredPorts].sort((a, b) => a.port - b.port);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <Widget
      id="port-heatmap"
      onClick={() => navigate("ports-details")}
      className="flex flex-col"
    >
      <WidgetHeader
        title={t("widgets.portHeatmap.title")}
        icon={<Grid size={18} />}
      />

      <div className="flex justify-start gap-4 pt-1 pb-3 text-xs text-zinc-400 px-1">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <span>{t("widgets.portHeatmap.open")}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
          <span>{t("widgets.portHeatmap.filtered")}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-600"></div>
          <span>{t("widgets.portHeatmap.closed")}</span>
        </div>
      </div>

      <motion.div
        className="flex flex-col gap-2 mt-2 flex-grow min-h-0 overflow-y-auto custom-scrollbar pr-1"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {sortedPorts.length > 0 ? (
          sortedPorts.map((port) => (
            <PortRow
              key={port.port}
              port={port.port}
              service={port.service}
              status={port.status}
              onClick={(e?: React.MouseEvent) => {
                e?.stopPropagation();
                navigate(`/ports/${port.port}`);
              }}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-500 text-sm">
            {t("widgets.portHeatmap.noPortsMatch")}
          </div>
        )}
      </motion.div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.3); }
      `}</style>
    </Widget>
  );
};
