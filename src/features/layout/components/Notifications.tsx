import { motion } from "framer-motion";
import { Bell, Wind, Check } from "lucide-react"; // Import Check icon
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getRelativeDate } from "../../../core/utils/getRelativeDate";
import { useLayoutNotifications } from "../hooks";
import CustomMenu from "../../../components/CustomMenu";

const Notifications = () => {
  const { t } = useTranslation("layout");
  const navigate = useNavigate();

  const {
    notificationHistory: notifications = [],
    markAsSeen,
    isMarkingAsSeen,
  } = useLayoutNotifications();

  const handleClickNotification = (notif: any) => {
    // Navigate if there's a link
    if (notif.link) {
      navigate(notif.link);
    }
  };

  // New function for the check button
  const handleMarkAsSeenClick = (e: React.MouseEvent, notifId: number) => {
    e.stopPropagation(); // Stop the click from triggering navigation
    markAsSeen(notifId);
  };

  const unreadCount = notifications.filter((n: any) => !n.seen).length;

  const notificationBellButton = (
    <motion.div
      className="relative p-2 rounded-full text-zinc-300 hover:text-white transition-colors duration-200"
      whileTap={{ scale: 0.9 }}
    >
      <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 hover:opacity-100 transition-opacity" />
      <Bell className="relative z-10" size={20} />
      {unreadCount > 0 && (
        <>
          <motion.div
            className="absolute -top-1 ind -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </motion.div>
        </>
      )}
    </motion.div>
  );

  return (
    <CustomMenu
      trigger={notificationBellButton}
      position="dropdown-bottom"
      className="w-80"
    >
      <div className="max-h-[50vh] flex flex-col">
        <header className="p-4 border-b border-base-content/10">
          <h3 className="font-semibold text-base-content">
            {t("NotificationsComponent.title")}
          </h3>
        </header>
        <div className="flex-1 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((notif: any) => (
              <button
                key={notif.id}
                onClick={() => handleClickNotification(notif)}
                className={`w-full text-left p-4 text-sm cursor-pointer border-b border-base-content/10 transition-colors hover:bg-base-content/10
                  ${!notif.seen ? "bg-blue-500/10" : ""}
                `}
              >
                <div className="flex items-start gap-3">
                  {!notif.seen && (
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  )}
                  <div className={`flex-1 ${notif.seen ? "ml-5" : ""}`}>
                    <p
                      className={`leading-snug ${
                        notif.seen
                          ? "text-base-content/70"
                          : "text-base-content"
                      }`}
                    >
                      {notif.text}
                    </p>
                    <p className="text-xs text-base-content/50 mt-1.5">
                      {getRelativeDate(new Date(notif.time))}
                    </p>
                  </div>
                  {/* Add the check button here if unseen */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="btn btn-ghost btn-xs btn-circle"
                    onClick={(e) => handleMarkAsSeenClick(e, notif.id)}
                    disabled={isMarkingAsSeen}
                    title={t("settings.notifications.markAsSeen")}
                  >
                    <Check size={16} className="text-base-content/70" />
                  </motion.button>
                </div>
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-base-content/60">
              <Wind size={40} className="mx-auto mb-3" />
              <p className="font-medium">
                {t("NotificationsComponent.emptyState.title")}
              </p>
              <p className="text-xs">
                {t("NotificationsComponent.emptyState.subtitle")}
              </p>
            </div>
          )}
        </div>
        <footer className="p-2 border-t border-base-content/10">
          <button
            onClick={() => navigate("/settings/notifications")}
            className="w-full py-2 text-center text-sm font-medium text-base-content/80 hover:bg-base-content/10 rounded-lg transition-colors"
          >
            {t("NotificationsComponent.viewAll")}
          </button>
        </footer>
      </div>
    </CustomMenu>
  );
};

export default Notifications;
