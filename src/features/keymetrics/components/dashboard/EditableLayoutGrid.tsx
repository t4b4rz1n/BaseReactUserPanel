import React from "react";
import { Draggable, Droppable } from "react-beautiful-dnd";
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

interface EditableLayoutGridProps {
  layout: LayoutItem[];
  availableWidgets: Record<string, boolean>;
  filters: Filters;
  navigate: (path: string) => void;
}

export const EditableLayoutGrid: React.FC<EditableLayoutGridProps> = ({
  layout,
  availableWidgets,
  filters,
  navigate,
}) => (
  <Droppable droppableId="widgets">
    {(provided) => (
      <main
        className="grid grid-cols-12 gap-6"
        {...provided.droppableProps}
        ref={provided.innerRef}
      >
        {layout.map((item, index) => {
          if (!availableWidgets[item.id]) return null;
          return (
            <Draggable key={item.id} draggableId={item.id} index={index}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  className={item.size}
                >
                  {item.id === "security-score" && (
                    <SecurityScore navigate={navigate} />
                  )}
                  {item.id === "vulnerabilities-chart" && (
                    <VulnerabilitiesChart
                      navigate={navigate}
                      filters={filters}
                    />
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
                  {item.id === "worker-status" && (
                    <WorkerStatus navigate={navigate} />
                  )}
                </div>
              )}
            </Draggable>
          );
        })}
        {provided.placeholder}
      </main>
    )}
  </Droppable>
);
