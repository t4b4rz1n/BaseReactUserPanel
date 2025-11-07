import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { notificationsApi } from "../api/settings.api";

export const useNotifications = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const queryClient = useQueryClient();

  // Get notification history
  const {
    data: notificationHistory,
    isLoading: isLoadingHistory,
    refetch: refetchHistory,
  } = useQuery({
    queryKey: ["notification-history"],
    queryFn: () => notificationsApi.getNotificationHistory(),
    select: (response) => response.data, // Extract results from Response wrapper
  });

  // Mark all notifications as seen
  const markAllAsSeenMutation = useMutation({
    mutationFn: () => notificationsApi.markAllNotificationsAsSeen(),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "All notifications marked as seen",
        severity: "success",
      });
      refetchHistory();
      queryClient.invalidateQueries({ queryKey: ["user-notifications"] });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to mark all notifications as seen",
        severity: "error",
      });
    },
  });

  // Mark single notification as seen
  const markAsSeenMutation = useMutation({
    mutationFn: (notificationId: number) =>
      notificationsApi.markNotificationAsSeen(notificationId),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Notification marked as seen",
        severity: "success",
      });
      refetchHistory();
      queryClient.invalidateQueries({ queryKey: ["user-notifications"] });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to mark notification as seen",
        severity: "error",
      });
    },
  });

  return {
    // Data
    notificationHistory,

    // Loading states
    isLoadingHistory,

    // Actions
    markAllNotificationsAsSeen: markAllAsSeenMutation.mutate,
    markNotificationAsSeen: markAsSeenMutation.mutate,
    refetchHistory,

    // Mutation states
    isMarkingAllAsSeen: markAllAsSeenMutation.isPending,
    isMarkingAsSeen: markAsSeenMutation.isPending,
  };
};
