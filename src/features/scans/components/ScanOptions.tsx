import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, Repeat } from "lucide-react";
import React from "react";
import { Control, useController } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { ScanFormData } from "../types/scans.types";

interface ScanOptionsProps {
  control: Control<ScanFormData>;
}

const ScanOptions: React.FC<ScanOptionsProps> = ({ control }) => {
  const { t } = useTranslation("scans");

  const frequencyOptions = [
    { value: "none", label: t("scans.createModal.frequency.none") },
    { value: "daily", label: t("scans.createModal.frequency.daily") },
    { value: "weekly", label: t("scans.createModal.frequency.weekly") },
    { value: "monthly", label: t("scans.createModal.frequency.monthly") },
    { value: "custom", label: t("scans.createModal.frequency.custom") },
  ];

  const dayOptions = [
    { value: "1", label: t("scans.createModal.days.S") },
    { value: "2", label: t("scans.createModal.days.M") },
    { value: "3", label: t("scans.createModal.days.T") },
    { value: "4", label: t("scans.createModal.days.W") },
    { value: "5", label: t("scans.createModal.days.T") },
    { value: "6", label: t("scans.createModal.days.F") },
    { value: "7", label: t("scans.createModal.days.S") },
  ];

  const { field: frequencyField } = useController({
    name: "scan_frequency",
    control,
    defaultValue: "none",
  });

  const { field: weekdaysField } = useController({
    name: "custom_weekdays",
    control,
    defaultValue: "",
  });

  const { field: timeField } = useController({
    name: "custom_start_time",
    control,
    defaultValue: "",
  });

  const selectedWeekdays = weekdaysField.value
    ? new Set(weekdaysField.value.split(" ").filter(Boolean))
    : new Set<string>();

  const handleWeekdayToggle = (dayValue: string) => {
    const newWeekdays = new Set(selectedWeekdays);
    if (newWeekdays.has(dayValue)) {
      newWeekdays.delete(dayValue);
    } else {
      newWeekdays.add(dayValue);
    }
    const sortedDays = Array.from(newWeekdays).sort();
    weekdaysField.onChange(sortedDays.join(" "));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-4"
    >
      {/* Scan Frequency */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-white/80 mb-3">
          <Repeat size={16} />
          {t("scans.createModal.frequencyLabel")}
        </label>
        <div className="flex flex-wrap gap-2">
          {frequencyOptions.map((opt) => (
            <motion.button
              key={opt.value}
              type="button"
              onClick={() => frequencyField.onChange(opt.value)}
              className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 border
                ${
                  frequencyField.value === opt.value
                    ? "bg-primary/20 text-primary border-primary/30"
                    : "bg-white/5 text-white/60 border-transparent hover:bg-white/10"
                }`}
              whileTap={{ scale: 0.95 }}
            >
              {opt.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Custom Schedule Options */}
      <AnimatePresence>
        {frequencyField.value === "custom" && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="space-y-4 pt-4 border-t border-white/10 overflow-hidden"
          >
            {/* Day Selector */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/80 mb-3">
                <Calendar size={16} />
                {t("scans.createModal.repeatOnLabel")}
              </label>
              <div className="flex justify-center gap-2">
                {dayOptions.map((day) => (
                  <motion.button
                    key={day.value}
                    type="button"
                    onClick={() => handleWeekdayToggle(day.value)}
                    className={`w-10 h-10 text-sm font-bold rounded-full transition-all duration-200 border flex items-center justify-center
                      ${
                        selectedWeekdays.has(day.value)
                          ? "bg-primary/20 text-primary border-primary/30"
                          : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
                      }`}
                    whileTap={{ scale: 0.9 }}
                  >
                    {day.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Time Picker */}
            <div>
              <label
                htmlFor="start_time"
                className="flex items-center gap-2 text-sm font-medium text-white/80 mb-2"
              >
                <Clock size={16} />
                {t("scans.createModal.startTimeLabel")}
              </label>
              <input
                id="start_time"
                type="time"
                value={timeField.value || ""}
                onChange={(e) => timeField.onChange(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-primary"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ScanOptions;
