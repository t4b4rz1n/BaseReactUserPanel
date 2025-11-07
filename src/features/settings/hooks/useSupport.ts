import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { supportApi } from "../api/settings.api";
import { SupportTicketInterface } from "../types/settings.types";

export const useSupport = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const queryClient = useQueryClient();

  // Get support tickets
  const {
    data: supportTickets,
    isLoading: isLoadingTickets,
    refetch: refetchTickets,
  } = useQuery({
    queryKey: ["support-tickets"],
    queryFn: () => supportApi.getSupportTickets(),
    select: (response) => response.data,
  });

  // Get ticket types
  const {
    data: ticketTypes,
    isLoading: isLoadingTicketTypes,
    refetch: refetchTicketTypes,
  } = useQuery({
    queryKey: ["ticket-types"],
    queryFn: () => supportApi.getTicketTypes(),
    select: (response) => response.data.results,
  });

  // Create support ticket
  const createTicketMutation = useMutation({
    mutationFn: (
      data: Omit<
        SupportTicketInterface,
        "id" | "created_at" | "updated_at" | "status"
      >
    ) => supportApi.createSupportTicket(data),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Support ticket created successfully",
        severity: "success",
      });
      refetchTickets();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to create support ticket",
        severity: "error",
      });
    },
  });

  // Get ticket messages
  const useTicketMessages = (ticketId: number) => {
    return useInfiniteQuery({
      queryKey: ["ticket-messages", ticketId],
      queryFn: ({ pageParam = 1 }) =>
        supportApi.getTicketMessages(ticketId, pageParam),
      getNextPageParam: (lastPage) => {
        if (lastPage.data.next_page) {
          return lastPage.data.current_page + 1;
        }
        return undefined;
      },
      initialPageParam: 1,
      enabled: !!ticketId,
    });
  };

  // Send ticket message
  const sendMessageMutation = useMutation({
    mutationFn: ({ ticketId, data }: { ticketId: number; data: FormData }) => {
      console.log(data.get("media"));
      return supportApi.sendTicketMessage(ticketId, data);
    },
    onSuccess: (res, variables) => {
      setSnackbar({
        open: true,
        message: res.message,
        severity: "success",
      });
      // Invalidate queries to refetch messages
      queryClient.invalidateQueries({
        queryKey: ["ticket-messages", variables.ticketId],
      });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message,
        severity: "error",
      });
    },
  });

  // Close ticket
  const closeTicketMutation = useMutation({
    mutationFn: (ticketId: number) => supportApi.closeTicket(ticketId),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Ticket closed successfully",
        severity: "success",
      });
      refetchTickets();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to close ticket",
        severity: "error",
      });
    },
  });

  return {
    // Data
    supportTickets,
    ticketTypes,
    isLoadingTickets,
    isLoadingTicketTypes,

    // Actions
    createTicket: createTicketMutation.mutate,
    sendMessage: sendMessageMutation.mutate,
    closeTicket: closeTicketMutation.mutate,
    refetchTickets,
    refetchTicketTypes,
    useTicketMessages,

    // Loading states
    isCreatingTicket: createTicketMutation.isPending,
    isSendingMessage: sendMessageMutation.isPending,
    isClosingTicket: closeTicketMutation.isPending,
  };
};
