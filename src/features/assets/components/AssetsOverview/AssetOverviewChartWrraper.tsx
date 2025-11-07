import { useState } from "react";
import AssetOverviewChartsDropdown from "./AssetOverviewChartsDropdown";
import { AnimatePresence, motion } from "framer-motion";
import AssetOverviewPieChart from "./AssetOverviewPieChart";
import AssetOverviewAreaChart from "./AssetOverviewAreaChart";
import AssetOverviewBarChart from "./AssetOverviewBarChart";

interface AssetOverviewChartWrapperPropsType {
  title: string;
  width: string;
  chartData: { label: string; value: number }[];
  defaultChart: string;
  isShowList?: boolean;
}
const AssetOverviewChartWrapper = ({
  title,
  width,
  chartData,
  defaultChart,
  isShowList,
}: AssetOverviewChartWrapperPropsType) => {
  const [activeChart, setActiveChart] = useState<
    "pie" | "area" | "bar" | string
  >(defaultChart);

  const charts: Record<string, JSX.Element> = {
    pie: <AssetOverviewPieChart chartData={chartData} />,
    area: <AssetOverviewAreaChart chartData={chartData} />,
    bar: <AssetOverviewBarChart chartData={chartData} />,
  };

  return (
    <div
      className={`bg-white/5 border-2 border-white/5 hover:border-white/10 rounded-lg pt-5 px-5 ${width} h-[27rem]`}
    >
      <div className="flex items-center justify-between">
        <span className="text-white text-lg sm:text-xl font-semibold">
          {title}
        </span>
        <AssetOverviewChartsDropdown
          handleClick={(key) => setActiveChart(key)}
          activeChart={activeChart}
        />
      </div>
      <div className="mt-2.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChart}
            transition={{
              duration: 0.25,
              stiffness: 400,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="h-[20rem]"
            dir="ltr"
          >
            {isShowList && activeChart === "pie" ? (
              <>
                <div className="hidden lg:flex h-full w-full items-center justify-around">
                  {charts[activeChart]}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
                    className="w-2/4 mr-52 mb-8 bg-black/30 rounded-lg border border-white/10"
                  >
                    <ul className="py-3 px-4">
                      {chartData.map((data) => (
                        <li key={data.label} className="py-1">
                          <div className="flex items-center justify-start gap-2 font-mono">
                            <span className="text-white font-bold text-base">
                              {data.label}:
                            </span>
                            <span className="text-white/60 font-semibold text-sm">
                              {data.value}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                <div className="lg:hidden h-full">{charts[activeChart]}</div>
              </>
            ) : (
              <div className="h-full">{charts[activeChart]}</div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AssetOverviewChartWrapper;
