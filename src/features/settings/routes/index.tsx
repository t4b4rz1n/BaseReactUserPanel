import React, { Suspense } from "react";
import { type RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";
import TicketDetailsPage from "../pages/TicketDetailsPage";

// Lazy load settings pages
const SettingsLayout = React.lazy(() => import("../pages/SettingsLayout"));
const ProfilePage = React.lazy(() => import("../pages/ProfilePage"));
const TeamsPage = React.lazy(() => import("../sections/teams/pages/TeamsPage"));
const SupportPage = React.lazy(() => import("../pages/SupportPage"));
const BillingPage = React.lazy(() => import("../pages/BillingPage"));
const OrderHistoryPage = React.lazy(() => import("../pages/OrderHistoryPage"));
const NotificationsPage = React.lazy(
  () => import("../pages/NotificationsPage")
);

const settingsRoutes: RouteObject[] = [
  {
    path: "/settings",
    element: (
      <Suspense fallback={<PageLoader />}>
        <SettingsLayout />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageLoader />}>
            <ProfilePage />
          </Suspense>
        ),
      },
      {
        path: "teams/:id?",
        element: (
          <Suspense fallback={<PageLoader />}>
            <TeamsPage />
          </Suspense>
        ),
      },
      {
        path: "support",
        element: (
          <Suspense fallback={<PageLoader />}>
            <SupportPage />
          </Suspense>
        ),
      },
      {
        path: "support/:id",
        element: (
          <Suspense fallback={<PageLoader />}>
            <TicketDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "billing",
        element: (
          <Suspense fallback={<PageLoader />}>
            <BillingPage />
          </Suspense>
        ),
      },
      {
        path: "order-history",
        element: (
          <Suspense fallback={<PageLoader />}>
            <OrderHistoryPage />
          </Suspense>
        ),
      },
      {
        path: "notifications",
        element: (
          <Suspense fallback={<PageLoader />}>
            <NotificationsPage />
          </Suspense>
        ),
      },
    ],
  },
];

export default settingsRoutes;
