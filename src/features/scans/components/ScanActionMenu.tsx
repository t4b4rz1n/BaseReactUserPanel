import { Edit, MoreVertical, Trash2, XCircle } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import CustomMenu from "../../../components/CustomMenu";
import { Scan } from "../types/scans.types";

interface ScanActionMenuProps {
  scan: Scan;
  onEdit: () => void;
  onDelete: () => void;
  onCancel: () => void;
}

const ScanActionMenu: React.FC<ScanActionMenuProps> = ({
  scan,
  onEdit,
  onDelete,
  onCancel,
}) => {
  const { t } = useTranslation("scans");
  const canCancel = scan.history?.status === "running";

  const handleMenuAction = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
  };

  const trigger = (
    <button className="btn btn-ghost btn-sm btn-circle">
      <MoreVertical size={18} />
    </button>
  );

  return (
    <CustomMenu
      trigger={trigger}
      position="dropdown-end"
      className="w-40 bg-base-300/95 backdrop-blur-sm border border-white/10"
    >
      <li>
        <button onClick={(e) => handleMenuAction(e, onEdit)}>
          <Edit size={16} /> {t("scans.actionMenu.edit")}
        </button>
      </li>
      {canCancel && (
        <li>
          <button
            onClick={(e) => handleMenuAction(e, onCancel)}
            className="text-warning"
          >
            <XCircle size={16} /> {t("scans.actionMenu.cancel")}
          </button>
        </li>
      )}
      <div className="divider my-1 h-px bg-white/10"></div>
      <li>
        <button
          onClick={(e) => handleMenuAction(e, onDelete)}
          className="text-red-500"
        >
          <Trash2 size={16} /> {t("scans.actionMenu.delete")}
        </button>
      </li>
    </CustomMenu>
  );
};

export default ScanActionMenu;
