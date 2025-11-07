import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

function cn(...inputs: (string | undefined | null | boolean)[]) {
  return inputs.filter(Boolean).join(" ");
}

type InputProps = {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  className?: string;
} & (
  | ({ as?: "input" } & React.ComponentPropsWithoutRef<"input">)
  | ({ as: "textarea" } & React.ComponentPropsWithoutRef<"textarea">)
);

const Input = React.forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputProps
>(({ label, error, icon, className = "", as = "input", ...props }, ref) => {
  const commonClasses = cn(
    "w-full flex-1 bg-transparent py-3 text-white",
    "placeholder-white/40 focus:outline-none",
    className
  );

  return (
    <div className="space-y-2 w-full">
      {label && (
        <label className="block text-sm font-medium text-white/80 mb-1">
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border bg-white/5 px-4 transition-colors",
          error ? "border-red-500/50" : "border-white/10",
          "focus-within:border-white/30",
          as === "textarea" && "items-start pt-3"
        )}
      >
        {icon && <span className="text-white/40">{icon}</span>}
        {as === "textarea" ? (
          <motion.textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={cn(commonClasses, "resize-none")}
            {...(props as HTMLMotionProps<"textarea">)}
          />
        ) : (
          <motion.input
            ref={ref as React.Ref<HTMLInputElement>}
            className={commonClasses}
            {...(props as HTMLMotionProps<"input">)}
          />
        )}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-sm"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
