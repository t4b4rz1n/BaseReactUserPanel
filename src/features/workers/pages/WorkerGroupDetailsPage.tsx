import { motion } from "framer-motion";
import { ChevronLeft, Plus } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CreateWorkerModal from "../components/CreateWorkerModal";
import WorkerList from "../components/WorkerList";
import { useWorkers } from "../hooks/useWorkers";

const WorkerGroupDetailsPage: React.FC = () => {
  const { t } = useTranslation("workers");
  const { workerId } = useParams<{ workerId: string }>();
  const navigate = useNavigate();
  const [isModalOpen, setModalOpen] = useState(false);
  const { groupDetails, isLoading } = useWorkers(workerId!);

  if (!workerId) {
    navigate("/workers");
    return null;
  }

  return (
    <div className="relative min-h-[calc(100vh-128px)] text-white pt-12 pb-10 overflow-x-hidden">
      <div className=" relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Button variant="secondary" onClick={() => navigate("/workers")}>
              <ChevronLeft size={15} className="rtl:rotate-180" />
            </Button>
            {isLoading ? (
              <div className="skeleton h-10 w-52"></div>
            ) : (
              <h1 className="text-3xl font-bold font-mono tracking-wide">
                {groupDetails?.name}
              </h1>
            )}
          </div>
          {groupDetails && groupDetails?.worker_group_type !== "is_tabarzin" && (
            <Button
              variant="primary"
              onClick={() => setModalOpen(true)}
              icon={<Plus size={18} />}
            >
              {t("detailsPage.addWorker")}
            </Button>
          )}
        </motion.div>

        <WorkerList groupId={workerId} />
      </div>
      {groupDetails?.worker_group_type !== "is_tabarzin" && (
        <CreateWorkerModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          groupId={workerId}
        />
      )}
    </div>
  );
};

export default WorkerGroupDetailsPage;
