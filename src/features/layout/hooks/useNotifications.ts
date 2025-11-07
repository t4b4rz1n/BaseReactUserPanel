import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { notificationsApi } from "../api/layout.api";

export const useNotifications = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const queryClient = useQueryClient();

  // Get notification history
  const {
    data: notificationHistory,
    isLoading: isLoadingHistory,
    refetch: refetchHistory,
  } = useQuery({
    queryKey: ["user-notifications"],
    queryFn: () => notificationsApi.getNotificationHistory(),
    select: (response) => response.data.results,
  });

  // Mark notification as seen
  const markAsSeenMutation = useMutation({
    mutationFn: (notifId: number) =>
      notificationsApi.markNotificationAsSeen(notifId),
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
    notificationHistory,
    isLoadingHistory,
    refetchHistory,
    markAsSeen: markAsSeenMutation.mutate,
    isMarkingAsSeen: markAsSeenMutation.isPending,
  };
};
