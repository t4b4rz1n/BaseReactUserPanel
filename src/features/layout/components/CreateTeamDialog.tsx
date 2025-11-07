import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../../auth/store/auth.store";
import { useCreateTeam } from "../hooks/useTeams";
import { CreateTeamRequest } from "../types/layout.types";

interface Props {
  teamSection?: boolean;
  refetch?: () => void;
}

const CreateTeamDialog = ({ teamSection, refetch }: Props) => {
  const { t } = useTranslation("", { keyPrefix: "AppbarComponent" });
  const userStatusMenu: string[] = t("UserStatusMenu", { returnObjects: true });
  const user = useAuthStore((state) => state.user);

  const createTeamMutation = useCreateTeam();

  const [openDialog, setOpenDialog] = useState(false);

  const handleDialogOpen = () => setOpenDialog(true);

  const handleDialogClose = () => setOpenDialog(false);
  const handleCreateTeam = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data: CreateTeamRequest = {
      name: formData.get("name") as string,
      user: user?.id?.toString() ?? "",
    };
    createTeamMutation.mutate(data, {
      onSuccess: () => {
        refetch?.();
        handleDialogClose();
      },
    });
  };
  return (
    <>
      {teamSection ? (
        <button
          className="px-4 py-2 bg-gradient-to-r from-white to-gray-200 text-black rounded-md hover:from-gray-100 hover:to-gray-300 transition-all duration-200 font-medium"
          onClick={handleDialogOpen}
        >
          Create team
        </button>
      ) : (
        <div
          className="flex items-center gap-2 px-2 py-1.5 text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer"
          onClick={handleDialogOpen}
        >
          <span className="text-lg">➕</span>
          <span className="text-sm">{userStatusMenu[0]}</span>
        </div>
      )}

      <AnimatePresence>
        {openDialog && (
          <div>
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-2xl p-0 m-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleDialogClose}
              style={{ minHeight: "100vh" }} // Ensures full viewport height
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1)_1px,_transparent_1px)] bg-[length:20px_20px] animate-pulse" />
              </div>

              {/* Modal content */}
              <motion.div
                className="relative w-full max-w-xl z-10"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                style={{ maxHeight: "90vh", overflowY: "auto", margin: 0 }} // Remove margin
              >
                <div className="relative bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
                  {/* Gradient border effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-2xl" />

                  {/* Header */}
                  <div className="relative p-6 border-b border-white/10">
                    <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-white/20 to-white/10 flex items-center justify-center">
                        <span className="text-lg">➕</span>
                      </div>
                      Create Team
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">
                      Create a new team to collaborate with others.
                    </p>
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={handleCreateTeam}
                    className="relative p-6 space-y-6"
                  >
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Team Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        placeholder="Team Name"
                        className="w-full px-4 py-3 bg-black/40 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-white/40 focus:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all duration-300"
                        required
                      />
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-4">
                      <button
                        type="button"
                        onClick={handleDialogClose}
                        className="px-6 py-3 text-sm font-medium text-gray-300 hover:text-white bg-black/40 hover:bg-black/60 border border-white/20 hover:border-white/30 rounded-xl transition-all duration-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={createTeamMutation.isPending}
                        className="group relative px-6 py-3 text-sm font-medium text-black bg-white hover:bg-gray-100 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      >
                        {createTeamMutation.isPending ? (
                          <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <span className="flex items-center gap-2">
                            Create
                          </span>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CreateTeamDialog;
