import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { useTranslation } from "react-i18next";
import Input from "../../../components/Input";
import { TargetInput } from "./TargetInput";

interface TargetSelectorProps {
  targetType: "single" | "list";
  setTargetType: (type: "single" | "list") => void;
  urls: string[];
  setUrls: (urls: string[]) => void;
  singleUrl: string;
  setSingleUrl: (url: string) => void;
}

export const TargetSelector: React.FC<TargetSelectorProps> = ({
  targetType,
  setTargetType,
  urls,
  setUrls,
  singleUrl,
  setSingleUrl,
}) => {
  const { t } = useTranslation("templates");

  return (
    <div className="flex items-center gap-2 flex-1 min-w-0">
      <div className="p-1 bg-black/30 border border-white/10 rounded-lg flex items-center">
        <button
          type="button"
          onClick={() => setTargetType("single")}
          className="px-4 py-2 text-sm rounded-md relative"
        >
          {targetType === "single" && (
            <motion.div
              layoutId="targetTypeBg"
              className="absolute inset-0 bg-white/10 rounded-lg"
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          )}
          <span className="relative z-10">
            {t("templates.editor.target")}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setTargetType("list")}
          className="px-4 py-2 text-sm rounded-md relative"
        >
          {targetType === "list" && (
            <motion.div
              layoutId="targetTypeBg"
              className="absolute inset-0 bg-white/10 rounded-lg"
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          )}
          <span className="relative z-10">
            {t("templates.editor.targetList")}
          </span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={targetType}
          initial={{ opacity: 0, width: "50%" }}
          animate={{ opacity: 1, width: "100%" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 min-w-0"
        >
          {targetType === "single" ? (
            <Input
              value={singleUrl}
              onChange={(e) => setSingleUrl(e.target.value)}
              placeholder={t("templates.editor.targetPlaceholder")}
            />
          ) : (
            <TargetInput urls={urls} onUrlsChange={setUrls} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};