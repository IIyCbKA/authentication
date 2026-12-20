import React from "react";
import clsx from "clsx";
import type { AvatarProps } from "./interface";
import styles from "./styles.module.scss";

export default function Avatar({
  username,
  className,
}: AvatarProps): React.ReactElement {
  const [initial] = username;

  return (
    <span className={clsx(styles.avatar, className)} aria-hidden="true">
      {initial?.toUpperCase()}
    </span>
  );
}
