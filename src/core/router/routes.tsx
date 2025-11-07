import type { RouteObject } from "react-router-dom";
import PageLoader from "../../components/PageLoader";
import authRoutes from "../../features/auth/routes/index";
import { MainLayout } from "../../features/layout";
import { settingsRoutes } from "../../features/settings";
import { workersRoutes } from "../../features/workers";
import { Suspense } from "react";
import { scansRoutes } from "../../features/scans";
import homeRoutes from "../../features/home/routes";
import { templatesRoutes } from "../../features/templates";
import { assetsRoutes } from "../../features/assets";
import callbacksRoutes from "../../features/callbacks/routes";

export const routes: RouteObject[] = [
  ...authRoutes,
  ...callbacksRoutes,
  {
    path: "/",
    element: (
      <Suspense fallback={<PageLoader />}>
        <MainLayout />
      </Suspense>
    ),
    children: [
      ...settingsRoutes,
      ...workersRoutes,
      ...scansRoutes,
      ...homeRoutes,
      ...templatesRoutes,
      ...assetsRoutes,
    ],
  },
];

export const getRoutes = (): RouteObject[] => {
  return routes;
};
