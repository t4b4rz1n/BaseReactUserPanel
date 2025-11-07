import { create } from "zustand";
import { FilterState } from "../../shared/components/AdvancedFilter";

interface ScansState {
  page: number;
  pageSize: number;
  searchTerm: string;
  scanFilters: FilterState;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setSearchTerm: (term: string) => void;
  setScanFilters: (filters: FilterState) => void;
}

export const useScansStore = create<ScansState>((set) => ({
  page: 1,
  pageSize: 10,
  searchTerm: "",
  scanFilters: {},
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),
  setSearchTerm: (term) =>
    set((state) => ({
      searchTerm: term,
      page: term !== state.searchTerm ? 1 : state.page,
    })),
  setScanFilters: (filters) => set({ scanFilters: filters, page: 1 }),
}));
