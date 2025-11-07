import { Filters } from "../../types/keymetrics.types";
import {
  SecurityScore,
  VulnerabilitiesChart,
  PortHeatmap,
  AssetsChart,
  TrendChart,
  RecentChanges,
  WorkerStatus,
} from "../widgets";
import { AreaChartIcon, LineChartIcon, GripVertical } from "lucide-react";
import { mockData } from "../../utils/mockData";
import { motion } from "framer-motion";
import { isRTL } from "../../utils/rtlUtils";
import i18n from "../../../../i18n";

const getWidgetTitle = (id: string): string => {
  const titles: Record<string, string> = {
    "new-vulnerabilities-trend": i18n.t(
      "keymetrics:widgets.vulnerabilitiesTrend.title"
    ),
    "new-assets-trend": i18n.t("keymetrics:widgets.assetsTrend.title"),
  };
  return titles[id] || "";
};

export const renderWidget = (
  widgetId: string,
  navigate: (path: string) => void,
  filters: Filters,
  isEditable: boolean
): JSX.Element | null => {
  const commonProps = { navigate, filters };

  const DragHandle = isEditable ? (
    <motion.div
      className={`drag-handle absolute top-2 cursor-grab text-zinc-500 bg-zinc-800/50 backdrop-blur-sm p-1.5 rounded-lg opacity-0 group-hover/widget:opacity-90 transition-opacity duration-200 z-20 hover:text-zinc-100 active:cursor-grabbing shadow-md ${
        isRTL() ? "left-2" : "right-2"
      }`}
      title="Drag to move"
      style={{ touchAction: "none" }}
    >
      <GripVertical size={16} strokeWidth={2.5} />
    </motion.div>
  ) : null;

  // Wrapper applies the drag handle if editable
  const wrapWithHandle = (widgetContent: JSX.Element) => {
    return (
      <>
        {DragHandle}
        {widgetContent}
      </>
    );
  };

  switch (widgetId) {
    case "security-score":
      return wrapWithHandle(<SecurityScore navigate={navigate} />);
    case "vulnerabilities-chart":
      return wrapWithHandle(<VulnerabilitiesChart {...commonProps} />);
    case "port-heatmap":
      return wrapWithHandle(<PortHeatmap {...commonProps} />);
    case "assets-chart":
      return wrapWithHandle(<AssetsChart {...commonProps} />);
    case "new-vulnerabilities-trend":
      return wrapWithHandle(
        <TrendChart
          title={getWidgetTitle(widgetId)}
          data={mockData.trends.vulns}
          color="#f43f5e"
          icon={<LineChartIcon size={18} />}
          navigate={navigate}
          filters={filters}
          id="new-vulnerabilities-trend"
        />
      );
    case "new-assets-trend":
      return wrapWithHandle(
        <TrendChart
          title={getWidgetTitle(widgetId)}
          data={mockData.trends.assets}
          color="#6366F1"
          icon={<AreaChartIcon size={18} />}
          navigate={navigate}
          filters={filters}
          id="new-assets-trend"
        />
      );
    case "recent-changes":
      return wrapWithHandle(<RecentChanges {...commonProps} />);
    case "worker-status":
      return wrapWithHandle(<WorkerStatus navigate={navigate} />);
    default:
      return isEditable ? (
        <div className="text-xs text-red-500 p-4 bg-red-900/20 rounded-lg border border-red-500/30 flex items-center justify-center h-full">
          Widget "{widgetId}" not found
        </div>
      ) : null;
  }
};
