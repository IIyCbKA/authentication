import React from "react";
import CircularProgress from "@/components/Progress/CircularProgress";
import { LoadingOverlayProps } from "./interface";
import styles from "./styles.module.scss";
import clsx from "clsx";
import { LOADING_LABEL } from "./constants";

function LoadingOverlayInner(
  { overlayType = "fullpage", className, ...other }: LoadingOverlayProps,
  ref: React.ForwardedRef<HTMLDivElement>,
): React.ReactElement {
  const overlayStyles = clsx(styles.loadingOverlayRoot, className, {
    [styles.fullParent]: overlayType === "fullparent",
    [styles.fullPage]: overlayType === "fullpage",
  });

  return (
    <div
      ref={ref}
      role="status"
      aria-label={LOADING_LABEL}
      {...other}
      className={overlayStyles}
    >
      <CircularProgress />
    </div>
  );
}

const LoadingOverlay = React.forwardRef<HTMLDivElement, LoadingOverlayProps>(
  LoadingOverlayInner,
);

export default LoadingOverlay;
