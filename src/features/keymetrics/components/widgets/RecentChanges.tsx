// features/keymetrics/components/widgets/RecentChanges.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import { Rss, Bug, Plus, Search } from "lucide-react";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { mockData } from "../../utils/mockData";
import { Filters } from "../../types/keymetrics.types";
import { getRelativeDate } from "../../../../core/utils/getRelativeDate";

interface RecentChangesProps {
  navigate: (path: string) => void;
  filters: Filters;
}

export const RecentChanges: React.FC<RecentChangesProps> = ({
  navigate,
  filters,
}) => {
  const { t } = useTranslation("keymetrics");
  const getIcon = (type: string) => {
    const base =
      "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0";
    if (type === "critical")
      return (
        <div className={`${base} bg-red-500/20 text-red-400`}>
          <Bug size={20} />
        </div>
      );
    if (type === "new-asset")
      return (
        <div className={`${base} bg-indigo-500/20 text-indigo-400`}>
          <Plus size={20} />
        </div>
      );
    return (
      <div className={`${base} bg-teal-500/20 text-teal-400`}>
        <Search size={20} />
      </div>
    );
  };

  const filteredChanges = filters.changeType
    ? mockData.changes.filter((item) => filters.changeType.includes(item.type))
    : mockData.changes;

  return (
    <Widget
      className="col-span-12"
      onClick={() => navigate("changes-details")}
      id="recent-changes"
    >
      <WidgetHeader
        title={t("widgets.recentChanges.title")}
        icon={<Rss size={18} />}
      />
      <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
        {filteredChanges.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-zinc-800/60 transition-colors"
            // Only fade in on mount
            style={{ opacity: 1, transform: "none" }}
          >
            {getIcon(item.type)}
            <p className="flex-grow text-zinc-100">{item.text}</p>
            <p className="text-sm text-zinc-500 flex-shrink-0">
              {getRelativeDate(new Date(item.time))}
            </p>
          </div>
        ))}
      </div>
    </Widget>
  );
};
