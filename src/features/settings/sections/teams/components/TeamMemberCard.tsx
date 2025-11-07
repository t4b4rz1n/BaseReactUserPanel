import React from "react";
import { motion } from "framer-motion";
import { Users, MoreVertical } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TeamMemberInterface } from "../types";

interface TeamMemberCardProps {
  member: TeamMemberInterface;
  className?: string;
  onChangeRole?: () => void;
  onRemoveMember?: () => void;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  member,
  className = "",
  onChangeRole,
  onRemoveMember,
}) => {
  const { t, i18n } = useTranslation("settings");
  const [menuOpen, setMenuOpen] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const getRoleTextColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "owner":
        return "text-purple-300";
      case "admin":
        return "text-blue-300";
      default:
        return "text-gray-300";
    }
  };

  const getRoleText = (role: string) => {
    const roleKey = role.toLowerCase();
    return t(`settings.teams.${roleKey}`);
  };

  const handleChangeRole = () => {
    setMenuOpen(false);
    if (onChangeRole) onChangeRole();
  };
  const handleRemoveMember = () => {
    setMenuOpen(false);
    if (onRemoveMember) onRemoveMember();
  };

  React.useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (!(e.target instanceof Node)) return;
      if (!cardRef.current?.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className={`relative bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm ${className}`}
    >
      <button
        className="absolute top-3 right-3 p-1 rounded-full hover:bg-white/10 transition-colors z-10"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((open) => !open);
        }}
        title={t("settings.teams.moreActions")}
      >
        <MoreVertical size={18} className="text-white/60" />
      </button>
      {menuOpen && (
        <div className="absolute top-10 right-3 z-20 bg-[#18181b] border border-white/10 rounded-xl shadow-lg py-2 w-48 flex flex-col animate-fade-in">
          <button
            onClick={handleChangeRole}
            className="px-4 py-2 text-left text-white/80 hover:bg-white/10 transition-colors"
          >
            {t("settings.teams.changeRole")}
          </button>
          <button
            onClick={handleRemoveMember}
            className="px-4 py-2 text-left text-red-400 hover:bg-red-500/10 transition-colors"
          >
            {t("settings.teams.removeMember")}
          </button>
        </div>
      )}

      <div className="flex flex-col items-center text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/10">
          {member.user.profile_image ? (
            <img
              src={member.user.profile_image}
              alt={member.user.username}
              className="w-full h-full object-cover"
            />
          ) : (
            <Users size={24} className="text-white/60" />
          )}
        </div>
        <div className="space-y-1 w-full">
          <h3 className="text-white font-medium truncate">
            {member.user.username}
          </h3>
          <p className="text-white/60 text-xs truncate">{member.user.email}</p>
          <p className="text-white/60 text-xs">
            {t("settings.teams.joined")}{" "}
            {new Date(member.created_at).toLocaleDateString(
              i18n.language === "fa" ? "fa-IR" : "en-US"
            )}
          </p>
        </div>
        <div className={`text-xs font-medium ${getRoleTextColor(member.role)}`}>
          {getRoleText(member.role)}
        </div>
      </div>
    </motion.div>
  );
};

export default TeamMemberCard;
