import { Plus, Search } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { ScansAdvancedFilter } from "../../shared/components/AdvancedFilter";
import { scansApi } from "../api/scans.api";
import { useScansStore } from "../store/scans.store";
import { useFilterState } from "../../../hooks/useFilterState";
import CancelScanModal from "../components/CancelScanModal";
import CreateScanModal from "../components/CreateScanModal";
import DeleteScanModal from "../components/DeleteScanModal";
import ScanList from "../components/ScanList";
import { ScanStatsCard } from "../components/ScanStatsCard";
import { useScans } from "../hooks/useScans";
import { Scan } from "../types/scans.types";
import { useTranslation } from "react-i18next";
import { useDebounce } from "../../../hooks/useDebounce";
import { useEffect, useState } from "react";

const ScansListPage: React.FC = () => {
  const { deleteScan, isDeleting, cancelScan, isCanceling } = useScans(
    () => setScanToDelete(null),
    () => setScanToCancel(null)
  );

  const {
    scanFilters,
    setScanFilters,
    setPage,
    searchTerm: storeSearchTerm,
    setSearchTerm: setStoreSearchTerm,
  } = useScansStore();

  const { setFilter, removeFilter, clearFilters } = useFilterState({
    filters: scanFilters,
    setFilters: setScanFilters,
    resetPage: () => setPage(1),
  });

  const { t } = useTranslation("scans");

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingScanId, setEditingScanId] = useState<number | null>(null);
  const [scanToDelete, setScanToDelete] = useState<Scan | null>(null);
  const [scanToCancel, setScanToCancel] = useState<Scan | null>(null);

  const [localSearchTerm, setLocalSearchTerm] = useState(storeSearchTerm);
  const debouncedSearchTerm = useDebounce(localSearchTerm, 500);

  useEffect(() => {
    setStoreSearchTerm(debouncedSearchTerm);
  }, [debouncedSearchTerm, setStoreSearchTerm]);

  const handleEdit = (scan: Scan) => {
    setEditingScanId(scan.id);
    setModalOpen(true);
  };

  const handleOpenCreate = () => {
    setEditingScanId(null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingScanId(null);
  };

  const handleDeleteConfirm = () => {
    if (scanToDelete) {
      deleteScan(scanToDelete.id.toString());
    }
  };

  const handleCancelConfirm = () => {
    if (scanToCancel && scanToCancel.history) {
      cancelScan({
        scanId: scanToCancel.id.toString(),
        historyId: scanToCancel.history.id.toString(),
      });
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-160px)] text-white pt-12 pb-28">
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4"
        >
          <div>
            <h1 className="text-4xl font-bold font-mono tracking-wider">
              {t("scans.title")}
            </h1>
            <p className="text-white/60 mt-1">{t("scans.subtitle")}</p>
          </div>
          <Button
            variant="primary"
            onClick={handleOpenCreate}
            icon={<Plus size={18} />}
          >
            {t("scans.newScan")}
          </Button>
        </motion.div>

        <ScanStatsCard />

        <div className="flex flex-col gap-4">
          <Input
            type="text"
            placeholder={t("scans.searchPlaceholder")}
            className="w-full"
            value={localSearchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
            icon={<Search />}
          />

          <ScansAdvancedFilter
            scanFilters={scanFilters}
            setScanFilter={setFilter}
            clearScanFilters={clearFilters}
            removeScanFilter={removeFilter}
            scansApi={scansApi}
          />
        </div>

        <ScanList
          onEdit={handleEdit}
          onDelete={setScanToDelete}
          onCancel={setScanToCancel}
        />
      </div>

      <CreateScanModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        scanId={editingScanId}
      />
      <DeleteScanModal
        isOpen={!!scanToDelete}
        onClose={() => setScanToDelete(null)}
        onConfirm={handleDeleteConfirm}
        scan={scanToDelete}
        isDeleting={isDeleting}
      />
      <CancelScanModal
        isOpen={!!scanToCancel}
        onClose={() => setScanToCancel(null)}
        onConfirm={handleCancelConfirm}
        scan={scanToCancel}
        isCanceling={isCanceling}
      />
    </div>
  );
};

export default ScansListPage;
