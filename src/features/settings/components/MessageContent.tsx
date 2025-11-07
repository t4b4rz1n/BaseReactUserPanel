import React from "react";
import { MessageGetInterface } from "../types/settings.types";
import { useTranslation } from "react-i18next";
import { CloudDownloadIcon } from "lucide-react";

interface MessageContentProps {
  message: MessageGetInterface;
}

const MessageContent: React.FC<MessageContentProps> = ({ message }) => {
  const { t, i18n } = useTranslation("settings");
  const { media, text, message_type } = message;

  const getFileNameFromUrl = (url: string): string => {
    try {
      const urlObject = new URL(url);
      const pathname = urlObject.pathname;
      const lastSegment = pathname.substring(pathname.lastIndexOf("/") + 1);
      return (
        decodeURIComponent(lastSegment) ||
        t("settings.support.ticketDetails.attachment")
      );
    } catch (error) {
      return t("settings.support.ticketDetails.attachment");
    }
  };

  if (media && message_type) {
    switch (message_type) {
      case "image":
        return (
          <img
            src={media}
            alt="Media"
            className="rounded-lg max-w-xs shadow-lg cursor-pointer"
            onClick={() => window.open(media, "_blank")}
          />
        );
      case "video":
        return <video src={media} controls className="rounded-lg max-w-xs" />;
      case "audio":
        return <audio src={media} controls className="mt-2 w-full" />;
      case "file":
        const fileName = getFileNameFromUrl(media);
        return (
          <a href={media} download={fileName} className="no-underline">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
              <div>
                <p className="font-bold text-white break-all">{fileName}</p>
                <p className="text-xs text-white/70">
                  {t("settings.support.ticketDetails.attachment")}
                </p>
              </div>
              <CloudDownloadIcon className="text-white/80 ms-2" />
            </div>
          </a>
        );
      default:
        break;
    }
  }

  if (text) {
    return (
      <p
        className="text-white whitespace-pre-wrap "
        style={{ direction: i18n.dir() }}
      >
        {text}
      </p>
    );
  }

  return (
    <p className="text-white/60 italic text-sm">
      {t("settings.support.ticketDetails.ticketCreated")}
    </p>
  );
};

export default MessageContent;
