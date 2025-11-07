import {
  LayoutDashboard,
  AlertTriangle,
  ShieldCheck,
  Radar,
} from "lucide-react";
import AssetOverviewCard from "./AssetOverviewCard";

import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const AssetOverviewCards = ({
  newly_discovered_assets,
  secure_assets,
  total_assets,
  vulnerable_assets,
}: {
  total_assets: number;
  vulnerable_assets: number;
  secure_assets: number;
  newly_discovered_assets: number;
}) => {
  const { t } = useTranslation("assets");
  const cards = [
    {
      title: t("overview.totalAssets"),
      value: total_assets,
      icon: <LayoutDashboard size={32} className="text-primary" />,
    },
    {
      title: t("overview.vulnerable"),
      value: vulnerable_assets,
      icon: <AlertTriangle size={32} className="text-primary" />,
    },
    {
      title: t("overview.secure"),
      value: secure_assets,
      icon: <ShieldCheck size={32} className="text-primary" />,
    },
    {
      title: t("overview.newlyDiscovered"),
      value: newly_discovered_assets,
      icon: <Radar size={32} className="text-primary" />,
    },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: 10 }}
      transition={{ duration: 0.5, delay: 0.15, ease: "easeInOut" }}
      className="flex flex-wrap 2xl:flex-nowrap justify-between items-center gap-4"
    >
      {cards.map((card, index) => (
        <AssetOverviewCard
          key={index}
          icon={card.icon}
          title={card.title}
          value={String(card.value)}
        />
      ))}
    </motion.div>
  );
};

export default AssetOverviewCards;
