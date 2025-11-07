import React from "react";
import { motion } from "framer-motion";
import { Bot, Database, Target, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const QuickActions: React.FC = () => {
  const { t } = useTranslation("home");
  const actionsData = t("home.quickActions.actions", {
    returnObjects: true,
  }) as any[];

  const actions = [
    { icon: <Target size={28} />, color: "text-red-400", ...actionsData[0] },
    { icon: <Database size={28} />, color: "text-teal-400", ...actionsData[1] },
    { icon: <Bot size={28} />, color: "text-blue-400", ...actionsData[2] },
    { icon: <Users size={28} />, color: "text-purple-400", ...actionsData[3] },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-24">
      <div className="text-center mb-16">
        <motion.h2
          className="text-4xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t("home.quickActions.title")}
        </motion.h2>
        <motion.p
          className="text-white/60 mt-4 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("home.quickActions.subtitle")}
        </motion.p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {actions.map((action) => (
          <motion.div key={action.title} variants={itemVariants}>
            <Link to={action.link}>
              <div
                className="group relative h-full p-6 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl overflow-hidden
                           transition-all duration-300 hover:border-white/20 hover:translate-y-1 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div
                  className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(128,90,213,0.1)_0%,_transparent_50%)] 
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                ></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-4 p-3 bg-black/30 border border-white/10 rounded-lg self-start">
                    <div className={action.color}>{action.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white/90 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-sm text-white/60 flex-grow mb-4">
                    {action.description}
                  </p>
                  <div className="mt-auto flex items-center justify-end text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>{t("home.quickActions.execute")}</span>
                    <ArrowRight className="w-4 h-4 rtl:mr-1 ltr:ml-1 transition-transform duration-300 group-hover:ltr:translate-x-1 group-hover:rtl:-translate-x-1 rtl:rotate-180" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default QuickActions;
