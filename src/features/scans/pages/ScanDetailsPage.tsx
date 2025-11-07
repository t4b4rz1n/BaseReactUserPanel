// src/features/scans/pages/ScanDetailsPage.tsx

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useScanDetails } from "../hooks/useScanDetails";
import { motion } from "framer-motion";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import { ScanCard } from "../components/ScanCard";
import { VulnerabilityCard } from "../components/VulnerabilityCard";
import { Vulnerability } from "../types/scans.types";
import HackerBackground from "../../workers/components/HackerBackground";
import VulnerabilityDetails from "../components/VulnerabilityDetails";
import { useTranslation } from "react-i18next";
import Pagination from "../../../components/Pagination";

const ScanDetailsPage: React.FC = () => {
  const { scanId } = useParams<{ scanId: string }>();
  const navigate = useNavigate();
  const {
    scan,
    vulnerabilities,
    isLoading,
    historyId,
    vulnerabilitiesPagination,
    setVulnerabilitiesPage,
  } = useScanDetails(scanId!);
  const [selectedVuln, setSelectedVuln] = useState<Vulnerability | null>(null);
  const { t } = useTranslation("scans");

  if (!scanId) {
    navigate("/scans");
    return null;
  }

  if (isLoading && !scan) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-160px)] pt-12 pb-10 bg">
        <span className="loading loading-dots loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-160px)] text-white pt-12 pb-10 overflow-x-hidden">
      <HackerBackground />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <button
            onClick={() => navigate("/scans")}
            className="btn btn-ghost btn-circle"
          >
            <ChevronLeft className="rtl:rotate-180" />
          </button>
          <h1 className="text-3xl font-bold font-mono tracking-wide">
            {scan?.name}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 space-y-6">
            {scan && <ScanCard scan={scan} />}
            <h2 className="text-xl font-bold text-white/80">
              {t("scans.vulnerabilitiesFound")}
            </h2>

            <div className="space-y-3 max-h-[50vh] overflow-y-auto custom-scrollbar p-2 -m-2">
              {!isLoading && vulnerabilities && vulnerabilities.length > 0 ? (
                vulnerabilities.map((vuln) => (
                  <VulnerabilityCard
                    key={vuln.vulnerability_id}
                    vulnerability={vuln}
                    onClick={() => setSelectedVuln(vuln)}
                    isSelected={
                      selectedVuln?.vulnerability_id === vuln.vulnerability_id
                    }
                  />
                ))
              ) : !isLoading ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center text-center text-white/40 p-8 bg-white/5 rounded-xl border border-dashed border-white/10"
                >
                  <ShieldCheck size={40} className="mb-4 text-success" />
                  <h4 className="font-bold text-white/80">
                    {t("scans.noVulnerabilitiesFound")}
                  </h4>
                  <p className="text-sm">
                    {t("scans.scanCompletedSuccessfully")}
                  </p>
                </motion.div>
              ) : (
                // Show skeletons while loading
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="skeleton h-16 w-full bg-white/10"
                    ></div>
                  ))}
                </div>
              )}
            </div>
            <Pagination
              currentPage={vulnerabilitiesPagination.page}
              totalPage={vulnerabilitiesPagination.total}
              pageSize={vulnerabilitiesPagination.pageSize}
              onPageChange={setVulnerabilitiesPage}
            />
          </div>

          <div className="lg:col-span-2">
            <VulnerabilityDetails
              scanId={scanId!}
              historyId={historyId}
              selectedVulnerability={selectedVuln}
            />
          </div>
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: hsl(var(--p)/0.4); border-radius: 4px; }
      `}</style>
    </div>
  );
};

export default ScanDetailsPage;
