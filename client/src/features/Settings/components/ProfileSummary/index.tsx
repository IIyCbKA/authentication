import React from "react";
import { Avatar } from "@/components";
import styles from "./styles.module.scss";
import { useAppSelector } from "@/store/hooks";
import { selectEmail, selectUsername } from "@/domain/auth/selectors";
import { ACCOUNT_LABEL } from "./constants";

export default function ProfileSummary(): React.ReactElement {
  const username = useAppSelector(selectUsername);
  const email = useAppSelector(selectEmail);

  return (
    <div className={styles.root}>
      <Avatar username={username} className={styles.avatar} />
      <div className={styles.description}>
        <span className={styles.label}>{ACCOUNT_LABEL}</span>
        <span className={styles.username}>{username}</span>
        <span className={styles.email}>{email}</span>
      </div>
    </div>
  );
}
