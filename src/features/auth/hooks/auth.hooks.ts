import { useEffect, useMemo } from "react";
import { useAuthStore } from "../store/auth.store";
import { useAuthApi } from "../api/auth.api";

export const useAuth = () => {
  const authStore = useAuthStore();
  const { access, clearAuth } = authStore;
  // Keep API methods stable to avoid re-triggering effects on every render
  const { verifyToken } = useMemo(() => useAuthApi(), []);

  useEffect(() => {
    const validateAuthState = async () => {
      if (!access) return;
      try {
        const isValid = await verifyToken(access);
        if (!isValid) clearAuth();
      } catch (error) {
        clearAuth();
      }
    };

    // Run only when access token changes
    validateAuthState();
  }, [access, verifyToken, clearAuth]);

  return authStore;
};
