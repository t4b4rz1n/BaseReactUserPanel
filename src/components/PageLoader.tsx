import React from "react";
import { motion } from "framer-motion";

const PageLoader: React.FC = ({}) => {
  // مسیرهای لوگوی شما بدون تغییر باقی مانده است
  const paths = [
    "M31 2.12138C71.9569 1.12784 108.957 0.794503 146 1.12138C146.167 18.4579 146 35.7913 145.5 53.1214C139.833 58.1214 134.167 63.1214 128.5 68.1214C128.333 89.1293 127.833 110.129 127 131.121C113.063 139.908 99.3968 148.908 86 158.121C85.3333 158.121 84.6667 158.121 84 158.121C83.8334 126.119 84 94.1197 84.5 62.1214C94.0538 53.246 103.554 44.246 113 35.1214C85.6728 34.2882 58.3394 33.7882 31 33.6214C20.532 28.9638 10.1987 21.6305 0 16.6214C0 17.9547 0 15.2881 0 16.6214C10.2554 11.3262 20.5888 6.82615 31 2.12138Z",
    "M203.495 0.665115C203 1.5 202 2.5 202 2.5C202 2.5 201.341 3.38691 200.495 4.16512C184.262 19.1097 167.267 34.1112 151.5 49.5C151.5 49.5 151.5 48 151.495 47.6651C151.5 44.5 151.5 44 151.495 43.6651C151.495 29.3318 151.495 14.9984 151.495 0.665115C168.828 0.665115 186.162 0.665115 203.495 0.665115Z",
  ];

  const svgContainerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
      },
    },
  };

  const pathVariants = {
    hidden: { pathLength: 0, fillOpacity: 0 },
    visible: {
      pathLength: 1,
      fillOpacity: 1,
      transition: {
        pathLength: { duration: 0.8 },
        fillOpacity: { duration: 0.4, delay: 0.5 },
      },
    },
  };

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* حلقه‌های راداری تقویت‌شده و پررنگ‌تر */}
      <motion.div
        className="absolute w-[400px] h-[400px] border-2 border-primary/20 rounded-full"
        animate={{ scale: [1, 1.3, 1], opacity: [0, 0.7, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] border-2 border-primary/20 rounded-full"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[800px] h-[800px] border border-primary/15 rounded-full"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0, 0.5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* انیمیشن لوگو که حالا کاملا وسط‌چین شده */}
        <motion.div
          className="relative w-48 h-48 flex items-center justify-center"
          variants={svgContainerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.svg
            width="204"
            height="158"
            viewBox="0 0 204 158"
            // style که باعث عدم مرکزیت دقیق می‌شد حذف گردید
          >
            <defs>
              <linearGradient
                id="purple-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <filter
                id="neon-glow"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur
                  in="SourceGraphic"
                  stdDeviation="3"
                  result="blur"
                />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g filter="url(#neon-glow)">
              {paths.map((path, index) => (
                <motion.path
                  key={index}
                  d={path}
                  fill="url(#purple-gradient)"
                  stroke="url(#purple-gradient)"
                  strokeWidth="2"
                  variants={pathVariants}
                />
              ))}
            </g>
          </motion.svg>
        </motion.div>
      </div>
    </div>
  );
};

export default PageLoader;
