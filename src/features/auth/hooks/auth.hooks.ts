import { useEffect } from "react";
import { useAuthStore } from "../store/auth.store";
import { verifyToken } from "../api/auth.api";

export const useAuth = () => {
  const authStore = useAuthStore();
  const { access, clearAuth } = authStore;

  useEffect(() => {
    const validateAuthState = async () => {
      if (!access) return;
      try {
        const isValid = await verifyToken(access);
        if (!isValid) clearAuth();
      } catch {
        clearAuth();
      }
    };

    validateAuthState();
  }, [access, clearAuth]);

  return authStore;
};
