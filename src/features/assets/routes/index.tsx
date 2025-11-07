import React, { Suspense } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import PageLoader from "../../../components/PageLoader";
import InventoryPage from "../pages/InventoryPage";
import TechnologiesPage from "../pages/TechnologiesPage";

const AssetGroupsPage = React.lazy(() => import("../pages/AssetGroupsPage"));
const AssetDetailsPage = React.lazy(() => import("../pages/AssetDetailsPage"));
const AssetLoadingPage = React.lazy(() => import("../pages/AssetLoadingPage"));
const AssetsPage = React.lazy(() => import("../pages/AssetsPage"));
const AssetsOverviewPage = React.lazy(
  () => import("../pages/AssetsOverviewPage")
);
const assetsRoutes: RouteObject[] = [
  {
    path: "/assets",
    element: (
      <Suspense fallback={<PageLoader />}>
        <AssetsPage />
      </Suspense>
    ),
    children: [
      { index: true, element: <Navigate to="groups" replace /> },
      { path: "groups", element: <AssetGroupsPage /> },
      { path: "inventory", element: <InventoryPage /> },
      { path: "technologies", element: <TechnologiesPage /> },
      { path: "overview", element: <AssetsOverviewPage /> },
    ],
  },
  {
    path: "/assets/:groupId",
    element: (
      <Suspense fallback={<PageLoader />}>
        <AssetDetailsPage />
      </Suspense>
    ),
  },
  {
    path: "/assets/:assetId/loading",
    element: (
      <Suspense fallback={<PageLoader />}>
        <AssetLoadingPage />
      </Suspense>
    ),
  },
];

export default assetsRoutes;
