import { motion } from "framer-motion";
import {
  Globe,
  LogOut,
  Settings,
  Sparkles,
  ChevronRight,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../auth/store/auth.store";
import { useWorkspaceStore } from "../store/layout.store";
import FeedbackDialog from "./FeedbackDialog";
import CustomMenu from "../../../components/CustomMenu";

const Actions = () => {
  const { t, i18n } = useTranslation("layout");
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setWorkspace = useWorkspaceStore((state) => state.setWorkspace);
  const navigate = useNavigate();

  const menuActionNames: string[] = t("AppbarComponent.ActionMenu", {
    returnObjects: true,
  });

  const handleLogout = () => {
    clearAuth();
    setWorkspace(null);
  };

  const handleChangeLang = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    location.reload();
  };

  const menuItems = [
    {
      name: menuActionNames[1],
      icon: <Settings size={18} />,
      action: () => navigate("/settings"),
    },
    {
      name: menuActionNames[3],
      icon: <Globe size={18} />,
      action: () => handleChangeLang(i18n.language === "en" ? "fa" : "en"),
    },
  ];

  const userAvatarButton = (
    <motion.div
      className="relative w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 hover:border-zinc-500 transition-colors"
      whileTap={{ scale: 0.9 }}
    >
      {user?.profile_image ? (
        <img
          src={user?.profile_image || ""}
          alt="User Profile"
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <User className="m-auto h-full" />
      )}
    </motion.div>
  );

  return (
    <div className="flex items-center gap-3 sm:gap-4 text-zinc-200">
      {user ? (
        <>
          <div className="hidden sm:block">
            <FeedbackDialog />
          </div>

          <CustomMenu trigger={userAvatarButton} position="dropdown-end">
            <div className="p-2 space-y-1">
              {/* User Info Header */}
              <Link
                to="/settings"
                className="block p-3 border-b border-base-content/10 mb-2 group"
              >
                <div className="flex items-center gap-3">
                  <p className="font-semibold text-base-content flex-1 truncate">
                    @{user.email.split("@")[0]}
                  </p>
                  <p className="text-sm text-base-content/70 group-hover:text-base-content transition-colors">
                    {t("AppbarComponent.viewProfile")}
                  </p>
                  <ChevronRight
                    size={16}
                    className="text-base-content/50 group-hover:text-base-content transition-colors rtl:rotate-180"
                  />
                </div>
              </Link>

              {/* Upgrade Button */}
              <button
                onClick={() => navigate("/settings/billing")}
                className="w-full text-left p-3 my-1 rounded-lg flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold transition-transform transform hover:scale-105"
              >
                <Sparkles size={18} />
                <span>{menuActionNames[0]}</span>
              </button>

              <hr className="border-base-content/10 my-2" />

              {/* Menu Items */}
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={item.action}
                  className="w-full text-left p-3 rounded-lg flex items-center gap-3 text-base-content/90 hover:bg-base-content/10 hover:text-base-content transition-colors"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              ))}

              <hr className="border-base-content/10 my-2" />

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full text-left p-3 rounded-lg flex items-center gap-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
              >
                <LogOut size={18} />
                <span>{menuActionNames[2]}</span>
              </button>
            </div>
          </CustomMenu>
        </>
      ) : (
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Link to="/auth/sign-up">
            <motion.button
              className="px-4 py-2 text-sm font-medium rounded-full text-zinc-200 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t("AppbarComponent.signUp")}
            </motion.button>
          </Link>
          <Link to="/auth/sign-in">
            <motion.button
              className="px-4 py-2 text-sm font-semibold rounded-full bg-white text-black"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 12px rgba(255,255,255,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              {t("AppbarComponent.LoginButton")}
            </motion.button>
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Actions;
