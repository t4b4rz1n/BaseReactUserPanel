import { motion } from "framer-motion";
import { UserCheck } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { TeamInviteInterface } from "../types";
import LoadingSpinner from "../../../../../components/LoadingSpinner";

interface MembershipRequestsProps {
  invites: TeamInviteInterface[] | undefined;
  isLoading: boolean;
}

const MembershipRequests: React.FC<MembershipRequestsProps> = ({
  invites,
  isLoading,
}) => {
  const { t, i18n } = useTranslation("settings");
  const displayInvites = invites || [];

  if (isLoading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <div className="flex justify-center py-8">
          <LoadingSpinner size="md" className="text-white/60" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <UserCheck size={20} />
        {t("settings.teams.requests")}
      </h3>
      {displayInvites.length > 0 ? (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {displayInvites.map((invite) => (
            <motion.div
              key={invite.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10"
            >
              <div className="flex-1 min-w-0">
                <p className="text-white/90 text-sm">
                  {invite.sender} invited {invite.receiver} to join{" "}
                  {invite.team}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-white/60 text-xs">{invite.status}</span>
                  <span className="text-white/40 text-xs">•</span>
                  <span className="text-white/60 text-xs">
                    {new Date(invite.created_at).toLocaleString(
                      i18n.language === "fa" ? "fa-IR" : "en-US"
                    )}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <UserCheck size={48} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/60">{t("settings.teams.noRequests")}</p>
        </div>
      )}
    </div>
  );
};

export default MembershipRequests;
