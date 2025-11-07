import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { create } from "zustand";

// interfaces
interface NotificationIcons {
  [key: string]: React.ReactNode;
}

interface SnackbarState {
  open?: boolean;
  message?: string;
  severity?: "success" | "error" | "warning" | "info";
  loading?: boolean;
}

interface Alert {
  snackbar: SnackbarState;
  setSnackbar: (state: SnackbarState) => void;
}

// useAlert hook

export const useAlert = create<Alert>((set) => ({
  snackbar: {
    open: false,
    message: "",
    severity: "success",
    loading: false,
  },
  setSnackbar: (snackbar) =>
    set((state) => ({ snackbar: { ...state.snackbar, ...snackbar } })),
}));

// CustomizedSnackbar component

const CustomizedSnackbar: React.FC = () => {
  const { snackbar, setSnackbar } = useAlert((state) => ({
    snackbar: state.snackbar,
    setSnackbar: state.setSnackbar,
  }));

  const [progress, setProgress] = useState(100);

  const handleClose = () => {
    setTimeout(() => {
      setSnackbar({ open: false, message: "", severity: "success" });
      setProgress(100);
    }, 300);
  };

  useEffect(() => {
    if (snackbar.open) {
      setProgress(100);

      const duration = 6000;
      const interval = 50;
      const decrement = (interval / duration) * 100;

      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            handleClose();
            return 0;
          }
          return prev - decrement;
        });
      }, interval);

      return () => clearInterval(timer);
    }
  }, [snackbar.open]);

  const icons: NotificationIcons = {
    success: <CheckCircle className="w-6 h-6" />,
    error: <AlertCircle className="w-6 h-6" />,
    warning: <AlertTriangle className="w-6 h-6" />,
    info: <Info className="w-6 h-6" />,
  };

  const getNotificationStyles = (severity: string) => {
    const baseStyles = "relative overflow-hidden backdrop-blur-lg border";

    switch (severity) {
      case "success":
        return `${baseStyles} bg-green-500/20 border-green-400/30 text-green-100`;
      case "error":
        return `${baseStyles} bg-red-500/20 border-red-400/30 text-red-100`;
      case "warning":
        return `${baseStyles} bg-yellow-500/20 border-yellow-400/30 text-yellow-100`;
      case "info":
        return `${baseStyles} bg-blue-500/20 border-blue-400/30 text-blue-100`;
      default:
        return `${baseStyles} bg-gray-500/20 border-gray-400/30 text-gray-100`;
    }
  };

  const getIconColor = (severity: string) => {
    switch (severity) {
      case "success":
        return "text-green-400";
      case "error":
        return "text-red-400";
      case "warning":
        return "text-yellow-400";
      case "info":
        return "text-blue-400";
      default:
        return "text-gray-400";
    }
  };

  const getProgressColor = (severity: string) => {
    switch (severity) {
      case "success":
        return "bg-green-400";
      case "error":
        return "bg-red-400";
      case "warning":
        return "bg-yellow-400";
      case "info":
        return "bg-blue-400";
      default:
        return "bg-gray-400";
    }
  };

  const severity = snackbar.severity || "info";
  const fontFamily =
    localStorage.getItem("lang") === "fa" ? "Vazirmatn" : "Inter";

  return (
    <div className="fixed bottom-4 left-4 z-[9999] pointer-events-none">
      <AnimatePresence mode="wait">
        {snackbar.open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 100,
              x: -100,
              scale: 0.8,
              rotateX: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
              x: 0,
              scale: 1,
              rotateX: 0,
            }}
            exit={{
              opacity: 0,
              y: 50,
              x: -100,
              scale: 0.9,
              rotateX: -15,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              mass: 0.8,
            }}
            className="pointer-events-auto"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              className={`
                ${getNotificationStyles(severity)}
                min-w-80 max-w-md p-4 rounded-2xl shadow-2xl
                transform-gpu will-change-transform
              `}
            >
              {/* Glow effect */}
              <div
                className={`
                absolute inset-0 rounded-2xl opacity-20 blur-xl
                ${severity === "success" ? "bg-green-400" : ""}
                ${severity === "error" ? "bg-red-400" : ""}
                ${severity === "warning" ? "bg-yellow-400" : ""}
                ${severity === "info" ? "bg-blue-400" : ""}
              `}
              />

              {/* Content */}
              <div className="relative flex items-center gap-3">
                {/* Animated Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  className={`
                    flex-shrink-0 p-2 rounded-xl
                    ${getIconColor(severity)}
                    ${severity === "success" ? "bg-green-400/20" : ""}
                    ${severity === "error" ? "bg-red-400/20" : ""}
                    ${severity === "warning" ? "bg-yellow-400/20" : ""}
                    ${severity === "info" ? "bg-blue-400/20" : ""}
                  `}
                >
                  {icons[severity]}
                </motion.div>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex-1"
                >
                  <p
                    className="text-sm font-medium leading-relaxed"
                    style={{ fontFamily }}
                  >
                    {snackbar.message}
                  </p>
                </motion.div>

                {/* Close Button */}
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    transition: { duration: 0.1 },
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClose}
                  className="
                    flex-shrink-0 p-1.5 rounded-lg
                    text-white/60 hover:text-white
                    transition-all duration-100
                    hover:bg-white/10
                  "
                  style={{
                    transition: "all 0.1s ease-out",
                  }}
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Progress Bar */}
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.1, ease: "linear" }}
                className={`
                  absolute bottom-0 left-0 h-1 rounded-b-2xl
                  ${getProgressColor(severity)}
                  transform origin-left
                `}
                style={{ width: "100%" }}
              />

              {/* Floating particles effect for success */}
              {severity === "success" && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        opacity: 0,
                        y: 20,
                        x: Math.random() * 100 - 50,
                        scale: 0,
                      }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: -30,
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.2,
                        ease: "easeOut",
                      }}
                      className="absolute w-1 h-1 bg-green-400 rounded-full"
                      style={{
                        left: `${20 + i * 10}%`,
                        top: "50%",
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomizedSnackbar;
