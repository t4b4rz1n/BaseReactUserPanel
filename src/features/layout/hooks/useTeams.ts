import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { createTeamApi, teamsApi } from "../api/layout.api";
import { CreateTeamRequest } from "../types/layout.types";

export const useCreateTeam = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const queryClient = useQueryClient();

  const createTeamMutation = useMutation({
    mutationFn: (data: CreateTeamRequest) => createTeamApi.createTeam(data),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Team created successfully",
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["workspace-teams"] });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to create team",
        severity: "error",
      });
    },
  });

  return createTeamMutation;
};

export const useTeams = (page: number = 1) => {
  const {
    data: teamsResult,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["workspace-teams", page.toString()],
    queryFn: () => teamsApi.getWorkspaceTeams(page),
  });

  const results = teamsResult?.data?.results || [];
  const pagination = teamsResult?.data
    ? {
        currentPage: teamsResult.data.current_page,
        totalPages: teamsResult.data.total_pages,
        hasNext: !!teamsResult.data.next_page,
        hasPrevious: !!teamsResult.data.previous_page,
      }
    : { currentPage: 1, totalPages: 1, hasNext: false, hasPrevious: false };

  return {
    teams: results,
    isLoading,
    refetch,
    pagination,
  };
};
