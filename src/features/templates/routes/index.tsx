import React, { Suspense } from "react";
import { RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";
import "../styles.css";

const TemplatesPage = React.lazy(() => import("../pages/TemplatesPage"));

const templatesRoutes: RouteObject[] = [
  {
    path: "/templates",
    element: (
      <Suspense fallback={<PageLoader />}>
        <TemplatesPage />
      </Suspense>
    ),
  },
];

export default templatesRoutes;
