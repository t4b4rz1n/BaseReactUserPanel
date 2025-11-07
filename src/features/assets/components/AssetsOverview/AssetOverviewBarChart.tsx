import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { motion } from "framer-motion";
import { CHART_COLORS } from "../../pages/AssetsOverviewPage";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

interface AssetOverviewBarChartPropsType {
  chartData: { label: string; value: number }[];
}

const chartVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 0.85,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.2,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const AssetOverviewBarChart = ({
  chartData,
}: AssetOverviewBarChartPropsType) => {
  const labels = chartData.map((item) => item.label);
  const values = chartData.map((item) => item.value);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: CHART_COLORS.purple,
        hoverBackgroundColor: "rgba(139, 155, 247, 0.9)",
        hoverBorderColor: "rgba(0,0,0,0.15)",
        borderWidth: 4,
        barThickness: 90,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1000,
      easing: "easeOutQuart" as const,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        bodyFont: { size: 14 },
        titleFont: { size: 14 },
        padding: 8,
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#ffffff",
          font: {
            size: 12,
            weight: 300,
          },
          maxRotation: 0,
          minRotation: 0,
          autoSkip: true,
          maxTicksLimit: 10,
        },
        grid: {
          color: "rgba(255, 255, 255, 0.15)",
        },
      },
      y: {
        ticks: {
          color: "#ffffff",
          font: {
            size: 14,
            weight: 300,
          },
        },
        grid: {
          color: "rgba(255, 255, 255, 0.15)",
        },
      },
    },
    hover: {
      mode: "nearest" as const,
      animationDuration: 300,
    },
  };

  return (
    <motion.div
      variants={chartVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="w-full h-full opacity-85"
      whileHover={{
        scale: 1.01,
        transition: { duration: 0.3 },
      }}
    >
      <div className="w-full h-full">
        <Bar data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default AssetOverviewBarChart;
