import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Filter, CheckSquare, Square, Check } from "lucide-react";
import { Filters } from "../../types/keymetrics.types";
import Select from "../../../../components/Select";
import Button from "../../../../components/Button";

interface FilterPanelProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

interface CustomCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label,
  checked,
  onChange,
}) => (
  <label className="flex items-center gap-2.5 cursor-pointer group p-1.5 -ml-1.5 rounded hover:bg-white/5 transition-colors">
    <div className="relative w-4 h-4 flex items-center justify-center flex-shrink-0">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="absolute opacity-0 peer w-full h-full cursor-pointer"
      />
      <span className="w-4 h-4 rounded border-2 border-zinc-600 bg-zinc-800/50 transition-all duration-150 peer-checked:bg-indigo-500 peer-checked:border-indigo-400 group-hover:border-zinc-400"></span>
      <motion.div
        initial={false}
        animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
        transition={{ duration: 0.15, delay: 0.05 }}
        className="absolute text-white pointer-events-none"
      >
        <Check size={10} strokeWidth={3} />
      </motion.div>
    </div>
    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors capitalize select-none truncate">
      {label.replace("-", " ")}
    </span>
  </label>
);

const FilterGroup: React.FC<{
  title: string;
  items: string[];
  selectedItems: string[];
  onChange: (item: string) => void;
}> = ({ title, items, selectedItems, onChange }) => (
  <div className="border-b border-white/10 pb-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:pb-0 md:pr-4 md:border-white/10">
    <h4 className="text-xs font-semibold text-zinc-400 mb-3 uppercase tracking-wider">
      {title}
    </h4>
    <div className="space-y-1.5">
      {items.map((item) => (
        <CustomCheckbox
          key={item}
          label={item}
          checked={selectedItems.includes(item)}
          onChange={() => onChange(item)}
        />
      ))}
    </div>
  </div>
);

interface FilterGroupDefinition {
  key: keyof Omit<Filters, "dateRange">;
  title: string;
  items: string[];
}
interface DateRangeOption {
  value: string;
  label: string;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilters,
}) => {
  const { t } = useTranslation("keymetrics");

  const handleDateRange = (value: string) =>
    setFilters((f) => ({ ...f, dateRange: value }));

  const toggleArray = (key: keyof Omit<Filters, "dateRange">, value: string) =>
    setFilters((f) => {
      const currentValues = (f[key] as string[]) || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      return { ...f, [key]: newValues };
    });

  const allGroups: FilterGroupDefinition[] = [
    {
      key: "severity",
      title: t("filters.severity"),
      items: ["Critical", "High", "Medium", "Low"],
    },
    {
      key: "assetType",
      title: t("filters.assetType"),
      items: ["IP", "Domain", "CIDR"],
    },
    {
      key: "portStatus",
      title: t("filters.portStatus"),
      items: ["open", "filtered", "closed"],
    },
    {
      key: "changeType",
      title: t("filters.changeType"),
      items: ["critical", "new-asset", "scan"],
    },
  ];

  const isEverythingSelected = allGroups.every((g) =>
    g.items.every((item) => ((filters[g.key] as string[]) || []).includes(item))
  );

  const selectAll = () => {
    const newFilters = { ...filters };
    allGroups.forEach((g) => {
      newFilters[g.key] = [...g.items];
    });
    setFilters(newFilters);
  };

  const deselectAll = () => {
    const newFilters = { ...filters };
    allGroups.forEach((g) => {
      newFilters[g.key] = [];
    });
    setFilters(newFilters);
  };

  const handleToggleAll = () => {
    isEverythingSelected ? deselectAll() : selectAll();
  };

  const dateRangeOptions: DateRangeOption[] = [
    { value: "day", label: t("filters.timeRanges.day") },
    { value: "week", label: t("filters.timeRanges.week") },
    { value: "month", label: t("filters.timeRanges.month") },
  ];

  return (
    // --- Updated background for consistency ---
    <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-white/10 shadow-lg shadow-black/40">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2 text-indigo-400 flex-shrink-0">
          <Filter size={18} />
          <h3 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
            {t("filters.title")}
          </h3>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* --- Use custom Select --- */}
          <div className="w-full sm:w-48 lg:w-56">
            <Select
              value={filters.dateRange}
              // Adjust onChange if your Select component passes the event object
              onChange={(e) => handleDateRange(e.target.value)}
              options={dateRangeOptions}
              className="!text-xs" // Adjust styling for height consistency
              menuPosition="bottom"
            />
          </div>
          {/* --- Use custom Button --- */}
          <Button
            onClick={handleToggleAll}
            variant="ghost" // Use ghost for a less prominent button
            size="sm"
            className={
              // Use cn helper for conditional classes
              `w-full sm:w-auto justify-center flex-shrink-0 !h-10 rounded-lg
              ${
                isEverythingSelected
                  ? "!bg-red-500/10 !border-red-500/30 !text-red-400 hover:!bg-red-500/20"
                  : "!bg-indigo-500/10 !border-indigo-500/30 !text-indigo-400 hover:!bg-indigo-500/20"
              }
            `
            }
            aria-label={
              isEverythingSelected
                ? "Deselect all filters"
                : "Select all filters"
            }
            icon={
              isEverythingSelected ? (
                <Square size={14} />
              ) : (
                <CheckSquare size={14} />
              )
            }
          >
            {isEverythingSelected
              ? t("filters.deselectAll")
              : t("filters.selectAll")}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5 pt-4">
        {allGroups.map((group) => (
          <FilterGroup
            key={group.key}
            title={group.title}
            items={group.items}
            selectedItems={(filters[group.key] as string[]) || []}
            onChange={(item) => toggleArray(group.key, item)}
          />
        ))}
      </div>
    </div>
  );
};
