import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { ApiService } from "../../../core/api/apiService";

const verifyPayment = (params: string) => {
  return ApiService.get(`license/payment/verify/?${params}`);
};

export const useVerifyPurchase = () => {
  const [searchParams] = useSearchParams();
  const authority = searchParams.get("Authority");
  const status = searchParams.get("Status");
  const npID = searchParams.get("NP_id");

  const params = authority
    ? `Authority=${authority}&Status=${status}`
    : `NP_id=${npID}`;

  const { isError, error, isSuccess, isLoading } = useQuery({
    queryKey: ["verify-payment", params],
    queryFn: () => verifyPayment(params),
    enabled: !!(authority || npID),
    retry: false,
  });

  return { isError, error, isSuccess, isLoading };
};
