import { UserPlus } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Button from "../../../../../components/Button";
import Input from "../../../../../components/Input";
import Modal from "../../../../../components/Modal";

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string }) => void;
  isLoading: boolean;
}

const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}) => {
  const { t } = useTranslation("settings");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{ name: string }>();

  const handleClose = () => {
    onClose();
    reset();
  };

  const handleFormSubmit = (data: { name: string }) => {
    onSubmit(data);
    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("settings.teams.create")}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <Input
          {...register("name", {
            required: t("settings.teams.validation.nameRequired"),
            minLength: {
              value: 2,
              message: t("settings.teams.validation.nameMinLength"),
            },
          })}
          label={t("settings.teams.teamName")}
          placeholder={t("settings.teams.enterTeamName")}
          error={errors.name?.message}
          icon={<UserPlus size={16} />}
        />

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            className="flex-1"
          >
            {t("settings.common.cancel")}
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isLoading}
            className="flex-1"
          >
            {t("settings.teams.create")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateTeamModal;
