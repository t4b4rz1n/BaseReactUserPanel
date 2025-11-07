// src/features/templates/components/AnimatedPlaceholder.tsx
import { motion, AnimatePresence } from "framer-motion";
import { TerminalSquare } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export const AnimatedPlaceholder: React.FC = () => {
  const { t } = useTranslation("templates");

  const textLines = [
    t("templates.placeholder.line1"),
    t("templates.placeholder.line2"),
    t("templates.placeholder.line3"),
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % textLines.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [textLines.length]);

  const sentence = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        staggerChildren: 0.04,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <motion.div
      key="placeholder"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center text-white/40 p-10 select-none"
    >
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.2,
        }}
      >
        <TerminalSquare size={64} className="mb-4 opacity-50 text-sky-400" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-xl font-medium text-white/60 mb-2"
      >
        {t("templates.placeholder.title")}
      </motion.h2>
      <div className="h-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            variants={sentence}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="mt-2"
          >
            {textLines[index].split("").map((char, i) => (
              <motion.span key={`${char}-${i}`} variants={letter}>
                {char}
              </motion.span>
            ))}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
