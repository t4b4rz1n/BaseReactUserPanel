import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  TeamMemberInterface,
  SettingsTab,
} from "../types/settings.types";

interface SettingsState {
  // Current active tab
  activeTab: SettingsTab;
  setActiveTab: (tab: SettingsTab) => void;

  // Team data
  teamMembers: TeamMemberInterface[];
  setTeamMembers: (members: TeamMemberInterface[]) => void;
  addTeamMember: (member: TeamMemberInterface) => void;
  removeTeamMember: (memberId: number) => void;
  updateTeamMember: (
    memberId: number,
    updates: Partial<TeamMemberInterface>
  ) => void;


  // Loading states
  isLoading: {
    profile: boolean;
    teams: boolean;
    notifications: boolean;
    billing: boolean;
    support: boolean;
  };
  setLoading: (
    section: keyof SettingsState["isLoading"],
    loading: boolean
  ) => void;

  // Reset all data
  resetSettings: () => void;
}

const initialLoadingState = {
  profile: false,
  teams: false,
  notifications: false,
  billing: false,
  support: false,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      // Active tab
      activeTab: "profile",
      setActiveTab: (tab) => set({ activeTab: tab }),

      // Team data
      teamMembers: [],
      setTeamMembers: (members) => set({ teamMembers: members }),
      addTeamMember: (member) =>
        set((state) => ({
          teamMembers: [...state.teamMembers, member],
        })),
      removeTeamMember: (memberId) =>
        set((state) => ({
          teamMembers: state.teamMembers.filter(
            (member) => member.id !== memberId
          ),
        })),
      updateTeamMember: (memberId, updates) =>
        set((state) => ({
          teamMembers: state.teamMembers.map((member) =>
            member.id === memberId ? { ...member, ...updates } : member
          ),
        })),


      // Loading states
      isLoading: initialLoadingState,
      setLoading: (section, loading) =>
        set((state) => ({
          isLoading: { ...state.isLoading, [section]: loading },
        })),

      // Reset all data
      resetSettings: () =>
        set({
          activeTab: "profile",
          teamMembers: [],
          isLoading: initialLoadingState,
        }),
    }),
    {
      name: "settings-storage",
      partialize: (state) => ({
        activeTab: state.activeTab,
      }),
    }
  )
);
