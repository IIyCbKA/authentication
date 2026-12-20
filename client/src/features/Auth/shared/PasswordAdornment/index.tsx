import React from "react";
import styles from "./styles.module.scss";
import { IconButton } from "@/components";
import { CloseEye, OpenEye } from "@/assets/icons";
import { PasswordAdornmentProps } from "./interface";
import { SHOW_PASSWORD_LABEL, HIDE_PASSWORD_LABEL } from "./constants";

function InnerPasswordAdornment(
  { isShow, ...other }: PasswordAdornmentProps,
  ref: React.ForwardedRef<HTMLButtonElement>,
): React.ReactElement {
  return (
    <IconButton
      ref={ref}
      className={styles.passwordInput}
      aria-label={isShow ? HIDE_PASSWORD_LABEL : SHOW_PASSWORD_LABEL}
      aria-pressed={isShow}
      {...other}
    >
      {isShow ? <CloseEye /> : <OpenEye />}
    </IconButton>
  );
}

const PasswordAdornment = React.forwardRef<
  HTMLButtonElement,
  PasswordAdornmentProps
>(InnerPasswordAdornment);

export default PasswordAdornment;
