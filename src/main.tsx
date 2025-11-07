import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CustomizedSnackbar from "./components/CustomizedSnackbar.tsx";
import { queryClient } from "./core/config/queryClient.ts";
import { AppRouter } from "./core/router/AppRouter.tsx";
import { AuthInitializer } from "./features/auth/components";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthInitializer />
      <AppRouter />
      <CustomizedSnackbar />
    </QueryClientProvider>
  </StrictMode>
);
