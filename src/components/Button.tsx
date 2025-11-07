import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Info as InfoIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import LoadingSpinner from "./LoadingSpinner";

interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ReactNode;
  info?: string;
  children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  icon,
  children,
  className = "",
  disabled,
  info,
  ...props
}) => {
  const { i18n } = useTranslation();
  const isPersian = i18n.language.startsWith("fa");

  const [showTooltip, setShowTooltip] = useState(false);
  const [coords, setCoords] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const baseClasses =
    "btn rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 relative";

  const variantClasses = {
    primary: " bg-white text-black hover:bg-white/90",
    secondary:
      "bg-white/10 text-white border border-white/20 hover:bg-white/20",
    danger:
      "bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30",
    ghost:
      "hover:bg-white/10 hover:text-white bg-white/5 border border-white/10 text-white/80",
  };

  const sizeClasses = {
    sm: "btn-sm px-3 py-1.5 text-sm",
    md: "btn-md px-4 py-2",
    lg: "btn-lg px-6 py-3 text-lg",
  };

  const isDisabled = disabled || isLoading;

  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setCoords({ x: rect.right + 8, y: rect.top + rect.height / 2 });
    setShowTooltip(true);
  };

  const handleMouseLeave = () => setShowTooltip(false);

  return (
    <>
      <button
        className={`
          ${baseClasses}
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}
          ${className}
        `}
        disabled={isDisabled}
        {...props}
      >
        {isLoading ? <LoadingSpinner size="sm" /> : icon ? icon : null}
        {children}

        {!isPersian && info && (
          <InfoIcon
            size={14}
            className="ml-1 text-white/60 hover:text-white/80 cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        )}
      </button>

      {/* Tooltip with Portal + Framer Motion */}
      {createPortal(
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              key="tooltip"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="fixed bg-black/80 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap z-[9999] pointer-events-none shadow-lg"
              style={{
                top: coords.y,
                left: coords.x,
                transform: "translateY(-50%)",
              }}
            >
              {info}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default Button;
