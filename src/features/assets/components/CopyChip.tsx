import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface CopyChipProps {
  text: string | null | undefined;
  displayText?: string;
  tooltipText?: string;
}

export const CopyChip: React.FC<CopyChipProps> = ({
  text,
  displayText,
  tooltipText,
}) => {
  const { t } = useTranslation("assets");
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  if (!text) {
    return <span className="text-white/50 text-xs">{t("common.na")}</span>;
  }

  return (
    <div
      className="tooltip"
      data-tip={
        isCopied ? t("assetCard.copied") : tooltipText || t("assetCard.copy")
      }
    >
      <div
        className="flex items-center gap-2 bg-white/10 px-2 py-1 rounded-md cursor-pointer hover:bg-white/20 transition-colors"
        onClick={handleCopy}
      >
        <span className="text-xs text-white/80 truncate max-w-[150px]">
          {displayText || text}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isCopied ? "copied" : "copy"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            {isCopied ? (
              <Check size={14} className="text-success" />
            ) : (
              <Copy size={14} className="text-white/50" />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
