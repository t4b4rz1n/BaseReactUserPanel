import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WorkspaceStore {
  workspace: number | null;
  setWorkspace: (workspaces: number | null) => void;
}

export const useWorkspaceStore = create(
  persist<WorkspaceStore>(
    (set) => ({
      workspace: null,
      setWorkspace: (workspace) => set({ workspace }),
    }),
    {
      name: "workspace-storage",
    }
  )
);
