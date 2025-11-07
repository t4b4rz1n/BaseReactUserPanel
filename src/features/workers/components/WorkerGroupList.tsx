import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkerGroups } from "../hooks/useWorkerGroups";
import { WorkerGroupCard } from "./WorkerGroupCard";
import WorkerGroupSkeleton from "./WorkerGroupSkeleton";
import { useNavigate } from "react-router-dom";
import Pagination from "../../../components/Pagination";
import { Terminal } from "lucide-react";
import { useTranslation } from "react-i18next";

const WorkerGroupList: React.FC = () => {
  const {
    groups,
    isLoading,
    pagination,
    setPage,
    deleteGroup,
    deletingGroupId,
    setPageSize,
  } = useWorkerGroups();
  const navigate = useNavigate();
  const { t } = useTranslation("workers");
  if (isLoading && !deletingGroupId) {
    return <WorkerGroupSkeleton count={6} />;
  }

  if (groups.length === 0 && !isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center text-center text-white/60 py-20"
      >
        <Terminal size={48} className="mb-4 text-primary/50" />
        <p className="text-lg font-semibold">
          {t("groupList.emptyList.title")}
        </p>
        <p className="text-sm"> {t("groupList.emptyList.subTitle")}</p>
      </motion.div>
    );
  }

  return (
    <div className="mt-6 space-y-8">
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.07,
            },
          },
        }}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence>
          {groups.map((group) => (
            <WorkerGroupCard
              key={group.id}
              group={group}
              onView={() => navigate(`/workers/${group.id}`)}
              onDelete={() => deleteGroup(String(group.id))}
              isBeingDeleted={deletingGroupId === String(group.id)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <Pagination
        currentPage={pagination.page}
        totalPage={pagination.total}
        pageSize={pagination.pageSize}
        onPageSizeChange={(newPageSize) => {
          setPageSize(newPageSize);
        }}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </div>
  );
};

export default WorkerGroupList;
