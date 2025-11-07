import React from "react";
import Button from "../../../components/Button";
import Modal from "../../../components/Modal";
import { Scan } from "../types/scans.types";
import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";

interface DeleteScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  scan: Scan | null;
  isDeleting: boolean;
}

const DeleteScanModal: React.FC<DeleteScanModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  scan,
  isDeleting,
}) => {
  const { t } = useTranslation("scans");

  if (!scan) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("scans.deleteModal.title")}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
          <AlertTriangle className="h-6 w-6 text-red-400 flex-shrink-0" />
          <p className="text-white/80 text-sm">
            {t("scans.deleteModal.message", { scanName: scan.name })}
          </p>
        </div>
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            isLoading={isDeleting}
            variant="danger"
            className="flex-1"
          >
            {t("scans.deleteModal.deleteButton")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteScanModal;
