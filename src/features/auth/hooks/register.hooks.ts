import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { RegisterRequest } from "../types/auth.types";
import { registerRequest } from "../api/auth.api";

export const useRegister = () => {
  const navigate = useNavigate();

  return useMutation<void, Error, RegisterRequest>({
    mutationFn: async ({
      username,
      email,
      password1,
      password2,
    }: RegisterRequest) => {
      await registerRequest({ username, email, password1, password2 });
    },
    onSuccess: () => {
      setTimeout(() => navigate("/auth/sign-in"), 3000);
    },
  });
};
