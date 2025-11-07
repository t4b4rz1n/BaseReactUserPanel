import React, { useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { scansApi } from "../api/scans.api";
import { Eye, FileScan, ShieldCheck, XCircle } from "lucide-react";
import Button from "../../../components/Button";
import { useScans } from "../hooks/useScans";
import { TypeAnimation } from "react-type-animation";
import { useTranslation } from "react-i18next";

interface ScanStatus {
  status: string;
  tasks_done: number;
  total_task: number;
}

const ScanLoadingPage: React.FC = () => {
  const { t } = useTranslation("scans", { keyPrefix: "scans.loadingPage" });
  const { scanId } = useParams<{ scanId: string }>();
  const [searchParams] = useSearchParams();
  const historyId = searchParams.get("historyID");
  const navigate = useNavigate();

  const { cancelScan, isCanceling } = useScans();

  const { data: statusData } = useQuery<ScanStatus>({
    queryKey: ["scanStatus", scanId, historyId],
    queryFn: () => scansApi.getScanStatus(scanId!, historyId!),
    refetchInterval: 5000,
    enabled: !!scanId && !!historyId,
  });

  useEffect(() => {
    if (statusData?.status === "finished") {
      setTimeout(() => {
        navigate(`/scans/${scanId}`);
      }, 2000);
    } else if (statusData?.status === "failed") {
      setTimeout(() => {
        navigate("/scans");
      }, 2000);
    }
  }, [statusData, navigate, scanId]);

  const handleCancel = () => {
    if (!scanId || !historyId) return;
    cancelScan(
      { scanId, historyId },
      {
        onSuccess: () => navigate("/scans"),
      }
    );
  };

  const handleViewResults = () => {
    navigate(`/scans/${scanId}`);
  };

  const progress = statusData?.total_task
    ? (statusData.tasks_done / statusData.total_task) * 100
    : 0;

  const statusText = statusData?.status
    ? t(`statusTexts.${statusData.status}`)
    : t("statusTexts.initializing");

  return (
    <div className="relative min-h-[calc(100vh-160px)] w-full flex flex-col items-center justify-center text-center overflow-hidden">
      <motion.div
        className="absolute w-[600px] h-[600px] border-2 border-primary/10 rounded-full"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[800px] h-[800px] border border-primary/10 rounded-full"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0, 0.5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <FileScan className="w-24 h-24 text-primary" />
          </motion.div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          <TypeAnimation
            sequence={[
              t("executingScan"),
              2000,
              t("analyzingVulnerabilities"),
              2000,
              t("compilingResults"),
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </h1>
        <p className="text-lg text-white/70 mb-12">{t("pleaseWait")}</p>

        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-between items-center text-sm font-mono text-white/80 mb-2">
            <span>
              {t("statusLabel")}{" "}
              <span className="text-warning uppercase">{statusText}</span>
            </span>
            <span>
              [{statusData?.tasks_done || 0}/{statusData?.total_task || "N/A"}]
            </span>
          </div>
          <div className="w-full bg-black/50 border border-white/10 rounded-full h-4 p-1">
            <motion.div
              className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }} // افکت نرم‌تر
            />
          </div>
        </div>

        <AnimatePresence>
          {statusData?.status === "finished" ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12"
            >
              <div className="flex items-center justify-center gap-3 text-success text-lg font-semibold">
                <ShieldCheck size={24} />
                <p>{t("analysisComplete")}</p>
              </div>
            </motion.div>
          ) : statusData?.status === "failed" ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12"
            >
              <div className="flex items-center justify-center gap-3 text-error text-lg font-semibold">
                <XCircle size={24} />
                <p>{t("scanFailed")}</p>
              </div>
            </motion.div>
          ) : statusData?.status === "cancelled" ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12"
            >
              <div className="flex items-center justify-center gap-3 text-warning text-lg font-semibold">
                <XCircle size={24} />
                <p>{t("scanCancelled")}</p>
              </div>
            </motion.div>
          ) : (
            statusData?.status !== "initializing" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 1 } }}
                className="mt-12 flex justify-center gap-4"
              >
                <Button
                  variant="secondary"
                  className="mx-auto"
                  onClick={handleCancel}
                  isLoading={isCanceling}
                  icon={<XCircle size={18} />}
                >
                  {t("cancelScan")}
                </Button>{" "}
                <Button
                  variant="primary"
                  className="mx-auto"
                  onClick={handleViewResults}
                  icon={<Eye size={18} />}
                >
                  {t("viewResults")}
                </Button>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ScanLoadingPage;
