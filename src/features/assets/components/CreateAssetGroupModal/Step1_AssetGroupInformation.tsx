import React, { useState } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import Input from "../../../../components/Input";
import {
  CreateAssetGroupData,
  PortScanType,
  ScanFrequency,
} from "../../types/assets.types";
import {
  AlertCircle,
  Calendar,
  Repeat,
  Clock,
  Server,
  Settings,
  Shield,
} from "lucide-react";

const ErrorMessage: React.FC<{ message?: string }> = ({ message }) => {
  if (!message) return null;
  return (
    <motion.p
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      className="text-red-500 text-xs mt-1 flex items-center gap-1"
    >
      <AlertCircle size={14} /> {message}
    </motion.p>
  );
};

const validateDomains = (value: string, t: any) => {
  if (!value) return t("createAssetGroupModal.step1.rootDomainsRequired");
  const domains = value
    .split(/[,\n]/)
    .map((d) => d.trim())
    .filter(Boolean);
  if (domains.length === 0)
    return t("createAssetGroupModal.step1.rootDomainsRequired");
  const domainRegex =
    /^((?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}|([0-9]{1,3}\.){3}[0-9]{1,3}(\/\d{1,2})?)$/;
  for (const domain of domains) {
    if (!domainRegex.test(domain)) {
      return `"${domain}" ${t("createAssetGroupModal.step1.invalidDomain")}`;
    }
  }
  return true;
};

