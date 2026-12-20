import React from "react";
import Sidebar from "./Sidebar";
import styles from "./styles.module.scss";
import { Outlet } from "react-router-dom";
import { LoadingOverlay } from "@/components";
import { selectAuthStatus, selectIsAuth } from "@/domain/auth/selectors";
import { useAppSelector } from "@/store/hooks";

export default function AuthVerifiedLayout(): React.ReactElement {
  const isAuth = useAppSelector(selectIsAuth);
  const status = useAppSelector(selectAuthStatus);

  if (!isAuth) return <LoadingOverlay />;

  const pending = status === "loading";

  return (
    <>
      <div className={styles.layout} inert={pending}>
        <Sidebar />
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
      {pending && <LoadingOverlay />}
    </>
  );
}
