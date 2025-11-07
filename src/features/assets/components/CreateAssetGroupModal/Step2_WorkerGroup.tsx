import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";
import { Search, Users, HardHat } from "lucide-react";
import { useTranslation } from "react-i18next";
import Input from "../../../../components/Input";
import { useDebounce } from "../../../../hooks/useDebounce";
import { WorkerGroupSkeleton } from "../../../workers/components/WorkerGroupSkeleton";
import { useWorkerGroups } from "../../../workers/hooks/useWorkerGroups";
import { useWorkersStore } from "../../../workers/store/workers.store";
import { CreateAssetGroupData } from "../../types/assets.types";

export const Step2_WorkerGroup: React.FC = () => {
  const { t } = useTranslation("assets");
  const { setValue, getValues, watch } = useFormContext<CreateAssetGroupData>();
  const [selectedCard, setSelectedCard] = useState<number | undefined>(
    getValues("worker_group")
  );
  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(localSearchTerm, 500);
  const setSearchQuery = useWorkersStore((state) => state.setSearchQuery);
  const { groups, isLoading } = useWorkerGroups();

  const workerGroupValue = watch("worker_group");

  useEffect(() => {
    setSearchQuery(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchQuery]);

  useEffect(() => {
    setSelectedCard(workerGroupValue);
  }, [workerGroupValue]);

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
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <HardHat size={20} />
          {t("createAssetGroupModal.step2.selectWorkerGroup")}
        </h3>
        <p className="text-sm text-white/60">
          {t("createAssetGroupModal.step2.selectWorkerGroupDescription")}
        </p>
      </div>

      <Input
        placeholder={t("createAssetGroupModal.step2.searchWorkerGroups")}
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
                    {group.worker_count} Workers
                  </div>
                </div>
              </div>

              {selectedCard === group.id && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-primary text-black rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {!isLoading && groups.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-8 text-center text-white/60"
        >
          <HardHat size={48} className="mx-auto mb-4 opacity-50" />
          <p>{t("createAssetGroupModal.step2.noWorkerGroups")}</p>
          <p className="text-sm mt-2">
            {t("createAssetGroupModal.step2.noWorkerGroupsDescription")}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Step2_WorkerGroup;
