import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Line, Bar } from "react-chartjs-2";
import { ShieldHalf, ArrowUp, ArrowDown } from "lucide-react";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { mockData } from "../../utils/mockData";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Filler
);

interface SecurityScoreProps {
  navigate: (path: string) => void;
}

export const SecurityScore: React.FC<SecurityScoreProps> = ({ navigate }) => {
  const { t } = useTranslation("keymetrics");
  const currentScore = mockData.trends.score.slice(-1)[0];
  const previousScore = mockData.trends.score.slice(-2)[0] ?? currentScore;
  const scoreChange = currentScore - previousScore;
  const scoreTrendData = mockData.trends.score;

  // Sparkline Chart Data
  const sparklineData = {
    labels: scoreTrendData.map((_, i) => `Point ${i + 1}`),
    datasets: [
      {
        data: scoreTrendData,
        fill: true,
        backgroundColor:
          scoreChange >= 0
            ? "rgba(74, 222, 128, 0.2)"
            : "rgba(248, 113, 113, 0.2)",
        borderColor: scoreChange >= 0 ? "#4ade80" : "#f87171",
        borderWidth: 1.5,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  // Sparkline Chart Options
  const sparklineOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
    elements: { point: { radius: 0 } },
  };

  // Scan Status Chart Data
  const scanLabels = [
    t("widgets.securityScore.completed"),
    t("widgets.securityScore.running"),
    t("widgets.securityScore.failed"),
    t("widgets.securityScore.scheduled"),
  ];
  const scanValues = [
    mockData.scans.completed,
    mockData.scans.running,
    mockData.scans.failed,
    mockData.scans.scheduled,
  ];
  const scanColors = ["#22c55e", "#eab308", "#ef4444", "#a1a1aa"];

  const scanData = {
    labels: scanLabels,
    datasets: [
      {
        data: scanValues,
        backgroundColor: scanColors,
        borderRadius: 4,
        barThickness: 15,
      },
    ],
  };

  // Scan Status Chart Options
  const scanOptions: any = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        display: false,
        grid: { display: false },
        border: { display: false },
      },
      y: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: "#a1a1aa",
          font: { size: 10, weight: "500" },
          padding: 5,
        },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(9, 9, 11, 0.8)",
        titleColor: "#e4e4e7",
        bodyColor: "#a1a1aa",
        padding: 8,
        cornerRadius: 4,
        boxPadding: 4,
        callbacks: {
          label: function (context: any) {
            return ` ${context.dataset.data[context.dataIndex] || 0}`;
          },
        },
      },
    },
    // FIX: Prefix unused 'event' with an underscore
    onClick: (_event: any, elements: any) => {
      if (elements.length > 0) {
        const chartElement = elements[0];
        const index = chartElement.index;
        const status = scanData.labels[index].toLowerCase();
        console.log(`Maps to scans list filtered by status: ${status}`);
        navigate(`/scans?status=${status}`);
      }
    },
    layout: {
      padding: { left: 0, right: 10, top: 0, bottom: 0 },
    },
  };

  return (
    <Widget id="security-score">
      <WidgetHeader
        title={t("widgets.securityScore.title")}
        icon={<ShieldHalf size={18} />}
      />
      <div className="flex flex-col flex-grow space-y-4 md:space-y-5">
        {/* Score and Sparkline Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 flex-shrink-0">
          <div className="text-center md:text-left flex-shrink-0">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2,
              }}
              className="text-5xl lg:text-6xl font-extrabold text-indigo-400"
            >
              {currentScore}
              <span className="text-2xl lg:text-3xl text-zinc-500">/100</span>
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={`flex items-center justify-center md:justify-start gap-1 font-semibold mt-1 text-xs sm:text-sm ${
                scoreChange >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {scoreChange >= 0 ? (
                <ArrowUp size={14} />
              ) : (
                <ArrowDown size={14} />
              )}
              <span>
                {Math.abs(scoreChange)} {t("widgets.securityScore.pts")}{" "}
                {scoreChange >= 0
                  ? t("widgets.securityScore.increase")
                  : t("widgets.securityScore.decrease")}
              </span>
            </motion.div>
          </div>
          {/* Sparkline Chart */}
          <div className="w-full md:w-1/2 h-16 md:h-20 flex-shrink-0">
            <Line data={sparklineData} options={sparklineOptions} />
          </div>
        </div>

        {/* Scan Status Section */}
        <div className="flex-grow flex flex-col pt-3 md:pt-4 border-t border-white/15 min-h-[140px]">
          <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2 flex-shrink-0 px-1">
            {t("widgets.securityScore.scanStatus")}
          </h3>
          <div className="flex-grow w-full h-full relative">
            <Bar data={scanData} options={scanOptions} />
          </div>
        </div>
      </div>
    </Widget>
  );
};
