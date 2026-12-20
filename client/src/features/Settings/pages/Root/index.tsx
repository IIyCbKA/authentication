import React from "react";
import styles from "./styles.module.scss";
import {
  CHANGE_BUTTON_TEXT,
  TITLE_SCREEN,
  USERNAME_ROW_TITLE,
} from "./constants";
import ControlRow from "@/features/Settings/components/ControlRow";
import { User } from "@/assets/icons";
import { useAppSelector } from "@/store/hooks";
import { selectUsername } from "@/domain/auth/selectors";
import UsernameModal from "./UsernameModal";
import Appearance from "./Appearance";
import DeleteAccount from "./DeleteAccount";

export default function RootSettings(): React.ReactElement {
  const username = useAppSelector(selectUsername);
  const [isUsernameOpen, setUsernameOpen] = React.useState(false);

  return (
    <div className={styles.sections}>
      <section aria-labelledby="profile-settings-title">
        <h2 id="profile-settings-title" className={styles.title}>
          {TITLE_SCREEN}
        </h2>
        <div className={styles.settingsPanel}>
          <ControlRow
            withoutTopDivider
            withoutBottomDivider
            title={USERNAME_ROW_TITLE}
            info={username}
            iconProps={{ children: <User aria-hidden="true" /> }}
            buttonProps={{
              children: CHANGE_BUTTON_TEXT,
              onClick: (): void => setUsernameOpen(true),
            }}
          />
        </div>
      </section>
      <Appearance />
      <DeleteAccount />
      <UsernameModal
        isOpen={isUsernameOpen}
        onClose={(): void => setUsernameOpen(false)}
      />
    </div>
  );
}
