import React from "react";
import { Line } from "react-chartjs-2";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { Filters } from "../../types/keymetrics.types";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TrendChartProps {
  title: string;
  data: number[];
  color: string;
  icon: React.ReactNode;
  navigate: (path: string) => void;
  id: string;
  filters: Filters; // Add filters prop
}

export const TrendChart: React.FC<TrendChartProps> = ({
  title,
  data: propData,
  color,
  icon,
  navigate,
  id,
  filters, // Destructure filters
}) => {
  // TODO: Use `filters` prop to fetch or compute dynamic data
  // Using mock data length for labels as placeholder
  const labels = Array.from(
    { length: propData.length },
    (_, i) => `Data ${i + 1}`
  );

  const chartData = {
    labels: labels, // These labels should eventually come from filters/data
    datasets: [
      {
        label: title,
        data: propData,
        borderColor: color,
        backgroundColor: `${color}33`, // e.g., 'rgba(244, 63, 94, 0.2)'
        fill: true,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointBackgroundColor: color,
        tension: 0.4,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        ticks: { color: "#a1a1aa", font: { size: 10 } },
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        border: { color: "rgba(255, 255, 255, 0.1)" },
      },
      y: {
        ticks: { color: "#a1a1aa", font: { size: 10 } },
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        border: { color: "rgba(255, 255, 255, 0.1)" },
        beginAtZero: true,
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(24, 24, 27, 0.9)",
        titleColor: "#f4f4f5",
        bodyColor: "#a1a1aa",
        padding: 10,
        cornerRadius: 6,
        boxPadding: 4,
      },
    },
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
  };

  // Example of using the filters prop
  if (filters.dateRange === "week") {
    // You could adjust labels or data here
  }

  return (
    <Widget onClick={() => navigate(`${id}-details`)} id={id}>
      <WidgetHeader title={title} icon={icon} />
      <div className="flex-grow w-full h-full relative min-h-[150px] mt-4">
        <Line data={chartData} options={options} />
      </div>
    </Widget>
  );
};
