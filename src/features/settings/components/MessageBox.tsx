import { motion } from "framer-motion";
import React from "react";
import { useTranslation } from "react-i18next";
import { MessageGetInterface } from "../types/settings.types";
import MessageContent from "./MessageContent";

const MessageBox: React.FC<{
  message: MessageGetInterface;
  isUserSide: boolean;
}> = ({ message, isUserSide }) => {
  const { i18n } = useTranslation("settings");
  const userName = message.sender?.username || "System User";
  const userAvatar =
    message.sender?.profile_image || "/images/default-avatar.png";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-start gap-3 w-full ${
        isUserSide ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex items-end gap-2.5 max-w-md ${
          isUserSide ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <img
          src={userAvatar}
          alt={userName}
          className="w-9 h-9 rounded-full object-cover border-2 border-white/10 flex-shrink-0"
        />
        <div
          className={`px-4 py-3 rounded-2xl relative shadow-lg ${
            isUserSide
              ? "bg-indigo-600 text-white rounded-br-none"
              : "bg-gray-800 text-white/90 rounded-bl-none"
          }`}
        >
          {!isUserSide && (
            <p className="font-bold text-indigo-300 text-sm mb-1.5">
              {userName}
            </p>
          )}
          <MessageContent message={message} />
          <p
            className={`text-xs mt-2 ${
              isUserSide ? "text-indigo-200" : "text-gray-400"
            } text-right`}
          >
            {new Date(message.created_at).toLocaleTimeString(
              i18n.language === "fa" ? "fa-IR" : "en-US",
              { hour: "2-digit", minute: "2-digit" }
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBox;
