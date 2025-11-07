import React from "react";
import Modal from "../../../components/Modal";
import Button from "../../../components/Button";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { useWorkers } from "../hooks/useWorkers";
import { useWorkerGroups } from "../hooks/useWorkerGroups";
import { Worker } from "../types/workers.types";
import Select from "../../../components/Select";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

interface TransferWorkerModalProps {
  isOpen: boolean;
  onClose: () => void;
  worker: Worker | null;
}

interface IFormInput {
  new_group_id: string;
}

const TransferWorkerModal: React.FC<TransferWorkerModalProps> = ({
  isOpen,
  onClose,
  worker,
}) => {
  const { t } = useTranslation("workers");
  const { workerId: groupId } = useParams<{ workerId: string }>();
  const { transferWorker, isTransferring } = useWorkers(groupId!);
  const { groups, isLoading: isLoadingGroups } = useWorkerGroups();

  const { handleSubmit, control } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    if (worker && data.new_group_id) {
      transferWorker(
        {
          worker_id: worker.id,
          new_group_id: Number(data.new_group_id),
        },
        {
          onSuccess: onClose,
        }
      );
    }
  };

  const groupOptions = isLoadingGroups
    ? [
        {
          value: "",
          label: t("transferWorkerModal.loadingGroups"),
          disabled: true,
        },
      ]
    : groups
        .filter((g) => g.id.toString() !== groupId)
        .map((g) => ({
          value: String(g.id),
          label: g.name,
        }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("transferWorkerModal.title", { name: worker?.name })}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="new_group_id"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select
              {...field}
              label={t("transferWorkerModal.selectGroup")}
              options={groupOptions}
              placeholder={t("transferWorkerModal.placeholder")}
            />
          )}
        />
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            {t("createGroupModal.cancel")}
          </Button>
          <Button type="submit" isLoading={isTransferring} className="flex-1">
            {t("transferWorkerModal.transfer")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TransferWorkerModal;
