import React from "react";
import StatsDashboard from "../components/StatsDashboard";
import QuickActions from "../components/QuickActions";
import WorldMap from "../components/WorldMap";
import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import { useDeliveredUrlDetection } from "../../assets/hooks/useAutoAsset";

const HomePage: React.FC = () => {
  useDeliveredUrlDetection();

  return (
    <main className="relative z-10 pb-10 overflow-y-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <HeroSection />
      </motion.div>

      <div className="space-y-24 ">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <QuickActions />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <StatsDashboard />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <WorldMap />
        </motion.div>
      </div>
    </main>
  );
};

export default HomePage;
