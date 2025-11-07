import React, { Suspense } from "react";
import { RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";
import ScanLoadingPage from "../pages/ScanLoadingPage";

const ScansListPage = React.lazy(() => import("../pages/ScansListPage"));
const ScanDetailsPage = React.lazy(() => import("../pages/ScanDetailsPage"));

const scansRoutes: RouteObject[] = [
  {
    path: "/scans",
    element: (
      <Suspense fallback={<PageLoader />}>
        <ScansListPage />
      </Suspense>
    ),
  },
  {
    path: "/scans/:scanId",
    element: (
      <Suspense fallback={<PageLoader />}>
        <ScanDetailsPage />
      </Suspense>
    ),
  },
  {
    path: "/scans/:scanId/loading",
    element: (
      <Suspense fallback={<PageLoader />}>
        <ScanLoadingPage />
      </Suspense>
    ),
  },
];

export default scansRoutes;
