import { useNavigate } from "react-router-dom";
import { useAuthApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";
import { useMutation } from "@tanstack/react-query";
import { LoginRequest, LoginResponse } from "../types/auth.types";

export const useLogin = () => {
  const { loginRequest } = useAuthApi();
  const setAuthData = useAuthStore((state) => state.setAuthData);
  const navigate = useNavigate();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: async ({ username, password }: LoginRequest) => {
      const response = await loginRequest({ username, password });
      return response;
    },
    onSuccess: (data) => {
      setAuthData({
        user: data.user,
        access: data.access,
        isAuthenticated: true,
      });

      navigate("/");
    },
  });
};
