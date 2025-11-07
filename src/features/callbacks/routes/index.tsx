import React, { Suspense } from "react";
import { RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";

const GithubCallbackPage = React.lazy(
  () => import("../pages/GithubCallbackPage")
);
const VerifyPurchaseLicensesPage = React.lazy(
  () => import("../pages/VerifyPurchaseLicensesPage")
);

const VerifyAccessTokenPage = React.lazy(
  () => import("../pages/VerifyAccessTokenPage")
);

const callbacksRoutes: RouteObject[] = [
  {
    path: "/auth/github-callback",
    element: (
      <Suspense fallback={<PageLoader />}>
        <GithubCallbackPage />
      </Suspense>
    ),
  },
  {
    path: "/vpl",
    element: (
      <Suspense fallback={<PageLoader />}>
        <VerifyPurchaseLicensesPage />
      </Suspense>
    ),
  },

  {
    path: "/auth/verify-token",
    element: (
      <Suspense fallback={<PageLoader />}>
        <VerifyAccessTokenPage />
      </Suspense>
    ),
  },
];

export default callbacksRoutes;
