import { create } from "zustand";
import { AssetFilters } from "../types/assets.types";

type SortParams = {
  column: string;
  direction: "asc" | "desc";
};

type ViewType = "card" | "table";

type AssetsState = {
  selectedGroupIds: Set<number>;
  searchQuery: string;
  sortParams: SortParams;
  assetGroupPage: number;
  toggleSelection: (id: number) => void;
  setSearchQuery: (query: string) => void;
  setSortParams: (column: string) => void;
  setAssetGroupPage: (page: number) => void;
  clearSelection: () => void;
  assetSearchQuery: string;
  assetSortParams: SortParams;
  assetFilters: AssetFilters;
  assetPage: number;
  assetPageSize: number;
  assetHistoryId: number | null;
  selectedAssetIds: Set<number>;
  isCompareMode: boolean;
  compareHistoryIds: [number | null, number | null];
  assetViewType: ViewType;
  setAssetSearchQuery: (query: string) => void;
  setAssetSort: (column: string) => void;
  setAssetFilters: (filters: AssetFilters) => void;
  setAssetPage: (page: number) => void;
  setAssetPageSize: (pageSize: number) => void;
  setAssetHistoryId: (historyId: number | null) => void;
  toggleAssetSelection: (id: number) => void;
  clearAssetSelection: () => void;
  setCompareMode: (status: boolean) => void;
  setCompareHistoryIds: (ids: [number | null, number | null]) => void;
  setAssetViewType: (viewType: ViewType) => void;
  resetAssetContext: () => void;
};

export const useAssetsStore = create<AssetsState>((set) => ({
  selectedGroupIds: new Set(),
  searchQuery: "",
  sortParams: { column: "updated_at", direction: "desc" },
  assetGroupPage: 1,
  assetSearchQuery: "",
  assetSortParams: { column: "updated_at", direction: "desc" },
  assetFilters: {},
  assetPage: 1,
  assetPageSize: 10,
  assetHistoryId: null,
  selectedAssetIds: new Set(),
  isCompareMode: false,
  compareHistoryIds: [null, null],
  assetViewType: "card",

  toggleSelection: (id) =>
    set((state) => {
      const newSet = new Set(state.selectedGroupIds);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return { selectedGroupIds: newSet };
    }),
  setSearchQuery: (query) =>
    set((state) => ({
      searchQuery: query,
      assetGroupPage: query !== state.searchQuery ? 1 : state.assetGroupPage,
    })),
  setSortParams: (column) =>
    set((state) => ({
      sortParams: {
        column,
        direction:
          state.sortParams.column === column &&
          state.sortParams.direction === "asc"
            ? "desc"
            : "asc",
      },
    })),
  setAssetGroupPage: (page) => set({ assetGroupPage: page }),
  clearSelection: () => set({ selectedGroupIds: new Set() }),
  setAssetSearchQuery: (query) =>
    set((state) => ({
      assetSearchQuery: query,
      assetPage: query !== state.assetSearchQuery ? 1 : state.assetPage,
    })),
  setAssetSort: (column) =>
    set((state) => ({
      assetSortParams: {
        column,
        direction:
          state.assetSortParams.column === column &&
          state.assetSortParams.direction === "asc"
            ? "desc"
            : "asc",
      },
    })),

  setAssetFilters: (filters) => set({ assetFilters: filters, assetPage: 1 }),
  setAssetPage: (page) => set({ assetPage: page }),
  setAssetPageSize: (pageSize) =>
    set({ assetPageSize: pageSize, assetPage: 1 }),
  setAssetHistoryId: (historyId) =>
    set({ assetHistoryId: historyId, assetPage: 1 }),
  toggleAssetSelection: (id) =>
    set((state) => {
      const newSet = new Set(state.selectedAssetIds);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return { selectedAssetIds: newSet };
    }),
  clearAssetSelection: () => set({ selectedAssetIds: new Set() }),
  setCompareMode: (status) => set({ isCompareMode: status }),
  setCompareHistoryIds: (ids) => set({ compareHistoryIds: ids }),
  setAssetViewType: (viewType) => set({ assetViewType: viewType }),
  resetAssetContext: () =>
    set({
      assetSearchQuery: "",
      assetSortParams: { column: "updated_at", direction: "desc" },
      assetFilters: {},
      assetPage: 1,
      selectedAssetIds: new Set(),
      isCompareMode: false,
      compareHistoryIds: [null, null],
      assetHistoryId: null,
    }),
}));
