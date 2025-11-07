// features/keymetrics/components/widgets/AssetsChart.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import { Bar } from "react-chartjs-2";
import { Server } from "lucide-react";
import { Widget } from "../ui/Widget";
import { WidgetHeader } from "../ui/WidgetHeader";
import { mockData } from "../../utils/mockData";
import { Filters } from "../../types/keymetrics.types";

interface AssetsChartProps {
  navigate: (path: string) => void;
  filters: Filters;
}

export const AssetsChart: React.FC<AssetsChartProps> = ({
  navigate,
  filters,
}) => {
  const { t } = useTranslation("keymetrics");
  const labels = ["IP", "Domain", "CIDR"];
  const filteredData = {
    labels,
    datasets: [
      {
        label: "Assets",
        data: Object.values(mockData.assets).map((value, index) =>
          filters.assetType && !filters.assetType.includes(labels[index])
            ? 0
            : value
        ),
        backgroundColor: ["#818cf8", "#6366F1", "#4f46e5"],
        borderRadius: { topLeft: 8, topRight: 8 },
      },
    ],
  };

  const options: any = {
    scales: {
      x: { ticks: { color: "#d4d4d4", font: { size: 12 } } },
      y: { ticks: { color: "#d4d4d4", font: { size: 12 } } },
    },
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
  };

  return (
    <Widget
      className="col-span-12 lg:col-span-8"
      onClick={() => navigate("assets-details")}
      id="assets-chart"
    >
      <WidgetHeader
        title={t("widgets.assetsChart.title")}
        icon={<Server size={18} />}
      />
      <div className="w-full h-full mt-4">
        <Bar data={filteredData} options={options} />
      </div>
    </Widget>
  );
};
