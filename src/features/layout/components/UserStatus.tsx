import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Circle,
  Loader2,
  Settings,
  User,
  Users,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useLayoutTeams } from "../hooks";
import { useWorkspaceStore } from "../store/layout.store";
import { TeamInterface } from "../types/layout.types";
import Notifications from "./Notifications";
import SubscriptionLevel from "./SubscriptionLevel";
import Button from "../../../components/Button";

const UserStatus = () => {
  const { t } = useTranslation("layout");
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState<number>(1);
  const { workspace, setWorkspace } = useWorkspaceStore();
  const { teams, isLoading, pagination } = useLayoutTeams(page);
  const menuRef = useRef<HTMLDivElement>(null);

  const getWorkspaceName = (
    id: number | null,
    teams: TeamInterface[] | undefined
  ): string => {
    if (id === null) return t("UserStatus.personalWorkspace");
    const team = teams?.find((team) => team.id === id);
    return team ? team.name : t("UserStatus.unknownWorkspace");
  };

  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleWorkspaceSelect = (teamId: number | null) => {
    setWorkspace(teamId);
    handleClose();
    location.reload();
  };

  const handleNextPage = () => pagination.hasNext && setPage(page + 1);
  const handlePreviousPage = () => pagination.hasPrevious && setPage(page - 1);

  const currentWorkspaceName = getWorkspaceName(workspace, teams);

  return (
    <div className="flex items-center gap-2">
      <Notifications />
      <div className="relative" ref={menuRef}>
        <motion.button
          onClick={handleToggle}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white/80 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <User className="h-4 w-4" />
          )}
          <span className="font-semibold">{currentWorkspaceName}</span>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown className="h-4 w-4 text-white/60" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-full right-0 mt-2 w-72 origin-top-right bg-zinc-900/85 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl z-50 p-3"
            >
              {isLoading ? (
                <div className="p-8 flex justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
                </div>
              ) : (
                <>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleWorkspaceSelect(null)}
                    className={`w-full p-3 mb-2 border rounded-xl transition-all duration-200 flex items-center justify-between ${
                      workspace === null
                        ? "border-primary/50 bg-primary/10 text-white"
                        : "border-gray-700 bg-white/5 hover:bg-white/10 text-gray-300"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white/5 rounded-lg">
                        <User className="h-4 w-4" />
                      </div>
                      <span className="font-medium">
                        {t("UserStatus.personalWorkspace")}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <SubscriptionLevel hasInfo />
                      {workspace === null && (
                        <Circle className="h-2 w-2 text-primary fill-current" />
                      )}
                    </div>
                  </motion.button>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={page}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2"
                    >
                      {teams?.map((team) => (
                        <motion.button
                          key={`team-${team.id}`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleWorkspaceSelect(team.id)}
                          className={`w-full p-3 border rounded-xl transition-all duration-200 flex items-center justify-between ${
                            workspace === team.id
                              ? "border-primary/50 bg-primary/10 text-white"
                              : "border-gray-700 bg-white/5 hover:bg-white/10 text-gray-300"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-white/5 rounded-lg">
                              <Users className="h-4 w-4" />
                            </div>
                            <span className="font-medium truncate max-w-[120px]">
                              {team.name}
                            </span>
                          </div>
                          {workspace === team.id && (
                            <div className="flex items-center space-x-2">
                              <Circle className="h-2 w-2 text-primary fill-current" />
                            </div>
                          )}
                        </motion.button>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                  {pagination.totalPages > 1 && (
                    <>
                      <div className="border-t border-gray-700/50 my-2" />
                      <div className="flex items-center justify-between p-1">
                        <Button
                          disabled={!pagination.hasPrevious}
                          onClick={handlePreviousPage}
                          variant="ghost"
                          size="sm"
                        >
                          <ChevronDown className="h-4 w-4 rotate-180" />
                        </Button>
                        <span className="text-xs text-white/50 font-mono px-2">
                          {pagination.currentPage} / {pagination.totalPages}
                        </span>
                        <Button
                          disabled={!pagination.hasNext}
                          onClick={handleNextPage}
                          variant="ghost"
                          size="sm"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </>
                  )}
                  <div className="border-t border-gray-700/50 my-2" />
                  <Link to="/settings/teams">
                    <motion.button
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-white/70"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleClose}
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {t("UserStatus.manageTeams")}
                      </span>
                    </motion.button>
                  </Link>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default UserStatus;
