// src/features/keymetrics/components/widgets/VulnerabilitiesChart.tsx
import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Bug } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { mockData } from "../../utils/mockData";
import { motion } from "framer-motion";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Filters } from "../../types/keymetrics.types";

ChartJS.register(ArcElement, Tooltip, Legend);

interface VulnerabilitiesChartProps {
  navigate: (path: string) => void;
  filters: Filters;
}

// Define stable keys
const severityKeys: (keyof typeof mockData.vulnerabilities)[] = [
  "critical",
  "high",
  "medium",
  "low",
];
// Values from FilterPanel
const filterKeys = ["Critical", "High", "Medium", "Low"];

export const VulnerabilitiesChart: React.FC<VulnerabilitiesChartProps> = ({
  navigate,
  filters,
}) => {
  const { t } = useTranslation("keymetrics");
  // Use keys to get translated labels
  const labels = severityKeys.map((key) =>
    t(`widgets.vulnerabilitiesChart.${key}`)
  );
  const colors = ["#ef4444", "#f97316", "#eab308", "#3b82f6"]; // Red, Orange, Amber, Blue

  const chartData = severityKeys.map((key, index) => ({
    label: labels[index], // Translated label
    value: filters.severity?.includes(filterKeys[index]) // Check against non-translated filter value
      ? mockData.vulnerabilities[key] || 0
      : 0,
    color: colors[index],
  }));

  const data = {
    labels: chartData.map((d) => d.label),
    datasets: [
      {
        data: chartData.map((d) => d.value),
        backgroundColor: chartData.map((d) => d.color),
        borderColor: "rgba(39, 39, 42, 0.8)", // zinc-800 with opacity
        borderWidth: 2,
        hoverOffset: 12, // Increased hover effect
        hoverBorderColor: "#fff", // White border on hover
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%", // Adjust doughnut thickness
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 20,
          color: "#a1a1aa", // zinc-400
          boxWidth: 10,
          boxHeight: 10,
          usePointStyle: true,
          pointStyle: "circle",
          font: { size: 11 }, // Smaller font size
          // FIX: Prefix unused 'chart' parameter
          generateLabels: (_chart: any) => {
            if (!data.labels || !data.datasets[0]?.data) return [];
            return data.labels.map((label: string, index: number) => ({
              text: `${label}: ${data.datasets[0].data[index] || 0}`,
              fillStyle: (data.datasets[0].backgroundColor as string[])[index],
              strokeStyle: (data.datasets[0].backgroundColor as string[])[
                index
              ],
              hidden: !_chart.getDataVisibility(index),
              index,
              fontColor: "#d4d4d8", // Zinc 300
            }));
          },
        },
        // FIX: Prefix unused 'legendItem' parameter
        onHover: (event: any, _legendItem: any, legend: any) => {
          const chart = legend.chart;
          const index = _legendItem.index; // Use index from legend item
          const activeSegment = chart.getDatasetMeta(0).data[index];
          if (activeSegment) {
            chart.setActiveElements([{ datasetIndex: 0, index: index }]);
            chart.tooltip.setActiveElements([
              { datasetIndex: 0, index: index },
            ]);
            chart.update();
            (event.native.target as HTMLElement).style.cursor = "pointer";
          }
        },
        // FIX: Prefix unused 'legendItem' parameter
        onLeave: (event: any, _legendItem: any, legend: any) => {
          legend.chart.setActiveElements([]);
          legend.chart.tooltip.setActiveElements([]);
          legend.chart.update();
          (event.native.target as HTMLElement).style.cursor = "default";
        },
      },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(24, 24, 27, 0.9)", // zinc-900 with opacity
        titleColor: "#f4f4f5", // zinc-100
        bodyColor: "#a1a1aa", // zinc-400
        padding: 12,
        cornerRadius: 6,
        boxPadding: 5,
      },
    },
    // FIX: Prefix unused 'event' parameter
    onClick: (_event: any, elements: any) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const severity = data.labels[index].toLowerCase();
        navigate(`/vulnerabilities?severity=${severity}`);
      }
    },
    layout: { padding: { top: 10, bottom: 10, left: 10, right: 10 } },
  };

  return (
    <Widget id="vulnerabilities-chart">
      <WidgetHeader
        title={t("widgets.vulnerabilitiesChart.title")}
        icon={<Bug size={18} />}
      />
      <motion.div
        className="flex-grow flex items-center justify-center mt-2 min-h-[200px] w-full h-full"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
      >
        <div className="relative w-full h-full max-h-[350px]">
          <Doughnut data={data} options={options} />
        </div>
      </motion.div>
    </Widget>
  );
};
