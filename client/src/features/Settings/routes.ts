import { RouteObject } from "react-router-dom";
import SettingsLayout from "./SettingsLayout";
import { PATHS } from "@/routes/paths";
import RootSettings from "@/features/Settings/pages/Root";

export const settingsRoutes: RouteObject[] = [
  {
    path: PATHS.SETTINGS,
    Component: SettingsLayout,
    children: [{ index: true, Component: RootSettings }],
  },
];
