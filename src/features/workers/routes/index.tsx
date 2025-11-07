import React, { Suspense } from "react";
import { RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";

const WorkerGroupsPage = React.lazy(() => import("../pages/WorkerGroupsPage"));
const WorkerGroupDetailsPage = React.lazy(
  () => import("../pages/WorkerGroupDetailsPage")
);

const workersRoutes: RouteObject[] = [
  {
    path: "/workers",
    element: (
      <Suspense fallback={<PageLoader />}>
        <WorkerGroupsPage />
      </Suspense>
    ),
  },
  {
    path: "/workers/:workerId",
    element: (
      <Suspense fallback={<PageLoader />}>
        <WorkerGroupDetailsPage />
      </Suspense>
    ),
  },
];

export default workersRoutes;
