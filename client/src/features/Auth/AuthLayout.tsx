import React from "react";
import { Outlet } from "react-router-dom";
import styles from "./styles.module.scss";
import { PATHS } from "@/routes/paths";
import { BrandLogo, LinkTo } from "@/components";
import { BRAND_NAME } from "@/shared/config/constants";

export default function AuthLayout(): React.ReactElement {
  return (
    <div className={styles.authContentWrap}>
      <LinkTo
        className={styles.logo}
        to={PATHS.SIGN_IN}
        aria-label={BRAND_NAME}
      >
        <BrandLogo />
      </LinkTo>
      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}
