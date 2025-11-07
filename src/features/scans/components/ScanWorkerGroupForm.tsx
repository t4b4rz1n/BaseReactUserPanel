import { Search, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { UseFormGetValues, UseFormSetValue } from "react-hook-form";
import { motion } from "framer-motion";
import Input from "../../../components/Input";
import { useDebounce } from "../../../hooks/useDebounce";
import { WorkerGroupSkeleton } from "../../workers/components/WorkerGroupSkeleton";
import { useWorkerGroups } from "../../workers/hooks/useWorkerGroups";
import { useWorkersStore } from "../../workers/store/workers.store";
import { ScanFormData } from "../types/scans.types";
import { useTranslation } from "react-i18next";

interface ScanWorkerGroupFormProps {
  setValue: UseFormSetValue<ScanFormData>;
  getValues: UseFormGetValues<ScanFormData>;
}

const ScanWorkerGroupForm: React.FC<ScanWorkerGroupFormProps> = ({
  setValue,
  getValues,
}) => {
  const { t } = useTranslation("scans");
  const [selectedCard, setSelectedCard] = useState<number | undefined>(
    getValues("worker_group")
  );

  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(localSearchTerm, 500);
  const setSearchQuery = useWorkersStore((state) => state.setSearchQuery);
  const { groups, isLoading } = useWorkerGroups();

  useEffect(() => {
    setSearchQuery(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchQuery]);

  const handleSelectCard = (workerGroupId: number) => {
    const newSelectedId =
      selectedCard === workerGroupId ? undefined : workerGroupId;
    setSelectedCard(newSelectedId);
    setValue("worker_group", newSelectedId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-lg font-semibold text-white">
          {t("scans.createModal.workerGroupLabel")}
        </h3>
        <p className="text-sm text-white/60">
          {t("scans.createModal.workerGroupSubtitle")}
        </p>
      </div>

      <Input
        placeholder={t("scans.createModal.workerGroupPlaceholder")}
        value={localSearchTerm}
        onChange={(e) => setLocalSearchTerm(e.target.value)}
        icon={<Search size={18} />}
      />

      {isLoading && <WorkerGroupSkeleton count={3} />}

      {!isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
          {groups.map((group) => (
            <motion.div
              key={group.id}
              onClick={() => handleSelectCard(group.id)}
              className={`relative p-4 border-2 rounded-2xl cursor-pointer transition-all duration-200 h-full
                ${
                  selectedCard === group.id
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                    : "border-transparent bg-white/5 hover:bg-white/10"
                }`}
              whileTap={{ scale: 0.97 }}
            >
              <div className="flex flex-col items-center justify-center text-center gap-3">
                <img
                      src={group.photo || ""}
              alt={group.name}
            width={64}
            height={64}
            className="rounded-full border border-white/10 object-cover w-16 h-16"
            />

                <div className="w-full">
                  <h4
                    className="text-white font-semibold text-sm truncate"
                    title={group.name}
                  >
                    {group.name}
                  </h4>
                  <div className="text-primary/80 text-xs mt-1 flex items-center justify-center gap-1">
                    <Users size={12} />
                    <span>{group.worker_count} Workers</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      {!isLoading && groups.length === 0 && (
        <div className="text-center py-10 text-white/50">
          <p>No worker groups found.</p>
        </div>
      )}
    </motion.div>
  );
};

export default ScanWorkerGroupForm;
