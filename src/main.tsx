// main.tsx
import { QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { RTL } from "./RTL.tsx";
import { queryClient } from "./core/config/queryClient.ts";
import { AppRouter } from "./core/router/AppRouter.tsx";
import { AuthInitializer } from "./features/auth/components";
import "./i18n.ts";
import "./index.css";
import CustomizedSnackbar from "./components/CustomizedSnackbar.tsx";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { StrictMode } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

createRoot(document.getElementById("root")!).render(
  <StrictMode> 
  <RTL>
    <QueryClientProvider client={queryClient}>
      <AuthInitializer />
      <AppRouter />
      <CustomizedSnackbar />
    </QueryClientProvider>
  </RTL>
  </StrictMode>
);