import { ApiResponse, ApiService } from "../../../core/api/apiService";
import {
  ActiveLicenseInterface,
  CreateTeamRequest,
  InviteFieldsInterface,
  LicenseInterface,
  MessageGetInterface,
  NotificationHistoryInterface,
  OrderHistoryInterface,
  PurchaseRequestData,
  SupportTicketInterface,
  TeamInterface,
  TeamInviteInterface,
  TeamLogInterface,
  TeamMemberInterface,
  TicketTypeInterface,
} from "../types/settings.types";

// Team API
export const teamApi = {
  // Get all teams for user
  getUserTeams: async () => {
    return ApiService.getList<TeamInterface[]>("panel/teams/");
  },

  // Create new team
  createTeam: async (
    data: CreateTeamRequest
  ): Promise<ApiResponse<TeamInterface>> => {
    return ApiService.post("panel/teams/", data);
  },

  // Delete team
  deleteTeam: async (teamId: string): Promise<ApiResponse<void>> => {
    return ApiService.delete(`panel/teams/${teamId}/`);
  },

  getTeamMembers: async (teamId: string) => {
    return ApiService.getList<TeamMemberInterface[]>(
      `panel/teams/${teamId}/members/`
    );
  },

  addTeamMember: async (
    teamId: string,
    data: InviteFieldsInterface
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(`panel/teams/${teamId}/add-member/`, data);
  },

  removeTeamMember: async (
    teamId: string,
    memberId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.delete(
      `panel/teams/${teamId}/manage-member/${memberId}/`
    );
  },

  changeTeamMemberRole: async (
    teamId: string,
    memberId: number,
    role: string
  ): Promise<ApiResponse<void>> => {
    return ApiService.patch(
      `panel/teams/${teamId}/manage-member/${memberId}/`,
      { role }
    );
  },

  getTeamInvites: async (teamId: string) => {
    return ApiService.getList<TeamInviteInterface[]>(
      `panel/teams/${teamId}/membership-requests/`
    );
  },

  getTeamLogs: async (teamId: string) => {
    return ApiService.getList<TeamLogInterface[]>(
      `panel/teams/${teamId}/logs/`
    );
  },

  // Approve membership request
  approveTeamInvite: async (
    teamId: string,
    inviteId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(
      `panel/teams/${teamId}/membership-requests/${inviteId}/approve/`
    );
  },

  // Reject membership request
  rejectTeamInvite: async (
    teamId: string,
    inviteId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(
      `panel/teams/${teamId}/membership-requests/${inviteId}/reject/`
    );
  },

  getWorkspaceTeams: async () => {
    return ApiService.getList<TeamInterface[]>("panel/teams/");
  },
};

// Notifications API
export const notificationsApi = {
  getNotificationHistory: async () => {
    return ApiService.getList<NotificationHistoryInterface[]>(
      "panel/notifications-history/"
    );
  },

  markAllNotificationsAsSeen: async (): Promise<ApiResponse<void>> => {
    return ApiService.post("panel/notifications/mark_all_as_seen/");
  },

  markNotificationAsSeen: async (
    notificationId: number
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(
      `panel/notifications/${notificationId}/mark_as_seen/`
    );
  },
};

// Billing API - following the license-based billing system
export const billingApi = {
  // Get available licenses for purchase
  getLicenses: async () => {
    return ApiService.getList<LicenseInterface[]>("license/");
  },

  // Get user's active license with usage data
  getActiveLicense: async (): Promise<ApiResponse<ActiveLicenseInterface>> => {
    return ApiService.get("license/active-license/");
  },

  // Get order/purchase history
  getOrderHistory: async () => {
    return ApiService.getList<OrderHistoryInterface[]>(
      "license/orders-history/"
    );
  },

  // Create payment request for license purchase
  createPaymentRequest: async (
    data: PurchaseRequestData
  ): Promise<ApiResponse<{ url: string }>> => {
    return ApiService.post("license/payment/request/", data);
  },

  // Verify payment (used by callback pages)
  verifyPayment: async (params: string): Promise<ApiResponse<any>> => {
    return ApiService.get(`license/payment/verify/?${params}`);
  },
};

// Support API
export const supportApi = {
  getSupportTickets: async () => {
    return ApiService.getList<SupportTicketInterface[]>("support/tickets/");
  },

  getTicketTypes: async () => {
    return ApiService.getList<TicketTypeInterface[]>("support/ticket-types/");
  },

  createSupportTicket: async (
    data: Omit<
      SupportTicketInterface,
      "id" | "created_at" | "updated_at" | "status"
    >
  ): Promise<ApiResponse<SupportTicketInterface>> => {
    return ApiService.post("support/tickets/", {
      ...data,
      status: "open",
    });
  },

  getTicketMessages: async (ticketId: number, page: number = 1) => {
    return ApiService.getList<MessageGetInterface[]>(
      `support/tickets/${ticketId}/messages/`,
      { params: { page } }
    );
  },

  sendTicketMessage: async (
    ticketId: number,
    data: FormData
  ): Promise<ApiResponse<void>> => {
    return ApiService.post(`support/tickets/${ticketId}/messages/`, data);
  },

  closeTicket: async (ticketId: number): Promise<ApiResponse<void>> => {
    return ApiService.patch(`support/tickets/${ticketId}/`, {
      status: "closed",
    });
  },
};
