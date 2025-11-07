import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle,
  Clock,
  DollarSign,
  Eye,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useOrderHistory } from "../hooks/useOrderHistory";
import { OrderHistoryInterface } from "../types/settings.types";

const OrderHistory: React.FC = () => {
  const { t, i18n } = useTranslation("settings");
  const { orders, isLoading } = useOrderHistory();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-green-400" />;
      case "pending":
        return <Clock size={16} className="text-yellow-400" />;
      case "failed":
        return <XCircle size={16} className="text-red-400" />;
      default:
        return <Clock size={16} className="text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return t("settings.orderHistory.status.completed");
      case "pending":
        return t("settings.orderHistory.status.pending");
      case "failed":
        return t("settings.orderHistory.status.failed");
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed: "bg-green-500/20 text-green-300 border-green-500/30",
      pending: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
      failed: "bg-red-500/20 text-red-300 border-red-500/30",
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  if (isLoading) {
    return (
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
    );
  }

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
          <ShoppingBag size={24} className="text-white/80" />
          <h2 className="text-xl font-semibold text-white">
            {t("settings.orderHistory.title")}
          </h2>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {orders && orders?.results?.length > 0 ? (
          <div className="space-y-4">
            {orders?.results?.map(
              (order: OrderHistoryInterface, index: number) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 3), duration: 0.5 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-white/10 rounded-lg">
                        <ShoppingBag size={20} className="text-white/80" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-medium text-white">
                            #{order.id}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                              order.order_status
                            )} flex items-center gap-1`}
                          >
                            {getStatusIcon(order.order_status)}
                            {getStatusText(order.order_status)}
                          </span>
                        </div>
                        <p className="text-white/80 mb-2">
                          {order.license.title} - {order.license.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-white/60">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            {new Date(order.order_date).toLocaleDateString(
                              i18n.language === "fa" ? "fa-IR" : "en-US"
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign size={14} />
                            {order.final_price.toFixed(2)}
                          </div>
                          <div className="text-white/60">
                            {t("settings.orderHistory.payment")}{" "}
                            {order.payment_method}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-white/10 text-white px-3 py-2 rounded-xl font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
                      >
                        <Eye size={14} />
                        {t("settings.orderHistory.view")}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-12 text-center backdrop-blur-sm"
          >
            <ShoppingBag size={48} className="text-white/40 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">
              {t("settings.orderHistory.noOrders")}
            </h3>
            <p className="text-white/60">
              {t("settings.orderHistory.noOrdersDesc")}
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default OrderHistory;
