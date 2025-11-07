import React, { useState } from "react";
import { useWorkers } from "../hooks/useWorkers";
import { WorkerListItem } from "./WorkerListItem";
import { Worker } from "../types/workers.types";
import CreateWorkerModal from "./CreateWorkerModal";
import TransferWorkerModal from "./TransferWorkerModal";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const WorkerList: React.FC<{ groupId: string }> = ({ groupId }) => {
  const { workers, isLoading, deleteWorker, deletingWorkerId } =
    useWorkers(groupId);

  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [transferringWorker, setTransferringWorker] = useState<Worker | null>(
    null
  );

  const { t } = useTranslation("workers");

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="skeleton h-20 w-full rounded-xl"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3">
      <AnimatePresence>
        {workers.length > 0 ? (
          workers.map((worker) => (
            <WorkerListItem
              key={worker.id}
              worker={worker}
              onDelete={() => deleteWorker(String(worker.id))}
              onEdit={() => setEditingWorker(worker)}
              onTransfer={() => setTransferringWorker(worker)}
              isBeingDeleted={deletingWorkerId === String(worker.id)}
            />
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-8 text-center text-white/60"
          >
            {t("workerList.emptyList.title")}
          </motion.div>
        )}
      </AnimatePresence>

      {editingWorker && (
        <CreateWorkerModal
          isOpen={!!editingWorker}
          onClose={() => setEditingWorker(null)}
          groupId={groupId}
          editingWorker={editingWorker}
        />
      )}
      {transferringWorker && (
        <TransferWorkerModal
          isOpen={!!transferringWorker}
          onClose={() => setTransferringWorker(null)}
          worker={transferringWorker}
        />
      )}
    </div>
  );
};

export default WorkerList;
