import React from "react";
import styles from "./styles.module.scss";
import { Button } from "@/components";
import { ELEMENTS_LIST } from "./constants";
import { getOAuthLoginUrl } from "@/domain/auth/api";

export default function ButtonsBlock(): React.ReactElement {
  return (
    <div className={styles.buttonsBlockContainer}>
      {ELEMENTS_LIST.map(({ icon: Icon, provider, label, ...other }) => (
        <Button
          key={provider}
          fullWidth
          variant="outlined"
          className={styles.buttonContainer}
          startIcon={{ content: <Icon /> }}
          onClick={() => {
            window.location.href = getOAuthLoginUrl(
              provider,
              window.location.href,
            );
          }}
          {...other}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
