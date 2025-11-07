import { ApiService } from "../../../core/api/apiService";
import {
  CreateTeamRequest,
  FeedbackFormData,
  NotificationHistoryInterface,
  TeamInterface,
} from "../types/layout.types";

export const createTeamApi = {
  createTeam: async (data: CreateTeamRequest): Promise<TeamInterface> => {
    const response = await ApiService.post<TeamInterface>("panel/teams/", data);
    return response.data;
  },
};

export const notificationsApi = {
  getNotificationHistory: async () => {
    return ApiService.getList<NotificationHistoryInterface[]>(
      "panel/notifications/"
    );
  },
  markNotificationAsSeen: async (notifId: number) => {
    return ApiService.post(`panel/notifications/${notifId}/mark_as_seen/`);
  },
};

export const teamsApi = {
  getWorkspaceTeams: async (page: number = 1) => {
    return ApiService.getList<TeamInterface[]>(`panel/teams/?page=${page}`);
  },
};

export const feedbackApi = {
  sendFeedback: async (data: FeedbackFormData): Promise<void> => {
    const response = await ApiService.post<void>("panel/send-feedback/", data);
    return response.data;
  },
};
