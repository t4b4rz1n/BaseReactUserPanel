import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, Clock, Zap } from "lucide-react";
import { useScans } from "../hooks/useScans";
import { useTranslation } from "react-i18next";

const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: number;
  className: string;
}> = ({ icon, label, value, className }) => (
  <div
    className={`relative p-4 overflow-hidden rounded-xl bg-white/5 border border-white/10 ${className}`}
  >
    <div className="flex items-center gap-4">
      {icon}
      <div>
        <p className="text-sm text-white/60">{label}</p>
        <p className="text-2xl font-bold font-mono text-white">{value}</p>
      </div>
    </div>
  </div>
);

export const ScanStatsCard: React.FC = () => {
  const { stats, isLoading } = useScans();
  const { t } = useTranslation("scans");

  if (isLoading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="skeleton h-24 w-full"></div>
        <div className="skeleton h-24 w-full"></div>
        <div className="skeleton h-24 w-full"></div>
        <div className="skeleton h-24 w-full"></div>
      </div>
    );
  }

  const statItems = [
    {
      icon: <Zap size={24} />,
      label: t("scans.totalScans"),
      value: stats.total_scan,
      className: "text-primary",
    },
    {
      icon: <Clock size={24} />,
      label: t("scans.runningScans"),
      value: stats.running_scan,
      className: "text-warning",
    },
    {
      icon: <ShieldCheck size={24} />,
      label: t("scans.completedScans"),
      value: stats.completed_scan,
      className: "text-success",
    },
    {
      icon: <ShieldAlert size={24} />,
      label: t("scans.scheduledScans"),
      value: stats.scheduled_scan,
      className: "text-info",
    },
  ];

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}
    >
      {statItems.map((item, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
        >
          <StatCard {...item} />
        </motion.div>
      ))}
    </motion.div>
  );
};
