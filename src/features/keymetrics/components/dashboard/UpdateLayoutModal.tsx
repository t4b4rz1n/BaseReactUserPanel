import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../../components/Modal";
import Button from "../../../../components/Button";
import { Check, AlertTriangle } from "lucide-react";

interface UpdateLayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  layoutName: string;
  disabled?: boolean; // Optional: To disable confirm button
}

export const UpdateLayoutModal: React.FC<UpdateLayoutModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  layoutName,
  disabled = false,
}) => {
  const { t } = useTranslation("keymetrics");

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("modals.updateLayout.title")}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
          <AlertTriangle
            size={36}
            className="flex-shrink-0 mt-0.5"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-sm font-medium">
              {t("modals.updateLayout.warningTitle")}
            </p>
            <p className="text-lg font-semibold font-mono text-yellow-100 mt-1">
              {layoutName}
            </p>
            <p className="text-xs mt-2 text-yellow-400/80">
              {t("modals.updateLayout.warningBody")}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
          <Button variant="secondary" onClick={onClose}>
            {t("modals.updateLayout.cancel")}
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            disabled={disabled}
            icon={<Check size={16} />}
          >
            {t("modals.updateLayout.update")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default UpdateLayoutModal;
