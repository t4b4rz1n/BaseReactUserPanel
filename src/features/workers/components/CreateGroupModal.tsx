import React, { useState, ChangeEvent, DragEvent } from "react";
import Modal from "../../../components/Modal";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import { useForm, SubmitHandler } from "react-hook-form";
import { useWorkerGroups } from "../hooks/useWorkerGroups";
import { CreateWorkerGroupData } from "../types/workers.types";
import { ImageUp, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const CreateGroupModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { t } = useTranslation("workers");
  const { register, handleSubmit, reset } = useForm<CreateWorkerGroupData>();
  const { createGroup, isCreating } = useWorkerGroups();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File | null) => {
    if (file && file.type.startsWith("image/")) {
      setImagePreview(URL.createObjectURL(file));
      setPhotoFile(file);
    }
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] || null);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0] || null);
  };

  const onSubmit: SubmitHandler<CreateWorkerGroupData> = (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    if (photoFile) formData.append("photo", photoFile);

    createGroup(formData, {
      onSuccess: () => {
        reset();
        setImagePreview(null);
        setPhotoFile(null);
        onClose();
      },
    });
  };

  const clearImage = () => {
    setImagePreview(null);
    setPhotoFile(null);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("createGroupModal.title")}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          {...register("name", { required: "Group name is required." })}
          label={t("createGroupModal.nameLabel")}
          placeholder={t("createGroupModal.namePlaceholder")}
        />
        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            {t("createGroupModal.photoLabel")}
          </label>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative mt-2 flex justify-center items-center rounded-xl border-2 border-dashed border-white/25
              w-full h-48 transition-all duration-300
              ${isDragging ? "border-primary scale-105 bg-primary/10" : ""}
              ${imagePreview ? "border-solid" : ""}
            `}
          >
            <AnimatePresence>
              {imagePreview ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative w-full h-full"
                >
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={clearImage}
                    className="btn btn-xs btn-circle absolute top-2 right-2 bg-black/50 hover:bg-black/70 border-none"
                  >
                    <X size={12} />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <ImageUp
                    className="mx-auto h-12 w-12 text-gray-500"
                    aria-hidden="true"
                  />
                  <div className="mt-4 flex text-sm leading-6 text-gray-400">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer rounded-md font-semibold text-primary hover:text-indigo-400"
                    >
                      <span>{t("createGroupModal.uploadOrDrop")}</span>
                      <input
                        id="file-upload"
                        type="file"
                        className="sr-only"
                        onChange={handleImageChange}
                        accept="image/*"
                      />
                    </label>
                  </div>
                  <p className="text-xs leading-5 text-gray-400">
                    {t("createGroupModal.fileTypes")}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            {t("createGroupModal.cancel")}
          </Button>
          <Button type="submit" isLoading={isCreating} className="flex-1">
            {t("createGroupModal.create")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateGroupModal;
