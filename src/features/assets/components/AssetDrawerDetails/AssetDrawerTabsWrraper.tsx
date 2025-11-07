import { cloneElement, useState } from "react";
import { Info, Bug, AlertTriangle, Cpu, Clock, Worm } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import AssetDrawerTechnologiesTab from "./AssetDrawerTechnologiesTab";
import { Asset } from "../../types/assets.types";
import AssetDrawerChangelogsTab from "./AssetDrawerChangelogsTab";
import AssetDrawerVulnerabilitiesTab from "./AssetDrawerVulnerabilitiesTab";
import AssetDrawerExposuresTab from "./AssetDrawerExposuresTab";
import AssetDrawerOverviewTab from "./AssetDrawerOverviewTab";
import AssetDrawerTabItems from "./AssetDrawerTabItems";
import AssetDrawerCrawlTab from "./AssetDrawerCrawlTab";

const AssetDrawerTabsWrapper = ({ asset }: { asset: Asset }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const { t } = useTranslation("assets");
  const tabItems = [
    {
      label: t("assetDetails.tabs.Overview"),
      icon: <Info className="w-6 h-6" />,
      key: "overview",
    },
    {
      label: t("assetDetails.tabs.crawl"),
      icon: <Worm className="w-6 h-6" />,
      key: "crawl",
    },
    {
      label: t("assetDetails.tabs.Technologies"),
      icon: <Cpu className="w-6 h-6" />,
      key: "technologies",
    },
    {
      label: t("assetDetails.tabs.Vulnerabilities"),
      icon: <Bug className="w-6 h-6" />,
      key: "vulnerabilities",
    },
    {
      label: t("assetDetails.tabs.Exposures"),
      icon: <AlertTriangle className="w-6 h-6" />,
      key: "exposures",
    },
    {
      label: t("assetDetails.tabs.Changelogs"),
      icon: <Clock className="w-6 h-6" />,
      key: "changelogs",
    },
  ].filter((item) =>
    asset.technologies.length === 0 ? item.key !== "technologies" : item
  );
  const tabComponents: Record<string, JSX.Element> = {
    overview: <AssetDrawerOverviewTab asset={asset} />,
    crawl: <AssetDrawerCrawlTab asset={asset} />,
    vulnerabilities: <AssetDrawerVulnerabilitiesTab />,
    exposures: <AssetDrawerExposuresTab />,
    technologies: (
      <AssetDrawerTechnologiesTab technologies={asset.technologies} />
    ),
    changelogs: <AssetDrawerChangelogsTab />,
  };
  return (
    <div>
      <div className="relative mt-8">
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-white/20 z-0" />
        <div className="flex relative z-10">
          {tabItems.map((item) => {
            const isActive = item.key === activeTab;
            const animatedIcon = cloneElement(item.icon, {
              className: `${
                item.icon.props.className
              } transition-all duration-500 ${isActive && "rotate-[360deg]"} `,
            });
            return (
              <AssetDrawerTabItems
                key={item.key}
                animatedIcon={animatedIcon}
                isActive={isActive}
                label={item.label}
                onClick={() => setActiveTab(item.key)}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        {" "}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="pt-2.5"
          >
            {tabComponents[activeTab]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AssetDrawerTabsWrapper;
