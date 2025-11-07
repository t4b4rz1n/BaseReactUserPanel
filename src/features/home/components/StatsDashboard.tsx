import React, { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  YAxis,
} from "recharts";
import { useScans } from "../../scans/hooks/useScans";
import { Severity } from "../../scans/types/scans.types";
import { ShieldCheck, ShieldAlert, Clock, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

const StatCard = ({ icon, label, value, color, delay }: any) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { delay: delay * 0.2 } },
    }}
    className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
  >
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-lg bg-black/30 ${color}`}>{icon}</div>
      <div>
        <p className="text-sm text-white/60">{label}</p>
        <p className="text-3xl font-bold text-white font-mono">{value}</p>
      </div>
    </div>
  </motion.div>
);

const StatsDashboard: React.FC = () => {
  const { t } = useTranslation("home");
  const { scans, stats } = useScans();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const chartLabels = t("home.statsDashboard.chartLabels", {
    returnObjects: true,
  }) as Record<string, string>;

  const severityData = useMemo(() => {
    const total: Omit<Severity, "total" | "unknown"> & { unknown: number } = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      info: 0,
      unknown: 0,
    };
    scans.forEach((s) =>
      Object.keys(total).forEach((k) => {
        total[k as keyof typeof total] +=
          s.severity?.[k as keyof typeof total] || 0;
      })
    );
    return [
      { name: chartLabels.critical, value: total.critical, color: "#ef4444" },
      { name: chartLabels.high, value: total.high, color: "#f97316" },
      { name: chartLabels.medium, value: total.medium, color: "#f59e0b" },
      { name: chartLabels.low, value: total.low, color: "#3b82f6" },
      { name: chartLabels.info, value: total.info, color: "#14b8a6" },
    ];
  }, [scans, chartLabels]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  return (
    <section ref={ref} className="py-24">
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div className="space-y-6">
          <motion.h2
            className="text-4xl font-bold"
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
            }}
          >
            {t("home.statsDashboard.title")}
          </motion.h2>
          <motion.p
            className="text-lg text-white/70"
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, delay: 0.1 },
              },
            }}
          >
            {t("home.statsDashboard.subtitle")}
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <StatCard
              icon={<Zap size={24} />}
              label={t("home.statsDashboard.totalScans")}
              value={stats?.total_scan || 0}
              color="text-primary"
              delay={1}
            />
            <StatCard
              icon={<Clock size={24} />}
              label={t("home.statsDashboard.runningNow")}
              value={stats?.running_scan || 0}
              color="text-warning"
              delay={2}
            />
            <StatCard
              icon={<ShieldCheck size={24} />}
              label={t("home.statsDashboard.completed")}
              value={stats?.completed_scan || 0}
              color="text-success"
              delay={3}
            />
            <StatCard
              icon={<ShieldAlert size={24} />}
              label={t("home.statsDashboard.scheduled")}
              value={stats?.scheduled_scan || 0}
              color="text-info"
              delay={4}
            />
          </div>
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
          }}
          className="card bg-black/30 border border-white/10 shadow-2xl backdrop-blur-xl"
        >
          <div className="card-body p-6">
            <h3 className="card-title text-xl mb-4">
              {t("home.statsDashboard.breakdownTitle")}
            </h3>
            <div style={{ width: "100%", height: 350 }}>
              <ResponsiveContainer>
                <BarChart
                  data={severityData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                >
                  <XAxis
                    dataKey="name"
                    stroke="#6b7280"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#6b7280"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(100,116,139,0.1)" }}
                    contentStyle={{
                      backgroundColor: "#020617",
                      border: "1px solid #334155",
                      borderRadius: "0.75rem",
                    }}
                    itemStyle={{ color: "#e5e7eb" }}
                    labelStyle={{ color: "#9ca3af" }}
                  />
                  <Bar
                    dataKey="value"
                    name={t("home.statsDashboard.chartValue")}
                    radius={[5, 5, 0, 0]}
                  >
                    {severityData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default StatsDashboard;
