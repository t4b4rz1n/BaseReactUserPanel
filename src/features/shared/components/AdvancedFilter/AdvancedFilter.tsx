import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Plus,
  Trash2,
  X,
  Calendar,
  Globe,
  Hash,
  Home,
  Link as LinkIcon,
  Server,
  ShieldCheck,
  Type,
  Users,
  Tag,
} from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Button from "../../../../components/Button";
import { FilterValueSelector } from "./FilterValueSelector";
import { FilterDefinition, FilterValue } from "./types";

// Shared filter definitions - labels will be translated dynamically
const BASE_FILTER_DEFINITIONS: FilterDefinition[] = [
  { key: "name", labelKey: "name", icon: <Type size={16} />, type: "select" },
  {
    key: "status",
    labelKey: "status",
    icon: <ShieldCheck size={16} />,
    type: "select",
  },
  {
    key: "worker_group",
    labelKey: "worker_group",
    icon: <Server size={16} />,
    type: "select",
  },
  {
    key: "asset_group",
    labelKey: "asset_group",
    icon: <Users size={16} />,
    type: "select",
  },
  {
    key: "template_ids",
    labelKey: "template_ids",
    icon: <Hash size={16} />,
    type: "select",
  },
  {
    key: "template_tags",
    labelKey: "template_tags",
    icon: <Tag size={16} />,
    type: "select",
  },
  { key: "host", labelKey: "host", icon: <Home size={16} />, type: "select" },
  {
    key: "cname",
    labelKey: "cname",
    icon: <LinkIcon size={16} />,
    type: "select",
  },
  { key: "ip", labelKey: "ip", icon: <Server size={16} />, type: "select" },
  {
    key: "technologies",
    labelKey: "technologies",
    icon: <Globe size={16} />,
    type: "select",
    responseKey: "technology",
  },
  { key: "title", labelKey: "title", icon: <Type size={16} />, type: "select" },
  { key: "port", labelKey: "port", icon: <Hash size={16} />, type: "select" },
  { key: "date", labelKey: "date", icon: <Calendar size={16} />, type: "date" },
];

interface AdvancedFilterProps {
  filters: any;
  setFilter: (
    key: string,
    value: FilterValue | [Date | null, Date | null]
  ) => void;
  clearFilters: () => void;
  removeFilter: (key: string, value?: FilterValue) => void;
  fetchFilterOptions: (
    groupId: string | undefined,
    filterKey: string,
    search?: string
  ) => Promise<{ value: FilterValue; count: number }[]>;
  filterKeys: string[];
  groupId?: string;
  className?: string;
  disabled?: boolean;
}

