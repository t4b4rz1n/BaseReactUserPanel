import React from "react";
import { Severity } from "../types/scans.types";

const severityLevels: (keyof Severity)[] = [
  "critical",
  "high",
  "medium",
  "low",
  "info",
];

const severityStyles: Record<keyof Severity, string> = {
  critical: "bg-red-500/20 text-red-400 border-red-500/50",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/50",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  low: "bg-blue-500/20 text-blue-400 border-blue-500/50",
  info: "bg-gray-500/20 text-gray-400 border-gray-500/50",
  unknown: "bg-gray-700/20 text-gray-500 border-gray-700/50",
  total: "",
};

const SeverityBreakdown: React.FC<{ severity: Severity }> = ({ severity }) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {severityLevels.map((level) => {
        const count = severity[level] || 0;

        return (
          <div
            key={level}
            className={`flex items-center justify-center gap-2 text-xs font-mono font-bold px-2.5 py-1 rounded-md border ${severityStyles[level]}`}
            title={`${level.charAt(0).toUpperCase() + level.slice(1)}`}
          >
            <span>{count}</span>
          </div>
        );
      })}
    </div>
  );
};

export default SeverityBreakdown;
