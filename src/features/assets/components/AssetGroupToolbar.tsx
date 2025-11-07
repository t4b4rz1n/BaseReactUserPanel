import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Trash, Scan, ScanLine, FileText, Download } from "lucide-react";
import { useAssetsStore } from "../store/assets.store";
import Button from "../../../components/Button";
import BulkScanDialog from "./BulkScanDialog";
import { AssetGroup, Asset } from "../types/assets.types";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { assetsApi } from "../api/assets.api";

interface AssetGroupToolbarProps {
  onBulkDelete: () => void;
  isDeleting: boolean;
  selectedGroups: AssetGroup[];
}

const AssetGroupToolbar: React.FC<AssetGroupToolbarProps> = ({
  onBulkDelete,
  isDeleting,
  selectedGroups,
}) => {
  const { t } = useTranslation("assets");
  const { selectedGroupIds } = useAssetsStore();
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const [isScanModalOpen, setScanModalOpen] = useState(false);
  const [isExportingCSV, setIsExportingCSV] = useState(false);
  const [isExportingJSON, setIsExportingJSON] = useState(false);

  if (selectedGroupIds.size === 0) return null;

  const selectedGroupNames = selectedGroups.map((g) => g.name);

  const handleBulkExport = async (format: "csv" | "json") => {
    const setLoading =
      format === "csv" ? setIsExportingCSV : setIsExportingJSON;
    setLoading(true);

    try {
      setSnackbar({
        open: true,
        message: `Starting bulk export of ${selectedGroups.length} asset group${
          selectedGroups.length > 1 ? "s" : ""
        } in ${format.toUpperCase()} format...`,
        severity: "info",
      });

      const allAssetsPromises = selectedGroups.map(async (group) => {
        try {
          const response = await assetsApi.getAssets(group.id.toString(), {
            page_size: 1000000,
          });

          return (
            response.data.results?.map((asset: Asset) => ({
              ...asset,
              group_name: group.name,
              group_id: group.id,
            })) || []
          );
        } catch (error) {
          console.error(
            `Failed to fetch assets for group ${group.name}:`,
            error
          );
          throw new Error(`Failed to fetch assets for group "${group.name}"`);
        }
      });

      const allAssetsArrays = await Promise.all(allAssetsPromises);
      const combinedAssets = allAssetsArrays.flat();

      const fileName = `bulk-export-${selectedGroups.length}-groups-${
        new Date().toISOString().split("T")[0]
      }`;

      if (format === "json") {
        const jsonData = {
          export_info: {
            exported_at: new Date().toISOString(),
            total_groups: selectedGroups.length,
            total_assets: combinedAssets.length,
            groups: selectedGroups.map((g) => ({ id: g.id, name: g.name })),
          },
          assets: combinedAssets,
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
        if (combinedAssets.length === 0) {
          setSnackbar({
            open: true,
            message: "No assets found in selected groups to export.",
            severity: "warning",
          });
          return;
        }

        const csvColumns = [
          { key: "id", header: t("common.id") },
          { key: "host", header: t("common.host") },
          { key: "port", header: t("assetTable.port") },
          { key: "ip", header: t("assetTable.ipAddress") },
          { key: "status", header: t("assetTable.status") },
          { key: "title", header: t("assetTable.title") },
          { key: "cname", header: t("assetTable.cname") },
          { key: "content_length", header: t("assetTable.contentLength") },
          { key: "is_root", header: t("common.isRoot") },
          { key: "scanned_count", header: t("common.scannedCount") },
          { key: "updated_at", header: t("common.updatedAt") },
          { key: "created_at", header: t("common.createdAt") },
          { key: "group_name", header: t("common.groupName") },
          { key: "group_id", header: t("common.groupId") },
          { key: "technologies", header: t("assetTable.technologies") },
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
            return value ? "Yes" : "No";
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
        const csvRows = combinedAssets.map((asset: any) =>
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
        message: `Successfully exported ${combinedAssets.length} assets from ${
          selectedGroups.length
        } group${
          selectedGroups.length > 1 ? "s" : ""
        } in ${format.toUpperCase()} format!`,
        severity: "success",
      });
    } catch (error) {
      console.error("Bulk export failed:", error);
      setSnackbar({
        open: true,
        message: `Failed to export asset groups. Please try again.`,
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
                {t("toolbar.selected", { count: selectedGroupIds.size })}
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
            <Button
              variant="danger"
              size="md"
              onClick={onBulkDelete}
              isLoading={isDeleting}
              icon={<Trash size={16} />}
            >
              {t("toolbar.delete")}
            </Button>
          </div>
        </div>
      </motion.div>
      <BulkScanDialog
        isOpen={isScanModalOpen}
        onClose={() => setScanModalOpen(false)}
        assetGroupIds={Array.from(selectedGroupIds)}
        assetGroupNames={selectedGroupNames}
        scanType="asset_groups"
        onClearSelection={() => {
          const { clearSelection } = useAssetsStore.getState();
          clearSelection();
        }}
      />
    </>
  );
};

export default AssetGroupToolbar;
