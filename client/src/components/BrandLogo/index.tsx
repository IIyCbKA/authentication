import React from "react";
import { Logotype } from "@/assets/icons";
import styles from "./styles.module.scss";

export default function BrandLogo(): React.ReactElement {
  return (
    <Logotype className={styles.logo} aria-hidden="true" focusable="false" />
  );
}
