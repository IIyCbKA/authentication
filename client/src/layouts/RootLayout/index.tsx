import React from "react";
import {
  Outlet,
  ScrollRestoration,
  useMatch,
  useNavigation,
} from "react-router-dom";
import { PATHS } from "@/routes/paths";
import { applyTheme, useTheme } from "@/shared/theme";
import styles from "./styles.module.scss";
import { LoadingOverlay } from "@/components";

export default function RootLayout(): React.ReactElement {
  const preference = useTheme();
  const theme = useMatch(`${PATHS.AUTH}/*`) ? "dark" : preference;

  React.useLayoutEffect(() => {
    const apply = () => applyTheme(theme);
    apply();

    if (theme !== "system") return;
    const systemTheme = window.matchMedia("(prefers-color-scheme: light)");
    systemTheme.addEventListener("change", apply);
    return () => systemTheme.removeEventListener("change", apply);
  }, [theme]);

  const nav = useNavigation();
  const pending = nav.state !== "idle";

  return (
    <div className={styles.rootContainer}>
      {pending && <LoadingOverlay />}
      <Outlet />
      <ScrollRestoration />
    </div>
  );
}
