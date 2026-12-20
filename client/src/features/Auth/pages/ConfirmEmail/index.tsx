import React from "react";
import styles from "./styles.module.scss";
import { EMPTY_STRING } from "@/shared/config/constants";
import {
  CODE_PLACEHOLDER,
  CONFIRM_BUTTON_TEXT,
  TITLE_SCREEN,
} from "./constants";
import { useAppDispatch } from "@/store/hooks";
import { emailConfirm } from "@/domain/auth/thunks";
import ActionBar from "./ActionBar";
import { Input, Button, Typography } from "@/components";
import { validateNonEmpty } from "@/domain/auth/validators";
import type { ProcessingButton } from "./types.ts";

export default function ConfirmEmail(): React.ReactElement {
  const [code, setCode] = React.useState<string>(EMPTY_STRING);
  const [isProcessing, setProcessing] = React.useState<ProcessingButton | null>(
    null,
  );
  const [error, setError] = React.useState<string | undefined>(undefined);
  const codeRef = React.useRef<HTMLInputElement | null>(null);
  const dispatch = useAppDispatch();

  const onCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    setCode(e.target.value);
    if (error) setError(undefined);
  };

  const onSubmit: React.SubmitEventHandler<HTMLFormElement> = async (
    e,
  ): Promise<void> => {
    e.preventDefault();

    const newError: string | undefined = validateNonEmpty(code);
    setError(newError);

    if (newError) {
      codeRef.current?.focus();
      return;
    }

    setProcessing("confirm");
    try {
      await dispatch(emailConfirm({ code })).unwrap();
    } catch (e) {
      // The application notification listener displays the server error
    } finally {
      setProcessing(null);
    }
  };

  return (
    <div className={styles.rootContainer}>
      <Typography>{TITLE_SCREEN}</Typography>
      <form className={styles.formContainer} onSubmit={onSubmit} noValidate>
        <Input
          fullWidth
          ref={codeRef}
          name={"code"}
          autoComplete={"one-time-code"}
          inputMode={"numeric"}
          value={code}
          onChange={onCodeChange}
          aria-label={CODE_PLACEHOLDER}
          placeholder={CODE_PLACEHOLDER}
          error={Boolean(error)}
          helperText={error}
        />
        <Button
          isLoading={isProcessing === "confirm"}
          disabled={isProcessing !== null}
          fullWidth
          variant={"contained"}
          type={"submit"}
        >
          {CONFIRM_BUTTON_TEXT}
        </Button>
      </form>
      <ActionBar isProcessing={isProcessing} setProcessing={setProcessing} />
    </div>
  );
}