export const Step1_AssetGroupInformation: React.FC<{
  isEditMode: boolean;
  activeTab?: "scope" | "advanced";
  onTabChange?: (tab: "scope" | "advanced") => void;
}> = ({ isEditMode, activeTab: controlledActiveTab, onTabChange }) => {
  const { t } = useTranslation("assets");
  const { control, watch } = useFormContext<CreateAssetGroupData>();
  const [internalActiveTab, setInternalActiveTab] = useState<
    "scope" | "advanced"
  >("scope");

  const activeTab =
    controlledActiveTab !== undefined ? controlledActiveTab : internalActiveTab;

  const setActiveTab = (tab: "scope" | "advanced") => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalActiveTab(tab);
    }
  };

  const getPortScanLabel = (opt: PortScanType) => {
    switch (opt) {
      case "100":
        return t("createAssetGroupModal.step1.portScanTop100");
      case "1000":
        return t("createAssetGroupModal.step1.portScanTop1000");
      case "custom":
        return t("createAssetGroupModal.step1.portScanCustom");
      default:
        return `Top ${opt}`;
    }
  };

  const portScanType = watch("enumeration_ports");
  const scanFrequency = watch("scan_frequency");

  const frequencyOptions = [
    {
      value: "none" as ScanFrequency,
      label: t("createAssetGroupModal.step1.scanFrequencyNone"),
    },
    {
      value: "daily" as ScanFrequency,
      label: t("createAssetGroupModal.step1.scanFrequencyDaily"),
    },
    {
      value: "weekly" as ScanFrequency,
      label: t("createAssetGroupModal.step1.scanFrequencyWeekly"),
    },
    {
      value: "monthly" as ScanFrequency,
      label: t("createAssetGroupModal.step1.scanFrequencyMonthly"),
    },
    {
      value: "custom" as ScanFrequency,
      label: t("createAssetGroupModal.step1.scanFrequencyCustom"),
    },
  ];

  const dayOptions = [
    { value: "1", label: t("createAssetGroupModal.step1.sundayShort") },
    { value: "2", label: t("createAssetGroupModal.step1.mondayShort") },
    { value: "3", label: t("createAssetGroupModal.step1.tuesdayShort") },
    { value: "4", label: t("createAssetGroupModal.step1.wednesdayShort") },
    { value: "5", label: t("createAssetGroupModal.step1.thursdayShort") },
    { value: "6", label: t("createAssetGroupModal.step1.fridayShort") },
    { value: "7", label: t("createAssetGroupModal.step1.saturdayShort") },
  ];

  const selectedWeekdays = watch("custom_weekdays")
    ? new Set(watch("custom_weekdays")?.split(" ").filter(Boolean))
    : new Set<string>();

  const handleWeekdayToggle = (
    dayValue: string,
    onChange: (value: string) => void
  ) => {
    const newWeekdays = new Set(selectedWeekdays);
    if (newWeekdays.has(dayValue)) {
      newWeekdays.delete(dayValue);
    } else {
      newWeekdays.add(dayValue);
    }
    const sortedDays = Array.from(newWeekdays).sort();
    onChange(sortedDays.join(" "));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-white/5 p-1 rounded-lg">
        <button
          type="button"
          onClick={() => setActiveTab("scope")}
          className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            activeTab === "scope"
              ? "bg-primary text-white shadow-sm"
              : "text-white/60 hover:text-white/80"
          }`}
        >
          <Server size={16} />
          {t("createAssetGroupModal.step1.scope")}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("advanced")}
          className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            activeTab === "advanced"
              ? "bg-primary text-white shadow-sm"
              : "text-white/60 hover:text-white/80"
          }`}
        >
          <Settings size={16} />
          {t("createAssetGroupModal.step1.advanced")}
        </button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "scope" && (
          <motion.div
            key="scope"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            {/* Asset Group Name */}
            <Controller
              name="name"
              control={control}
              rules={{
                required: t(
                  "createAssetGroupModal.step1.assetGroupNameRequired"
                ),
              }}
              render={({ field, fieldState: { error } }) => (
                <div>
                  <Input
                    {...field}
                    label={t("createAssetGroupModal.step1.assetGroupName")}
                    placeholder={t(
                      "createAssetGroupModal.step1.assetGroupNamePlaceholder"
                    )}
                  />
                  <ErrorMessage message={error?.message} />
                </div>
              )}
            />

            {/* Root Domains */}
            <Controller
              name="root_domains"
              control={control}
              rules={{ validate: (value) => validateDomains(value, t) }}
              render={({ field, fieldState: { error } }) => (
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    {t("createAssetGroupModal.step1.rootDomains")}
                  </label>
                  <textarea
                    {...field}
                    placeholder={t(
                      "createAssetGroupModal.step1.rootDomainsPlaceholder"
                    )}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-primary resize-none"
                  />
                  <ErrorMessage message={error?.message} />
                </div>
              )}
            />

            <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/80 mb-3">
                  <Repeat size={16} />
                  {t("createAssetGroupModal.step1.scanFrequencyLabel")}
                </label>
                <Controller
                  name="scan_frequency"
                  control={control}
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-2">
                      {frequencyOptions.map((opt) => (
                        <motion.button
                          key={opt.value}
                          type="button"
                          onClick={() => field.onChange(opt.value)}
                          className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 border
                            ${
                              field.value === opt.value
                                ? "bg-primary/20 text-primary border-primary/30"
                                : "bg-white/5 text-white/60 border-transparent hover:bg-white/10"
                            }`}
                          whileTap={{ scale: 0.95 }}
                        >
                          {opt.label}
                        </motion.button>
                      ))}
                    </div>
                  )}
                />
              </div>

              {/* Custom Schedule Options */}
              <AnimatePresence>
                {scanFrequency === "custom" && (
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
                        {t("createAssetGroupModal.step1.repeatOnLabel")}
                      </label>
                      <Controller
                        name="custom_weekdays"
                        control={control}
                        render={({ field: { onChange } }) => (
                          <div className="flex justify-center gap-2">
                            {dayOptions.map((day) => (
                              <motion.button
                                key={day.value}
                                type="button"
                                onClick={() =>
                                  handleWeekdayToggle(day.value, onChange)
                                }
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
                        )}
                      />
                    </div>

                    {/* Time Picker */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-white/80 mb-2">
                        <Clock size={16} />
                        {t("createAssetGroupModal.step1.startTimeLabel")}
                      </label>
                      <Controller
                        name="custom_start_time"
                        control={control}
                        render={({ field }) => (
                          <input
                            type="time"
                            value={field.value || ""}
                            onChange={(e) => field.onChange(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-primary"
                          />
                        )}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {activeTab === "advanced" && (
          <motion.div
            key="advanced"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 overflow-x-hidden"
          >
            {/* Port Scanning Section */}
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/80 mb-3">
                  <Shield size={16} />
                  {t("createAssetGroupModal.step1.portScanLabel")}
                </label>
                <Controller
                  name="enumeration_ports"
                  control={control}
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-2">
                      {(["100", "1000", "custom"] as PortScanType[]).map(
                        (opt) => (
                          <motion.button
                            key={opt}
                            type="button"
                            onClick={() => field.onChange(opt)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 border
                            ${
                              field.value === opt
                                ? "bg-primary/20 text-primary border-primary/30"
                                : "bg-white/5 text-white/60 border-transparent hover:bg-white/10"
                            }`}
                            whileTap={{ scale: 0.95 }}
                          >
                            {getPortScanLabel(opt)}
                          </motion.button>
                        )
                      )}
                    </div>
                  )}
                />
                {portScanType === "custom" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="mt-3 overflow-hidden"
                  >
                    <Controller
                      name="enumeration_custom_ports"
                      control={control}
                      rules={{
                        required: t(
                          "createAssetGroupModal.step1.customPortsRequired"
                        ),
                      }}
                      render={({ field, fieldState: { error } }) => (
                        <div>
                          <input
                            {...field}
                            value={field.value || ""}
                            placeholder={t(
                              "createAssetGroupModal.step1.customPortPlaceholder"
                            )}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-primary"
                          />
                          <ErrorMessage message={error?.message} />
                        </div>
                      )}
                    />
                  </motion.div>
                )}
              </div>
            </div>

            {/* Auto Discovery Section */}
            {!isEditMode && (
              <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <h3 className="font-semibold text-white/90 text-sm flex items-center gap-2">
                  <Settings size={16} />
                  {t("createAssetGroupModal.step1.autoDiscoveryLabel")}
                </h3>
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-4 px-0">
                    <Controller
                      name="auto_discovery"
                      control={control}
                      render={({ field }) => (
                        <input
                          type="checkbox"
                          className="toggle toggle-primary"
                          onChange={(e) => field.onChange(e.target.checked)}
                          checked={!!field.value}
                        />
                      )}
                    />
                    <span className="label-text text-base">
                      {t(
                        "createAssetGroupModal.step1.autoDiscoveryDescription"
                      )}
                    </span>
                  </label>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Step1_AssetGroupInformation;
