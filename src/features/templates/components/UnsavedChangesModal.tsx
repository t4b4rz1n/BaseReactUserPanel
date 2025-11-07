import { AlertTriangle, Save, Trash2, X } from "lucide-react";
import React from "react";
import Button from "../../../components/Button";
import Modal from "../../../components/Modal";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface UnsavedChangesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  onDiscard: () => void;
  canSave: boolean;
  isSaving: boolean;
}

const UnsavedChangesModal: React.FC<UnsavedChangesModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDiscard,
  canSave,
  isSaving,
}) => {
  const { t } = useTranslation("templates");

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("templates.unsavedChangesModal.title")}
      className="max-w-md"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-4 p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 15,
                delay: 0.1,
              },
            }}
            className="p-2 bg-yellow-500/20 rounded-full mt-1 flex-shrink-0"
          >
            <AlertTriangle className="text-yellow-400" size={24} />
          </motion.div>
          <div>
            <h4 className="font-bold text-white text-base">
              {t("templates.unsavedChangesModal.header")}
            </h4>
            <p className="text-white/80 text-sm mt-1">
              {t("templates.unsavedChangesModal.message")}
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
            disabled={isSaving}
          >
            <X size={16} />
            {t("templates.unsavedChangesModal.cancel")}
          </Button>
          <Button
            onClick={onDiscard}
            variant="danger"
            className="flex-1"
            disabled={isSaving}
            icon={<Trash2 size={16} />}
          >
            {t("templates.unsavedChangesModal.discard")}
          </Button>
          <Button
            onClick={onSave}
            isLoading={isSaving}
            variant="primary"
            className="flex-1"
            disabled={!canSave || isSaving}
            icon={<Save size={16} />}
            info={
              !canSave
                ? t("templates.unsavedChangesModal.readOnlyInfo")
                : undefined
            }
          >
            {t("templates.unsavedChangesModal.save")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default UnsavedChangesModal;
