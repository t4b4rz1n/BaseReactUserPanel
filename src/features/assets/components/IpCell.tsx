import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { CopyChip } from "./CopyChip";

interface IpCellProps {
  ipString: string | null | undefined;
}

export const IpCell: React.FC<IpCellProps> = ({ ipString }) => {
  const { t } = useTranslation("assets");
  const [isOpen, setIsOpen] = useState(false);
  const [copyAllText, setCopyAllText] = useState(t("ipCell.copyAll"));
  const [position, setPosition] = useState("bottom");
  const cellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && cellRef.current) {
      const rect = cellRef.current.getBoundingClientRect();
      if (window.innerHeight - rect.bottom < 200) {
        setPosition("top");
      } else {
        setPosition("bottom");
      }
    }
  }, [isOpen]);

  if (!ipString) {
    return <span className="text-white/50 text-xs">--</span>;
  }

  const ips = ipString.split(",").filter(Boolean);
  const hasMultiple = ips.length > 1;

  const handleCopyAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(ips.join("\n"));
    setCopyAllText(t("ipCell.copied"));
    setTimeout(() => setCopyAllText(t("ipCell.copyAll")), 2000);
  };

  return (
    <div
      ref={cellRef}
      className="relative"
      onMouseEnter={() => hasMultiple && setIsOpen(true)}
      onMouseLeave={() => hasMultiple && setIsOpen(false)}
    >
      <CopyChip
        text={ips[0]}
        displayText={hasMultiple ? `${ips[0]}...` : ips[0]}
      />

      <AnimatePresence>
        {isOpen && hasMultiple && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className={`absolute ${
              position === "top" ? "bottom-full mb-2" : "top-full mt-2"
            } left-0 z-[20] p-2 shadow-2xl bg-base-300 rounded-box w-64 border border-white/10`}
          >
            <div className="flex justify-between items-center mb-2 px-2">
              <h4 className="font-bold text-sm text-white/80">
                {t("ipCell.ipAddresses")}
              </h4>
              <button onClick={handleCopyAll} className="btn btn-xs btn-ghost">
                {copyAllText}
              </button>
            </div>
            <ul className="space-y-1 max-h-48 overflow-y-auto">
              {ips.map((ip, index) => (
                <li
                  key={index}
                  className="px-2 py-1 rounded hover:bg-white/10 text-xs"
                >
                  <CopyChip text={ip} />
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
