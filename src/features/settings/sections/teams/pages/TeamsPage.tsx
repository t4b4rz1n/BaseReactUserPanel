// settings/sections/teams/pages/TeamsPage.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTeams } from "../hooks/useTeams";
import TeamsList from "../components/TeamsList";
import UserInvites from "../components/UserInvites";
import TeamManagement from "../components/TeamManagement";
import CreateTeamModal from "../components/CreateTeamModal";
import Button from "../../../../../components/Button";
import { Users, Plus } from "lucide-react";

const TeamsPage: React.FC = () => {
  const { t } = useTranslation("settings");
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<"teams" | "invites">("teams");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const {
    userMembershipRequests,
    isLoadingUserRequests,
    userRequestsError,
    createTeam,
    isCreatingTeam,
    acceptInvite,
    rejectInvite,
    isAcceptInvite,
    isRejectInvite,
    refetchTeams,
    invitesPage,
    setInvitesPage,
    invitesPageSize,
    setInvitesPageSize,
  } = useTeams();

  if (id) {
    return <TeamManagement />;
  }

  const handleCreateTeam = async (data: { name: string }) => {
    try {
      await createTeam(data);
      setIsCreateModalOpen(false);
      refetchTeams();
    } catch (error) {
      console.error("Failed to create team:", error);
    }
  };

  const handleAcceptInvite = async (inviteId: number) => {
    try {
      await acceptInvite(inviteId);
    } catch (error) {
      console.error("Failed to accept invite:", error);
    }
  };

  const handleRejectInvite = async (inviteId: number) => {
    try {
      await rejectInvite(inviteId);
    } catch (error) {
      console.error("Failed to reject invite:", error);
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Users size={24} className="text-white/80" />
              <h2 className="text-xl font-semibold text-white">
                {t("settings.teams.title")}
              </h2>
            </div>
            <p className="text-base-content/70 mt-2">
              {t("settings.teams.subtitle")}
            </p>
          </div>

          {activeTab === "teams" && (
            <Button
              onClick={() => setIsCreateModalOpen(true)}
              variant="primary"
              size="lg"
              className="shadow-lg hover:shadow-xl"
              icon={<Plus size={18} />}
            >
              {t("settings.teams.create")}
            </Button>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="flex gap-1 mb-6"
      >
        <button
          onClick={() => setActiveTab("teams")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            activeTab === "teams"
              ? "bg-white text-black"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          {t("settings.teams.myTeams")}
        </button>
        <button
          onClick={() => setActiveTab("invites")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors relative ${
            activeTab === "invites"
              ? "bg-white text-black"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          {t("settings.teams.invitations")}
          {userMembershipRequests?.data?.results &&
            userMembershipRequests.data.results.filter(
              (invite: any) => invite.status === "pending"
            ).length > 0 && (
              <span className="ms-2 inline-block bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                {
                  userMembershipRequests.data.results.filter(
                    (invite: any) => invite.status === "pending"
                  ).length
                }
              </span>
            )}
        </button>
      </motion.div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="backdrop-blur-sm rounded-2xl border border-base-300/50 shadow-xl"
      >
        {activeTab === "teams" && <TeamsList />}

        {activeTab === "invites" && (
          <UserInvites
            invites={userMembershipRequests?.data?.results || []}
            isLoading={isLoadingUserRequests}
            isProcessing={isAcceptInvite || isRejectInvite}
            error={userRequestsError}
            onApprove={handleAcceptInvite}
            onReject={handleRejectInvite}
            page={userMembershipRequests?.data?.current_page || invitesPage}
            total={userMembershipRequests?.data?.total_pages || 0}
            pageSize={
              userMembershipRequests?.data.result_count || invitesPageSize
            }
            onPageChange={setInvitesPage}
            onPageSizeChange={setInvitesPageSize}
          />
        )}
      </motion.div>

      <CreateTeamModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTeam}
        isLoading={isCreatingTeam}
      />
    </div>
  );
};

export default TeamsPage;
