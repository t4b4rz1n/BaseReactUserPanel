import { useCallback } from "react";
import { FilterValue, FilterState } from "../features/shared/components/AdvancedFilter/types";

export interface UseFilterStateProps<T extends FilterState> {
  filters: T;
  setFilters: (filters: T) => void;
  resetPage?: () => void;
}

export interface UseFilterStateReturn<T extends FilterState> {
  setFilter: (key: keyof T | "date", value: FilterValue | [Date | null, Date | null]) => void;
  removeFilter: (keyToRemove: keyof T | "date", valueToRemove?: FilterValue) => void;
  clearFilters: () => void;
}

export function useFilterState<T extends FilterState>({
  filters,
  setFilters,
  resetPage,
}: UseFilterStateProps<T>): UseFilterStateReturn<T> {

  const setFilter = useCallback(
    (key: keyof T | "date", value: FilterValue | [Date | null, Date | null]) => {
      const newFilters = { ...filters } as T;

      if (key === "date") {
        if (
          Array.isArray(value) &&
          (value[0] instanceof Date || value[0] === null)
        ) {
          const [start, end] = value as [Date | null, Date | null];
          newFilters.created_at_after = start
            ? start.toISOString().split("T")[0]
            : undefined;
          newFilters.created_at_before = end
            ? end.toISOString().split("T")[0]
            : undefined;
        }
      } else {
        const filterValue = value as FilterValue;
        const existingValues =
          (newFilters[key] as FilterValue[] | undefined) || [];

        // Toggle Logic: If value exists, remove it. If not, add it.
        if (existingValues.includes(filterValue)) {
          const filteredValues = existingValues.filter((v) => v !== filterValue);
          if (filteredValues.length > 0) {
            (newFilters as any)[key] = filteredValues;
          } else {
            delete newFilters[key];
          }
        } else {
          (newFilters)[key] = [...existingValues, filterValue] as any;
        }
      }

      setFilters(newFilters);
      resetPage?.();
    },
    [filters, setFilters, resetPage]
  );

  const removeFilter = useCallback(
    (keyToRemove: keyof T | "date", valueToRemove?: FilterValue) => {
      const newFilters: T = { ...filters };

      if (keyToRemove === "date") {
        delete newFilters.created_at_after;
        delete newFilters.created_at_before;
      } else if (valueToRemove !== undefined) {
        const existingValues = newFilters[keyToRemove] as FilterValue[] | undefined;
        if (existingValues) {
          const filteredValues = existingValues.filter((v) => v !== valueToRemove);

          if (filteredValues.length > 0) {
            (newFilters as any)[keyToRemove] = filteredValues;
          } else {
            delete newFilters[keyToRemove];
          }
        }
      } else {
        delete newFilters[keyToRemove];
      }

      setFilters(newFilters);
      resetPage?.();
    },
    [filters, setFilters, resetPage]
  );

  const clearFilters = useCallback(() => {
    setFilters({} as T);
    resetPage?.();
  }, [setFilters, resetPage]);

  return {
    setFilter,
    removeFilter,
    clearFilters,
  };
}
