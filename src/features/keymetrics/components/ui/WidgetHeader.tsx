import React from "react";

interface WidgetHeaderProps {
  title: string;
  icon: React.ReactNode;
}

/** Minimal and clean header with subtle styling */
export const WidgetHeader: React.FC<WidgetHeaderProps> = ({ title, icon }) => (
  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15 flex-shrink-0">
    {/* Uppercase, slightly spaced title */}
    <h2 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider truncate pr-2">
      {title}
    </h2>
    {/* Muted icon color */}
    <div className="text-zinc-500 flex-shrink-0">{icon}</div>
  </div>
);
