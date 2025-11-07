import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuthStore } from "../../auth/store/auth.store";
import { useMutation } from "@tanstack/react-query";
import { ApiService } from "../../../core/api/apiService";
import { LoginResponse } from "../../auth/types/auth.types";

const exchangeCodeForToken = (code: string): Promise<LoginResponse> => {
  return ApiService.post<LoginResponse>("auth/github/access-token/", {
    code,
  }).then((res) => res.data);
};

export const useGithubCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setAuthData = useAuthStore((state) => state.setAuthData);
  const code = searchParams.get("code");

  const { mutate, isError, error } = useMutation<LoginResponse, Error, string>({
    mutationFn: exchangeCodeForToken,
    onSuccess: (data) => {
      setAuthData({
        user: data.user,
        access: data.access,
        isAuthenticated: true,
      });
      navigate("/", { replace: true });
    },
  });

  useEffect(() => {
    if (code) {
      mutate(code);
    } else {
      navigate("/auth/sign-in", { replace: true });
    }
  }, [code, navigate, mutate]);

  return { isError, error };
};
