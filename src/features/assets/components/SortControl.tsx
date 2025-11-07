import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
  Check,
} from "lucide-react";

interface SortOption {
  value: string;
  label: string;
}

interface SortControlProps {
  options: SortOption[];
  sortColumn: string;
  sortDirection: string;
  onSortChange: (column: string) => void;
}

export const SortControl: React.FC<SortControlProps> = ({
  options,
  sortColumn,
  sortDirection,
  onSortChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption =
    options.find((opt) => opt.value === sortColumn) || options[0];
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleDirectionToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSortChange(sortColumn);
  };

  return (
    <div className="relative w-56" ref={dropdownRef}>
      <motion.div
        className="btn btn-ghost w-full justify-between bg-white/5 border border-white/10 text-white/80 py-6 rounded-xl "
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-2 truncate">
          <button
            onClick={handleDirectionToggle}
            className="btn btn-ghost btn-sm btn-circle"
          >
            {sortDirection === "asc" ? (
              <ArrowUpNarrowWide size={16} />
            ) : (
              <ArrowDownWideNarrow size={16} />
            )}
          </button>
          <span className="font-normal truncate">{selectedOption.label}</span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full right-0 mt-2 w-full  p-2 shadow-lg bg-base-300 rounded-box z-50 border border-white/10 space-y-1"
          >
            {options.map((option) => (
              <li key={option.value}>
                <button
                  className={`w-full flex items-center justify-between text-left p-2 rounded-lg transition-colors ${
                    sortColumn === option.value
                      ? "bg-primary/20 text-primary"
                      : "hover:bg-white/10"
                  }`}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsOpen(false);
                  }}
                >
                  <span>{option.label}</span>
                  {sortColumn === option.value && <Check size={16} />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
