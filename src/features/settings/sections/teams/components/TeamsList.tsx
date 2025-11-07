import { motion } from "framer-motion";
import { Users } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useTeams } from "../hooks";
import { TeamInterface } from "../types";
import LoadingSpinner from "../../../../../components/LoadingSpinner";
import TeamCard from "./TeamCard";
import Pagination from "../../../../../components/Pagination";

const TeamsList: React.FC = () => {
  const { t } = useTranslation("settings");
  const navigate = useNavigate();

  const {
    teams,
    isLoadingTeams,
    deleteTeam,
    isDeletingTeam,
    isCreatingTeam,
    isFetchingTeams,
    teamsPage,
    setTeamsPage,
    teamsPageSize,
    setTeamsPageSize,
  } = useTeams();

  const handleDeleteTeam = (teamId: number) => {
    deleteTeam(String(teamId));
  };

  const handleTeamClick = (teamId: number) => {
    navigate(`/settings/teams/${teamId}`);
  };

  const total = teams?.data?.total_pages || 0;
  const currentPage = teams?.data?.current_page || teamsPage;
  const results = teams?.data?.results || [];
  const pageSize = teams?.data?.result_count || teamsPageSize;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm"
      >
        {isLoadingTeams ||
        isDeletingTeam ||
        isFetchingTeams ||
        isCreatingTeam ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" className="text-white/60" />
          </div>
        ) : results.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {results.map((team: TeamInterface) => (
                <TeamCard
                  key={team.id}
                  team={team}
                  onCardClick={handleTeamClick}
                  onDelete={handleDeleteTeam}
                  className="group"
                />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPage={total}
              pageSize={pageSize}
              onPageSizeChange={(newPageSize) => {
                setTeamsPageSize(newPageSize), setTeamsPage(1);
              }}
              onPageChange={setTeamsPage}
              className="mt-8"
            />
          </>
        ) : (
          <div className="text-center py-12">
            <Users size={48} className="text-white/40 mx-auto mb-4" />
            <h3 className="text-white/80 text-lg font-medium mb-2">
              {t("settings.teams.noTeams")}
            </h3>
            <p className="text-white/60 mb-6">
              {t("settings.teams.noTeamsDesc")}
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default TeamsList;
