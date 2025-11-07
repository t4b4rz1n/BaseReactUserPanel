import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ScanLine, FileText, Download, Scan } from "lucide-react";
import { useAssetsStore } from "../store/assets.store";
import Button from "../../../components/Button";
import { Asset } from "../types/assets.types";
import { useAlert } from "../../../components/CustomizedSnackbar";
import BulkScanDialog from "./BulkScanDialog";

interface AssetBulkToolbarProps {
  selectedAssets: Asset[];
}

const AssetBulkToolbar: React.FC<AssetBulkToolbarProps> = ({
  selectedAssets,
}) => {
  const { t } = useTranslation("assets");
  const { selectedAssetIds } = useAssetsStore();
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const [isExportingCSV, setIsExportingCSV] = useState(false);
  const [isExportingJSON, setIsExportingJSON] = useState(false);
  const [isScanModalOpen, setScanModalOpen] = useState(false);

  if (selectedAssetIds.size === 0) return null;

  const handleBulkExport = async (format: "csv" | "json") => {
    const setLoading =
      format === "csv" ? setIsExportingCSV : setIsExportingJSON;
    setLoading(true);

    try {
      setSnackbar({
        open: true,
        message: `Starting bulk export of ${selectedAssets.length} asset${
          selectedAssets.length > 1 ? "s" : ""
        } in ${format.toUpperCase()} format...`,
        severity: "info",
      });

      const fileName = `bulk-export-${selectedAssets.length}-assets-${
        new Date().toISOString().split("T")[0]
      }`;

      if (format === "json") {
        const jsonData = {
          export_info: {
            exported_at: new Date().toISOString(),
            total_assets: selectedAssets.length,
            asset_ids: selectedAssets.map((a) => a.id),
          },
          assets: selectedAssets,
        };

        const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${fileName}.json`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        if (selectedAssets.length === 0) {
          setSnackbar({
            open: true,
            message: "No assets selected to export.",
            severity: "warning",
          });
          return;
        }

        const csvColumns = [
          { key: "id", header: t("common.id") },
          { key: "host", header: t("sorting.host") },
          { key: "port", header: t("sorting.port") },
          { key: "ip", header: t("sorting.ipAddress") },
          { key: "status", header: t("sorting.statusCode") },
          { key: "title", header: t("sorting.title") },
          { key: "cname", header: t("sorting.cname") },
          { key: "content_length", header: t("sorting.contentLength") },
          { key: "is_root", header: t("common.isRoot") },
          { key: "scanned_count", header: t("sorting.scannedCount") },
          { key: "updated_at", header: t("common.updatedAt") },
          { key: "created_at", header: t("common.createdAt") },
          { key: "technologies", header: t("assetList.technologies") },
        ];

        const formatCSVValue = (value: any): string => {
          if (value === null || value === undefined) return "";

          if (Array.isArray(value)) {
            return value
              .map((item) => {
                if (typeof item === "object" && item.platform?.name) {
                  return `${item.platform.name}${
                    item.version ? ` (${item.version})` : ""
                  }`;
                }
                return String(item);
              })
              .join("; ");
          }

          if (typeof value === "object") {
            if (value.name) return String(value.name);
            if (value.host) return String(value.host);
            return "[Object]";
          }

          if (typeof value === "boolean") {
            return value ? t("common.yes") : t("common.no");
          }

          const stringValue = String(value);
          const needsQuotes =
            stringValue.includes(",") ||
            stringValue.includes("\n") ||
            stringValue.includes("\r") ||
            stringValue.includes('"');

          if (needsQuotes) {
            return `"${stringValue.replace(/"/g, '""')}"`;
          }

          return stringValue;
        };

        const headers = csvColumns.map((col) => col.header);
        const csvRows = selectedAssets.map((asset: any) =>
          csvColumns.map((col) => formatCSVValue(asset[col.key])).join(",")
        );

        const csvContent = [headers.join(","), ...csvRows].join("\n");

        const BOM = "\uFEFF";
        const blob = new Blob([BOM + csvContent], {
          type: "text/csv;charset=utf-8",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${fileName}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      }

      setSnackbar({
        open: true,
        message: `Successfully exported ${selectedAssets.length} asset${
          selectedAssets.length > 1 ? "s" : ""
        } in ${format.toUpperCase()} format!`,
        severity: "success",
      });
    } catch (error) {
      console.error("Bulk export failed:", error);
      setSnackbar({
        open: true,
        message: `Failed to export assets. Please try again.`,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="sticky top-28 z-30 w-full my-6"
      >
        <div className="flex items-center justify-between rounded-2xl border border-primary/20 bg-black/50 p-3 shadow-2xl shadow-primary/10 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <ScanLine size={24} className="text-primary" />
            </div>
            <div>
              <p className="font-bold text-white">
                {t("toolbar.selected", { count: selectedAssetIds.size })}
              </p>
              <p className="text-xs text-white/60">
                {t("toolbar.description")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleBulkExport("csv")}
                isLoading={isExportingCSV}
                disabled={isExportingCSV || isExportingJSON}
                icon={<FileText size={14} />}
                className="!text-white/80 hover:!text-white disabled:!text-white/50"
              >
                {t("export.csv")}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleBulkExport("json")}
                isLoading={isExportingJSON}
                disabled={isExportingCSV || isExportingJSON}
                icon={<Download size={14} />}
                className="!text-white/80 hover:!text-white disabled:!text-white/50"
              >
                {t("export.json")}
              </Button>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <Button
              variant="primary"
              size="md"
              onClick={() => setScanModalOpen(true)}
              icon={<Scan size={16} />}
              className="!bg-primary/90 text-white hover:!bg-primary/100"
            >
              {t("toolbar.scan")}
            </Button>
          </div>
        </div>
      </motion.div>

      <BulkScanDialog
        isOpen={isScanModalOpen}
        onClose={() => setScanModalOpen(false)}
        selectedAssets={selectedAssets}
        scanType="assets"
        onClearSelection={() => {
          const { clearAssetSelection } = useAssetsStore.getState();
          clearAssetSelection();
        }}
      />
    </>
  );
};

export default AssetBulkToolbar;
