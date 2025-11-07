import { Doughnut } from "react-chartjs-2";
import { motion } from "framer-motion";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { CHART_COLORS } from "../../pages/AssetsOverviewPage";

ChartJS.register(ArcElement, Tooltip, Legend);

interface AssetOverviewPieChartPropsType {
  chartData: { label: string; value: number }[];
}

const chartVariants = {
  hidden: { opacity: 0, rotate: -5, scale: 0.9 },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      delay: 0.2,
      duration: 1,
      ease: "easeOut" as const,
    },
  },
};

const hexToRgba = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const AssetOverviewPieChart = ({
  chartData,
}: AssetOverviewPieChartPropsType) => {
  const labels = chartData.map((item) => item.label);
  const values = chartData.map((item) => item.value);

  const availableColors = Object.values(CHART_COLORS);

  const backgroundColors = chartData.map(
    (_, index) => availableColors[index % availableColors.length]
  );

  const hoverBackgroundColors = backgroundColors.map((color) =>
    hexToRgba(color, 0.625)
  );

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1000,
      easing: "easeOutQuart" as const,
    },
    hover: {
      mode: "nearest" as const,
      intersect: true,
      animationDuration: 400,
    },
    plugins: {
      legend: {
        display: true,
        position: "bottom" as const,
        labels: {
          font: {
            size: 14,
          },
          color: "#fff",
          padding: 15,
          boxWidth: 20,
        },
      },
      tooltip: {
        bodyFont: {
          size: 14,
        },
        titleFont: {
          size: 14,
        },
        padding: 8,
      },
    },
  };

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: backgroundColors,
        hoverBackgroundColor: hoverBackgroundColors,
        borderWidth: 0,
        hoverOffset: 2.5,
      },
    ],
  };

  return (
    <motion.div
      variants={chartVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div className="w-[90%] h-[90%] overflow-hidden">
        <Doughnut data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default AssetOverviewPieChart;
