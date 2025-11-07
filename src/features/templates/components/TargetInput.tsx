// src/features/templates/components/TargetInput.tsx
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import React, { useState, KeyboardEvent, ClipboardEvent } from "react";
import { useTranslation } from "react-i18next";

interface TargetInputProps {
  urls: string[];
  onUrlsChange: (urls: string[]) => void;
}

export const TargetInput: React.FC<TargetInputProps> = ({
  urls,
  onUrlsChange,
}) => {
  const { t } = useTranslation("templates");
  const [inputValue, setInputValue] = useState("");

  const addUrls = (urlsToAdd: string[]) => {
    const newUrls = [...urls];
    urlsToAdd.forEach((url) => {
      const trimmedUrl = url.trim();
      if (trimmedUrl && !newUrls.includes(trimmedUrl)) {
        newUrls.push(trimmedUrl);
      }
    });
    onUrlsChange(newUrls);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addUrls([inputValue]);
      setInputValue("");
    }
  };

  const removeUrl = (urlToRemove: string) => {
    onUrlsChange(urls.filter((url) => url !== urlToRemove));
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text");
    const pastedUrls = pasteData.split(/[\s,;\n]+/).filter(Boolean);
    addUrls(pastedUrls);
  };

  return (
    <div className="flex-1">
      <div className="flex flex-wrap gap-2 items-center w-full bg-[#0D1117] p-1.5 rounded-xl border border-white/10 focus-within:border-sky-400/50 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all">
        <AnimatePresence>
          {urls.map((url) => (
            <motion.div
              key={url}
              layout
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex items-center gap-1.5 bg-sky-500/10 text-sky-300 text-sm px-2 py-1 rounded-lg border border-sky-500/20"
            >
              <span>{url}</span>
              <button
                type="button"
                onClick={() => removeUrl(url)}
                className="text-sky-300/70 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={
            urls.length === 0 ? t("templates.editor.targetListPlaceholder") : ""
          }
          className="flex-1 bg-transparent text-sm focus:outline-none min-w-[150px] h-8 px-2"
        />
      </div>
    </div>
  );
};
