import React from "react";
import { motion } from "framer-motion";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
import { CanvasRevealEffect, RegisterForm } from "../components";
import { useTranslation } from "react-i18next";

const RegisterPage: React.FC = () => {
  useDocumentTitle("Register | Tabarzin");
  const { t } = useTranslation("auth", { keyPrefix: "signUp" });
  return (
    <div className="flex w-full flex-col min-h-screen bg-black relative">
      {/* Canvas Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0">
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-black"
            colors={[
              [255, 255, 255],
              [255, 255, 255],
            ]}
            dotSize={4}
            reverse={false}
          />
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,1)_0%,_transparent_100%)]" />
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-black to-transparent" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col flex-1 justify-center items-center">
        {/* Main content container */}
        <div className="w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-[2.5rem] font-bold leading-[1.1] text-white">
              {t("title")}
            </h1>
            <p className="text-[1.8rem] text-white/70 font-light">
              {t("subtitle")}
            </p>
          </motion.div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
