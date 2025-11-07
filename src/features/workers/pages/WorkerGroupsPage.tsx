import { motion } from "framer-motion";
import { Plus, Search, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useDebounce } from "../../../hooks/useDebounce";
import CreateGroupModal from "../components/CreateGroupModal";
import SetupGuideModal from "../components/SetupGuideModal";
import WorkerGroupList from "../components/WorkerGroupList";
import { useWorkersStore } from "../store/workers.store";

const WorkerGroupsPage: React.FC = () => {
  const { t } = useTranslation("workers");
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isSetupModalOpen, setSetupModalOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const { setSearchQuery } = useWorkersStore();

  useEffect(() => {
    setSearchQuery(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchQuery]);

  return (
    <div className="relative min-h-[calc(100vh-128px)] text-white pt-12 pb-10 overflow-x-hidden">
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4"
        >
          <div>
            <h1 className="text-4xl font-bold flex items-center gap-3 font-mono tracking-wider text-shadow-primary">
              <Users className="text-primary" /> {t("groupsPage.title")}
            </h1>
            <p className="text-white/60 mt-2">{t("groupsPage.subtitle")}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              onClick={() => setCreateModalOpen(true)}
              icon={<Plus size={18} />}
            >
              {t("groupsPage.createGroup")}
            </Button>
            <Button variant="secondary" onClick={() => setSetupModalOpen(true)}>
              {t("groupsPage.setupGuide")}
            </Button>
          </div>
        </motion.div>

        <Input
          type="text"
          placeholder={t("groupsPage.searchPlaceholder")}
          className="w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={<Search size={20} />}
        />

        <WorkerGroupList />
      </div>

      <CreateGroupModal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
      <SetupGuideModal
        isOpen={isSetupModalOpen}
        onClose={() => setSetupModalOpen(false)}
      />
    </div>
  );
};

export default WorkerGroupsPage;
