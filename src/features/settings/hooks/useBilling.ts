import { useMutation, useQuery } from "@tanstack/react-query";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { billingApi } from "../api/settings.api";
import { PurchaseRequestData } from "../types/settings.types";

export const useBilling = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);

  // Get available licenses
  const {
    data: licenses,
    isLoading: isLoadingLicenses,
    refetch: refetchLicenses,
  } = useQuery({
    queryKey: ["licenses"],
    queryFn: () => billingApi.getLicenses(),
    select: (response) => response.data,
  });

  // Get active license with usage data
  const {
    data: activeLicense,
    isLoading: isLoadingActiveLicense,
    refetch: refetchActiveLicense,
  } = useQuery({
    queryKey: ["active-license"],
    queryFn: () => billingApi.getActiveLicense(),
    select: (response) => response.data, // Direct object, not wrapped in Response
  });

  // Get order history
  const {
    data: orderHistory,
    isLoading: isLoadingOrderHistory,
    refetch: refetchOrderHistory,
  } = useQuery({
    queryKey: ["order-history"],
    queryFn: () => billingApi.getOrderHistory(),
    select: (response) => response.data, // Direct array, not wrapped in Response
  });

  // Create payment request for license purchase
  const purchaseLicenseMutation = useMutation({
    mutationFn: (data: PurchaseRequestData) =>
      billingApi.createPaymentRequest(data),
    onSuccess: (response) => {
      // Redirect to payment gateway - response.data.data contains { url: string }
      if (response.data?.url) {
        window.location.href = response.data.url;
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to create payment request",
        severity: "error",
      });
    },
  });

  return {
    // Data
    licenses,
    activeLicense,
    orderHistory,

    // Loading states
    isLoadingLicenses,
    isLoadingActiveLicense,
    isLoadingOrderHistory,
    isLoading: isLoadingLicenses || isLoadingActiveLicense,

    // Actions
    purchaseLicense: purchaseLicenseMutation.mutate,
    refetchLicenses,
    refetchActiveLicense,
    refetchOrderHistory,

    // Mutation states
    isPurchasing: purchaseLicenseMutation.isPending,
  };
};
