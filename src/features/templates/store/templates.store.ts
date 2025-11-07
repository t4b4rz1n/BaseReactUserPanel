import { create } from "zustand";

export type SaveStatus = "unsaved" | "saving" | "saved";

export interface TabInfo {
  id: string;
  name: string;
  saveStatus: SaveStatus;
}

interface TemplatesState {
  activeTemplateId: string | null;
  searchQuery: string;
  tagQuery: string;
  openTabs: TabInfo[];
  activeTemplateContent: string;
  setActiveTemplateId: (id: string | null) => void;
  setActiveTemplateContent: (content: string) => void;
  setSearchQuery: (query: string) => void;
  setTagQuery: (query: string) => void;
  addTab: (tab: Omit<TabInfo, "saveStatus">) => void;
  removeTab: (id: string) => void;
  removeTabs: (ids: string[]) => void;
  closeTab: (id: string) => {
    shouldNavigateToTemplates: boolean;
    nextActiveTabId: string | null;
  };
  updateTabName: (id: string, name: string) => void;
  reorderTabs: (fromIndex: number, toIndex: number) => void;
  setTabSaveStatus: (id: string, status: SaveStatus) => void;
}

const getNewActiveTabId = (
  tabs: TabInfo[],
  closedTabId: string,
  activeTabId: string | null
): string | null => {
  if (closedTabId !== activeTabId) {
    return activeTabId;
  }

  const closedTabIndex = tabs.findIndex((tab) => tab.id === closedTabId);
  const newTabs = tabs.filter((tab) => tab.id !== closedTabId);

  if (newTabs.length === 0) {
    return null;
  }

  const newIndex =
    closedTabIndex === newTabs.length ? closedTabIndex - 1 : closedTabIndex;
  return newTabs[newIndex]?.id || null;
};

export const useTemplatesStore = create<TemplatesState>((set, get) => ({
  activeTemplateId: null,
  searchQuery: "",
  tagQuery: "",
  openTabs: [],
  activeTemplateContent: "",

  setActiveTemplateId: (id) => {
    set({ activeTemplateId: id });
    if (id) {
      const { openTabs } = get();
      const existingTab = openTabs.find((tab) => tab.id === id);
      if (!existingTab) {
        const newTab: TabInfo = {
          id,
          name: `Template ${id}`,
          saveStatus: "saved",
        };
        set({ openTabs: [...openTabs, newTab] });
      }
    } else {
      set({ activeTemplateContent: "" });
    }
  },

  setActiveTemplateContent: (content) => {
    set({ activeTemplateContent: content });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setTagQuery: (query) => set({ tagQuery: query }),

  addTab: (tab) => {
    const { openTabs } = get();
    const existingTab = openTabs.find((t) => t.id === tab.id);
    if (!existingTab) {
      set({ openTabs: [...openTabs, { ...tab, saveStatus: "saved" }] });
    }
  },

  removeTab: (id) => {
    const { openTabs } = get();
    const newTabs = openTabs.filter((tab) => tab.id !== id);
    set({ openTabs: newTabs });
  },

  removeTabs: (ids) => {
    const { openTabs, activeTemplateId } = get();
    const newTabs = openTabs.filter((tab) => !ids.includes(tab.id));
    set({ openTabs: newTabs });

    if (activeTemplateId && ids.includes(activeTemplateId)) {
      if (newTabs.length > 0) {
        set({ activeTemplateId: newTabs[0].id });
      } else {
        set({ activeTemplateId: null });
      }
    }
  },

  closeTab: (id) => {
    const { openTabs, activeTemplateId } = get();

    // Check if the tab to be closed is the only one
    if (openTabs.length === 1 && openTabs[0].id === id) {
      set({ openTabs: [], activeTemplateId: null });
      return { shouldNavigateToTemplates: true, nextActiveTabId: null };
    }

    const nextActiveTabId = getNewActiveTabId(openTabs, id, activeTemplateId);

    if (nextActiveTabId !== activeTemplateId) {
      set({ activeTemplateId: nextActiveTabId });
    }

    const newTabs = openTabs.filter((tab) => tab.id !== id);
    set({ openTabs: newTabs });

    const shouldNavigateToTemplates = newTabs.length === 0;

    return { shouldNavigateToTemplates, nextActiveTabId };
  },

  updateTabName: (id, name) => {
    const { openTabs } = get();
    const updatedTabs = openTabs.map((tab) =>
      tab.id === id ? { ...tab, name } : tab
    );
    set({ openTabs: updatedTabs });
  },

  reorderTabs: (fromIndex, toIndex) => {
    const { openTabs } = get();
    const newTabs = [...openTabs];
    const [movedTab] = newTabs.splice(fromIndex, 1);
    newTabs.splice(toIndex, 0, movedTab);
    set({ openTabs: newTabs });
  },

  setTabSaveStatus: (id, status) => {
    set((state) => ({
      openTabs: state.openTabs.map((tab) =>
        tab.id === id ? { ...tab, saveStatus: status } : tab
      ),
    }));
  },
}));
