import React from "react";
import {
  SecurityScore,
  VulnerabilitiesChart,
  PortHeatmap,
  AssetsChart,
  TrendChart,
  RecentChanges,
  WorkerStatus,
} from "../widgets";
import { Filters, LayoutItem } from "../../types/keymetrics.types";
import { AreaChartIcon, LineChartIcon } from "lucide-react";
import { mockData } from "../../utils/mockData";

interface LayoutGridProps {
  layout: LayoutItem[];
  availableWidgets: Record<string, boolean>;
  filters: Filters;
  navigate: (path: string) => void;
}

export const LayoutGrid: React.FC<LayoutGridProps> = ({
  layout,
  availableWidgets,
  filters,
  navigate,
}) => (
  <main className="grid grid-cols-12 gap-6">
    {layout.map((item) => {
      if (!availableWidgets[item.id]) return null;
      return (
        <div key={item.id} className={item.size}>
          {item.id === "security-score" && (
            <SecurityScore navigate={navigate} />
          )}
          {item.id === "vulnerabilities-chart" && (
            <VulnerabilitiesChart navigate={navigate} filters={filters} />
          )}
          {item.id === "port-heatmap" && (
            <PortHeatmap navigate={navigate} filters={filters} />
          )}
          {item.id === "assets-chart" && (
            <AssetsChart navigate={navigate} filters={filters} />
          )}
          {item.id === "new-vulnerabilities-trend" && (
            <TrendChart
              title="New Vulnerabilities Discovery Trend"
              data={mockData.trends.vulns}
              color="#ef4444"
              icon={<LineChartIcon size={24} />}
              navigate={navigate}
              id="new-vulnerabilities-trend"
              filters={filters}
            />
          )}
          {item.id === "new-assets-trend" && (
            <TrendChart
              title="New Assets Discovery Trend"
              data={mockData.trends.assets}
              color="#6366F1"
              icon={<AreaChartIcon size={24} />}
              navigate={navigate}
              id="new-assets-trend"
              filters={filters}
            />
          )}
          {item.id === "recent-changes" && (
            <RecentChanges navigate={navigate} filters={filters} />
          )}
          {item.id === "worker-status" && <WorkerStatus navigate={navigate} />}
        </div>
      );
    })}
  </main>
);
