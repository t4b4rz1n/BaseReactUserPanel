import { ApiResponse, ApiService } from "../../../../../core/api/apiService";
import {
  CreateTeamRequest,
  InviteFieldsInterface,
  TeamInterface,
  TeamInviteInterface,
  TeamLogInterface,
  TeamMemberInterface,
  UpdateTeamMemberRoleRequest,
} from "../types";

const TEAMS_API_ENDPOINTS = {
  TEAMS: "panel/teams/",
  TEAM_DETAILS: (teamId: string) => `panel/teams/${teamId}/`,
  TEAM_MEMBERS: (teamId: string) => `panel/teams/${teamId}/members/`,
  TEAM_MEMBERSHIP_REQUESTS: (teamId: string) =>
    `panel/teams/${teamId}/membership-requests/`,
  TEAM_LOGS: (teamId: string) => `panel/teams/${teamId}/logs/`,
  USER_MEMBERSHIP_REQUESTS: "panel/team-membership-requests/",
  INVITE_MEMBER: (teamId: string) => `panel/teams/${teamId}/add-member/`,
  MANAGE_MEMBER: (teamId: string, memberId: number) =>
    `panel/teams/${teamId}/manage-member/${memberId}/`,
  RESPOND_TO_REQUEST: (requestId: number) =>
    `panel/requests/${requestId}/respond/`,
};

export const useTeamsApi = () => {
  // Get all user teams
  const getUserTeams = async (page?: number, page_size?: number) => {
    return ApiService.getList<TeamInterface[]>(TEAMS_API_ENDPOINTS.TEAMS, {
      params: { page, page_size },
    });
  };

  // Create new team
  const createTeam = async (
    data: CreateTeamRequest
  ): Promise<ApiResponse<TeamInterface>> => {
    return ApiService.post(TEAMS_API_ENDPOINTS.TEAMS, data);
  };

  // Delete team
  const deleteTeam = async (teamId: string): Promise<ApiResponse<void>> => {
    return ApiService.delete(TEAMS_API_ENDPOINTS.TEAM_DETAILS(teamId));
  };

  // Get team members
  const getTeamMembers = async (
    teamId: string,
    page?: number,
    page_size?: number
  ) => {
    return ApiService.getList<TeamMemberInterface[]>(
      TEAMS_API_ENDPOINTS.TEAM_MEMBERS(teamId),
      { params: { page, page_size } }
    );
  };

  // Get team membership requests
  const getTeamMembershipRequests = async (teamId: string) => {
    return ApiService.get<TeamInviteInterface[]>(
      TEAMS_API_ENDPOINTS.TEAM_MEMBERSHIP_REQUESTS(teamId)
    );
  };

  // Get user membership requests (invites sent to user)
  const getUserMembershipRequests = async (
    page?: number,
    page_size?: number
  ) => {
    return ApiService.getList<TeamInviteInterface[]>(
      TEAMS_API_ENDPOINTS.USER_MEMBERSHIP_REQUESTS,
      { params: { page, page_size } }
    );
  };

  // Get team logs
  const getTeamLogs = async (
    teamId: string,
    page?: number,
    page_size?: number
  ) => {
    return ApiService.getList<TeamLogInterface[]>(
      TEAMS_API_ENDPOINTS.TEAM_LOGS(teamId),
      { params: { page, page_size } }
    );
  };

  // Invite team member
  const inviteTeamMember = async (
    teamId: string,
    data: InviteFieldsInterface
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(TEAMS_API_ENDPOINTS.INVITE_MEMBER(teamId), data);
  };

  // Remove team member
  const removeTeamMember = async (
    teamId: string,
    memberId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.delete(
      TEAMS_API_ENDPOINTS.MANAGE_MEMBER(teamId, memberId)
    );
  };

  // Change team member role
  const changeTeamMemberRole = async (
    teamId: string,
    memberId: number,
    data: UpdateTeamMemberRoleRequest
  ): Promise<ApiResponse<void>> => {
    return ApiService.patch(
      TEAMS_API_ENDPOINTS.MANAGE_MEMBER(teamId, memberId),
      data
    );
  };

  // Accept membership request
  const acceptMembershipRequest = async (
    requestId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(TEAMS_API_ENDPOINTS.RESPOND_TO_REQUEST(requestId), {
      action: "accept",
    });
  };

  // Reject membership request
  const rejectMembershipRequest = async (
    requestId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(TEAMS_API_ENDPOINTS.RESPOND_TO_REQUEST(requestId), {
      action: "reject",
    });
  };

  return {
    getUserTeams,
    createTeam,
    deleteTeam,
    getTeamMembers,
    getTeamMembershipRequests,
    getUserMembershipRequests,
    getTeamLogs,
    inviteTeamMember,
    removeTeamMember,
    changeTeamMemberRole,
    acceptMembershipRequest,
    rejectMembershipRequest,
  };
};
