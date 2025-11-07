import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/Modal";
import Button from "../../../components/Button";
import { WorkerGroup } from "../types/workers.types";
import { useWorkerGroups } from "../hooks/useWorkerGroups";

interface DeleteGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  group: WorkerGroup | null;
}

const DeleteGroupModal: React.FC<DeleteGroupModalProps> = ({
  isOpen,
  onClose,
  group,
}) => {
  const { t } = useTranslation("workers");
  const { deleteGroup, isDeleting } = useWorkerGroups();

  const handleDelete = () => {
    if (group) {
      deleteGroup(String(group.id), {
        onSuccess: onClose,
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("deleteGroupModal.title")}
    >
      <p className="text-white/80">
        {t("deleteGroupModal.confirmMessage", { name: group?.name })}
      </p>
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="flex-1"
        >
          {t("dialogs.cancel")}
        </Button>
        <Button
          onClick={handleDelete}
          isLoading={isDeleting}
          variant="danger"
          className="flex-1"
        >
          {t("deleteGroupModal.delete")}
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteGroupModal;