export const AdvancedFilter: React.FC<AdvancedFilterProps> = ({
  filters,
  setFilter,
  clearFilters,
  removeFilter,
  fetchFilterOptions,
  filterKeys,
  groupId,
  className = "",
  disabled = false,
}) => {
  const { t } = useTranslation("shared");

  const FILTER_DEFINITIONS = BASE_FILTER_DEFINITIONS.filter((f) =>
    filterKeys.includes(f.key)
  );

  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilterDef, setSelectedFilterDef] =
    useState<FilterDefinition | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleFilterChange = useCallback(
    (key: string, value: FilterValue | [Date | null, Date | null]) => {
      setFilter(key, value);
      if (key === "date") {
        setIsOpen(false);
        setSelectedFilterDef(null);
      }
    },
    [setFilter]
  );

  const getFilterLabel = useCallback(
    (key: string) => {
      if (key === "created_at_after" || key === "created_at_before")
        return t("advancedFilter.filters.date");
      const filterDef = FILTER_DEFINITIONS.find((f) => f.key === key);
      if (filterDef?.labelKey) {
        return t(`advancedFilter.filters.${filterDef.labelKey}`);
      }
      return filterDef?.label || key;
    },
    [FILTER_DEFINITIONS, t]
  );

  const renderAppliedFilters = useCallback(() => {
    const { created_at_after, created_at_before, ...otherFilters } = filters;
    const badges: JSX.Element[] = [];

    if (created_at_after && created_at_before) {
      badges.push(
        <div key="date-range" className="badge badge-primary gap-1">
          {t("advancedFilter.dateTo", {
            from: created_at_after,
            to: created_at_before,
          })}
          <button
            onClick={() => !disabled && removeFilter("date")}
            className="hover:text-white"
            disabled={disabled}
            aria-label="Remove date filter"
          >
            <X size={12} />
          </button>
        </div>
      );
    }

    Object.entries(otherFilters).forEach(([key, values]) => {
      if (Array.isArray(values)) {
        const label = getFilterLabel(key);
        values.forEach((value, index) => {
          badges.push(
            <div
              key={`${key}-${index}`}
              className="badge badge-primary gap-1 cursor-pointer"
              onClick={() => !disabled && removeFilter(key, value)}
              role="button"
              tabIndex={disabled ? -1 : 0}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !disabled) {
                  removeFilter(key, value);
                }
              }}
              aria-label={`Remove ${label}: ${value} filter`}
            >
              {label}:{" "}
              {String(value) === "" ? (
                <i>{t("common.empty", "(خالی)")}</i>
              ) : (
                String(value)
              )}
              <X size={12} />
            </div>
          );
        });
      }
    });

    return badges;
  }, [filters, getFilterLabel, removeFilter, disabled, t]);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
      setSelectedFilterDef(null);
    }
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setSelectedFilterDef(null);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, handleClickOutside, handleKeyDown]);

  const appliedFilterCount: number =
    (Object.values(filters) as (FilterValue[] | [Date | null, Date | null] | undefined)[]).reduce(
      (
        acc: number,
        curr: FilterValue[] | [Date | null, Date | null] | undefined
      ) => {
        if (curr === undefined) return acc;
        if (Array.isArray(curr)) return acc + curr.length;
        return acc + 1;
      },
      0
    ) - (filters.created_at_after && filters.created_at_before ? 1 : 0);

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <div className="flex items-center gap-2 flex-wrap min-h-[3rem]">
        <div className="relative" ref={dropdownRef}>
          <Button
            variant="ghost"
            className="bg-white/5 border border-white/10 !text-white/80"
            icon={<Plus size={16} />}
            onClick={() => !disabled && setIsOpen(!isOpen)}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            aria-label="Add filters"
          >
            {t("advancedFilter.addFilters", "افزودن فیلتر")}
          </Button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute top-full mt-2 bg-zinc-800 rounded-lg shadow-2xl z-50 border border-white/10 flex"
                role="menu"
                aria-label="Filter options"
              >
                <div className="w-56 p-2 border-r border-white/10">
                  <p className="p-2 text-xs font-bold text-center text-white/50">
                    {t("advancedFilter.filterBy", "فیلتر بر اساس")}
                  </p>
                  <ul className="space-y-1" role="menubar">
                    {FILTER_DEFINITIONS.map((def) => (
                      <li key={def.key} role="none">
                        <button
                          onMouseEnter={() => setSelectedFilterDef(def)}
                          onFocus={() => setSelectedFilterDef(def)}
                          className={`btn btn-ghost btn-sm w-full justify-start gap-2 ${
                            selectedFilterDef?.key === def.key
                              ? "bg-white/10"
                              : ""
                          }`}
                          role="menuitem"
                          aria-selected={selectedFilterDef?.key === def.key}
                        >
                          {def.icon}
                          {def.labelKey
                            ? t(`advancedFilter.filters.${def.labelKey}`)
                            : def.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-72">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedFilterDef ? selectedFilterDef.key : "empty"}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full"
                    >
                      {selectedFilterDef ? (
                        <FilterValueSelector
                          groupId={groupId}
                          filterDef={selectedFilterDef}
                          onApply={handleFilterChange}
                          selectedValues={
                            (filters[selectedFilterDef.key] as
                              | FilterValue[]
                              | undefined) || []
                          }
                          fetchFilterOptions={fetchFilterOptions}
                          disabled={disabled}
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-sm text-white/40 p-4 text-center">
                          {t(
                            "advancedFilter.selectFilterType",
                            "نوع فیلتر را انتخاب کنید تا گزینه‌ها را ببینید"
                          )}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {appliedFilterCount > 0 && (
          <>
            <div className="h-6 w-px bg-white/20" aria-hidden="true" />
            <div
              className="flex items-center gap-2 flex-wrap"
              role="group"
              aria-label="Applied filters"
            >
              {renderAppliedFilters()}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => !disabled && clearFilters()}
              icon={<Trash2 size={14} />}
              disabled={disabled}
              aria-label="Clear all filters"
            >
              {t("advancedFilter.clearAll", "پاک کردن همه")}
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

// AssetsAdvancedFilter
export const AssetsAdvancedFilter: React.FC<{
  groupId?: string;
  assetFilters: any;
  setAssetFilter: (
    key: string,
    value: FilterValue | [Date | null, Date | null]
  ) => void;
  clearAssetFilters: () => void;
  removeAssetFilter: (key: string, value?: FilterValue) => void;
  assetsApi: {
    getAssetFilterValues: (
      groupId: string | undefined,
      filterKey: string,
      search?: string
    ) => Promise<{ data: any[] }>;
  };
}> = ({
  groupId,
  assetFilters,
  setAssetFilter,
  clearAssetFilters,
  removeAssetFilter,
  assetsApi,
}) => {
  const fetchFilterOptions = async (
    groupId: string | undefined,
    filterKey: string,
    search?: string
  ) => {
    const response = await assetsApi.getAssetFilterValues(
      groupId,
      filterKey,
      search
    );
    const keyToUse =
      BASE_FILTER_DEFINITIONS.find((f) => f.key === filterKey)?.responseKey ||
      filterKey;
    return response.data
      .map((item: any) => ({
        value: item[keyToUse],
        count: item.count,
      }))
      .filter((item) => item.value != null);
  };

  return (
    <AdvancedFilter
      filters={assetFilters}
      setFilter={setAssetFilter}
      clearFilters={clearAssetFilters}
      removeFilter={removeAssetFilter}
      fetchFilterOptions={fetchFilterOptions}
      filterKeys={[
        "status",
        "host",
        "cname",
        "ip",
        "technologies",
        "title",
        "port",
        "date",
      ]}
      groupId={groupId}
    />
  );
};

// ScansAdvancedFilter
export const ScansAdvancedFilter: React.FC<{
  scanFilters: any;
  setScanFilter: (
    key: string,
    value: FilterValue | [Date | null, Date | null]
  ) => void;
  clearScanFilters: () => void;
  removeScanFilter: (key: string, value?: FilterValue) => void;
  scansApi: {
    getScanFilterValues: (
      filterKey: string,
      search?: string
    ) => Promise<{ data: any[] }>;
  };
}> = ({
  scanFilters,
  setScanFilter,
  clearScanFilters,
  removeScanFilter,
  scansApi,
}) => {
  const fetchFilterOptions = async (
    _: string | undefined,
    filterKey: string,
    search?: string
  ) => {
    try {
      const response = await scansApi.getScanFilterValues(filterKey, search);
      return response.data
        .map((item: any) => ({
          value: item[filterKey],
          count: item.count,
        }))
        .filter((item) => item.value != null);
    } catch {
      // Mock data for scans, aligned with AssetsAdvancedFilter keys
      const mockData: Record<string, { value: FilterValue; count: number }[]> =
        {
          status: [
            { value: "Running", count: 5 },
            { value: "Finished", count: 10 },
          ],
          host: [
            { value: "example.com", count: 3 },
            { value: "test.com", count: 2 },
          ],
          cname: [
            { value: "www.example.com", count: 1 },
            { value: "app.test.com", count: 1 },
          ],
          ip: [
            { value: "192.168.1.1", count: 4 },
            { value: "10.0.0.1", count: 2 },
          ],
          technologies: [
            { value: "Apache", count: 3 },
            { value: "NGINX", count: 2 },
          ],
          title: [
            { value: "Home Page", count: 5 },
            { value: "Login Page", count: 3 },
          ],
          port: [
            { value: 80, count: 10 },
            { value: 443, count: 8 },
          ],
          date: [], // No mock data for date since it's handled differently
        };
      const options = mockData[filterKey] || [];
      return search
        ? options.filter((o) =>
            String(o.value).toLowerCase().includes(search.toLowerCase())
          )
        : options;
    }
  };

  return (
    <AdvancedFilter
      filters={scanFilters}
      setFilter={setScanFilter}
      clearFilters={clearScanFilters}
      removeFilter={removeScanFilter}
      fetchFilterOptions={fetchFilterOptions}
      filterKeys={[
        "status",
        "host",
        "cname",
        "ip",
        "technologies",
        "title",
        "port",
        "date",
      ]}
    />
  );
};
