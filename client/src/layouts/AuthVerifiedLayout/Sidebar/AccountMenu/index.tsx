import React from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { Logout, Settings } from "@/assets/icons";
import {
  Avatar,
  Button,
  ClickAwayListener,
  Divider,
  Dropdown,
} from "@/components";
import { selectEmail, selectUsername } from "@/domain/auth/selectors";
import { logout } from "@/domain/auth/thunks";
import { PATHS } from "@/routes/paths";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { AccountMenuProps } from "./interface";
import {
  ACCOUNT_MENU_LABEL,
  MENU_DURATION,
  SETTINGS_BUTTON_TEXT,
  SIGN_OUT_BUTTON_TEXT,
} from "./constants";
import styles from "./styles.module.scss";

export default function AccountMenu({
  isCollapsed,
  onSelect,
}: AccountMenuProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const username = useAppSelector(selectUsername);
  const email = useAppSelector(selectEmail);
  const [isOpen, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const settingsRef = React.useRef<HTMLButtonElement>(null);
  const signOutRef = React.useRef<HTMLButtonElement>(null);
  const focusLast = React.useRef(false);
  const menuId = React.useId();
  const label = `${ACCOUNT_MENU_LABEL}: ${username}`;

  const closeMenu = React.useCallback((): void => setOpen(false), []);

  React.useLayoutEffect(() => {
    if (isOpen) {
      const item = focusLast.current ? signOutRef : settingsRef;
      item.current?.focus();
    }
  }, [isOpen]);

  const onTriggerKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (
    event,
  ) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;

    event.preventDefault();
    focusLast.current = event.key === "ArrowUp";
    setOpen(true);
  };

  const onMenuKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") {
        event.stopPropagation();
        event.preventDefault();
      }
      closeMenu();
      triggerRef.current?.focus({ preventScroll: true });
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const item = event.key === "Home" ? settingsRef : signOutRef;
      item.current?.focus();
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const next =
        event.target === settingsRef.current ? signOutRef : settingsRef;
      next.current?.focus();
    }
  };

  const onSettingsClick = (): void => {
    closeMenu();
    onSelect();
    navigate(PATHS.SETTINGS);
  };

  const onSignOutClick = (): void => {
    closeMenu();
    onSelect();
    dispatch(logout());
  };

  return (
    <ClickAwayListener<HTMLDivElement> onClickAway={closeMenu}>
      {(ref) => (
        <div className={styles.account} ref={ref}>
          <Button
            ref={triggerRef}
            className={clsx(styles.trigger, {
              [styles.collapsed]: isCollapsed,
            })}
            aria-label={label}
            aria-haspopup="menu"
            aria-expanded={isOpen}
            aria-controls={isOpen ? menuId : undefined}
            title={label}
            onKeyDown={onTriggerKeyDown}
            onClick={() => {
              focusLast.current = false;
              setOpen((prev) => !prev);
            }}
          >
            <Avatar username={username} className={styles.triggerAvatar} />
            <span className={styles.name}>{username}</span>
          </Button>
          <Dropdown
            id={menuId}
            className={styles.menu}
            isOpen={isOpen}
            animationDuration={MENU_DURATION}
            role="menu"
            aria-label={label}
            inert={!isOpen}
            aria-hidden={!isOpen}
            onKeyDown={onMenuKeyDown}
          >
            <div className={styles.profile}>
              <Avatar username={username} />
              <div className={styles.identity}>
                <span className={styles.name}>{username}</span>
                <span className={styles.email}>{email}</span>
              </div>
            </div>
            <Divider className={styles.separator} />
            <Button
              fullWidth
              ref={settingsRef}
              tabIndex={-1}
              role="menuitem"
              className={styles.item}
              startIcon={{ content: <Settings aria-hidden="true" /> }}
              onClick={onSettingsClick}
            >
              {SETTINGS_BUTTON_TEXT}
            </Button>
            <Divider className={styles.separator} />
            <Button
              fullWidth
              ref={signOutRef}
              tabIndex={-1}
              role="menuitem"
              className={styles.item}
              startIcon={{ content: <Logout aria-hidden="true" /> }}
              onClick={onSignOutClick}
            >
              {SIGN_OUT_BUTTON_TEXT}
            </Button>
          </Dropdown>
        </div>
      )}
    </ClickAwayListener>
  );
}
