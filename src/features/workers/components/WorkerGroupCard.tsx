import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, MoreVertical, Trash2, Users } from "lucide-react";
import { WorkerGroup } from "../types/workers.types";
import { useTranslation } from "react-i18next";

export const WorkerGroupCard: React.FC<{
  group: WorkerGroup;
  onView: () => void;
  onDelete: () => void;
  isBeingDeleted: boolean;
}> = ({ group, onView, onDelete, isBeingDeleted }) => {
  const { t } = useTranslation("workers");

  return (
    <motion.div
      layout
      variants={{
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 },
        exit: { scale: 0.8, opacity: 0 },
      }}
      whileHover={{
        y: -5,
      }}
      className="relative group bg-[#101014] rounded-2xl border border-white/10 overflow-hidden cursor-pointer backdrop-blur-sm"
      onClick={!isBeingDeleted ? onView : undefined}
    >
      <AnimatePresence>
        {isBeingDeleted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center z-20"
          >
            <span className="loading loading-dots loading-lg text-error"></span>
            <p className="text-error font-mono mt-2 text-sm">
              {t("groupCard.deletingWorkerGroup")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative bg-[#101014] rounded-2xl p-6 h-full flex flex-col items-center justify-center text-center">
        {group.worker_group_type !== "is_tabarzin" && (
          <div
            className="absolute top-2 right-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dropdown ltr:dropdown-end rtl:dropdown-right">
              <button
                tabIndex={0}
                className="btn btn-circle btn-ghost btn-sm text-white/60 hover:bg-white/10"
              >
                <MoreVertical size={18} />
              </button>
              <ul
                tabIndex={0}
                className="dropdown-content menu p-2 shadow bg-base-300 rounded-box w-32 z-[1]"
              >
                <li>
                  <button onClick={onView}>
                    <Eye size={16} /> {t("groupCard.actions.view")}
                  </button>
                </li>
                <li>
                  <button onClick={onDelete} className="text-red-500">
                    <Trash2 size={16} /> {t("groupCard.actions.delete")}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
        <motion.img
          src={group.photo || "/images/worker-default.png"}
          alt={group.name}
          className="rounded-full w-24 h-24 object-cover border-4 border-white/10"
          onError={(e) => {
            e.currentTarget.src = "/images/worker-default.png";
          }}
        />
        <div className="mt-4">
          <h2 className="text-white text-lg font-bold">{group.name}</h2>
          <div className="mt-2 flex items-center justify-center gap-2 text-primary">
            <Users size={16} />
            <span className="font-mono">
              {t("groupCard.workersCount", { count: group.worker_count })}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
