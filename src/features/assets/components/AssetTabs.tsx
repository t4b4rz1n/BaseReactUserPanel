import { motion } from "framer-motion";
import { Cpu, LayoutGrid, List, Grid3x3 } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

export const AssetTabs: React.FC = () => {
  const { t } = useTranslation("assets");

  const tabs = [
    {
      name: t("assetGroups.title"),
      path: "/assets/groups",
      icon: <LayoutGrid size={16} />,
    },
    {
      name: t("overview.title"),
      path: "/assets/overview",
      icon: <Grid3x3 size={16} />,
    },
    {
      name: t("inventory.title"),
      path: "/assets/inventory",
      icon: <List size={16} />,
    },
    {
      name: t("technologies.title"),
      path: "/assets/technologies",
      icon: <Cpu size={16} />,
    },
  ];
  return (
    <div className="flex items-center gap-2 p-1.5 rounded-xl bg-black/30 border border-white/10 backdrop-blur-sm w-full md:w-auto">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) =>
            `relative px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-300 flex-shrink-0
            ${isActive ? "text-white" : "text-white/60 hover:text-white"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.div
                  layoutId="asset-tab-glow"
                  className="absolute inset-0 bg-primary/20 rounded-lg"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                >
                  <div className="absolute inset-0 border-2 border-primary rounded-lg opacity-70 shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.4)]" />
                </motion.div>
              )}

              <motion.div
                className="relative z-10 flex items-center gap-2"
                animate={{ scale: isActive ? 1.05 : 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <motion.div
                  animate={{ rotate: isActive ? 360 : 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {tab.icon}
                </motion.div>
                <span className="whitespace-nowrap">{tab.name}</span>
              </motion.div>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
};
