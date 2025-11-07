import React from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TeamLogInterface } from "../types";
import LoadingSpinner from "../../../../../components/LoadingSpinner";
import Pagination from "../../../../../components/Pagination";

interface TeamLogsProps {
  logs: TeamLogInterface[] | undefined;
  isLoading: boolean;
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (page: number) => void;
}

const TeamLogs: React.FC<TeamLogsProps> = ({
  logs,
  isLoading,
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}) => {
  const { t, i18n } = useTranslation("settings");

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
        <Clock size={20} />
        {t("settings.teams.logs")}
      </h3>

      {logs && logs.length > 0 ? (
        <>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-white/90 text-sm">{log.text}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/60 text-xs">
                      {new Date(log.created_at).toLocaleString(
                        i18n.language === "fa" ? "fa-IR" : "en-US"
                      )}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPage={total}
            pageSize={pageSize}
            onPageSizeChange={(newPageSize) => {
              onPageSizeChange(newPageSize), onPageChange(1);
            }}
            onPageChange={onPageChange}
          />
        </>
      ) : (
        <div className="text-center py-8">
          <Clock size={48} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/60">{t("settings.teams.noLogs")}</p>
        </div>
      )}
    </div>
  );
};

export default TeamLogs;
