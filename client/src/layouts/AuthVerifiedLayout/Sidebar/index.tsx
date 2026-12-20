import React from "react";
import clsx from "clsx";
import { Link, useLocation } from "react-router-dom";
import { CloseSidebar, Logomark, OpenSidebar } from "@/assets/icons";
import { BrandLogo, IconButton } from "@/components";
import { PATHS } from "@/routes/paths";
import { BRAND_NAME } from "@/shared/config/constants";
import AccountMenu from "./AccountMenu";
import {
  CLOSE_LABEL,
  COLLAPSE_LABEL,
  EXPAND_LABEL,
  OPEN_LABEL,
  SIDEBAR_LABEL,
} from "./constants";
import styles from "./styles.module.scss";

export default function Sidebar(): React.ReactElement {
  const location = useLocation();
  const [media] = React.useState(() =>
    window.matchMedia(`(max-width: ${styles.mobileWidth})`),
  );
  const [isMobile, setMobile] = React.useState(media.matches);
  const [isCollapsed, setCollapsed] = React.useState(false);
  const [isOpen, setOpen] = React.useState(false);
  const drawerRef = React.useRef<HTMLDialogElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const sidebarId = React.useId();
  const collapsed = !isMobile && isCollapsed;
  const ToggleIcon = collapsed ? OpenSidebar : CloseSidebar;
  const toggleLabel = collapsed ? EXPAND_LABEL : COLLAPSE_LABEL;

  React.useEffect(() => {
    const onResize = (): void => {
      setMobile(media.matches);
      setOpen(false);
    };

    media.addEventListener("change", onResize);
    return () => media.removeEventListener("change", onResize);
  }, [media]);

  React.useLayoutEffect(() => {
    if (isOpen) {
      drawerRef.current?.showModal();
      closeRef.current?.focus({ preventScroll: true });
    } else {
      drawerRef.current?.close();
    }
  }, [isOpen]);

  const closeDrawer = (): void => setOpen(false);

  React.useEffect(() => {
    setOpen(false);
  }, [location.key]);

  const sidebar = (
    <aside
      className={clsx(styles.sidebar, { [styles.collapsed]: collapsed })}
      aria-label={SIDEBAR_LABEL}
      id={sidebarId}
      inert={isMobile && !isOpen}
    >
      <div className={styles.brand}>
        <Link
          to={PATHS.DASHBOARD}
          className={styles.logo}
          aria-label={BRAND_NAME}
          inert={collapsed}
          onClick={closeDrawer}
        >
          <BrandLogo />
        </Link>
        {isMobile ? (
          <IconButton
            className={styles.mobileToggle}
            ref={closeRef}
            aria-label={CLOSE_LABEL}
            onClick={closeDrawer}
          >
            <CloseSidebar aria-hidden="true" />
          </IconButton>
        ) : (
          <IconButton
            className={styles.toggle}
            aria-label={toggleLabel}
            title={toggleLabel}
            aria-controls={sidebarId}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed((prev) => !prev)}
          >
            <Logomark className={styles.mark} aria-hidden="true" />
            <ToggleIcon className={styles.panelIcon} aria-hidden="true" />
          </IconButton>
        )}
      </div>
      <AccountMenu
        key={location.key}
        isCollapsed={collapsed}
        onSelect={closeDrawer}
      />
    </aside>
  );

  if (!isMobile) return sidebar;

  return (
    <>
      <header className={styles.mobileHeader}>
        <IconButton
          className={styles.mobileToggle}
          aria-label={OPEN_LABEL}
          aria-expanded={isOpen}
          aria-controls={sidebarId}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <OpenSidebar aria-hidden="true" />
        </IconButton>
      </header>
      <dialog
        ref={drawerRef}
        className={styles.drawer}
        aria-label={SIDEBAR_LABEL}
        onCancel={closeDrawer}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
      >
        {sidebar}
      </dialog>
    </>
  );
}
