import { useEffect, useRef, useState } from "react";
import { PieChart, AreaChart, BarChart3 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import i18n from "../../../../i18n";

const AssetOverviewChartsDropdown = ({
  activeChart,
  handleClick,
}: {
  activeChart: string;
  handleClick: (key: string) => void;
}) => {
  const { t } = useTranslation("assets");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const charts = [
    {
      label: t("overview.pie"),
      key: "pie",
      icon: <PieChart size={14} className="text-primary" />,
    },
    {
      label: t("overview.area"),
      key: "area",
      icon: <AreaChart size={14} className="text-primary" />,
    },
    {
      label: t("overview.bar"),
      key: "bar",
      icon: <BarChart3 size={14} className="text-primary" />,
    },
  ];

  const sortedCharts = [
    ...charts.filter((chart) => chart.key === activeChart),
    ...charts.filter((chart) => chart.key !== activeChart),
  ];

  const handleSelect = (key: string) => {
    handleClick(key);
    setOpen(false);
  };

  const isRTL = i18n.language === "fa";

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="btn w-36 bg-white/5 m-1 capitalize flex items-center gap-2"
      >
        {charts.find((chart) => chart.key === activeChart)?.icon}
        {charts.find((chart) => chart.key === activeChart)?.label}
      </button>

      <AnimatePresence mode="wait">
        {open && (
          <motion.ul
            transition={{ duration: 0.25, stiffness: 300, damping: 10 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`absolute ${
              isRTL ? "left-0" : "right-0"
            } border border-white/5 bg-zinc-900 rounded-box z-10 w-52 p-2 shadow-sm space-y-1.5`}
          >
            {sortedCharts.map((chart) => (
              <li key={chart.key} onClick={() => handleSelect(chart.key)}>
                <div
                  className={`flex items-center gap-2.5 cursor-pointer transition-all duration-100 px-2 py-1 rounded ${
                    chart.key === activeChart
                      ? "bg-zinc-800"
                      : "hover:bg-zinc-800"
                  } text-white`}
                >
                  <span>{chart.icon}</span>
                  <span>{chart.label}</span>
                </div>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AssetOverviewChartsDropdown;
