// settings/sections/teams/components/UserInvites.tsx
import React from "react";
import { motion } from "framer-motion";
import { UserCheck, UserX } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TeamInviteInterface } from "../types";
import Button from "../../../../../components/Button";
import LoadingSpinner from "../../../../../components/LoadingSpinner";
import Pagination from "../../../../../components/Pagination";

interface UserInvitesProps {
  invites: TeamInviteInterface[] | undefined;
  isLoading: boolean;
  onApprove: (inviteId: number) => void;
  onReject: (inviteId: number) => void;
  isProcessing?: boolean;
  error: Error | null;
  page?: number;
  pageSize?: number;
  total?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (page: number) => void;
}

const UserInvites: React.FC<UserInvitesProps> = ({
  invites,
  isLoading,
  onApprove,
  onReject,
  isProcessing,
  error,
  page = 1,
  total = 0,
  pageSize = 10,
  onPageSizeChange,
  onPageChange,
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

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="text-error mb-2">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <p className="text-error font-medium">
            {t("settings.teams.failedToLoadInvites")}
          </p>
          <p className="text-base-content/70 text-sm mt-1">
            {error.message || "Something went wrong"}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <UserCheck size={20} />
        {t("settings.teams.invitesTitle")}
      </h3>
      {displayInvites.length > 0 ? (
        <>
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
                    {invite.sender} invited you to join {invite.team}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/60 text-xs">
                      {invite.status}
                    </span>
                    <span className="text-white/40 text-xs">•</span>
                    <span className="text-white/60 text-xs">
                      {new Date(invite.created_at).toLocaleString(
                        i18n.language === "fa" ? "fa-IR" : "en-US"
                      )}
                    </span>
                  </div>
                </div>
                {invite.status == "pending" && (
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => onApprove(invite.id)}
                      disabled={isProcessing}
                      variant="secondary"
                      size="sm"
                      icon={<UserCheck size={14} />}
                      className="bg-green-500/20 text-green-300 border-green-500/30 hover:bg-green-500/30"
                    >
                      {t("settings.teams.accept")}
                    </Button>
                    <Button
                      onClick={() => onReject(invite.id)}
                      disabled={isProcessing}
                      variant="danger"
                      size="sm"
                      icon={<UserX size={14} />}
                    >
                      {t("settings.teams.decline")}
                    </Button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPage={total}
            pageSize={pageSize}
            onPageSizeChange={(newPageSize) => {
              onPageSizeChange?.(newPageSize), onPageChange?.(1);
            }}
            onPageChange={onPageChange || (() => {})}
            className="mt-4"
          />
        </>
      ) : (
        <div className="text-center py-8">
          <UserCheck size={48} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/60">{t("settings.teams.noInvites")}</p>
        </div>
      )}
    </div>
  );
};

export default UserInvites;
