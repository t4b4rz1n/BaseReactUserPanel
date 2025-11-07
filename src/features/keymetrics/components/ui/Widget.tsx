import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface WidgetProps {
  children: React.ReactNode;
  onClick?: () => void;
  id: string; // Used by WidgetRenderer, not directly by RGL
  className?: string; // For internal style overrides
  style?: React.CSSProperties; // Passed directly by react-grid-layout
}

/** Reusable animated card with updated styling */
export const Widget: React.FC<WidgetProps> = ({
  children,
  onClick,
  id,
  className = "",
  style, // Receive style from react-grid-layout for positioning/sizing
  ...rest // Spread rest props (like data-grid) for react-grid-layout
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      style={style} // Apply position/size style passed by react-grid-layout
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} // Custom bezier
      whileHover={
        onClick
          ? {
              // boxShadow removed to use Tailwind's hover:shadow-lg
              transition: { duration: 0.25, ease: "easeOut" },
            }
          : {}
      }
      className={`
        relative overflow-hidden h-full w-full flex flex-col
        bg-gradient-to-br from-white/5 to-transparent border border-white/10
        rounded-lg
        hover:shadow-lg
        group/widget
        transition-all duration-200
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
      onClick={onClick}
      {...rest}
    >
      <div className="flex flex-col flex-grow h-full overflow-hidden p-4 sm:p-5">
        {children}
      </div>
    </motion.div>
  );
};
