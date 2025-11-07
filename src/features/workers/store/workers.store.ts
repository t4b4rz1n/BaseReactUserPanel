import { create } from "zustand";

interface WorkersState {
  searchQuery: string;
  page: number;
  pageSize: number;
  setSearchQuery: (query: string) => void;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
}

export const useWorkersStore = create<WorkersState>((set) => ({
  searchQuery: "",
  page: 1,
  pageSize: 6,
  setSearchQuery: (query) =>
    set((state) => ({
      searchQuery: query,
      page: query !== state.searchQuery ? 1 : state.page,
    })),
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),
}));
