import { AlertTriangle, Trash2 } from "lucide-react";
import React from "react";
import Button from "../../../components/Button";
import Modal from "../../../components/Modal";
import { useTranslation, Trans } from "react-i18next";
import { motion } from "framer-motion";

interface DeleteTemplateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
  templateName: string;
}

const DeleteTemplateDialog: React.FC<DeleteTemplateDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  templateName,
}) => {
  const { t } = useTranslation("templates");

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("templates.deleteDialog.title")}
      className="max-w-lg"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-4 p-4 bg-red-900/20 border border-red-500/30 rounded-xl">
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
            className="p-2 bg-red-500/20 rounded-full mt-1 flex-shrink-0"
          >
            <AlertTriangle className="text-red-400" size={24} />
          </motion.div>
          <div>
            <h4 className="font-bold text-white text-base">
              {t("templates.deleteDialog.confirmation")}
            </h4>
            <p className="text-white/80 text-sm mt-1">
              <Trans
                t={t}
                i18nKey="templates.deleteDialog.message"
                values={{ templateName: templateName }}
                components={{
                  1: (
                    <strong className="text-white font-mono bg-white/10 px-1 py-0.5 rounded" />
                  ),
                }}
              />
            </p>
            <p className="text-red-400 text-sm mt-2 font-medium">
              {t("templates.deleteDialog.warning")}
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
            disabled={isLoading}
          >
            {t("templates.deleteDialog.cancel")}
          </Button>
          <Button
            onClick={onConfirm}
            isLoading={isLoading}
            variant="danger"
            className="flex-1"
            icon={<Trash2 size={16} />}
          >
            {t("templates.deleteDialog.delete")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteTemplateDialog;
