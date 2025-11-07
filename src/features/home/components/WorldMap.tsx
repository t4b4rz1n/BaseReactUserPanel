import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
} from "react-simple-maps";
import { motion } from "framer-motion";
import { useWorkerMapData } from "../hooks/useWorkerMapData";
import ReactCountryFlag from "react-country-flag";
import { useTranslation } from "react-i18next";
import { Globe, MapPin } from "lucide-react";

const geoUrl = "/maps/world-110m.json";

// Simple mapping of country codes to country names
const countryMapping: Record<string, string> = {
  IR: "Iran",
  US: "United States of America",
  GB: "United Kingdom",
  DE: "Germany",
  FR: "France",
  CN: "China",
  RU: "Russia",
  IN: "India",
  BR: "Brazil",
  CA: "Canada",
  AU: "Australia",
  JP: "Japan",
  IT: "Italy",
  ES: "Spain",
  MX: "Mexico",
  TR: "Turkey",
  SA: "Saudi Arabia",
  EG: "Egypt",
  ZA: "South Africa",
  NG: "Nigeria",
  PK: "Pakistan",
  ID: "Indonesia",
  AR: "Argentina",
  TH: "Thailand",
  VN: "Vietnam",
  PL: "Poland",
  MY: "Malaysia",
  UA: "Ukraine",
  KE: "Kenya",
  GH: "Ghana",
};

const WorldMap: React.FC = () => {
  const { t } = useTranslation("home");
  const { data: workerData, isLoading } = useWorkerMapData();
  const [tooltipContent, setTooltipContent] = useState("");
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md"
      >
        <div className="flex flex-col items-center justify-center h-96">
          <div className="relative mb-6">
            <div className="w-16 h-16 border-4 border-blue-500/30 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-t-blue-400 border-r-purple-400 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            <Globe className="absolute inset-4 w-8 h-8 text-blue-400 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2 animate-pulse">
            {t("home.worldMap.title")}
          </h3>
          <p className="text-white/60 animate-pulse">
            {t("home.worldMap.loading")}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="overflow-hidden"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <motion.h2
          className="text-4xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t("home.worldMap.title")}
        </motion.h2>
        <motion.p
          className="text-white/60 mt-4 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("home.worldMap.description")}
        </motion.p>
      </div>

      {/* Main Content - Row Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="xl:col-span-3 relative"
        >
          <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6">
            <div className="relative z-10 h-[500px] w-full">
              <ComposableMap
                projection="geoMercator"
                projectionConfig={{
                  scale: 130,
                  center: [0, 20],
                }}
                width={800}
                height={500}
                style={{ width: "100%", height: "100%" }}
              >
                <Sphere
                  id="sphere"
                  stroke="#334155"
                  strokeWidth={0.3}
                  fill="rgba(15, 23, 42, 0.8)"
                />
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const countryName = geo.properties.name;

                      // Check if this country has workers
                      const countryWorkerData = Object.entries(workerData).find(
                        ([code]) => {
                          const mappedName = countryMapping[code];
                          return mappedName === countryName;
                        }
                      );

                      const hasWorkers = !!countryWorkerData;
                      const isHovered = hoveredCountry === countryName;

                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={
                            hasWorkers
                              ? isHovered
                                ? "#8B5CF6"
                                : "#6366F1"
                              : "#1A202C"
                          }
                          stroke={hasWorkers ? "#6366F1" : "#334155"}
                          strokeWidth={hasWorkers ? 0.8 : 0.3}
                          onMouseEnter={() => {
                            setHoveredCountry(countryName);
                            if (hasWorkers && countryWorkerData) {
                              const [, data] = countryWorkerData;
                              setTooltipContent(
                                t("home.worldMap.tooltipWithCountry", {
                                  countryName: countryName,
                                  count: data.count,
                                })
                              );
                            } else {
                              setTooltipContent(`${countryName}: No workers`);
                            }
                          }}
                          onMouseLeave={() => {
                            setHoveredCountry(null);
                            setTooltipContent("");
                          }}
                          style={{
                            default: {
                              outline: "none",
                              transition: "all 0.3s ease-in-out",
                            },
                            hover: {
                              outline: "none",
                              filter: "brightness(1.2)",
                            },
                            pressed: {
                              outline: "none",
                            },
                          }}
                          className="cursor-pointer"
                        />
                      );
                    })
                  }
                </Geographies>
              </ComposableMap>

              {/* Tooltip */}
              {tooltipContent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute top-4 left-4 bg-black/80 text-white px-3 py-1 rounded-md text-sm pointer-events-none shadow-lg z-30"
                >
                  {tooltipContent}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Workers List Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="xl:col-span-1"
        >
          <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-black/30 border border-white/10 rounded-lg">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {t("home.worldMap.deployedCountries")}
              </h3>
            </div>

            {Object.keys(workerData).length > 0 ? (
              <div className="space-y-3 max-h-80 overflow-y-auto p-2">
                {Object.entries(workerData)
                  .sort(([, a], [, b]) => b.count - a.count)
                  .map(([code, data], index) => (
                    <motion.div
                      key={code}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center justify-between p-3 bg-white/5 rounded-lg transition-colors duration-300 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <ReactCountryFlag
                          countryCode={code}
                          svg
                          style={{
                            width: "2em",
                            height: "2em",
                            borderRadius: "4px",
                          }}
                          title={data.name}
                        />
                        <div>
                          <div className="font-bold text-white text-sm group-hover:text-primary transition-colors">
                            {code}
                          </div>
                          <div className="text-white/70 text-xs">
                            {t("home.worldMap.tooltip", { count: data.count })}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-white/30 text-4xl mb-4">🌍</div>
                <div className="text-white/50">{t("home.worldMap.noData")}</div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-6 flex items-center justify-center gap-6 p-4 bg-white/5 rounded-xl border border-white/10"
      >
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary rounded border border-white/20"></div>
          <span className="text-sm text-white/70">Countries with Workers</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-600 rounded border border-white/20"></div>
          <span className="text-sm text-white/70">No Workers</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WorldMap;
