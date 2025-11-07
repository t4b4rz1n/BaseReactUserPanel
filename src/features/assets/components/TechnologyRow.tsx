import React, { useState, useRef, useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { Technology } from "../types/assets.types";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Tag, Globe } from "lucide-react";
import { TechnologyAssetsTable } from "./TechnologyAssetsTable";

interface TechnologyRowProps {
  technology: Technology;
  isOpen: boolean;
  onToggle: () => void;
}

const TechnologyRow: React.FC<TechnologyRowProps> = ({
  technology,
  isOpen,
  onToggle,
}) => {
  const { t } = useTranslation("assets");
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  const categories =
    technology.platform.categories?.map((cat) => cat.name).join(", ") ||
    t("common.na");
  const description =
    technology.platform.description_en || t("common.noDescriptionAvailable");

  useLayoutEffect(() => {
    const element = descriptionRef.current;
    if (element) {
      if (element.scrollHeight > element.clientHeight) {
        setIsOverflowing(true);
      } else {
        setIsOverflowing(false);
      }
    }
  }, [description]);

  return (
    <div className="bg-base-300/50 border border-white/10 rounded-xl overflow-hidden transition-all duration-300">
      <div
        className="flex items-start gap-4 p-4 cursor-pointer hover:bg-white/5"
        onClick={onToggle}
      >
        <img
          src={technology.platform.icon || "/technology-default.svg"}
          alt={technology.platform.name}
          className="w-10 h-10 flex-shrink-0 mt-1"
          onError={(e) => {
            e.currentTarget.src = "/technology-default.svg";
          }}
        />
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-white">{technology.platform.name}</h3>
            {technology.version && (
              <span className="badge badge-sm badge-outline badge-primary">
                v{technology.version}
              </span>
            )}
          </div>

          <p
            ref={descriptionRef}
            className={`text-sm text-white/60 mt-1 pr-4 transition-all duration-300 ease-in-out ${
              !isDescriptionExpanded ? "line-clamp-1" : ""
            }`}
          >
            {description}
          </p>

          {isOverflowing && (
            <button
              className="text-xs text-primary hover:underline mt-1 font-semibold"
              onClick={(e) => {
                e.stopPropagation();
                setIsDescriptionExpanded(!isDescriptionExpanded);
              }}
            >
              {isDescriptionExpanded
                ? t("common.readLess")
                : t("common.readMore")}
            </button>
          )}

          <div className="flex items-center gap-4 text-xs text-white/50 mt-2">
            <div className="flex items-center gap-1.5" title={categories}>
              <Tag size={12} />
              <span className="truncate">{categories}</span>
            </div>
            <a
              href={technology.platform.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Globe size={12} />
              {t("common.website")}
            </a>
          </div>
        </div>
        <ChevronDown
          size={20}
          className={`transition-transform duration-300 flex-shrink-0 mt-1 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="bg-black/20 p-4 border-t border-white/10">
              <TechnologyAssetsTable technologyId={technology.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TechnologyRow;
