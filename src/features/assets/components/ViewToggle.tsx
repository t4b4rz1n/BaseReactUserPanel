import React from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Table2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAssetsStore } from "../store/assets.store";

export const ViewToggle: React.FC = () => {
  const { t } = useTranslation("assets");
  const { assetViewType, setAssetViewType } = useAssetsStore((state) => ({
    assetViewType: state.assetViewType,
    setAssetViewType: state.setAssetViewType,
  }));

  return (
    <div className="flex items-center bg-white/5 rounded-lg p-1 border border-white/10 backdrop-blur-sm">
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        onClick={() => setAssetViewType("card")}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 relative ${
          assetViewType === "card"
            ? "bg-primary text-white shadow-lg shadow-primary/20"
            : "text-white/60 hover:text-white/80 hover:bg-white/5"
        }`}
      >
        {assetViewType === "card" && (
          <motion.div
            layoutId="viewToggleBackground"
            className="absolute inset-0 bg-primary rounded-md"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
        <div className="relative z-10 flex items-center gap-2">
          <LayoutGrid size={16} />
          {t("viewToggle.cards")}
        </div>
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        onClick={() => setAssetViewType("table")}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 relative ${
          assetViewType === "table"
            ? "bg-primary text-white shadow-lg shadow-primary/20"
            : "text-white/60 hover:text-white/80 hover:bg-white/5"
        }`}
      >
        {assetViewType === "table" && (
          <motion.div
            layoutId="viewToggleBackground"
            className="absolute inset-0 bg-primary rounded-md"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
        <div className="relative z-10 flex items-center gap-2">
          <Table2 size={16} />
          {t("viewToggle.table")}
        </div>
      </motion.button>
    </div>
  );
};
