import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Save,
  ListFilter,
  Pencil,
  Check,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Select from "../../../../components/Select";
import Button from "../../../../components/Button";
import { SavedLayout } from "../../types/keymetrics.types";
import { Tooltip } from "../../../templates/components/Tooltip";

interface HeaderProps {
  selectedLayout: string;
  savedLayouts: SavedLayout[];
  onLayoutChange: (name: string) => void;
  isEditable: boolean;
  onRequestSave: () => void; // instead of onSaveLayout
  hasLayoutChanges: boolean;
  onRequestUpdate: () => void; // instead of onUpdateLayout
  isFilterOpen: boolean;
  onToggleFilter: () => void;
  onToggleEdit: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedLayout,
  savedLayouts,
  onLayoutChange,
  isEditable,
  onRequestSave,
  hasLayoutChanges,
  onRequestUpdate,
  isFilterOpen,
  onToggleFilter,
  onToggleEdit,
}) => {
  const { t } = useTranslation("keymetrics");

  const layoutOptions = [
    { value: "default", label: t("header.defaultLayout") },
    ...savedLayouts.map((l) => ({ value: l.name, label: l.name })),
  ];

  const buttonVariants = {
    hidden: { opacity: 0, width: 0, scale: 0.8, marginRight: 0 },
    visible: { opacity: 1, width: "auto", scale: 1, marginRight: "0.25rem" },
    exit: {
      opacity: 0,
      width: 0,
      scale: 0.8,
      marginRight: 0,
      transition: { duration: 0.2 },
    },
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col md:flex-row items-center justify-between mb-6 md:mb-8 gap-4"
      >
        {/* Left Side: Title and Layout Selector */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white whitespace-nowrap flex items-center gap-2">
            <SlidersHorizontal size={24} className="text-indigo-400" />
            {t("title")}
          </h1>
          <div className="w-full sm:w-56 flex-shrink-0">
            <Select
              value={selectedLayout}
              onChange={(e) => onLayoutChange(e.target.value)}
              options={layoutOptions}
              placeholder={t("header.selectLayout")}
              className="text-sm !py-2.5"
              menuPosition="bottom"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 bg-gradient-to-r from-zinc-900/70 via-black/60 to-zinc-950/70 border border-white/10 rounded-full p-1.5 backdrop-blur-lg shadow-md">
          <AnimatePresence>
            {isEditable && (
              <>
                <motion.div
                  layout
                  variants={buttonVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <Tooltip content={t("header.saveAsNew")}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onRequestSave}
                      icon={<Save size={16} />}
                      aria-label="Save as new layout"
                      className="!p-2 !rounded-full !border-none !text-zinc-300 hover:!bg-indigo-500/20 hover:!text-indigo-300"
                    />
                  </Tooltip>
                </motion.div>

                {selectedLayout !== "default" && hasLayoutChanges && (
                  <motion.div
                    layout
                    variants={buttonVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <Tooltip content={t("header.update")}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={onRequestUpdate}
                        icon={<Check size={16} />}
                        aria-label={`Update layout ${selectedLayout}`}
                        className="!p-2 !rounded-full !border-none !text-green-400 hover:!bg-green-500/20"
                      />
                    </Tooltip>
                  </motion.div>
                )}
              </>
            )}
          </AnimatePresence>

          {isEditable && <div className="w-px h-5 bg-white/15 mx-1.5"></div>}

          <Tooltip
            content={
              isFilterOpen ? t("header.hideFilters") : t("header.showFilters")
            }
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleFilter}
              icon={<ListFilter size={16} />}
              aria-label="Toggle filters"
              className={`!p-2 !rounded-full !border-none transition-colors ${
                isFilterOpen
                  ? "!bg-indigo-500/20 !text-indigo-300"
                  : "!text-zinc-400 hover:!bg-white/10 hover:!text-zinc-100"
              }`}
            />
          </Tooltip>

          <Tooltip
            content={
              isEditable ? t("header.cancelEditing") : t("header.editLayout")
            }
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleEdit}
              icon={isEditable ? <X size={16} /> : <Pencil size={16} />}
              aria-label={
                isEditable ? "Cancel editing layout (revert)" : "Edit layout"
              }
              className={`!p-2 !rounded-full !border-none transition-colors ${
                isEditable
                  ? "!bg-red-500/20 !text-red-400 hover:!bg-red-600/30 hover:!text-red-300"
                  : "!text-zinc-400 hover:!bg-white/10 hover:!text-zinc-100"
              }`}
            />
          </Tooltip>
        </div>
      </motion.header>
    </>
  );
};
