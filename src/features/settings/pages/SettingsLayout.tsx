import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, matchPath, Outlet, useLocation } from "react-router-dom";
import { useSettingsStore } from "../store/settings.store";
import { SettingsPage } from "../types/settings.types";
import { useTranslation } from "react-i18next";

const SettingsLayout: React.FC = () => {
  const { t, i18n } = useTranslation("settings");
  const location = useLocation();
  const { activeTab, setActiveTab } = useSettingsStore();

  const settingPages: SettingsPage[] = [
    { id: 1, label: t("settings.tabs.profile"), url: "", tab: "profile" },
    { id: 2, label: t("settings.tabs.teams"), url: "/teams", tab: "teams" },
    {
      id: 3,
      label: t("settings.tabs.billing"),
      url: "/billing",
      tab: "billing",
    },
    {
      id: 4,
      label: t("settings.tabs.orderHistory"),
      url: "/order-history",
      tab: "order-history",
    },
    {
      id: 5,
      label: t("settings.tabs.notifications"),
      url: "/notifications",
      tab: "notifications",
    },
    {
      id: 6,
      label: t("settings.tabs.support"),
      url: "/support",
      tab: "supports",
    },
  ];

  useEffect(() => {
    const currentPath = location.pathname.split("/")[2];
    const currentTab = settingPages.find(
      (page) => page.url === (currentPath ? `/${currentPath}` : "")
    )?.tab;

    if (currentTab && currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [location.pathname, activeTab, setActiveTab]);

  const isActive = (url: string) => {
    const currentPath = location.pathname.split("/")[2];
    return currentPath === (url === "" ? undefined : url.split("/")[1]);
  };

  const pageTransitionVariants = {
    initial: { opacity: 0, x: i18n.dir() === "rtl" ? -20 : 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: i18n.dir() === "rtl" ? 20 : -20 },
  };

  const isTicketDetailsPage = matchPath(
    "/settings/support/:id",
    location.pathname
  );

  if (isTicketDetailsPage) {
    return (
      <div className="w-full h-full">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-128px)] text-white pt-12 pb-10">
      <div className="mb-16">
        <h1 className="text-3xl font-semibold text-white mb-2">
          {t("settings.title")}
        </h1>
        <p className="text-white/60">{t("settings.subtitle")}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <nav className="w-full md:w-64 space-y-2 flex-shrink-0">
          {settingPages.map((item) => (
            <Link to={`/settings${item.url}`} key={item.id}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive(item.url)
                    ? "bg-white/10 text-white border border-white/20"
                    : "text-white/60 hover:bg-white/5 hover:text-white/80"
                }`}
              >
                <span className="font-medium">{item.label}</span>
              </motion.div>
            </Link>
          ))}
        </nav>

        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.key}
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="p-2"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SettingsLayout;
