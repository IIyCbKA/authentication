import React from "react";
import styles from "./styles.module.scss";
import ProfileSummary from "./components/ProfileSummary";
import { Outlet } from "react-router-dom";
import { SUBTITLE_SCREEN, TITLE_SCREEN } from "./constants";

export default function SettingsLayout(): React.ReactElement {
  React.useEffect(() => {
    const previousTitle = document.title;
    document.title = TITLE_SCREEN;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className={styles.settingsContentWrap}>
      <div className={styles.settingsContent}>
        <div className={styles.pageHeading}>
          <h1 className={styles.title}>{TITLE_SCREEN}</h1>
          <p className={styles.subtitle}>{SUBTITLE_SCREEN}</p>
        </div>
        <ProfileSummary />
        <Outlet />
      </div>
    </main>
  );
}
