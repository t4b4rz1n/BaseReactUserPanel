import { useTranslation } from "react-i18next";
import AssetOverviewCards from "../components/AssetsOverview/AssetOverviewCards";
import AssetOverviewChartWrapper from "../components/AssetsOverview/AssetOverviewChartWrraper"; 
import { useOverview } from "../hooks/useOverview";
import {
  getMostUsedTechnologies,
  getTopRiskiestAssetsChartData,
  getVulnerabilitiesBySeverity,
} from "../utils/assetsOverview";
import { motion } from "framer-motion";
import AssetsOverviewLoading from "../components/AssetsOverview/AssetsOverviewLoading";

export const CHART_COLORS = {
  purple: "#605dff",
  cream: "#D2A679",
  cyan: "#00E5FF",
  lightBlue: "#0288D1",
  lightPurple: "#7986CB",
  orange: "#FF9800",
};

const AssetsOverviewPage: React.FC = () => {
  const { isLoading, overviewAssets } = useOverview();
  const { t } = useTranslation("assets");
  const overview = overviewAssets?.data;
  return (
    <div>
      {isLoading ? (
        <AssetsOverviewLoading />
      ) : (
        <motion.div
          transition={{ duration: 0.5, ease: "easeOut" }}
          initial={{ opacity: 0, scale: 0.975, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
        >
          <div className="mt-6">
            <AssetOverviewCards
              newly_discovered_assets={Number(
                overview?.newly_discovered_assets || 0
              )}
              secure_assets={Number(overview?.secure_assets || 0)}
              total_assets={Number(overview?.total_assets || 0)}
              vulnerable_assets={Number(overview?.vulnerable_assets || 0)}
            />
          </div>
          <motion.div
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            className="mt-10 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4.5"
          >
            <AssetOverviewChartWrapper
              defaultChart="pie"
              chartData={getVulnerabilitiesBySeverity(
                overview!.vulnerability_count_per_severity,
                t
              )}
              width="w-full lg:w-2/4"
              title={t("overview.vulnerabilitiesTitle")}
            />
            <AssetOverviewChartWrapper
              defaultChart="bar"
              width="w-full lg:w-2/4"
              title={t("overview.riskiestTitle")}
              chartData={getTopRiskiestAssetsChartData(
                overview!.most_vulnerable_assets
              )}
            />
          </motion.div>
          <motion.div
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            className="mt-6"
          >
            <AssetOverviewChartWrapper
              defaultChart="area"
              isShowList
              chartData={getMostUsedTechnologies(
                overview!.most_used_technologies
              )}
              width="w-full"
              title={t("overview.technologiesTitle")}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default AssetsOverviewPage;
