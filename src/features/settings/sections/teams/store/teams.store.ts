import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  TeamInterface,
  TeamMemberInterface,
  TeamInviteInterface,
  TeamLogInterface,
} from "../types";

interface TeamsState {
  // Current teams data
  teams: TeamInterface[];
  userMembershipRequests: TeamInviteInterface[];
  currentTeam: TeamInterface | null;
  teamMembers: TeamMemberInterface[];
  teamMembershipRequests: TeamInviteInterface[];
  teamLogs: TeamLogInterface[];

  // UI state
  selectedTeamId: string | null;
  teamsListActiveTab: "teams" | "invitations";
  teamManagementActiveTab: "members" | "logs" | "requests";

  // Loading states
  isLoading: {
    teams: boolean;
    userRequests: boolean;
    members: boolean;
    requests: boolean;
    logs: boolean;
    creating: boolean;
    deleting: boolean;
    inviting: boolean;
    removing: boolean;
    updating: boolean;
  };

  // Actions
  setTeams: (teams: TeamInterface[]) => void;
  setUserMembershipRequests: (requests: TeamInviteInterface[]) => void;
  setCurrentTeam: (team: TeamInterface | null) => void;
  setTeamMembers: (members: TeamMemberInterface[]) => void;
  setTeamMembershipRequests: (requests: TeamInviteInterface[]) => void;
  setTeamLogs: (logs: TeamLogInterface[]) => void;
  setSelectedTeamId: (id: string | null) => void;
  setTeamsListActiveTab: (tab: "teams" | "invitations") => void;
  setTeamManagementActiveTab: (tab: "members" | "logs" | "requests") => void;

  addTeam: (team: TeamInterface) => void;
  removeTeam: (teamId: number) => void;
  updateTeam: (teamId: number, updates: Partial<TeamInterface>) => void;

  addTeamMember: (member: TeamMemberInterface) => void;
  removeTeamMember: (memberId: number) => void;
  updateTeamMember: (
    memberId: number,
    updates: Partial<TeamMemberInterface>
  ) => void;

  setLoading: (
    section: keyof TeamsState["isLoading"],
    loading: boolean
  ) => void;

  // Reset state
  resetTeamsState: () => void;
}

const initialLoadingState = {
  teams: false,
  userRequests: false,
  members: false,
  requests: false,
  logs: false,
  creating: false,
  deleting: false,
  inviting: false,
  removing: false,
  updating: false,
};

export const useTeamsStore = create<TeamsState>()(
  persist(
    (set) => ({
      // Initial state
      teams: [],
      userMembershipRequests: [],
      currentTeam: null,
      teamMembers: [],
      teamMembershipRequests: [],
      teamLogs: [],
      selectedTeamId: null,
      teamsListActiveTab: "teams",
      teamManagementActiveTab: "members",
      isLoading: initialLoadingState,

      // Actions
      setTeams: (teams) => set({ teams }),
      setUserMembershipRequests: (requests) =>
        set({ userMembershipRequests: requests }),
      setCurrentTeam: (team) => set({ currentTeam: team }),
      setTeamMembers: (members) => set({ teamMembers: members }),
      setTeamMembershipRequests: (requests) =>
        set({ teamMembershipRequests: requests }),
      setTeamLogs: (logs) => set({ teamLogs: logs }),
      setSelectedTeamId: (id) => set({ selectedTeamId: id }),
      setTeamsListActiveTab: (tab) => set({ teamsListActiveTab: tab }),
      setTeamManagementActiveTab: (tab) =>
        set({ teamManagementActiveTab: tab }),

      addTeam: (team) =>
        set((state) => ({
          teams: [...state.teams, team],
        })),

      removeTeam: (teamId) =>
        set((state) => ({
          teams: state.teams.filter((team) => team.id !== teamId),
          currentTeam:
            state.currentTeam?.id === teamId ? null : state.currentTeam,
        })),

      updateTeam: (teamId, updates) =>
        set((state) => ({
          teams: state.teams.map((team) =>
            team.id === teamId ? { ...team, ...updates } : team
          ),
          currentTeam:
            state.currentTeam?.id === teamId
              ? { ...state.currentTeam, ...updates }
              : state.currentTeam,
        })),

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

      setLoading: (section, loading) =>
        set((state) => ({
          isLoading: { ...state.isLoading, [section]: loading },
        })),

      resetTeamsState: () =>
        set({
          teams: [],
          userMembershipRequests: [],
          currentTeam: null,
          teamMembers: [],
          teamMembershipRequests: [],
          teamLogs: [],
          selectedTeamId: null,
          teamsListActiveTab: "teams",
          teamManagementActiveTab: "members",
          isLoading: initialLoadingState,
        }),
    }),
    {
      name: "teams-storage",
      partialize: (state) => ({
        selectedTeamId: state.selectedTeamId,
        teamsListActiveTab: state.teamsListActiveTab,
        teamManagementActiveTab: state.teamManagementActiveTab,
      }),
    }
  )
);
