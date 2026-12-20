import React from "react";
import { DeleteIcon } from "@/assets/icons";
import { Button, Modal, Typography } from "@/components";
import { selectAuthStatus, selectUsername } from "@/domain/auth/selectors";
import { deleteAccount } from "@/domain/auth/thunks";
import ControlRow from "@/features/Settings/components/ControlRow";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  CANCEL_BUTTON,
  confirmMessage,
  CONFIRM_TITLE,
  DELETE_BUTTON,
  DELETE_DESCRIPTION,
  DELETE_TITLE,
  SECTION_TITLE,
} from "./constants";
import sectionStyles from "../styles.module.scss";
import styles from "./styles.module.scss";

export default function DeleteAccount(): React.ReactElement {
  const dispatch = useAppDispatch();
  const username = useAppSelector(selectUsername);
  const pending = useAppSelector(selectAuthStatus) === "loading";
  const [isOpen, setOpen] = React.useState(false);
  const cancelRef = React.useRef<HTMLButtonElement>(null);

  React.useLayoutEffect(() => {
    if (isOpen) cancelRef.current?.focus();
  }, [isOpen]);

  const close = () => setOpen(false);
  const confirm = () => {
    if (!isOpen || pending) return;
    close();
    void dispatch(deleteAccount());
  };

  return (
    <section aria-labelledby="account-settings-title">
      <h2 id="account-settings-title" className={sectionStyles.title}>
        {SECTION_TITLE}
      </h2>
      <div className={sectionStyles.settingsPanel}>
        <ControlRow
          withoutTopDivider
          withoutBottomDivider
          title={DELETE_TITLE}
          info={DELETE_DESCRIPTION}
          iconProps={{
            className: styles.icon,
            children: <DeleteIcon aria-hidden="true" />,
          }}
          buttonProps={{
            children: DELETE_BUTTON,
            className: styles.deleteButton,
            "aria-haspopup": "dialog",
            disabled: pending,
            onClick: () => setOpen(true),
          }}
        />
      </div>
      <Modal
        isOpen={isOpen}
        onClose={close}
        role="alertdialog"
        aria-labelledby="delete-account-title"
        aria-describedby="delete-account-description"
        className={sectionStyles.backdrop}
        rootProps={{ className: sectionStyles.modal }}
      >
        <Typography
          id="delete-account-title"
          variant="h2"
          className={styles.title}
        >
          {CONFIRM_TITLE}
        </Typography>
        <p id="delete-account-description" className={styles.description}>
          {confirmMessage(username)}
        </p>
        <div className={styles.actions}>
          <Button ref={cancelRef} variant="outlined" onClick={close}>
            {CANCEL_BUTTON}
          </Button>
          <Button
            variant="contained"
            className={styles.confirmButton}
            disabled={pending}
            onClick={confirm}
          >
            {DELETE_TITLE}
          </Button>
        </div>
      </Modal>
    </section>
  );
}
