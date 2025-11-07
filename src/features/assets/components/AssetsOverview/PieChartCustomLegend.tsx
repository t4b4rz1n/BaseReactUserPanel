import { LegendPayload } from "recharts";

const PieChartCustomLegend = ({
  payload,
}: {
  payload?: readonly LegendPayload[];
}) => {
  if (!payload) return null;

  return (
    <div className="flex justify-center flex-wrap gap-4">
      {payload.map((entry, index) => (
        <div
          key={`item-${index}`}
          className="flex items-center gap-2 text-sm"
        >
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          ></div>
          <span className="text-white">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export default PieChartCustomLegend;
