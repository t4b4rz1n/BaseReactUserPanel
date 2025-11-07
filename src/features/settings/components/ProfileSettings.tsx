import { motion } from "framer-motion";
import { Mail, User } from "lucide-react";
import React, { useState } from "react";
import { useAuthStore } from "../../auth/store/auth.store";
import { useTranslation } from "react-i18next";

const ProfileSettings: React.FC = () => {
  const { t } = useTranslation("settings");
  const user = useAuthStore((state) => state.user);
  const [email, setEmail] = useState(user?.email);

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-6"
    >
      {/* Username Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm"
      >
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <User size={20} className="text-white/60" />
              <h3 className="text-lg font-semibold text-white">
                {t("settings.profile.username.label")}
              </h3>
            </div>
            <p className="text-white/60 text-sm">
              {t("settings.profile.username.description")}
            </p>
          </div>
          <div className="w-full max-w-md">
            <input
              type="text"
              value={user?.username}
              disabled
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/60 cursor-not-allowed focus:outline-none"
            />
          </div>
        </div>
        <div className="h-px bg-white/10" />
        <div className="flex items-center justify-between p-6">
          <p className="text-white/60 text-sm">
            {t("settings.profile.username.disclaimer")}
          </p>
          <motion.button
            disabled
            className="bg-white/10 text-white/50 px-6 py-2 rounded-xl font-medium cursor-not-allowed"
          >
            {t("settings.profile.save")}
          </motion.button>
        </div>
      </motion.div>

      {/* Email Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm"
      >
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Mail size={20} className="text-white/60" />
              <h3 className="text-lg font-semibold text-white">
                {t("settings.profile.email.label")}
              </h3>
            </div>
            <p className="text-white/60 text-sm">
              {t("settings.profile.email.description")}
            </p>
          </div>
          <div className="w-full max-w-md">
            <input
              type="email"
              value={email}
              disabled
              onChange={handleEmailChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/60 cursor-not-allowed focus:outline-none"
            />
          </div>
        </div>
        <div className="h-px bg-white/10" />
        <div className="flex items-center justify-between p-6">
          <p className="text-white/60 text-sm">
            {t("settings.profile.email.disclaimer")}
          </p>
          <motion.button
            disabled
            className="bg-white/10 text-white/50 px-6 py-2 rounded-xl font-medium cursor-not-allowed"
          >
            {t("settings.profile.save")}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfileSettings;
