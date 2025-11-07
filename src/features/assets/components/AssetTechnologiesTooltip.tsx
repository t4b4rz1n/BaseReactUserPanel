import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Technology } from "../types/assets.types";

interface AssetTechnologiesTooltipProps {
  technologies: Technology[];
}

export const AssetTechnologiesTooltip: React.FC<
  AssetTechnologiesTooltipProps
> = ({ technologies }) => {
  const { t } = useTranslation("assets");
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState("bottom");
  const cellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && cellRef.current) {
      const rect = cellRef.current.getBoundingClientRect();
      if (window.innerHeight - rect.bottom < 250) {
        setPosition("top");
      } else {
        setPosition("bottom");
      }
    }
  }, [isOpen]);

  if (!technologies || technologies.length === 0) {
    return <span className="text-white/50 text-xs">--</span>;
  }

  return (
    <div
      ref={cellRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="flex items-center gap-1.5 cursor-pointer">
        {technologies.slice(0, 3).map((tech) => (
          <img
            key={tech.id}
            src={tech.platform.icon}
            alt={tech.platform.name}
            className="w-5 h-5"
            onError={(e) => {
              e.currentTarget.src = "/technology-default.svg";
            }}
          />
        ))}
        {technologies.length > 3 && (
          <span className="text-xs text-white/70 bg-white/10 rounded-full px-2 py-0.5">
            +{technologies.length - 3}
          </span>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className={`absolute ${
              position === "top" ? "bottom-full mb-2" : "top-full mt-2"
            } left-0 z-[20] p-2 shadow-2xl bg-base-300 rounded-box w-64 border border-white/10`}
          >
            <h4 className="font-bold text-sm mb-2 px-2 text-white/80">
              {t("techTooltip.technologiesUsed")}
            </h4>
            <ul className="space-y-1 max-h-60 overflow-y-auto">
              {technologies.map((tech) => (
                <li
                  key={tech.id}
                  className="flex items-center gap-3 p-2 rounded hover:bg-white/10"
                >
                  <img
                    src={tech.platform.icon}
                    alt={tech.platform.name}
                    className="w-6 h-6 flex-shrink-0"
                    onError={(e) => {
                      e.currentTarget.src = "/technology-default.svg";
                    }}
                  />
                  <span className="text-sm text-white/90">
                    {tech.platform.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
