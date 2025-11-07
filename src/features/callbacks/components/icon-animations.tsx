import React from "react";
import { motion } from "framer-motion";
import { Check, Github, KeyRound, X } from "lucide-react";

export const GithubIcon = () => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
    className="inline-block p-4 bg-white/10 rounded-full border-2 border-white/20"
  >
    <Github size={48} className="text-white" />
  </motion.div>
);

export const LicenseIcon = () => (
  <motion.div
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    className="inline-block p-4 bg-primary/10 rounded-full border-2 border-primary/20"
  >
    <KeyRound size={48} className="text-primary" />
  </motion.div>
);

export const LicenseIconAnimation: React.FC<{ isError?: boolean }> = ({
  isError = false,
}) => (
  <motion.div
    initial={{ scale: 0, rotate: -90 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ type: "spring", stiffness: 260, damping: 20 }}
    className={`inline-block p-4 rounded-full border-2 ${
      isError
        ? "bg-red-500/10 border-red-500/20"
        : "bg-green-500/10 border-green-500/20"
    }`}
  >
    {isError ? (
      <X size={48} className="text-red-500" />
    ) : (
      <Check size={48} className="text-green-500" />
    )}
  </motion.div>
);
