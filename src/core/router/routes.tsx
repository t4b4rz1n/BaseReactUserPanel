import { Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import PageLoader from "../../components/PageLoader";
import authRoutes from "../../features/auth/routes/index";
import { MainLayout } from "../../features/layout";

export const routes: RouteObject[] = [
  ...authRoutes,
  {
    path: "/",
    element: (
      <Suspense fallback={<PageLoader />}>
        <MainLayout />
      </Suspense>
    ),
    children: [],
  },
];

export const getRoutes = (): RouteObject[] => {
  return routes;
};
