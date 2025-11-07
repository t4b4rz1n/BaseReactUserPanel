import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

// Helper for conditional class names
function cn(...inputs: (string | undefined | null | boolean)[]) {
  return inputs.filter(Boolean).join(" ");
}

interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  label?: string;
  error?: string;
  options: Option[];
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  placeholder?: string;
  className?: string; // Allows passing Tailwind classes for width, etc.
  menuPosition?: "top" | "bottom";
}

const Select: React.FC<SelectProps> = ({
  label,
  error,
  options,
  value,
  onChange,
  placeholder = "Select an option...",
  className = "", // Default to empty string
  menuPosition = "bottom",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle selection and close dropdown
  const handleSelect = (optionValue: string) => {
    if (onChange) {
      // Simulate event object for compatibility with react-hook-form etc.
      const simulatedEvent = {
        target: { value: optionValue },
      } as React.ChangeEvent<{ value: string }>;
      onChange(simulatedEvent);
    }
    setIsOpen(false);
  };

  // Dynamic classes for menu position
  const menuPositionClasses = cn(
    "absolute z-50 w-full rounded-xl border border-white/15 bg-gradient-to-b from-zinc-900/90 to-black/90 backdrop-blur-lg p-1.5 shadow-2xl shadow-black/30",
    menuPosition === "top" ? "bottom-full mb-2" : "top-full mt-2"
  );

  // Animation variants based on menu position
  const animationVariants = {
    top: {
      initial: { opacity: 0, y: 10, scale: 0.98 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: 10, scale: 0.98 },
    },
    bottom: {
      initial: { opacity: 0, y: -10, scale: 0.98 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -10, scale: 0.98 },
    },
  };
  const selectedAnimation = animationVariants[menuPosition];

  return (
    <div className={cn("relative w-full", className)} ref={selectRef}>
      {label && (
        <label className="block text-xs font-medium text-white/70 mb-1.5">
          {" "}
          {/* Smaller label */}
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-all duration-200", // Adjusted padding/text size
          "bg-white/5 backdrop-blur-sm", // Subtle glass effect
          error ? "border-red-500/50" : "border-white/10",
          "hover:border-white/20 hover:bg-white/10", // Hover effect
          "focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30" // Focus ring
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span
          className={cn(
            "truncate",
            selectedOption ? "text-white" : "text-white/50"
          )}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-4 w-4 text-white/60 flex-shrink-0" />{" "}
          {/* Smaller icon */}
        </motion.div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={selectedAnimation.initial}
            animate={selectedAnimation.animate}
            exit={selectedAnimation.exit}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={menuPositionClasses}
            role="listbox"
          >
            <div className="max-h-60 overflow-y-auto space-y-1 custom-scrollbar">
              {" "}
              {/* Added custom-scrollbar */}
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => !option.disabled && handleSelect(option.value)}
                  disabled={option.disabled}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-md p-2 text-sm", // Adjusted padding/text size
                    "transition-colors duration-150",
                    option.disabled
                      ? "cursor-not-allowed text-white/40"
                      : "text-white/90 hover:bg-white/10",
                    value === option.value &&
                      "bg-indigo-600/30 font-medium text-indigo-100" // Highlight selected
                  )}
                  role="option"
                  aria-selected={value === option.value}
                >
                  <span className="truncate">{option.label}</span>
                  {value === option.value && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Check className="h-4 w-4 text-indigo-300" />
                    </motion.div>
                  )}
                </button>
              ))}
              {options.length === 0 && (
                <div className="p-2 text-center text-xs text-white/50">
                  No options available
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-red-400" // Adjusted margin/text size
        >
          {error}
        </motion.p>
      )}
      {/* Add custom scrollbar style */}
      <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 4px; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.3); }
       `}</style>
    </div>
  );
};

export default Select;
