import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import Modal from "../../../components/Modal";
import { Asset } from "../types/assets.types";
import { AlertTriangle } from "lucide-react";

interface DeleteAssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  asset: Asset | null;
  isDeleting: boolean;
}

const DeleteAssetModal: React.FC<DeleteAssetModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  asset,
  isDeleting,
}) => {
  const { t } = useTranslation("assets");

  if (!asset) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("deleteAssetModal.title")}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
          <AlertTriangle className="h-6 w-6 text-red-400 flex-shrink-0" />
          <p className="text-white/80 text-sm">
            {t("deleteAssetModal.message", { assetHost: asset.host })}
          </p>
        </div>
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
            disabled={isDeleting}
          >
            {t("deleteAssetModal.cancelButton")}
          </Button>
          <Button
            onClick={onConfirm}
            isLoading={isDeleting}
            variant="danger"
            className="flex-1"
          >
            {t("deleteAssetModal.deleteButton")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteAssetModal;
