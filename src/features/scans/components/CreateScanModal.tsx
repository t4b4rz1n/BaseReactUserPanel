import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, File } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import { scansApi } from "../api/scans.api";
import { useManageScan } from "../hooks/useManageScan";
import { ScanFormData } from "../types/scans.types";
import AsyncHackerSelect, { Option } from "./AsyncSelect";
import ScanOptions from "./ScanOptions";
import ScanWorkerGroupForm from "./ScanWorkerGroupForm";

// Helper to concatenate CSS classes
function cn(...inputs: (string | undefined | null | boolean)[]) {
  return inputs.filter(Boolean).join(" ");
}

const fetchAssetGroups = async (
  search: string,
  page: number
): Promise<{ options: Option[]; hasMore: boolean }> => {
  const response = await scansApi.getAssetGroups(search, page, 10);
  const options = response.data.results.map((group) => ({
    value: group.id,
    label: group.name,
  }));
  return { options, hasMore: !!response.data.next_page };
};

const fetchTemplates = async (
  search: string,
  page: number
): Promise<{ options: Option[]; hasMore: boolean }> => {
  const response = await scansApi.getTemplates(search, page, 10);
  const options = response.data.results.map((template) => ({
    value: template.id,
    label: template.name,
  }));
  return { options, hasMore: !!response.data.next_page };
};

const fetchTemplateTags = async (
  search: string,
  page: number
): Promise<{ options: Option[]; hasMore: boolean }> => {
  const response = await scansApi.getTemplateTags(search, page, 10);
  const options = response.data.results.map((tag) => ({
    value: tag.id,
    label: tag.name,
  }));
  return { options, hasMore: !!response.data.next_page };
};

const defaultScanValues: ScanFormData = {
  name: "",
  asset_group: null,
  template_ids: [],
  template_tags: [],
  scan_frequency: "none",
  custom_start_time: "",
  custom_weekdays: "",
  worker_group: undefined,
};

const FormSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="skeleton h-12 w-full bg-white/10 rounded-xl"></div>
    <div className="skeleton h-12 w-full bg-white/10 rounded-xl"></div>
    <div className="grid grid-cols-2 gap-6">
      <div className="skeleton h-12 w-full bg-white/10 rounded-xl"></div>
      <div className="skeleton h-12 w-full bg-white/10 rounded-xl"></div>
    </div>
    <div className="skeleton h-24 w-full bg-white/10 rounded-xl"></div>
  </div>
);

interface CreateScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  scanId?: number | null;
  preselectedAssetGroup?: { value: number; label: string } | null;
}

