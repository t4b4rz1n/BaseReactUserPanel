import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import Pagination from "../../../components/Pagination";
import { useScans } from "../hooks/useScans";
import { Scan } from "../types/scans.types";
import ScanListItem from "./ScanListItem";
import ScanSkeleton from "./ScanSkeleton";
import { useTranslation } from "react-i18next";

interface ScanListProps {
  onEdit: (scan: Scan) => void;
  onDelete: (scan: Scan) => void;
  onCancel: (scan: Scan) => void;
}

const ScanList: React.FC<ScanListProps> = ({ onEdit, onDelete, onCancel }) => {
  const { scans, isLoading, pagination, setPage, setPageSize } = useScans();
  const { t } = useTranslation("scans");

  if (isLoading) {
    return <ScanSkeleton count={5} />;
  }
  return (
    <div className="mt-4 space-y-4">
      <AnimatePresence>
        {scans.length > 0 ? (
          scans.map((scan) => (
            <ScanListItem
              key={scan.id}
              scan={scan}
              onEdit={() => onEdit(scan)}
              onDelete={() => onDelete(scan)}
              onCancel={() => onCancel(scan)}
            />
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-white/60"
          >
            <p>{t("scans.noScansFound")}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Pagination
        currentPage={pagination.page}
        totalPage={pagination.total}
        pageSize={pagination.pageSize}
        onPageSizeChange={(newPageSize) => {
          (setPageSize(newPageSize), setPage(1));
        }}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </div>
  );
};

export default ScanList;
