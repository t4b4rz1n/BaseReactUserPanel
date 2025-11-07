import { useEffect, useRef } from "react";
import { useAuthStore } from "../../auth/store/auth.store";

const ALLOWED_ORIGIN = import.meta.env.VITE_API_ALLOWED_ORIGIN

export const useVerifyAccessToken = () => {
  const setAuthData = useAuthStore((state) => state.setAuthData);
  const isProcessedRef = useRef(false);

  useEffect(() => {
    let redirectTimer: number;

    const handleMessage = (event: MessageEvent) => {
      if (isProcessedRef.current) return;

      if (ALLOWED_ORIGIN !== event.origin) {
        console.error("Unauthorized origin:", event.origin);
        return;
      }

      if (event.data?.action === "save" && event.data?.key === "authData") {
        isProcessedRef.current = true;
        try {
          const { accessToken, user } = event.data.value;

          setAuthData({
            user: user,
            access: accessToken,
            isAuthenticated: true,
          });

          window.location.href = "/";
        } catch (err) {
          console.error("Failed to process authentication data:", err);
        }
      }
    };

    redirectTimer = window.setTimeout(() => {
      window.location.href = "/";
    }, 5000);

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
      clearTimeout(redirectTimer);
    };
  }, [setAuthData]);
};
