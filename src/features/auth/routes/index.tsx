import React, { Suspense } from "react";
import { type RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";

// Lazy load auth pages
const LoginPage = React.lazy(() => import("../pages/LoginPage"));
const RegisterPage = React.lazy(() => import("../pages/RegisterPage"));

const authRoutes: RouteObject[] = [
  {
    path: "/auth/sign-in",
    element: (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: "/auth/sign-up",
    element: (
      <Suspense fallback={<PageLoader />}>
        <RegisterPage />
      </Suspense>
    ),
  },
];

export default authRoutes;
