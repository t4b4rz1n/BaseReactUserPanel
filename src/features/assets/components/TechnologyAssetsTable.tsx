import { AlertTriangle } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Pagination from "../../../components/Pagination";
import PassedTimeConverter from "../../../core/PassedTimeConverter";
import { useTechnologyAssets } from "../hooks/useTechnologyAssets";
import { Asset } from "../types/assets.types";
import { AssetTechnologiesTooltip } from "./AssetTechnologiesTooltip";
import { CopyChip } from "./CopyChip";
import { IpCell } from "./IpCell";
import { TableRowSkeleton } from "./TableRowSkeleton";

interface TechnologyAssetsTableProps {
  technologyId: number | null;
}

const renderCnames = (cname: string | null | undefined) => {
  if (!cname) return <span className="text-white/50 text-xs">--</span>;
  try {
    const cnameArray = JSON.parse(cname.replace(/'/g, '"'));
    const cnameValues: string[] = Array.isArray(cnameArray)
      ? cnameArray
      : Object.values(cnameArray);

    if (cnameValues.length === 0)
      return <span className="text-white/50 text-xs">--</span>;

    return (
      <div className="flex flex-col gap-1 items-start">
        {cnameValues.map((cn, index) => (
          <CopyChip key={index} text={cn} />
        ))}
      </div>
    );
  } catch (error) {
    console.error("Failed to parse CNAMEs:", error);
    return <CopyChip text={cname} />;
  }
};

export const TechnologyAssetsTable: React.FC<TechnologyAssetsTableProps> = ({
  technologyId,
}) => {
  const { t } = useTranslation("assets");
  const [page, setPage] = useState(1);
  const {
    data: assets,
    pagination,
    isLoading,
    isError,
  } = useTechnologyAssets(technologyId, page);

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-48 text-error-content bg-error/20 rounded-lg">
        <AlertTriangle size={32} className="mb-2" />
        <p className="font-semibold">Could not load assets.</p>
        <p className="text-sm">Please try again later.</p>
      </div>
    );
  }

  if (!isLoading && assets.length === 0) {
    return (
      <div className="text-center text-white/50 py-10">
        <p>No assets found using this technology.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="table table-sm w-full">
          <thead className="text-white/70">
            <tr>
              <th>{t("assetTable.hostPort")}</th>
              <th>{t("assetTable.ipAddress")}</th>
              <th>{t("assetTable.title")}</th>
              <th>{t("assetTable.technologies")}</th>
              <th>{t("assetTable.cnames")}</th>
              <th>{t("assetTable.status")}</th>
              <th>{t("assetTable.contentLength")}</th>
              <th>{t("assetTable.lastUpdated")}</th>
            </tr>
          </thead>
          <tbody>
            {isLoading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <TableRowSkeleton key={i} columns={8} />
                ))
              : assets.map((asset: Asset) => (
                  <tr key={asset.id} className="hover:bg-white/5">
                    <td>
                      <div className="flex flex-col">
                        <a
                          href={`http://${asset.host}:${asset.port}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-white/90 hover:text-primary transition-colors"
                        >
                          {asset.host}
                        </a>
                        <span className="text-xs text-white/50">
                          :{asset.port}
                        </span>
                      </div>
                    </td>
                    <td>
                      <IpCell ipString={asset.ip} />
                    </td>
                    <td>
                      <CopyChip
                        text={asset.title}
                        displayText={asset.title || "--"}
                        tooltipText={
                          asset.title
                            ? t("technologyAssetsTable.copyTitle")
                            : t("technologyAssetsTable.noTitle")
                        }
                      />
                    </td>
                    <td>
                      <AssetTechnologiesTooltip
                        technologies={asset.technologies}
                      />
                    </td>
                    <td>{renderCnames(asset.cname)}</td>
                    <td>
                      <span
                        className={`badge badge-sm ${
                          asset.status === "done"
                            ? "badge-success"
                            : "badge-ghost"
                        }`}
                      >
                        {asset.status}
                      </span>
                    </td>
                    <td>
                      <CopyChip
                        text={
                          asset.content_length === 0
                            ? null
                            : asset.content_length?.toString()
                        }
                      />
                    </td>
                    <td>
                      <span className="text-xs text-white/60 whitespace-nowrap">
                        {PassedTimeConverter(asset.updated_at)}
                      </span>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
      {pagination.total > 1 && (
        <Pagination
          currentPage={pagination.page}
          pageSize={pagination.pageSize}
          totalPage={pagination.total}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};
