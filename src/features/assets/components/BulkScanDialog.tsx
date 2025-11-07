import { FileScan, Zap } from "lucide-react";
import React, { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import { scansApi } from "../../scans/api/scans.api";
import AsyncSelect from "../../scans/components/AsyncSelect";
import { useBulkScan } from "../hooks/useBulkScan";
import { Asset } from "../types/assets.types";

const fetchTemplates = async (search: string, page: number) => {
  const response = await scansApi.getTemplates(search, page, 10);
  const options = response.data.results.map((template) => ({
    value: template.id,
    label: template.name,
  }));
  return { options, hasMore: !!response.data.next_page };
};

const fetchTemplateTags = async (search: string, page: number) => {
  const response = await scansApi.getTemplateTags(search, page, 10);
  const options = response.data.results.map((tag) => ({
    value: tag.id,
    label: tag.name,
  }));
  return { options, hasMore: !!response.data.next_page };
};

interface BulkScanFormData {
  name: string;
  template_ids: { value: number; label: string }[];
  template_tags: { value: number; label: string }[];
}

interface BulkScanDialogProps {
  isOpen: boolean;
  onClose: () => void;
  assetGroupIds?: number[];
  assetGroupNames?: string[];
  selectedAssets?: Asset[];
  scanType: "asset_groups" | "assets";
  onClearSelection?: () => void;
}

const BulkScanDialog: React.FC<BulkScanDialogProps> = ({
  isOpen,
  onClose,
  assetGroupIds = [],
  assetGroupNames = [],
  selectedAssets = [],
  scanType,
  onClearSelection,
}) => {
  const { t } = useTranslation("assets");
  const { bulkScan, isBulkScanning } = useBulkScan(onClose, onClearSelection);

  const assetGroupNamesString = useMemo(
    () => assetGroupNames.join(","),
    [assetGroupNames]
  );
  const selectedAssetsString = useMemo(
    () => selectedAssets.map((asset) => asset.id).join(","),
    [selectedAssets]
  );

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BulkScanFormData>({
    defaultValues: {
      name: "",
      template_ids: [],
      template_tags: [],
    },
  });

  useEffect(() => {
    if (isOpen) {
      let defaultName = t("common.bulkScan");

      if (scanType === "asset_groups" && assetGroupNames.length > 0) {
        const nameString = assetGroupNames.join(", ");
        const truncatedName =
          nameString.length > 100
            ? nameString.substring(0, 97) + "..."
            : nameString;
        defaultName = t("common.bulkScanFor", { name: truncatedName });
      } else if (scanType === "assets" && selectedAssets.length > 0) {
        const assetHosts = selectedAssets.map((asset) => asset.host);
        const hostString = assetHosts.slice(0, 3).join(", ");
        const truncatedName =
          assetHosts.length > 3
            ? `${hostString} and ${assetHosts.length - 3} more`
            : hostString;
        defaultName = t("common.bulkScanFor", { name: truncatedName });
      }

      reset({
        name: defaultName,
        template_ids: [],
        template_tags: [],
      });
    }
  }, [isOpen, assetGroupNamesString, selectedAssetsString, scanType, reset]);

  const onSubmit = async (data: BulkScanFormData) => {
    if (scanType === "asset_groups") {
      const payload = {
        name: data.name,
        template_ids: data.template_ids.map((t) => t.value),
        template_tags: data.template_tags.map((t) => t.value),
        asset_groups: assetGroupIds,
      };
      bulkScan(payload);
    } else if (scanType === "assets") {
      const payload = {
        name: data.name,
        template_ids: data.template_ids.map((t) => t.value),
        template_tags: data.template_tags.map((t) => t.value),
        assets: selectedAssets.map((asset) => asset.id),
      };
      bulkScan(payload);
    }
    reset();
  };

  const getTitle = () => {
    if (scanType === "asset_groups") {
      return t("bulkScanModal.title", { count: assetGroupIds.length });
    } else {
      return t("bulkScanModal.titleAssets", { count: selectedAssets.length });
    }
  };

  const getDescription = () => {
    if (scanType === "asset_groups") {
      return t("bulkScanModal.description");
    } else {
      const groupedAssets = selectedAssets.reduce((acc, asset) => {
        const groupId = asset.group;
        if (!acc[groupId]) {
          acc[groupId] = 0;
        }
        acc[groupId]++;
        return acc;
      }, {} as Record<number, number>);

      return (
        <div className="space-y-2">
          <p className="text-white/60 text-sm">
            {t("bulkScanModal.descriptionAssets", {
              count: selectedAssets.length,
            })}
          </p>
          <div className="text-xs text-white/40">
            Assets from {Object.keys(groupedAssets).length} group
            {Object.keys(groupedAssets).length > 1 ? "s" : ""}:{" "}
            {Object.entries(groupedAssets).map(([groupId, count], index) => (
              <span key={groupId}>
                Group {groupId} ({count} asset{count > 1 ? "s" : ""})
                {index < Object.keys(groupedAssets).length - 1 ? ", " : ""}
              </span>
            ))}
          </div>
        </div>
      );
    }
  };

  const isLoading = isBulkScanning;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={getTitle()}
      className="max-w-2xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="-mt-2">{getDescription()}</div>
        <Controller
          name="name"
          control={control}
          rules={{ required: t("bulkScanModal.nameLabel") + " is required" }}
          render={({ field }) => (
            <Input
              {...field}
              label={t("bulkScanModal.nameLabel")}
              placeholder={t("bulkScanModal.namePlaceholder")}
              error={errors.name?.message}
              icon={<FileScan size={16} />}
            />
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="template_ids"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                label={t("bulkScanModal.templatesLabel")}
                fetchOptions={fetchTemplates}
                placeholder={t("bulkScanModal.templatesPlaceholder")}
              />
            )}
          />
          <Controller
            name="template_tags"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                label={t("bulkScanModal.tagsLabel")}
                fetchOptions={fetchTemplateTags}
                placeholder={t("bulkScanModal.tagsPlaceholder")}
              />
            )}
          />
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
          <Button
            variant="secondary"
            onClick={onClose}
            type="button"
            disabled={isLoading}
          >
            {t("bulkScanModal.cancel")}
          </Button>
          <Button type="submit" isLoading={isLoading} icon={<Zap size={16} />}>
            {t("bulkScanModal.startScan")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default BulkScanDialog;
