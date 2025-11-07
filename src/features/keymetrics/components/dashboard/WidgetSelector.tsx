import { Check } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { Layout } from "react-grid-layout";

interface WidgetSelectorProps {
  availableWidgets: Record<string, boolean>;
  setAvailableWidgets: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  setLayout: (newLayout: Layout[]) => void;
  isEditable: boolean;
  layout: Layout[];
}

export const WidgetSelector: React.FC<WidgetSelectorProps> = ({
  availableWidgets,
  setAvailableWidgets,
  setLayout,
  isEditable,
  layout = [],
}) => {
  const { t } = useTranslation("keymetrics");

  if (!isEditable) return null;

  const toggle = (id: string) => {
    setAvailableWidgets((prevWidgets) => {
      const newWidgets = { ...prevWidgets, [id]: !prevWidgets[id] };
      if (newWidgets[id] && !layout.some((l) => l.i === id)) {
        setLayout([
          ...layout,
          { i: id, x: 0, y: Infinity, w: 4, h: 4, minW: 2, minH: 2 },
        ]);
      }
      if (!newWidgets[id] && layout.some((l) => l.i === id)) {
        setLayout(layout.filter((l) => l.i !== id));
      }
      return newWidgets;
    });
  };

  const getWidgetLabel = (id: string) => {
    const widgetKeyMap: Record<string, string> = {
      "security-score": "securityScore",
      "vulnerabilities-chart": "vulnerabilitiesChart",
      "port-heatmap": "portHeatmap",
      "assets-chart": "assetsChart",
      "new-vulnerabilities-trend": "newVulnerabilitiesTrend",
      "new-assets-trend": "newAssetsTrend",
      "recent-changes": "recentChanges",
      "worker-status": "workerStatus",
    };
    const key = widgetKeyMap[id] || id;
    return t(`widgetSelector.${key}`);
  };

  return (
    <div className="bg-zinc-900/60 border border-white/10 rounded-2xl backdrop-blur-xl shadow p-4 mb-6">
      <h3 className="text-sm font-semibold text-zinc-100 mb-4 uppercase tracking-wider">
        {t("widgetSelector.title")}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {Object.keys(availableWidgets)
          .sort()
          .map((id) => (
            <label
              key={id}
              className="flex items-center gap-2.5 cursor-pointer group px-2.5 py-1.5 rounded-xl transition-colors hover:bg-white/10 border border-transparent"
            >
              <div className="relative w-4 h-4 flex items-center justify-center flex-shrink-0">
                <input
                  type="checkbox"
                  checked={availableWidgets[id]}
                  onChange={() => toggle(id)}
                  className="absolute opacity-0 peer w-full h-full cursor-pointer"
                />
                <span
                  className={`w-4 h-4 rounded border-2 transition-all duration-150 ${
                    availableWidgets[id]
                      ? "bg-zinc-800/80 border-indigo-400 shadow"
                      : "bg-zinc-800/60 border-zinc-600"
                  } group-hover:border-indigo-200`}
                ></span>
                {availableWidgets[id] && (
                  <Check
                    size={10}
                    strokeWidth={3}
                    className="absolute text-indigo-200 pointer-events-none left-[3px] top-[1px]"
                  />
                )}
              </div>
              <span className="text-xs transition-colors capitalize select-none truncate text-zinc-200 group-hover:text-white">
                {getWidgetLabel(id)}
              </span>
            </label>
          ))}
      </div>
    </div>
  );
};
