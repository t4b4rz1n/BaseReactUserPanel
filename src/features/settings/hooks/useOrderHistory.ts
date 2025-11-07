import { useQuery } from "@tanstack/react-query";
import { billingApi } from "../api/settings.api";

export const useOrderHistory = () => {
  // Get order history
  const {
    data: orders,
    isLoading,
    refetch: refetchOrders,
  } = useQuery({
    queryKey: ["order-history"],
    queryFn: () => billingApi.getOrderHistory(),
    select: (response) => response.data, // Direct array from license/orders-history/
  });

  return {
    // Data
    orders,

    // Loading states
    isLoading,

    // Actions
    refetchOrders,
  };
};
