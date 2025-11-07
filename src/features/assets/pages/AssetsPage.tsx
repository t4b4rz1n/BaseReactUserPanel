import React from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { Database } from "lucide-react";
import { AssetTabs } from "../components/AssetTabs";

const AssetsPage: React.FC = () => {
  const { t } = useTranslation("assets");

  return (
    <div className="relative min-h-screen text-white pt-12 pb-10 overflow-x-hidden">
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-6">
          <div>
            <h1 className="text-4xl font-bold flex items-center gap-3 font-mono tracking-wider text-shadow-primary">
              <Database className="text-primary" /> {t("title")}
            </h1>
            <p className="text-white/60 mt-2 max-w-2xl">{t("subtitle")}</p>
          </div>
          <AssetTabs />
        </div>
        <div className="mt-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AssetsPage;
