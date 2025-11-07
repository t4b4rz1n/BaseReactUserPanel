import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AlignHorizontalJustifyCenter, Search, X } from "lucide-react";
import Input from "../../../components/Input";
import { useDebounce } from "../../../hooks/useDebounce";
import { useAssetsStore } from "../store/assets.store";
import Button from "../../../components/Button";
import { useFilterState } from "../../../hooks/useFilterState";
import { SortControl } from "./SortControl";
import { AssetsAdvancedFilter } from "../../shared/components/AdvancedFilter";
import { assetsApi } from "../api/assets.api";
import { HistoryMenu } from "./HistoryMenu";
import { ViewToggle } from "./ViewToggle";

interface AssetListToolbarProps {
  groupId?: string;
}

const AssetListToolbar: React.FC<AssetListToolbarProps> = ({ groupId }) => {
  const { t } = useTranslation("assets");
  const {
    setAssetSearchQuery,
    setAssetSort,
    assetSortParams,
    setCompareMode,
    isCompareMode,
    assetSearchQuery,
    assetFilters,
    setAssetFilters,
    setAssetPage,
  } = useAssetsStore((state) => ({
    setAssetSearchQuery: state.setAssetSearchQuery,
    setAssetSort: state.setAssetSort,
    assetSortParams: state.assetSortParams,
    setCompareMode: state.setCompareMode,
    isCompareMode: state.isCompareMode,
    assetSearchQuery: state.assetSearchQuery,
    assetFilters: state.assetFilters,
    setAssetFilters: state.setAssetFilters,
    setAssetPage: state.setAssetPage,
  }));

  const { setFilter, removeFilter, clearFilters } = useFilterState({
    filters: assetFilters,
    setFilters: setAssetFilters,
    resetPage: () => setAssetPage(1),
  });

  const [localSearch, setLocalSearch] = useState(assetSearchQuery);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    setAssetSearchQuery(debouncedSearch);
  }, [debouncedSearch, setAssetSearchQuery]);

  useEffect(() => {
    if (assetSearchQuery !== localSearch && assetSearchQuery === "") {
      setLocalSearch("");
    }
  }, [assetSearchQuery]);

  const sortOptions = [
    { value: "updated_at", label: t("sorting.lastUpdated") },
    { value: "scanned_count", label: t("sorting.scannedCount") },
    { value: "content_length", label: t("sorting.contentLength") },
    { value: "host", label: t("sorting.host") },
    { value: "port", label: t("sorting.port") },
    { value: "ip", label: t("sorting.ipAddress") },
    { value: "status", label: t("sorting.statusCode") },
    { value: "title", label: t("sorting.title") },
    { value: "cname", label: t("sorting.cname") },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 bg-black/30 backdrop-blur-sm rounded-xl border border-white/10 overflow-visible">
      <div className="flex items-center justify-between gap-4 overflow-visible">
        <div className="w-full md:flex-1">
          <Input
            placeholder={t("inventory.searchPlaceholder")}
            value={localSearch}
            onChange={(e) => {
              setLocalSearch(e.target.value);
            }}
            icon={<Search size={20} />}
            className="w-full"
          />
        </div>
        <div className="flex items-center gap-2 overflow-visible">
          <ViewToggle />

          <SortControl
            options={sortOptions}
            sortColumn={assetSortParams.column}
            sortDirection={assetSortParams.direction}
            onSortChange={setAssetSort}
          />

          {groupId && <HistoryMenu groupId={groupId} />}

          {groupId && (
            <Button
              variant="primary"
              className="py-6"
              onClick={() => setCompareMode(!isCompareMode)}
              icon={
                isCompareMode ? (
                  <X size={18} />
                ) : (
                  <AlignHorizontalJustifyCenter size={18} />
                )
              }
            >
              {isCompareMode ? t("compare.exitCompare") : t("compare.compare")}
            </Button>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 pt-4">
        <AssetsAdvancedFilter
          groupId={groupId}
          assetFilters={assetFilters}
          setAssetFilter={setFilter}
          clearAssetFilters={clearFilters}
          removeAssetFilter={removeFilter}
          assetsApi={assetsApi}
        />
      </div>
    </div>
  );
};

export default AssetListToolbar;
