import React from "react";
import { motion } from "framer-motion";
import { KeyRound } from "lucide-react";

export const VerifyTokenAnimation: React.FC = () => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "backOut" }}
      className="inline-block p-4 bg-primary/10 rounded-full border-2 border-primary/20 relative"
    >
      <KeyRound size={48} className="text-primary" />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
    </motion.div>
  );
};
