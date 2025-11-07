import { Send } from "lucide-react";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SubmitHandler, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import { useSendFeedback } from "../hooks/useFeedback";
import { FeedbackFormData } from "../types/layout.types";

const FeedbackDialog: React.FC = () => {
  const { t } = useTranslation("layout");
  const [isOpen, setIsOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // This effect ensures that the code runs only on the client-side,
  // where `document.body` is available.
  useEffect(() => {
    setIsClient(true);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FeedbackFormData>();

  const { mutate: sendFeedback, isPending } = useSendFeedback(() => {
    setIsOpen(false);
    reset();
  });

  const onSubmit: SubmitHandler<FeedbackFormData> = (data) => {
    sendFeedback(data);
  };

  const modalContent = (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title={t("FeedbackDialog.modalTitle")}
      className="max-w-lg"
    >
      <p className="text-sm text-white/60 mb-6 -mt-2">
        {t("FeedbackDialog.modalSubtitle")}
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label={t("FeedbackDialog.subjectLabel")}
          placeholder={t("FeedbackDialog.subjectPlaceholder")}
          error={errors.title?.message}
          {...register("title", {
            required: t("FeedbackDialog.subjectRequired"),
          })}
        />
        <Input
          as="textarea"
          rows={4}
          label={t("FeedbackDialog.detailsLabel")}
          placeholder={t("FeedbackDialog.detailsPlaceholder")}
          error={errors.description?.message}
          {...register("description", {
            required: t("FeedbackDialog.detailsRequired"),
          })}
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setIsOpen(false)}
          >
            {t("FeedbackDialog.cancelButton")}
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isPending}
            icon={<Send size={16} />}
          >
            {isPending
              ? t("FeedbackDialog.submittingButton")
              : t("FeedbackDialog.submitButton")}
          </Button>
        </div>
      </form>
    </Modal>
  );

  return (
    <>
      <Button
        variant="ghost"
        className="bg-white/5 border border-white/10 !text-white/80 "
        onClick={() => setIsOpen(true)}
        icon={<Send className="w-4 h-4" />}
      >
        {t("FeedbackDialog.buttonText")}
      </Button>

      {isClient && createPortal(modalContent, document.body)}
    </>
  );
};

export default FeedbackDialog;
