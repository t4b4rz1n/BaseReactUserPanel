import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/Modal";
import Button from "../../../components/Button";
import { AssetGroup } from "../types/assets.types";
import { AlertTriangle, Trash2 } from "lucide-react";

interface DeleteAssetGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  groups: AssetGroup[];
  isLoading: boolean;
}

const DeleteAssetGroupModal: React.FC<DeleteAssetGroupModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  groups,
  isLoading,
}) => {
  const { t } = useTranslation("assets");

  if (groups.length === 0) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="flex flex-col items-center text-center">
        <motion.div
          animate={{ rotate: [0, -15, 15, -15, 15, 0] }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <AlertTriangle className="w-20 h-20 text-red-500 mb-6" />
        </motion.div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {t("deleteAssetGroupModal.title")}
        </h2>
        <p className="text-white/70 mb-1">
          {groups.length > 1
            ? t("deleteAssetGroupModal.messageMultiple", {
                count: groups.length,
              })
            : t("deleteAssetGroupModal.messageSingle")}
        </p>
        <div className="max-h-32 w-full overflow-y-auto my-2 space-y-1 bg-black/20 p-3 rounded-lg border border-white/10">
          {groups.map((group) => (
            <p key={group.id} className="text-primary font-mono text-sm">
              {group.name}
            </p>
          ))}
        </div>
        <p className="text-sm text-white/60 mt-4">
          {t("deleteAssetGroupModal.description")}
        </p>

        <div className="flex justify-center gap-4 mt-8 w-full">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
            disabled={isLoading}
          >
            {t("deleteAssetGroupModal.cancelButton")}
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            isLoading={isLoading}
            className="flex-1"
            icon={<Trash2 size={16} />}
          >
            {isLoading
              ? t("deleteAssetGroupModal.deleting")
              : t("deleteAssetGroupModal.confirmButton")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteAssetGroupModal;
