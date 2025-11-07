import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Paperclip,
  Send,
  X,
  Shield,
  Clock,
  CheckCircle,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { ApiService } from "../../../core/api/apiService";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { useAuthStore } from "../../auth/store/auth.store";
import MessageBox from "../components/MessageBox";
import { useSupport } from "../hooks/useSupport";
import {
  MessageGetInterface,
  SupportTicketInterface,
} from "../types/settings.types";

const getMessageType = (file: File): "image" | "video" | "audio" | "file" => {
  const fileType = file.type;
  if (fileType.startsWith("image/")) return "image";
  if (fileType.startsWith("video/")) return "video";
  if (fileType.startsWith("audio/")) return "audio";
  return "file";
};

const TicketDetailsPage: React.FC = () => {
  const { t, i18n } = useTranslation("settings");
  const { id } = useParams<{ id: string }>();
  const user = useAuthStore((state) => state.user);
  const { sendMessage, isSendingMessage, useTicketMessages } = useSupport();
  const queryClient = useQueryClient();

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "open":
        return {
          icon: <CheckCircle size={14} />,
          text: t("settings.support.ticketDetails.open"),
          className: "badge-success",
        };
      case "in_progress":
        return {
          icon: <Clock size={14} />,
          text: t("settings.support.ticketDetails.inProgress"),
          className: "badge-warning",
        };
      case "closed":
        return {
          icon: <X size={14} />,
          text: t("settings.support.ticketDetails.closed"),
          className: "badge-neutral",
        };
      default:
        return {
          icon: <Shield size={14} />,
          text: status,
          className: "badge-info",
        };
    }
  };

  const { data: ticket, isLoading: isLoadingTicket } =
    useQuery<SupportTicketInterface>({
      queryKey: ["ticket-details", id],
      queryFn: () =>
        ApiService.get<SupportTicketInterface>(`support/tickets/${id}/`).then(
          (res) => res.data
        ),
      enabled: !!id,
    });

  const {
    data: messagesData,
    isLoading: isLoadingMessages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useTicketMessages(Number(id));

  const [newMessage, setNewMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const loadMoreRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const allMessages: MessageGetInterface[] =
    messagesData?.pages.flatMap((page) => page.data.results).reverse() || [];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { root: document.querySelector("#chat-container"), threshold: 0.1 }
    );

    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    if (messagesData?.pages.length === 1) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messagesData]);

  const handleSendMessage = () => {
    if (!id || (!newMessage.trim() && !selectedFile)) return;
    const formData = new FormData();
    if (selectedFile) {
      formData.append("media", selectedFile);
      formData.append("message_type", getMessageType(selectedFile));
      if (selectedFile.name) formData.append("file_name", selectedFile.name);
    } else {
      formData.append("text", newMessage);
      formData.append("message_type", "text");
    }

    sendMessage(
      { ticketId: Number(id), data: formData },
      {
        onSuccess: () => {
          setNewMessage("");
          setSelectedFile(null);
          queryClient.refetchQueries({
            queryKey: ["ticket-messages", Number(id)],
            exact: true,
          });
          setTimeout(
            () => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
            100
          );
        },
      }
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setNewMessage("");
    }
  };

  if (isLoadingTicket) {
    return (
      <div className="flex justify-center items-center h-full">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const statusInfo = getStatusStyle(ticket?.status || "");

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] bg-black/30 border border-white/10 rounded-2xl overflow-hidden mt-8 shadow-2xl backdrop-blur-sm">
      <header className="p-4 border-b border-white/10 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/settings/support">
            <Button variant="ghost" size="sm" className="!p-2">
              <ArrowLeft size={20} className="rtl:rotate-180" />
            </Button>
          </Link>
          <div>
            <h2 className="font-bold text-white text-lg">{ticket?.title}</h2>
            <span className="text-xs text-white/60">
              {t("settings.support.ticketDetails.ticket")} #{ticket?.id}
            </span>
          </div>
        </div>
        {ticket && (
          <div className={`badge ${statusInfo.className} badge-outline gap-2`}>
            {statusInfo.icon}
            {statusInfo.text}
          </div>
        )}
      </header>

      <main
        id="chat-container"
        className="flex-1 p-4 sm:p-6 overflow-y-auto flex flex-col-reverse gap-4"
        style={{ direction: "ltr" }}
      >
        <div ref={bottomRef}></div>
        <AnimatePresence>
          {allMessages.map((msg) => (
            <MessageBox
              key={msg.id}
              message={msg}
              isUserSide={msg.sender?.id === Number(user?.id)}
            />
          ))}
        </AnimatePresence>
        {isLoadingMessages && allMessages.length === 0 && (
          <div className="flex-1 flex items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        )}
        <div ref={loadMoreRef} className="text-center p-2">
          {isFetchingNextPage ? (
            <LoadingSpinner />
          ) : (
            !hasNextPage &&
            allMessages.length > 0 && (
              <p className="text-center text-xs text-white/50">
                {t("settings.support.ticketDetails.startOfConversation")}
              </p>
            )
          )}
        </div>
      </main>

      <footer className="p-4 border-t border-white/10 bg-black/20 flex-shrink-0">
        <AnimatePresence>
          {selectedFile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-2 p-2 bg-white/10 rounded-lg flex items-center justify-between text-sm"
            >
              <span className="truncate text-white/80">
                {selectedFile.name}
              </span>
              <button onClick={() => setSelectedFile(null)}>
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        {ticket?.status !== "closed" ? (
          <div className="flex items-center justify-between gap-3">
            <Button variant="ghost" className="py-6">
              <label htmlFor="file-upload">
                <Paperclip size={20} />
              </label>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
            </Button>
            <Input
              placeholder={t("settings.support.ticketDetails.writeMessage")}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              style={{ direction: i18n.dir() }}
              disabled={!!selectedFile}
            />
            <Button
              variant="primary"
              className="py-6"
              onClick={handleSendMessage}
              isLoading={isSendingMessage}
              disabled={!newMessage.trim() && !selectedFile}
              icon={<Send size={18} />}
            >
              {t("settings.support.ticketDetails.sendMessage")}
            </Button>
          </div>
        ) : (
          <p className="text-center text-zinc-400">
            {t("settings.support.ticketDetails.ticketClosed")}
          </p>
        )}
      </footer>
    </div>
  );
};

export default TicketDetailsPage;
