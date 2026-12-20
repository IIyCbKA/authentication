import React from "react";
import sectionStyles from "../styles.module.scss";
import styles from "./styles.module.scss";
import { UsernameModalProps } from "./interface";
import { Button, Input, Modal, Typography } from "@/components";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { usernameUpdate } from "@/domain/auth/thunks";
import { selectUsername } from "@/domain/auth/selectors";
import {
  CLOSE_BUTTON_LABEL,
  CONTINUE_BUTTON_TEXT,
  CURRENT_USERNAME_LABEL,
  MODAL_TITLE,
  NEW_USERNAME_LABEL,
  NEW_USERNAME_PLACEHOLDER,
  NOTE,
} from "./constants";
import { EMPTY_STRING } from "@/shared/config/constants";
import { validateNonEmpty } from "@/domain/auth/validators";

export default function UsernameModal({
  isOpen,
  onClose,
}: UsernameModalProps): React.ReactElement {
  const username = useAppSelector(selectUsername);
  const dispatch = useAppDispatch();
  const [newUsername, setNewUsername] = React.useState<string>(EMPTY_STRING);
  const [isProcessing, setProcessing] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | undefined>(undefined);
  const opening = React.useRef(0);
  const newUsernameRef = React.useRef<HTMLInputElement | null>(null);

  React.useLayoutEffect(() => {
    if (!isOpen) return;
    opening.current += 1;
    setNewUsername(EMPTY_STRING);
    setError(undefined);
    newUsernameRef.current?.focus();
  }, [isOpen]);

  const onNewUsernameChange: (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => void = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setNewUsername(e.target.value);
    if (error) setError(undefined);
  };

  const onSubmit: React.SubmitEventHandler<HTMLFormElement> = async (
    e,
  ): Promise<void> => {
    e.preventDefault();
    if (isProcessing) return;

    const validation = validateNonEmpty(newUsername);
    setError(validation);
    if (validation) {
      newUsernameRef.current?.focus();
      return;
    }

    const submittedOpening = opening.current;
    setProcessing(true);
    try {
      await dispatch(usernameUpdate({ username: newUsername })).unwrap();
      if (submittedOpening === opening.current) onClose();
    } catch {
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      withCloseButton
      className={sectionStyles.backdrop}
      aria-labelledby="username-modal-title"
      rootProps={{ className: sectionStyles.modal }}
      closeButtonProps={{ "aria-label": CLOSE_BUTTON_LABEL }}
    >
      <Typography
        variant={"h2"}
        id="username-modal-title"
        className={styles.title}
      >
        {MODAL_TITLE}
      </Typography>
      <form className={styles.modalContent} onSubmit={onSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="currentUsername">{CURRENT_USERNAME_LABEL}</label>
          <Input
            id="currentUsername"
            fullWidth
            disabled
            onlyDisabled
            value={username}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="newUsername">{NEW_USERNAME_LABEL}</label>
          <Input
            fullWidth
            ref={newUsernameRef}
            name={"newUsername"}
            autoComplete={"username"}
            value={newUsername}
            onChange={onNewUsernameChange}
            placeholder={NEW_USERNAME_PLACEHOLDER}
            error={Boolean(error)}
            helperText={error}
          />
        </div>
        <Button
          fullWidth
          type={"submit"}
          variant={"contained"}
          isLoading={isProcessing}
          className={styles.submitButton}
        >
          {CONTINUE_BUTTON_TEXT}
        </Button>
      </form>
      <span className={styles.note}>{NOTE}</span>
    </Modal>
  );
}
