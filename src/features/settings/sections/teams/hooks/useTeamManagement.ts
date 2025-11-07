import React, { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAlert } from "../../../../../components/CustomizedSnackbar";
import { useTeamsApi } from "../api/teams.api";
import { useTeamsStore } from "../store/teams.store";
import { InviteFieldsInterface } from "../types";

export const useTeamManagement = (teamId: string) => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const {
    setTeamMembers,
    setTeamMembershipRequests,
    setTeamLogs,
    removeTeamMember,
    updateTeamMember,
    setLoading,
  } = useTeamsStore();

  const {
    getTeamMembers,
    getTeamMembershipRequests,
    getTeamLogs,
    inviteTeamMember,
    removeTeamMember: removeTeamMemberApi,
    changeTeamMemberRole,
  } = useTeamsApi();

  // Pagination states
  const [membersPage, setMembersPage] = useState(1);
  const [logsPage, setLogsPage] = useState(1);
  const [logsPageSize, setLogsPageSize] = useState(15);
  const [membersPageSize, setMembersPageSize] = useState(8);

  // Get team members
  const {
    data: teamMembers,
    isLoading: isLoadingMembers,
    refetch: refetchMembers,
    error: membersError,
  } = useQuery({
    queryKey: [`team-${teamId}-members`, membersPage],
    queryFn: () => getTeamMembers(teamId, membersPage, membersPageSize),
    enabled: !!teamId,
  });

  // Get team membership requests
  const {
    data: teamMembershipRequests,
    isLoading: isLoadingMembershipRequests,
    refetch: refetchMembershipRequests,
    error: membershipRequestsError,
  } = useQuery({
    queryKey: [`team-${teamId}-membership-requests`],
    queryFn: () => getTeamMembershipRequests(teamId),
    enabled: !!teamId,
  });

  // Get team logs
  const {
    data: teamLogs,
    isLoading: isLoadingLogs,
    refetch: refetchLogs,
    error: logsError,
  } = useQuery({
    queryKey: [`team-${teamId}-logs`, logsPage],
    queryFn: () => getTeamLogs(teamId, logsPage, logsPageSize),
    enabled: !!teamId,
  });

  // Update store when data changes
  React.useEffect(() => {
    if (teamMembers?.data?.results) {
      setTeamMembers(teamMembers.data.results);
    }
  }, [teamMembers, setTeamMembers]);

  React.useEffect(() => {
    if (teamMembershipRequests?.data) {
      setTeamMembershipRequests(teamMembershipRequests.data);
    }
  }, [teamMembershipRequests, setTeamMembershipRequests]);

  React.useEffect(() => {
    if (teamLogs?.data?.results) {
      setTeamLogs(teamLogs.data.results);
    }
  }, [teamLogs, setTeamLogs]);

  // Handle errors
  React.useEffect(() => {
    if (membersError) {
      setSnackbar({
        open: true,
        message:
          (membersError as any).message || "Failed to fetch team members",
        severity: "error",
      });
    }
  }, [membersError, setSnackbar]);

  React.useEffect(() => {
    if (membershipRequestsError) {
      setSnackbar({
        open: true,
        message:
          (membershipRequestsError as any).message ||
          "Failed to fetch membership requests",
        severity: "error",
      });
    }
  }, [membershipRequestsError, setSnackbar]);

  React.useEffect(() => {
    if (logsError) {
      setSnackbar({
        open: true,
        message: (logsError as any).message || "Failed to fetch team logs",
        severity: "error",
      });
    }
  }, [logsError, setSnackbar]);

  // Add team member
  const addMemberMutation = useMutation({
    mutationFn: (data: InviteFieldsInterface) => inviteTeamMember(teamId, data),
    onMutate: () => {
      setLoading("inviting", true);
    },
    onSuccess: () => {
      setSnackbar({
        open: true,
        message: "Team member invited successfully",
        severity: "success",
      });
      refetchMembershipRequests();
      refetchMembers();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to invite team member",
        severity: "error",
      });
    },
    onSettled: () => {
      setLoading("inviting", false);
    },
  });

  // Remove team member
  const removeMemberMutation = useMutation({
    mutationFn: (memberId: number) => removeTeamMemberApi(teamId, memberId),
    onMutate: () => {
      setLoading("removing", true);
    },
    onSuccess: (_, memberId) => {
      setSnackbar({
        open: true,
        message: "Team member removed successfully",
        severity: "success",
      });
      removeTeamMember(memberId);
      refetchMembers();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to remove team member",
        severity: "error",
      });
    },
    onSettled: () => {
      setLoading("removing", false);
    },
  });

  // Change team member role
  const changeRoleMutation = useMutation({
    mutationFn: ({ memberId, role }: { memberId: number; role: string }) =>
      changeTeamMemberRole(teamId, memberId, { role }),
    onMutate: () => {
      setLoading("updating", true);
    },
    onSuccess: (_, { memberId, role }) => {
      setSnackbar({
        open: true,
        message: "Member role updated successfully",
        severity: "success",
      });
      updateTeamMember(memberId, { role: role as "owner" | "admin" | "user" });
      refetchMembers();
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to update member role",
        severity: "error",
      });
    },
    onSettled: () => {
      setLoading("updating", false);
    },
  });

  return {
    // Data
    teamMembers,
    teamMembershipRequests,
    teamLogs,
    membersError,
    membershipRequestsError,
    logsError,

    // Pagination
    membersPage,
    setMembersPage,
    membersPageSize,
    setMembersPageSize,
    logsPage,
    setLogsPage,
    setLogsPageSize,
    logsPageSize,

    // Loading states
    isLoadingMembers,
    isLoadingMembershipRequests,
    isLoadingLogs,

    // Actions
    addMember: addMemberMutation.mutate,
    removeMember: removeMemberMutation.mutate,
    changeRole: changeRoleMutation.mutate,
    refetchMembers,
    refetchMembershipRequests,
    refetchLogs,

    // Mutation states
    isAddingMember: addMemberMutation.isPending,
    isRemovingMember: removeMemberMutation.isPending,
    isChangingRole: changeRoleMutation.isPending,
  };
};
