import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import HackerBackground from "../../workers/components/HackerBackground";

interface CallbackStatusProps {
  IconComponent: React.FC;
  title: string;
  message: string;
  isError: boolean;
  isLoading?: boolean;
  buttonText?: string;
  buttonLink?: string;
}

export const CallbackStatus: React.FC<CallbackStatusProps> = ({
  IconComponent,
  title,
  message,
  isError,
  isLoading = false,
  buttonLink,
  buttonText,
}) => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <HackerBackground />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg text-center bg-black/50 border border-white/10 rounded-2xl p-8 backdrop-blur-md"
      >
        <div className="mb-6">
          <IconComponent />
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">{title}</h1>
        <p
          className={`text-lg mb-8 ${
            isError ? "text-red-400" : "text-white/70"
          }`}
        >
          {message}
        </p>

        {isLoading && (
          <div className="flex justify-center">
            <div className="loading loading-dots loading-lg text-primary"></div>
          </div>
        )}

        {buttonLink && buttonText && !isLoading && (
          <Button
            variant="primary"
            className="mx-auto"
            onClick={() => navigate(buttonLink)}
          >
            {buttonText}
          </Button>
        )}
      </motion.div>
    </div>
  );
};
