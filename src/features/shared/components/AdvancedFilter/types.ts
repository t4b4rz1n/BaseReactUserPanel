export type FilterValue = string | number | boolean;

export interface FilterOption {
  value: FilterValue;
  count: number;
}

export interface FilterDefinition {
  key: string;
  label?: string;
  labelKey?: string;
  icon?: React.ReactNode;
  type: "select" | "date" | "text";
  responseKey?: string;
  placeholder?: string;
}

export interface FilterState {
  [key: string]: FilterValue[] | string | undefined;
  created_at_after?: string;
  created_at_before?: string;
}

export interface AdvancedFilterProps {
  filters: FilterState;
  filterDefinitions: FilterDefinition[];
  onFilterChange: (key: string, value: FilterValue | [Date | null, Date | null]) => void;
  onRemoveFilter: (key: string, value?: FilterValue) => void;
  onClearFilters: () => void;
  fetchFilterOptions?: (groupId: string | undefined, filterKey: string, search?: string) => Promise<FilterOption[]>;
  groupId?: string;
  className?: string;
  namespace?: string;
  disabled?: boolean;
}