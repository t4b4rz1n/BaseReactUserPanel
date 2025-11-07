import { Mail } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { InviteFieldsInterface } from "../types";
import Button from "../../../../../components/Button";
import Input from "../../../../../components/Input";
import Modal from "../../../../../components/Modal";

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: InviteFieldsInterface) => void;
  isLoading: boolean;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({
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
  } = useForm<InviteFieldsInterface>();

  const handleClose = () => {
    onClose();
    reset();
  };

  const handleFormSubmit = (data: InviteFieldsInterface) => {
    onSubmit(data);
    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("settings.teams.addMember")}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <Input
          {...register("username_or_email", {
            required: t("settings.teams.validation.emailRequired"),
          })}
          label={t("settings.teams.emailOrUsername")}
          placeholder={t("settings.teams.enterEmailOrUsername")}
          error={errors.username_or_email?.message}
          icon={<Mail size={16} />}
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
            {t("settings.teams.sendInvite")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
export default AddMemberModal;
