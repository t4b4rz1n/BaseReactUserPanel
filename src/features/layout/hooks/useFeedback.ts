import { useMutation } from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { feedbackApi } from "../api/layout.api";
import { FeedbackFormData } from "../types/layout.types";

export const useSendFeedback = (onSuccess?: () => void) => {
  const setSnackbar = useAlert((state) => state.setSnackbar);

  return useMutation({
    mutationFn: (data: FeedbackFormData) => feedbackApi.sendFeedback(data),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Feedback sent successfully.",
        severity: "success",
      });
      if (onSuccess) onSuccess();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to send feedback.",
        severity: "error",
      });
    },
  });
};