const CreateScanModal: React.FC<CreateScanModalProps> = ({
  isOpen,
  onClose,
  scanId,
  preselectedAssetGroup,
}) => {
  const { t } = useTranslation("scans");
  const isEditMode = !!scanId;
  const [step, setStep] = useState(0);

  const { data: fetchedScanData, isLoading: isLoadingDetails } = useQuery({
    queryKey: ["scanDetails", scanId],
    queryFn: () => scansApi.getScanDetails(scanId!.toString()),
    enabled: isEditMode && isOpen,
    select: (res) => res.data,
    staleTime: 5 * 60 * 1000,
  });

  const { control, handleSubmit, reset, getValues, trigger, setValue } =
    useForm<ScanFormData>({ defaultValues: defaultScanValues });

  useEffect(() => {
    if (isOpen) {
      if (isEditMode && fetchedScanData) {
        reset({
          name: fetchedScanData.name,
          asset_group:
            fetchedScanData.asset_group &&
            fetchedScanData.asset_group.length > 0
              ? {
                  value: fetchedScanData.asset_group[0].id,
                  label: fetchedScanData.asset_group[0].name,
                }
              : null,
          template_ids: fetchedScanData.template_ids.map((t) => ({
            value: t.id,
            label: t.name,
          })),
          template_tags: fetchedScanData.template_tags.map((t) => ({
            value: t.id,
            label: t.name,
          })),
          scan_frequency: fetchedScanData.schedule?.scan_frequency || "none",
          custom_start_time: fetchedScanData.schedule?.custom_start_time || "",
          custom_weekdays: fetchedScanData.schedule?.custom_weekdays || "",
          worker_group: fetchedScanData.worker_group,
        });
      } else if (preselectedAssetGroup) {
        reset({
          ...defaultScanValues,
          asset_group: preselectedAssetGroup,
          name: `Scan for ${preselectedAssetGroup.label}`,
        });
      } else {
        reset(defaultScanValues);
      }
    }
  }, [isOpen, isEditMode, fetchedScanData, preselectedAssetGroup, reset]);

  const handleClose = () => {
    reset(defaultScanValues);
    setStep(0);
    onClose();
  };

  const { createScan, updateScan, isCreating, isUpdating } =
    useManageScan(handleClose);

  const handleNext = async () => {
    const isValid = await trigger(["name", "asset_group"]);
    if (isValid) {
      setStep(1);
    }
  };

  const handleBack = () => {
    setStep(0);
  };

  const onSubmit = (data: ScanFormData) => {
    if (isEditMode && scanId) {
      updateScan({
        id: scanId.toString(),
        scheduleId: fetchedScanData?.schedule?.id?.toString(),
        data,
      });
    } else {
      createScan(data);
    }
  };

  const isAssetGroupDisabled = !!preselectedAssetGroup || isEditMode;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        isEditMode
          ? t("scans.createModal.updateTitle")
          : t("scans.createModal.title")
      }
      className="max-w-2xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {isEditMode && isLoadingDetails ? (
          <FormSkeleton />
        ) : (
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <Controller
                  name="name"
                  control={control}
                  rules={{
                    required: t("scans.createModal.validation.nameRequired"),
                  }}
                  render={({ field, fieldState }) => (
                    <Input
                      {...field}
                      label={t("scans.createModal.nameLabel")}
                      placeholder={t("scans.createModal.namePlaceholder")}
                      error={fieldState.error?.message}
                      icon={<File size={16} />}
                    />
                  )}
                />

                <div
                  className={cn(
                    "transition-opacity",
                    isAssetGroupDisabled && "pointer-events-none opacity-60"
                  )}
                >
                  <Controller
                    name="asset_group"
                    control={control}
                    rules={{
                      required: t(
                        "scans.createModal.validation.assetGroupRequired"
                      ),
                    }}
                    render={({ field, fieldState }) => (
                      <AsyncHackerSelect
                        {...field}
                        label={t("scans.createModal.assetGroupLabel")}
                        fetchOptions={fetchAssetGroups}
                        error={fieldState.error?.message}
                        placeholder={t(
                          "scans.createModal.assetGroupPlaceholder"
                        )}
                        mode="single"
                      />
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Controller
                    name="template_ids"
                    control={control}
                    render={({ field }) => (
                      <AsyncHackerSelect
                        {...field}
                        label={t("scans.createModal.templatesLabel")}
                        fetchOptions={fetchTemplates}
                        placeholder={t(
                          "scans.createModal.templatesPlaceholder"
                        )}
                      />
                    )}
                  />
                  <Controller
                    name="template_tags"
                    control={control}
                    render={({ field }) => (
                      <AsyncHackerSelect
                        {...field}
                        label={t("scans.createModal.tagsLabel")}
                        fetchOptions={fetchTemplateTags}
                        placeholder={t("scans.createModal.tagsPlaceholder")}
                      />
                    )}
                  />
                </div>
                <ScanOptions control={control} />
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ScanWorkerGroupForm
                  setValue={setValue}
                  getValues={getValues}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}

        <div className="flex justify-between items-center pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isLoadingDetails}
          >
            {t("scans.createModal.abortButton")}
          </Button>
          <div className="flex gap-4">
            {step === 1 && (
              <Button
                type="button"
                variant="secondary"
                onClick={handleBack}
                icon={<ChevronLeft size={16} className="rtl:rotate-180" />}
                disabled={isLoadingDetails}
              >
                {t("scans.createModal.backButton")}
              </Button>
            )}
            {step === 0 && (
              <Button
                type="button"
                variant="primary"
                onClick={handleNext}
                disabled={isLoadingDetails}
              >
                {t("scans.createModal.nextButton")}
                <ChevronRight
                  size={16}
                  className="ltr:ml-1 rtl:mr-1 rtl:rotate-180"
                />
              </Button>
            )}
            {step === 1 && (
              <Button
                type="submit"
                isLoading={isCreating || isUpdating}
                disabled={isLoadingDetails}
              >
                {isEditMode
                  ? t("scans.createModal.updateButton")
                  : t("scans.createModal.launchButton")}
              </Button>
            )}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default CreateScanModal;
