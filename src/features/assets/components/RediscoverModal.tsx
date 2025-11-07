import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/Modal";
import Button from "../../../components/Button";
import { AssetGroup } from "../types/assets.types";
import { RefreshCw } from "lucide-react";

interface RediscoverModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  group: AssetGroup | null;
  isLoading: boolean;
}

const RediscoverModal: React.FC<RediscoverModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  group,
  isLoading,
}) => {
  const { t } = useTranslation("assets");

  if (!group) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="flex flex-col items-center text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
        >
          <RefreshCw className="w-20 h-20 text-blue-500 mb-6" />
        </motion.div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {t("rediscoverModal.title")}
        </h2>
        <p className="text-white/70 mb-1">{t("rediscoverModal.message")}</p>
        <p className="text-primary font-mono bg-white/10 px-3 py-1 rounded-md mb-6">
          {group.name}
        </p>
        <p className="text-sm text-white/60">
          {t("rediscoverModal.description")}
        </p>

        <div className="flex justify-center gap-4 mt-8 w-full">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
            disabled={isLoading}
          >
            {t("rediscoverModal.cancelButton")}
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            isLoading={isLoading}
            className="flex-1"
            icon={<RefreshCw size={16} />}
          >
            {isLoading
              ? t("rediscoverModal.starting")
              : t("rediscoverModal.confirmButton")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default RediscoverModal;
