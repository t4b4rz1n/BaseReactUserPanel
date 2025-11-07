import { useQuery } from "@tanstack/react-query";
import { Check, Search } from "lucide-react";
import React, { useState, useMemo } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTranslation } from "react-i18next";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { FilterDefinition, FilterOption, FilterValue } from "./types";

interface FilterValueSelectorProps {
  groupId?: string;
  filterDef: FilterDefinition;
  onApply: (key: string, value: FilterValue | [Date | null, Date | null]) => void;
  selectedValues: FilterValue[];
  fetchFilterOptions?: (groupId: string | undefined, filterKey: string, search?: string) => Promise<FilterOption[]>;
  disabled?: boolean;
}

export const FilterValueSelector: React.FC<FilterValueSelectorProps> = ({
  groupId,
  filterDef,
  onApply,
  selectedValues,
  fetchFilterOptions,
  disabled = false,
}) => {
  const { t } = useTranslation("shared");
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [textValue, setTextValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: options, isLoading, error } = useQuery({
    queryKey: ["filterOptions", groupId || "default", filterDef.key, searchTerm],
    queryFn: () => fetchFilterOptions?.(groupId, filterDef.key, searchTerm),
    enabled: filterDef.type === "select" && !!fetchFilterOptions && !disabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const filteredOptions = useMemo(() => {
    if (!options) return [];
    return options.filter(
      (item) => item.value !== null && item.value !== undefined
    );
  }, [options]);

  // Date Filter
  if (filterDef.type === "date") {
    const [startDate, endDate] = dateRange;
    return (
      <div className="px-2 pb-2 pt-6 flex flex-col items-center justify-between h-full">
        <DatePicker
          selectsRange={true}
          startDate={startDate}
          endDate={endDate}
          onChange={(update) => setDateRange(update)}
          isClearable={true}
          inline
          disabled={disabled}
          calendarClassName="!bg-zinc-900 !border-zinc-700 !rounded-2xl !shadow-lg"
          dayClassName={(date) => {
            let classes =
              "!rounded-full !transition-colors !duration-200 !text-zinc-500 text-zinc-200 hover:!bg-zinc-700";
            if (
              (startDate && date.getTime() === startDate.getTime()) ||
              (endDate && date.getTime() === endDate.getTime())
            ) {
              classes += " !bg-blue-600 !text-white hover:!bg-blue-500";
            }
            if (startDate && endDate && date > startDate && date < endDate) {
              classes += " !bg-blue-900/50 !text-zinc-200 hover:!bg-blue-900/80";
            }
            return classes;
          }}
          className="[&_.react-datepicker__current-month]:!text-white [&_.react-datepicker__day-name]:!text-zinc-400 [&_.react-datepicker__navigation-icon]:!border-white/50"
        />
        <Button
          variant="primary"
          size="sm"
          onClick={() => onApply("date", dateRange)}
          className="w-full"
          disabled={disabled || !startDate || !endDate}
          aria-label="Apply date range filter"
        >
          {t("advancedFilter.applyDateRange")}
        </Button>
      </div>
    );
  }

  // Text Filter
  if (filterDef.type === "text") {
    return (
      <div className="p-4">
        <Input
          type="text"
          placeholder={filterDef.placeholder || t("advancedFilter.enterValue")}
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          disabled={disabled}
          className="w-full mb-3"
          onKeyDown={(e) => {
            if (e.key === "Enter" && textValue.trim()) {
              onApply(filterDef.key, textValue.trim());
              setTextValue("");
            }
          }}
        />
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            if (textValue.trim()) {
              onApply(filterDef.key, textValue.trim());
              setTextValue("");
            }
          }}
          className="w-full"
          disabled={disabled || !textValue.trim()}
          aria-label={`Add ${filterDef.labelKey ? t(`advancedFilter.filters.${filterDef.labelKey}`) : filterDef.label} filter`}
        >
          {t("advancedFilter.addFilter")}
        </Button>
      </div>
    );
  }

  // Select Filter
  return (
    <div className="flex flex-col h-full">
      {/* Search Input */}
      <div className="p-2 border-b border-white/10">
        <Input
          type="text"
          placeholder={t("advancedFilter.searchPlaceholder", { 
            label: filterDef.labelKey ? t(`advancedFilter.filters.${filterDef.labelKey}`) : filterDef.label 
          })}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={<Search size={16} />}
          className="w-full"
          disabled={disabled}
        />
      </div>

      {/* Options List */}
      <div className="p-2 space-y-1 max-h-80 overflow-y-auto flex-1">
        {isLoading && (
          <div className="text-center p-4" role="status" aria-label="Loading options">
            <span className="loading loading-spinner loading-sm"></span>
            <p className="text-xs text-white/50 mt-2">{t("advancedFilter.loadingOptions")}</p>
          </div>
        )}

        {error && (
          <div className="text-center p-4 text-red-400 text-sm">
            {t("advancedFilter.failedToLoadOptions")}
          </div>
        )}

        {filteredOptions?.map((option, index) => {
          const isSelected = selectedValues.includes(option.value);
          return (
            <button
              key={`${option.value}-${index}`}
              className={`btn btn-ghost btn-sm w-full justify-between transition-colors ${
                isSelected ? "bg-primary/10 !text-primary" : ""
              } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
              onClick={() => !disabled && onApply(filterDef.key, option.value)}
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={`${isSelected ? "Remove" : "Add"} ${option.value} filter`}
            >
              <span className="text-sm truncate">
                {String(option.value) === "" ? (
                  <i>{t("common.empty")}</i>
                ) : (
                  String(option.value)
                )}
              </span>
              <div className="flex items-center gap-2">
                <span className="badge badge-neutral badge-sm">
                  {option.count}
                </span>
                {isSelected && <Check size={16} />}
              </div>
            </button>
          );
        })}

        {!isLoading && !error && filteredOptions?.length === 0 && (
          <div className="text-center p-4 text-xs text-white/50">
            {t("advancedFilter.noOptionsFound")}
          </div>
        )}
      </div>
    </div>
  );
};