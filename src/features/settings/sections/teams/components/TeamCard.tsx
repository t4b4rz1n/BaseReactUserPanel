import { motion } from "framer-motion";
import { Users, X } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { TeamInterface } from "../types";

interface TeamCardProps {
  team: TeamInterface;
  onCardClick: (teamId: number) => void;
  onDelete?: (teamId: number) => void;
  className?: string;
}

const TeamCard: React.FC<TeamCardProps> = ({
  team,
  onCardClick,
  onDelete,
  className = "",
}) => {
  const { t, i18n } = useTranslation("settings");

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onDelete) return;
    try {
      await onDelete(team.id);
    } finally {
    }
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(
      i18n.language === "fa" ? "fa-IR" : "en-US"
    );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className={`relative bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm ${className}`}
      onClick={() => onCardClick(team.id)}
    >
      <button
        onClick={handleDelete}
        className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-red-500/40 transition-colors z-10 flex items-center justify-center"
        title={t("settings.teams.deleteTeam")}
      >
        <X size={18} className="text-red-500" />
      </button>
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/10 shadow">
          <Users size={28} className="text-white/90" />
        </div>
        <div className="space-y-2">
          <h3 className="text-white font-bold text-xl truncate max-w-full">
            {team.name}
          </h3>
          <div className="space-y-1">
            <p className="text-white/70 text-xs">
              {t("settings.teams.created")}: {formatDate(team.created_at)}
            </p>
            <p className="text-white/70 text-xs">
              {t("settings.teams.updated")}: {formatDate(team.updated_at)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamCard;
