// settings/sections/teams/components/TeamManagement.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus } from "lucide-react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTeamManagement } from "../hooks";
import { TeamMemberInterface } from "../types";
import { useTeamsStore } from "../store/teams.store";
import TeamMemberCard from "./TeamMemberCard";
import AddMemberModal from "./AddMemberModal";
import MemberActionModal from "./MemberActionModal";
import MembershipRequests from "./MembershipRequests";
import TeamLogs from "./TeamLogs";
import Button from "../../../../../components/Button";
import LoadingSpinner from "../../../../../components/LoadingSpinner";
import { useAuthStore } from "../../../../auth/store/auth.store";
import Pagination from "../../../../../components/Pagination";

const TeamManagement: React.FC = () => {
  const { t } = useTranslation("settings");
  const { id } = useParams<{ id: string }>();
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [memberActionOpen, setMemberActionOpen] = useState<
    false | "remove" | "role"
  >(false);
  const [selectedMember, setSelectedMember] =
    useState<TeamMemberInterface | null>(null);

  const username = useAuthStore((state) => state.user?.username);
  const { teamManagementActiveTab, setTeamManagementActiveTab } =
    useTeamsStore();

  const {
    teamMembers,
    teamMembershipRequests,
    teamLogs,
    isLoadingMembers,
    isLoadingMembershipRequests,
    isLoadingLogs,
    addMember,
    removeMember,
    changeRole,
    isAddingMember,
    isRemovingMember,
    isChangingRole,
    membersPage,
    membersPageSize,
    setMembersPage,
    setMembersPageSize,
    logsPage,
    setLogsPage,
    setLogsPageSize,
    logsPageSize,
  } = useTeamManagement(id!);

  const currentUserMember = teamMembers?.data?.results.find(
    (member: TeamMemberInterface) => member.user.username == username
  );
  const isAdminOrOwner =
    currentUserMember?.role === "admin" || currentUserMember?.role === "owner";

  const handleAddMember = (data: { username_or_email: string }) => {
    addMember(data);
  };

  const handleRemoveMember = (memberId: number) => {
    removeMember(memberId);
  };

  const handleChangeRole = (memberId: number, role: string) => {
    changeRole({ memberId, role });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-3">
          <Users size={24} className="text-white/80" />
          <h2 className="text-xl font-semibold text-white">
            {t("settings.teams.managementTitle")}
          </h2>
        </div>
        {teamManagementActiveTab === "members" && isAdminOrOwner && (
          <Button
            onClick={() => setAddMemberOpen(true)}
            variant="primary"
            icon={<UserPlus size={16} />}
          >
            {t("settings.teams.addMember")}
          </Button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="flex gap-1 mb-6"
      >
        <button
          onClick={() => setTeamManagementActiveTab("members")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            teamManagementActiveTab === "members"
              ? "bg-white text-black"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          {t("settings.teams.members")}
        </button>
        {isAdminOrOwner && (
          <>
            <button
              onClick={() => setTeamManagementActiveTab("requests")}
              className={`px-4 py-2 rounded-xl font-medium transition-colors relative ${
                teamManagementActiveTab === "requests"
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {t("settings.teams.requests")}
            </button>
            <button
              onClick={() => setTeamManagementActiveTab("logs")}
              className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                teamManagementActiveTab === "logs"
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {t("settings.teams.logs")}
            </button>
          </>
        )}
      </motion.div>

      <motion.div
        key={teamManagementActiveTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {teamManagementActiveTab === "members" && (
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
            {isLoadingMembers ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" className="text-white/60" />
              </div>
            ) : teamMembers?.data?.results &&
              teamMembers.data.results.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {teamMembers.data.results.map(
                    (member: TeamMemberInterface) => (
                      <TeamMemberCard
                        key={member.id}
                        member={member}
                        onChangeRole={() => {
                          setSelectedMember(member);
                          setMemberActionOpen("role");
                        }}
                        onRemoveMember={() => {
                          setSelectedMember(member);
                          setMemberActionOpen("remove");
                        }}
                      />
                    )
                  )}
                </div>
                <Pagination
                  currentPage={teamMembers.data.current_page || membersPage}
                  totalPage={teamMembers.data.total_pages || 0}
                  pageSize={teamMembers.data.result_count || membersPageSize}
                  onPageChange={setMembersPage}
                  onPageSizeChange={(newPageSize) => {
                    setMembersPageSize(newPageSize), setMembersPage(1);
                  }}
                  className="mt-6"
                />
              </>
            ) : (
              <div className="text-center py-12">
                <Users size={48} className="text-white/20 mx-auto mb-4" />
                <p className="text-white/60">{t("settings.teams.noMembers")}</p>
              </div>
            )}
          </div>
        )}

        {teamManagementActiveTab === "requests" && isAdminOrOwner && (
          <MembershipRequests
            invites={teamMembershipRequests?.data}
            isLoading={isLoadingMembershipRequests}
          />
        )}

        {teamManagementActiveTab === "logs" && isAdminOrOwner && (
          <TeamLogs
            logs={teamLogs?.data?.results}
            isLoading={isLoadingLogs}
            page={teamLogs?.data?.current_page || logsPage}
            total={teamLogs?.data?.total_pages || 0}
            pageSize={teamLogs?.data.result_count || logsPageSize}
            onPageChange={setLogsPage}
            onPageSizeChange={setLogsPageSize}
          />
        )}
      </motion.div>

      <AddMemberModal
        isOpen={addMemberOpen}
        onClose={() => setAddMemberOpen(false)}
        onSubmit={handleAddMember}
        isLoading={isAddingMember}
      />

      <MemberActionModal
        member={selectedMember}
        isOpen={memberActionOpen === "remove"}
        onClose={() => setMemberActionOpen(false)}
        onRemove={handleRemoveMember}
        isRemoving={isRemovingMember}
        mode="remove"
      />

      <MemberActionModal
        member={selectedMember}
        isOpen={memberActionOpen === "role"}
        onClose={() => setMemberActionOpen(false)}
        onChangeRole={handleChangeRole}
        isChangingRole={isChangingRole}
        mode="role"
      />
    </motion.div>
  );
};

export default TeamManagement;
