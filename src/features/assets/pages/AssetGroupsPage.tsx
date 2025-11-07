import { useQueryClient } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useDebounce } from "../../../hooks/useDebounce";
import AssetGroupList from "../components/AssetGroupList";
import CreateAssetGroupModal from "../components/CreateAssetGroupModal/CreateAssetGroupModal";
import { SortControl } from "../components/SortControl";
import { useAssetGroups } from "../hooks/useAssetGroups";
import { useAssetsStore } from "../store/assets.store";
import { AssetGroup } from "../types/assets.types";
import { useAutoAssetCreation } from "../hooks/useAutoAsset";

const AssetGroupsPage: React.FC = () => {
  const { t } = useTranslation("assets");
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<AssetGroup | null>(null);
  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(localSearchTerm, 300);
  const queryClient = useQueryClient();
  const { setSearchQuery, resetAssetContext } = useAssetsStore();

  const {
    assetGroups,
    pagination,
    isLoading,
    setPage,
    setPageSize,
    deleteAssetGroup,
    isDeleting,
    rediscoverAssetGroup,
    isRediscovering,
    cancelScan,
    handleSort,
    sortParams,
  } = useAssetGroups();

  const sortOptions = [
    { value: "updated_at", label: t("sorting.lastUpdated") },
    { value: "name", label: t("sorting.name") },
    { value: "asset_count", label: t("sorting.assetCount") },
    { value: "enumeration__status", label: t("assetList.status") },
    { value: "enumeration__duration", label: t("sorting.duration") },
  ];

  useEffect(() => {
    setSearchQuery(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchQuery]);

  useEffect(() => {
    resetAssetContext();
    queryClient.invalidateQueries({ queryKey: ["inventory-assets"] });
    queryClient.invalidateQueries({ queryKey: ["assets"] });
  }, [resetAssetContext, queryClient]);

  const handleOpenCreateModal = () => {
    setEditingGroup(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (group: AssetGroup) => {
    setEditingGroup(group);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingGroup(null);
    setModalOpen(false);
  };

  useAutoAssetCreation();

  return (
    <>
      <div className="flex items-center gap-4 mb-6 ">
        <Input
          type="text"
          placeholder={t("assetGroups.searchPlaceholder")}
          className="w-full"
          value={localSearchTerm}
          onChange={(e) => setLocalSearchTerm(e.target.value)}
          icon={<Search size={20} />}
        />
        <SortControl
          options={sortOptions}
          sortColumn={sortParams.column}
          sortDirection={sortParams.direction}
          onSortChange={handleSort}
        />
        <Button
          variant="primary"
          onClick={handleOpenCreateModal}
          icon={<Plus size={18} />}
        >
          {t("assetGroups.createGroup")}
        </Button>
      </div>

      <AssetGroupList
        assetGroups={assetGroups}
        isLoading={isLoading}
        pagination={pagination}
        setPage={setPage}
        setPageSize={setPageSize}
        deleteAssetGroup={deleteAssetGroup}
        isDeleting={isDeleting}
        rediscoverAssetGroup={rediscoverAssetGroup}
        isRediscovering={isRediscovering}
        cancelScan={cancelScan}
        onEditRequest={handleOpenEditModal}
      />

      <CreateAssetGroupModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editingGroup={editingGroup}
      />
    </>
  );
};

export default AssetGroupsPage;
