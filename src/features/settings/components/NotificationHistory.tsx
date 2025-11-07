import { motion } from "framer-motion";
import {
  Bell,
  Calendar,
  CheckCircle,
  ExternalLink,
  Eye,
  RefreshCw,
} from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PassedTimeConverter from "../../../core/PassedTimeConverter";
import { useNotifications } from "../hooks/useNotifications";
import { NotificationHistoryInterface } from "../types/settings.types";

const NotificationHistory: React.FC = () => {
  const { t } = useTranslation("settings");
  const navigate = useNavigate();
  const {
    notificationHistory: notifications,
    isLoadingHistory: initialLoading,
    markAllNotificationsAsSeen,
    markNotificationAsSeen,
    isMarkingAllAsSeen: seenAllLoading,
    isMarkingAsSeen: seenNotificationLoading,
    refetchHistory,
  } = useNotifications();

  const handleMarkAllAsSeen = () => {
    markAllNotificationsAsSeen();
  };

  const handleMarkAsSeen = (notificationId: number) => {
    markNotificationAsSeen(notificationId);
  };

  const handleNavigation = (notification: NotificationHistoryInterface) => {
    if (notification.link) {
      if (!notification.seen) {
        handleMarkAsSeen(notification.id);
      }
      navigate(notification.link);
    }
  };

  const getTimeAgo = (timestamp: string) => {
    return PassedTimeConverter(timestamp); // Assuming this function is language-agnostic or handles it internally
  };

  if (initialLoading) {
    return (
      <div className="flex justify-center py-12">
        <svg
          className="animate-spin h-8 w-8 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Bell size={24} className="text-white/80" />
          <h2 className="text-xl font-semibold text-white">
            {t("settings.notifications.title")}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => refetchHistory()}
            className="bg-white/10 text-white px-4 py-2 rounded-xl font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
          >
            <RefreshCw size={16} />
            {t("settings.notifications.refresh")}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleMarkAllAsSeen}
            disabled={seenAllLoading}
            className="bg-white text-black px-4 py-2 rounded-xl font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {seenAllLoading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                {t("settings.notifications.marking")}...
              </>
            ) : (
              <>
                <CheckCircle size={16} />
                {t("settings.notifications.markAllAsSeen")}
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="space-y-4"
      >
        {notifications?.results.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-xl p-12 text-center backdrop-blur-sm"
          >
            <Bell size={48} className="text-white/40 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white/80 mb-2">
              {t("settings.notifications.noNotifications")}
            </h3>
            <p className="text-white/60">
              {t("settings.notifications.noNotificationsDesc")}
            </p>
          </motion.div>
        ) : (
          notifications?.results.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 4), duration: 0.3 }}
              className={`bg-white/5 border rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 cursor-pointer ${
                notification.seen
                  ? "border-white/10"
                  : "border-blue-500/30 bg-blue-500/5"
              }`}
              onClick={() => handleNavigation(notification)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    {!notification.seen && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                    )}
                    <p
                      className={`text-sm leading-relaxed ${
                        notification.seen ? "text-white/80" : "text-white"
                      }`}
                    >
                      {notification.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/60">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      {getTimeAgo(notification.time)}
                    </div>
                    {notification.link && (
                      <div className="flex items-center gap-1">
                        <ExternalLink size={12} className="rtl:rotate-180" />
                        {t("settings.notifications.hasLink")}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {notification.seen ? (
                    <div className="flex items-center gap-1 text-green-400 text-xs">
                      <CheckCircle size={14} />
                      {t("settings.notifications.seen")}
                    </div>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMarkAsSeen(notification.id);
                      }}
                      disabled={seenNotificationLoading}
                      className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                    >
                      {seenNotificationLoading ? (
                        <svg
                          className="animate-spin h-3 w-3"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                      ) : (
                        <>
                          <Eye size={12} />
                          {t("settings.notifications.markAsSeen")}
                        </>
                      )}
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>

      {notifications?.results && notifications.results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between text-sm text-white/60">
            <span>
              {t("settings.notifications.total")}{" "}
              {notifications.total_results || notifications.results.length}
            </span>
            <span>
              {t("settings.notifications.unseen")}{" "}
              {notifications.results.filter((n) => !n.seen).length}
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default NotificationHistory;
