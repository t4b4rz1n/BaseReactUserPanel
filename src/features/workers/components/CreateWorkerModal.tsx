import { AnimatePresence, motion } from "framer-motion";
import { ClipboardCheck, Copy, KeyRound } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { SubmitHandler, useForm } from "react-hook-form";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import { useWorkers } from "../hooks/useWorkers";
import {
  CreateWorkerData,
  UpdateWorkerData,
  Worker,
} from "../types/workers.types";
import { useAuthStore } from "../../auth/store/auth.store";

interface WorkerFormData {
  name: string;
  ip_address: string;
}

interface CreateWorkerModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupId: string;
  editingWorker?: Worker | null;
}

const CreateWorkerModal: React.FC<CreateWorkerModalProps> = ({
  isOpen,
  onClose,
  groupId,
  editingWorker,
}) => {
  const { t } = useTranslation("workers");
  const { createWorker, updateWorker, isCreating, isUpdating } =
    useWorkers(groupId);
  const user = useAuthStore((state) => state.user);

  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const { register, handleSubmit, reset } = useForm<WorkerFormData>({
    defaultValues: {
      ip_address: editingWorker?.ip_address || "",
      name: editingWorker?.name || "",
    },
  });

  const handleClose = () => {
    reset({ name: "", ip_address: "" });
    setApiKey(null);
    setIsCopied(false);
    onClose();
  };

  const onSubmit: SubmitHandler<WorkerFormData> = (data) => {
    if (editingWorker) {
      const workerData: UpdateWorkerData = {
        ...data,
        worker_group_id: Number(groupId),
      };
      updateWorker(
        {
          workerId: String(editingWorker.id),
          data: workerData,
        },
        {
          onSuccess: handleClose,
        }
      );
    } else {
      const workerData: CreateWorkerData = {
        ...data,
        worker_group_id: Number(groupId),
        user_id: Number(user?.id),
      };
      createWorker(workerData, {
        onSuccess: (response) => {
          if (response?.data?.api_key) {
            setApiKey(response.data.api_key);
          }
        },
      });
    }
  };

  const copyToClipboard = () => {
    if (!apiKey) return;
    navigator.clipboard.writeText(apiKey);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t(
        editingWorker
          ? "createWorkerModal.editTitle"
          : "createWorkerModal.createTitle"
      )}
    >
      <AnimatePresence mode="wait">
        {!apiKey ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <Input
              {...register("name", {
                required: t("createWorkerModal.workerNameRequired"),
              })}
              label={t("createWorkerModal.nameLabel")}
              placeholder={t("createWorkerModal.namePlaceholder")}
            />
            <Input
              {...register("ip_address", {
                required: t("createWorkerModal.ipAddressRequired"),
              })}
              label={t("createWorkerModal.ipAddressLabel")}
              placeholder={t("createWorkerModal.ipAddressPlaceholder")}
            />
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={handleClose}
                className="flex-1"
              >
                {t("createGroupModal.cancel")}
              </Button>
              <Button
                type="submit"
                isLoading={isCreating || isUpdating}
                className="flex-1"
              >
                {editingWorker
                  ? t("createWorkerModal.saveChanges")
                  : t("createGroupModal.create")}
              </Button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="api-key"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 text-center"
          >
            <div className="text-center">
              <div className="inline-block p-3 bg-primary/10 rounded-full border-2 border-primary/30 shadow-[0_0_15px_hsl(var(--p)/0.2)]">
                <KeyRound className="text-primary" size={24} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                {t("createWorkerModal.apiKeyGenerated")}
              </h3>
              <p className="text-sm text-white/60 mt-1">
                {t("createWorkerModal.apiKeyWarning")}
              </p>
            </div>

            <div className="flex items-center font-mono p-2 pr-1 bg-black/50 border border-white/10 rounded-lg shadow-inner">
              <p className="flex-1 text-primary text-sm tracking-wider break-all text-left pl-3">
                {apiKey}
              </p>
              <button
                onClick={copyToClipboard}
                className="btn btn-ghost btn-sm btn-circle"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isCopied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                    >
                      <ClipboardCheck size={18} className="text-success" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                    >
                      <Copy size={18} className="text-white/50" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <Button onClick={handleClose} className="w-full" variant="primary">
              {t("createWorkerModal.done")}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
};

export default CreateWorkerModal;
