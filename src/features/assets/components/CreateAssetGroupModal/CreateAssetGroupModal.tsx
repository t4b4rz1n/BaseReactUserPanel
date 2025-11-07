import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import Modal from "../../../../components/Modal";
import Button from "../../../../components/Button";
import { useAssetGroups } from "../../hooks/useAssetGroups";
import { useAssetGroupEdit } from "../../hooks/useAssetGroupEdit";
import { AssetGroup, CreateAssetGroupData } from "../../types/assets.types";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import Step1_AssetGroupInformation from "./Step1_AssetGroupInformation";
import Step2_WorkerGroup from "./Step2_WorkerGroup";
import EditAssetGroupSkeleton from "./EditAssetGroupSkeleton";
import { parseAssetData } from "../../utils/parseAssetData";

const stepFieldsToValidate: (keyof CreateAssetGroupData)[][] = [
  ["name", "root_domains", "enumeration_ports", "enumeration_custom_ports"],
  [],
];

const CreateAssetGroupModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  editingGroup?: AssetGroup | null;
}> = ({ isOpen, onClose, editingGroup }) => {
  const { t } = useTranslation("assets");
  const isEditMode = !!editingGroup;

  const getCreateDefaultValues = (): CreateAssetGroupData => ({
    name: "",
    root_domains: "",
    enumeration_ports: "100",
    enumeration_custom_ports: "",
    auto_discovery: false,
    scan_frequency: "none",
    custom_start_time: "",
    custom_weekdays: "",
  });

  const methods = useForm<CreateAssetGroupData>({
    mode: "onChange",
    defaultValues: getCreateDefaultValues(),
  });
  const { handleSubmit, reset, trigger, getValues } = methods;

  const { createAssetGroup, isCreating, updateAssetGroup, isUpdating } =
    useAssetGroups();
  const [step, setStep] = useState(0);
  const [isFormDataSet, setIsFormDataSet] = useState(false);
  const [activeTab, setActiveTab] = useState<"scope" | "advanced">("scope");

  // Use edit hook for fetching edit data from backend
  const {
    data: editData,
    formData,
    isLoading: isLoadingEditData,
  } = useAssetGroupEdit(
    editingGroup?.id?.toString() || null,
    isOpen && isEditMode
  );

  // Reset form when modal opens/closes or editing group changes
  useEffect(() => {
    if (isOpen) {
      if (isEditMode) {
        // For edit mode, we'll set form data after backend data is loaded
        setIsFormDataSet(false);
      } else {
        // For create mode, reset to default values immediately
        reset(getCreateDefaultValues());
      }
      setStep(0);
      setActiveTab("scope");
    }
  }, [isOpen, editingGroup, reset, isEditMode]);

  useEffect(() => {
    if (isEditMode && formData && !isLoadingEditData && !isFormDataSet) {
      reset({
        ...formData,
        root_domains: formData.root_domains,
      });

      setIsFormDataSet(true);
    }
  }, [isEditMode, formData, isLoadingEditData, reset, isFormDataSet]);

  const handleClose = () => {
    setStep(0);
    setActiveTab("scope");
    setIsFormDataSet(false);
    onClose();
  };

  const onSubmit: SubmitHandler<CreateAssetGroupData> = async (data) => {
    const submitData = parseAssetData(data);

    if (isEditMode && editingGroup && editData) {
      const enumerationId = editData.enumeration?.id;
      const scheduleId = editData.schedule?.id;

      updateAssetGroup(
        {
          id: String(editingGroup.id),
          data: submitData,
          enumerationId,
          scheduleId,
        },
        { onSuccess: handleClose }
      );
    } else {
      createAssetGroup(submitData, { onSuccess: handleClose });
    }
  };

  const nextStep = async () => {
    const currentValues = getValues();

    if (activeTab === "advanced") {
      const nameEmpty = !currentValues.name || currentValues.name.trim() === "";
      const rootDomainsEmpty =
        !currentValues.root_domains || currentValues.root_domains.trim() === "";

      const validateDomainsManual = (value: string) => {
        if (!value) return false;
        const domains = value
          .split(/[,\n]/)
          .map((d) => d.trim())
          .filter(Boolean);
        if (domains.length === 0) return false;
        const domainRegex =
          /^((?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}|([0-9]{1,3}\.){3}[0-9]{1,3}(\/\d{1,2})?)$/;
        for (const domain of domains) {
          if (!domainRegex.test(domain)) {
            return false;
          }
        }
        return true;
      };

      const rootDomainsValid = validateDomainsManual(
        currentValues.root_domains
      );

      if (nameEmpty || rootDomainsEmpty || !rootDomainsValid) {
        setActiveTab("scope");
        await trigger(["name", "root_domains"]);
        return;
      }

      const scopeFields = [
        "name",
        "root_domains",
      ] as (keyof CreateAssetGroupData)[];
      const scopeFieldsValid = await trigger(scopeFields);

      if (!scopeFieldsValid) {
        setActiveTab("scope");
        return;
      }
    }

    const allRequiredFields: (keyof CreateAssetGroupData)[] = [];
    for (let i = 0; i <= step; i++) {
      allRequiredFields.push(...stepFieldsToValidate[i]);
    }

    const isValid = await trigger(allRequiredFields);

    if (isValid) {
      setStep((s) => s + 1);
    }
  };

  const prevStep = () => setStep((s) => s - 1);
  const isLoading = isCreating || isUpdating;

  // Show skeleton loader for edit mode while fetching data
  if (isEditMode && isLoadingEditData) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title={t("createAssetGroupModal.editTitle")}
        className="max-w-2xl max-h-[90vh] w-full"
      >
        <div className="flex flex-col h-[55vh] max-h-[600px]">
          <EditAssetGroupSkeleton />
          <div className="flex justify-between items-center pt-4 border-t border-white/10 flex-shrink-0 bg-inherit">
            <Button type="button" variant="secondary" onClick={handleClose}>
              {t("createAssetGroupModal.cancel")}
            </Button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        isEditMode
          ? t("createAssetGroupModal.editTitle")
          : t("createAssetGroupModal.createTitle")
      }
      className="max-w-2xl max-h-[90vh] w-full"
    >
      <div className="flex flex-col h-[55vh] max-h-[600px]">
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col h-full"
          >
            <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 pr-2 custom-scrollbar min-h-0">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <Step1_AssetGroupInformation
                    isEditMode={isEditMode}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                  />
                )}
                {step === 1 && <Step2_WorkerGroup />}
              </AnimatePresence>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-white/10 flex-shrink-0 bg-inherit">
              <Button
                type="button"
                variant="secondary"
                onClick={handleClose}
                disabled={isLoading}
              >
                {t("createAssetGroupModal.cancel")}
              </Button>

              <div className="flex gap-3">
                {step > 0 && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={prevStep}
                    disabled={isLoading}
                    icon={<ChevronLeft size={16} className="rtl:rotate-180" />}
                  >
                    {t("createAssetGroupModal.back")}
                  </Button>
                )}

                {step < 1 && (
                  <Button
                    type="button"
                    variant="primary"
                    onClick={nextStep}
                    disabled={isLoading}
                  >
                    {t("createAssetGroupModal.next")}
                    <ChevronRight
                      size={16}
                      className="ltr:ml-1 rtl:mr-1 rtl:rotate-180"
                    />
                  </Button>
                )}

                {isEditMode && step === 0 ? (
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    icon={<Check size={16} />}
                  >
                    {t("createAssetGroupModal.saveChanges")}
                  </Button>
                ) : isEditMode && step === 1 ? (
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    icon={<Check size={16} />}
                  >
                    {t("createAssetGroupModal.saveChanges")}
                  </Button>
                ) : (
                  step === 1 && (
                    <Button
                      type="submit"
                      isLoading={isLoading}
                      icon={<Check size={16} />}
                    >
                      {t("createAssetGroupModal.createAndDiscover")}
                    </Button>
                  )
                )}
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </Modal>
  );
};

export default CreateAssetGroupModal;
