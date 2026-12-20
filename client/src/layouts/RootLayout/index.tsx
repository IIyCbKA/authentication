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
  const isAuthPage = useMatch(`${PATHS.AUTH}/*`) !== null;
  const previous = React.useRef(preference);

  React.useLayoutEffect(() => {
    applyTheme(
      isAuthPage ? "dark" : preference,
      !isAuthPage && previous.current !== preference,
    );
    previous.current = preference;
  }, [isAuthPage, preference]);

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
