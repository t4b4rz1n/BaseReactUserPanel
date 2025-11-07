import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "../../../../../components/CustomizedSnackbar";
import { useTeamsApi } from "../api/teams.api";
import { useTeamsStore } from "../store/teams.store";
import { CreateTeamRequest } from "../types";

export const useTeams = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const queryClient = useQueryClient();
  const {
    setTeams,
    setUserMembershipRequests,
    addTeam,
    removeTeam,
    setLoading,
  } = useTeamsStore();
  const {
    getUserTeams,
    getUserMembershipRequests,
    acceptMembershipRequest,
    rejectMembershipRequest,
    createTeam: createTeamApi,
    deleteTeam: deleteTeamApi,
  } = useTeamsApi();

  // Pagination states
  const [teamsPage, setTeamsPage] = useState(1);
  const [invitesPage, setInvitesPage] = useState(1);
  const [teamsPageSize, setTeamsPageSize] = useState(6);
  const [invitesPageSize, setInvitesPageSize] = useState(10);

  // Get all user teams
  const {
    data: teams,
    isLoading: isLoadingTeams,
    isFetching: isFetchingTeams,
    refetch: refetchTeams,
    error: teamsError,
  } = useQuery({
    queryKey: ["user-teams", teamsPage],
    queryFn: () => getUserTeams(teamsPage, teamsPageSize),
  });

  // Get user membership requests (invitations received)
  const {
    data: userMembershipRequests,
    isLoading: isLoadingUserRequests,
    refetch: refetchUserRequests,
    error: userRequestsError,
  } = useQuery({
    queryKey: ["user-membership-requests", invitesPage],
    queryFn: () => getUserMembershipRequests(invitesPage, invitesPageSize),
  });

  // Update store when teams data changes
  React.useEffect(() => {
    if (teams?.data?.results) {
      setTeams(teams.data.results);
    }
  }, [teams, setTeams]);

  // Update store when user membership requests data changes
  React.useEffect(() => {
    if (userMembershipRequests?.data?.results) {
      setUserMembershipRequests(userMembershipRequests.data.results);
    }
  }, [userMembershipRequests, setUserMembershipRequests]);

  // Handle errors
  React.useEffect(() => {
    if (teamsError) {
      setSnackbar({
        open: true,
        message: (teamsError as any).message || "Failed to fetch teams",
        severity: "error",
      });
    }
  }, [teamsError, setSnackbar]);

  React.useEffect(() => {
    if (userRequestsError) {
      setSnackbar({
        open: true,
        message:
          (userRequestsError as any).message ||
          "Failed to fetch membership requests",
        severity: "error",
      });
    }
  }, [userRequestsError, setSnackbar]);

  // Accept membership request
  const acceptInviteMutation = useMutation({
    mutationFn: (requestId: number) => acceptMembershipRequest(requestId),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Invitation accepted successfully",
        severity: "success",
      });
      refetchUserRequests();
      refetchTeams();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to accept invitation",
        severity: "error",
      });
    },
  });

  // Reject membership request
  const rejectInviteMutation = useMutation({
    mutationFn: (requestId: number) => rejectMembershipRequest(requestId),
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Invitation rejected successfully",
        severity: "success",
      });
      refetchUserRequests();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to reject invitation",
        severity: "error",
      });
    },
  });

  // Create new team
  const createTeamMutation = useMutation({
    mutationFn: (data: CreateTeamRequest) => createTeamApi(data),
    onMutate: () => {
      setLoading("creating", true);
    },
    onSuccess: (response) => {
      setSnackbar({
        open: true,
        message: "Team created successfully",
        severity: "success",
      });
      addTeam(response.data);
      refetchTeams();
      queryClient.invalidateQueries({ queryKey: ["workspace-teams"] });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to create team",
        severity: "error",
      });
    },
    onSettled: () => {
      setLoading("creating", false);
    },
  });

  // Delete team
  const deleteTeamMutation = useMutation({
    mutationFn: (teamId: string) => deleteTeamApi(teamId),
    onMutate: () => {
      setLoading("deleting", true);
    },
    onSuccess: (_, teamId) => {
      setSnackbar({
        open: true,
        message: "Team deleted successfully",
        severity: "success",
      });
      removeTeam(parseInt(teamId));
      refetchTeams();
      queryClient.invalidateQueries({ queryKey: ["workspace-teams"] });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to delete team",
        severity: "error",
      });
    },
    onSettled: () => {
      setLoading("deleting", false);
    },
  });

  return {
    // Data
    teams,
    teamsError,
    userMembershipRequests,
    userRequestsError,

    // Pagination
    teamsPage,
    setTeamsPage,
    teamsPageSize,
    setTeamsPageSize,
    invitesPage,
    setInvitesPage,
    invitesPageSize,
    setInvitesPageSize,

    // Loading states
    isLoadingTeams,
    isFetchingTeams,
    isLoadingUserRequests,
    isCreatingTeam: createTeamMutation.isPending,
    isDeletingTeam: deleteTeamMutation.isPending,
    isRejectInvite: rejectInviteMutation.isPending,
    isAcceptInvite: rejectInviteMutation.isPending,
    // Actions
    createTeam: createTeamMutation.mutate,
    deleteTeam: deleteTeamMutation.mutate,
    acceptInvite: acceptInviteMutation.mutate,
    rejectInvite: rejectInviteMutation.mutate,
    refetchTeams,
    refetchUserRequests,

    // Mutation states
    createTeamMutation,
    deleteTeamMutation,
    acceptInviteMutation,
    rejectInviteMutation,
  };
};
