import { createElement } from "react";
import {
  createBrowserRouter,
  Outlet,
  replace,
  type RouteObject,
} from "react-router-dom";
import { PATHS } from "./paths";
import { AnonGuard, AuthVerifiedGuard, IndexLoader } from "./guards";
import { authRoutes } from "@/features/Auth/routes";
import { homeRoutes } from "@/features/Home/routes";
import { LoadingOverlay } from "@/components";
import AuthVerifiedLayout from "@/layouts/AuthVerifiedLayout";
import RootLayout from "@/layouts/RootLayout";
import { settingsRoutes } from "@/features/Settings/routes";

const Fallback = () => createElement(LoadingOverlay);
const Empty = () => null;

const appRoutes: RouteObject[] = [
  {
    path: PATHS.DEFAULT,
    Component: RootLayout,
    HydrateFallback: Fallback,
    children: [
      { index: true, loader: IndexLoader, Component: Empty },

      {
        HydrateFallback: Fallback,
        loader: AnonGuard,
        Component: Outlet,
        children: [...authRoutes],
      },

      {
        HydrateFallback: Fallback,
        loader: AuthVerifiedGuard,
        Component: AuthVerifiedLayout,
        children: [...homeRoutes, ...settingsRoutes],
      },

      { path: "/account", loader: () => replace(PATHS.SETTINGS) },
      { path: PATHS.OTHER_PATHS, loader: IndexLoader, Component: Empty },
    ],
  },
];

export const router = createBrowserRouter(appRoutes);
