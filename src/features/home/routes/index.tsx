import React, { Suspense } from "react";
import { RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";

const HomePage = React.lazy(() => import("../pages/HomePage"));

const homeRoutes: RouteObject[] = [
  {
    index: true,
    element: (
      <Suspense fallback={<PageLoader />}>
        <HomePage />
      </Suspense>
    ),
  },
];

export default homeRoutes;
