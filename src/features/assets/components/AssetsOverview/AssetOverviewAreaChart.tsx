import { Line } from "react-chartjs-2";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
);

interface AssetOverviewAreaChartPropsType {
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
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const AssetOverviewAreaChart = ({
  chartData,
}: AssetOverviewAreaChartPropsType) => {
  const labels = chartData.map((item) => item.label);
  const values = chartData.map((item) => item.value);

  const data = {
    labels,
    datasets: [
      {
        label: "Value",
        data: values,
        fill: true,
        borderColor: "rgba(96, 93, 255, 1)",
        backgroundColor: "rgba(96, 93, 255, 0.3)",
        borderWidth: 3,
        pointRadius: 4,
        pointBackgroundColor: "rgba(96, 93, 255, 1)",
        tension: 0.4,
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
      className="w-full h-full opacity-85 "
      whileHover={{
        scale: 1.01,
        transition: { duration: 0.3 },
      }}
    >
      <div className="w-full h-full">
        <Line data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default AssetOverviewAreaChart;
