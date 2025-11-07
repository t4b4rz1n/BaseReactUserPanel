import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  HelpCircle,
  Plus,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Select from "../../../components/Select";
import { useSupport } from "../hooks/useSupport";
import {
  SupportTicketInterface,
  TicketTypeInterface,
} from "../types/settings.types";

interface CreateTicketFormData {
  title: string;
  ticket_type: number;
  priority: "low" | "medium" | "high";
}

const CreateTicketDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTicketFormData) => void;
  isLoading: boolean;
  ticketTypes: TicketTypeInterface[];
  isLoadingTicketTypes: boolean;
}> = ({
  open,
  onClose,
  onSubmit,
  isLoading,
  ticketTypes,
  isLoadingTicketTypes,
}) => {
  const { t } = useTranslation("settings");
  const { register, handleSubmit, reset, control } =
    useForm<CreateTicketFormData>();

  const handleClose = () => {
    onClose();
    reset();
  };

  const handleFormSubmit = (data: CreateTicketFormData) => {
    onSubmit(data);
    handleClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-[#09090b] border border-white/10 rounded-xl p-6 w-full max-w-lg mx-4"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">
                {t("settings.support.createTitle")}
              </h3>
              <button
                onClick={handleClose}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  {t("settings.support.formTitle")}
                </label>
                <input
                  {...register("title", { required: "Title is required" })}
                  placeholder={t("settings.support.formTitlePlaceholder")}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  {t("settings.support.ticketType")}
                </label>
                <Controller
                  name="ticket_type"
                  control={control}
                  rules={{
                    required: "Ticket type is required",
                  }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      value={
                        field.value !== undefined ? String(field.value) : ""
                      }
                      options={
                        isLoadingTicketTypes
                          ? [
                              {
                                label: t("settings.common.loading"),
                                value: "loading",
                                disabled: true,
                              },
                            ]
                          : ticketTypes.map((type) => ({
                              label: type.name,
                              value: type.id.toString(),
                            }))
                      }
                      placeholder={t("settings.common.selectPlaceholder")}
                    />
                  )}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  {t("settings.support.priority")}
                </label>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={[
                        {
                          label: t("settings.support.priorities.low"),
                          value: "low",
                        },
                        {
                          label: t("settings.support.priorities.medium"),
                          value: "medium",
                        },
                        {
                          label: t("settings.support.priorities.high"),
                          value: "high",
                        },
                      ]}
                      placeholder={t("settings.common.selectPlaceholder")}
                    />
                  )}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 bg-white/10 text-white px-4 py-3 rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  {t("settings.common.cancel")}
                </button>
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-white text-black px-4 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      {t("settings.support.creating")}...
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      {t("settings.support.create")}
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const TicketCard: React.FC<{
  ticket: SupportTicketInterface;
  onClose: (id: number) => void;
  isClosing: boolean;
  onClick: (id: number) => void;
}> = ({ ticket, onClose, isClosing, onClick }) => {
  const { t, i18n } = useTranslation("settings");

  const getPriorityText = (priority: string) =>
    t(`settings.support.priorities.${priority.toLowerCase()}`);
  const getStatusText = (status: string) =>
    t(`settings.support.ticketDetails.${status.replace("_", "")}`);

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: "bg-red-500/20 text-red-300 border-red-500/30",
      medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
      low: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    };
    return colors[priority as keyof typeof colors] || colors.low;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      closed: "bg-gray-500/20 text-gray-300 border-gray-500/30",
      in_progress: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
      open: "bg-green-500/20 text-green-300 border-green-500/30",
    };
    return colors[status as keyof typeof colors] || colors.open;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "closed":
        return <CheckCircle size={16} />;
      case "in_progress":
        return <Clock size={16} />;
      default:
        return <AlertCircle size={16} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm cursor-pointer"
      onClick={() => onClick(ticket.id)}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-white pr-4">
            {ticket.title}
          </h3>
          <div className="flex gap-2 flex-shrink-0">
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                ticket.priority
              )}`}
            >
              {getPriorityText(ticket.priority)}
            </span>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                ticket.status
              )} flex items-center gap-1`}
            >
              {getStatusIcon(ticket.status)}
              {getStatusText(ticket.status)}
            </span>
          </div>
        </div>
        <p className="text-white/60 text-sm">
          {t("settings.support.ticketCreated")}:{" "}
          {new Date(ticket.created_at).toLocaleDateString(
            i18n.language === "fa" ? "fa-IR" : "en-US"
          )}
        </p>
        {ticket.status !== "closed" && (
          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.stopPropagation();
                onClose(ticket.id);
              }}
              disabled={isClosing}
              className="bg-red-500/20 text-red-300 border border-red-500/30 px-4 py-2 rounded-xl font-medium hover:bg-red-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isClosing ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {t("settings.support.closing")}...
                </>
              ) : (
                <>
                  <X size={16} />
                  {t("settings.support.close")}
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const SupportSettings: React.FC = () => {
  const { t } = useTranslation("settings");
  const [createTicketOpen, setCreateTicketOpen] = useState(false);
  const navigate = useNavigate();
  const {
    supportTickets,
    ticketTypes,
    isLoadingTickets,
    isLoadingTicketTypes,
    createTicket,
    closeTicket,
    isCreatingTicket,
    isClosingTicket,
  } = useSupport();

  const handleCreateTicket = (data: CreateTicketFormData) => {
    createTicket(data);
  };

  const handleCloseTicket = (ticketId: number) => {
    if (window.confirm(t("settings.support.confirmClose"))) {
      closeTicket(ticketId);
    }
  };

  const handleClick = (ticketId: number) => {
    navigate(`/settings/support/${ticketId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <HelpCircle size={24} className="text-white/80" />
          <h2 className="text-xl font-semibold text-white">
            {t("settings.support.title")}
          </h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setCreateTicketOpen(true)}
          className="bg-white text-black px-4 py-2 rounded-xl font-medium hover:bg-white/90 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          {t("settings.support.create")}
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {isLoadingTickets ? (
          <div className="flex justify-center py-12">
            <svg
              className="animate-spin h-8 w-8 text-white/60"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        ) : supportTickets && supportTickets.results.length > 0 ? (
          <div className="space-y-4">
            {supportTickets.results.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onClose={handleCloseTicket}
                isClosing={isClosingTicket}
                onClick={handleClick}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-12 text-center backdrop-blur-sm"
          >
            <HelpCircle size={48} className="text-white/40 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">
              {t("settings.support.noTickets")}
            </h3>
            <p className="text-white/60 mb-6">
              {t("settings.support.noTicketsDesc")}
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCreateTicketOpen(true)}
              className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors flex items-center gap-2 mx-auto"
            >
              <Plus size={16} />
              {t("settings.support.createFirst")}
            </motion.button>
          </motion.div>
        )}
      </motion.div>
      <CreateTicketDialog
        open={createTicketOpen}
        onClose={() => setCreateTicketOpen(false)}
        onSubmit={handleCreateTicket}
        isLoading={isCreatingTicket}
        ticketTypes={ticketTypes || []}
        isLoadingTicketTypes={isLoadingTicketTypes}
      />
    </motion.div>
  );
};

export default SupportSettings;
