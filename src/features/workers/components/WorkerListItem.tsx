import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactCountryFlag from "react-country-flag";
import PassedTimeConverter from "../../../core/PassedTimeConverter";
import { MoreVertical, Trash2, Copy, Edit } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Worker } from "../types/workers.types";

interface WorkerListItemProps {
  worker: Worker;
  onDelete: () => void;
  onEdit: () => void;
  onTransfer: () => void;
  isBeingDeleted: boolean;
}

export const WorkerListItem: React.FC<WorkerListItemProps> = ({
  worker,
  onDelete,
  onEdit,
  onTransfer,
  isBeingDeleted,
}) => {
  const { t } = useTranslation("workers");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50, transition: { duration: 0.2 } }}
      className="flex items-center bg-white/5 p-4 rounded-xl border border-transparent hover:border-white/20 hover:bg-white/10 transition-all duration-300 relative"
    >
      <AnimatePresence>
        {isBeingDeleted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center rounded-xl z-10"
          >
            <span className="loading loading-spinner text-error"></span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
        <div className="font-bold text-white tracking-wide">{worker.name}</div>
        <div className="flex items-center gap-2 text-white/80">
          {worker.country_code !== "-" ? (
            <ReactCountryFlag
              countryCode={worker.country_code}
              svg
              style={{ width: "1.5em", height: "1.5em", borderRadius: "4px" }}
            />
          ) : (
            <motion.img
              src={"/images/worker-default.png"}
              alt={"worker-default"}
              className="rounded-[4px] w-[1.5rem] h-[1.5rem] object-cover"
            />
          )}
          <span>{worker.country}</span>
        </div>
        <div className="font-mono text-primary/80">{worker.ip_address}</div>
        <div className="text-white/60 text-sm hidden md:block">
          {PassedTimeConverter(worker.updated_at)}
        </div>
      </div>
      {!worker.is_public ? (
        <div className="dropdown dropdown-end">
          <button tabIndex={0} className="btn btn-ghost btn-sm btn-circle">
            <MoreVertical size={18} />
          </button>
          <ul
            tabIndex={0}
            className="dropdown-content menu p-2 shadow bg-base-300 rounded-box w-48 z-[1]"
          >
            {!worker.is_public && (
              <li>
                <button onClick={onEdit}>
                  <Edit size={16} /> {t("listItem.edit")}
                </button>
              </li>
            )}

            <li>
              <button onClick={onTransfer}>
                <Copy size={16} /> {t("listItem.transfer")}
              </button>
            </li>
            <div className="divider my-1 h-px bg-white/10"></div>
            <li>
              <button onClick={onDelete} className="text-red-500">
                <Trash2 size={16} /> {t("listItem.delete")}
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <div className="p-2 my-2" />
      )}
    </motion.div>
  );
};
