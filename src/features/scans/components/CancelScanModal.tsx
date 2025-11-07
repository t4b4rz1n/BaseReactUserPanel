import React from "react";
import Button from "../../../components/Button";
import Modal from "../../../components/Modal";
import { Scan } from "../types/scans.types";
import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";

interface CancelScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  scan: Scan | null;
  isCanceling: boolean;
}

const CancelScanModal: React.FC<CancelScanModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  scan,
  isCanceling,
}) => {
  const { t } = useTranslation("scans");

  if (!scan) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("scans.cancelModal.title")}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
          <AlertTriangle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
          <p className="text-white/80 text-sm">
            {t("scans.cancelModal.message", { scanName: scan.name })}
          </p>
        </div>
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            {t("scans.cancelModal.backButton")}
          </Button>
          <Button
            onClick={onConfirm}
            isLoading={isCanceling}
            variant="danger"
            className="flex-1"
          >
            {t("scans.cancelModal.cancelButton")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CancelScanModal;
