import React from "react";
import { setTheme, useTheme } from "@/shared/theme";
import { DESCRIPTION, THEME_OPTIONS, TITLE } from "./constants";
import sectionStyles from "../styles.module.scss";
import styles from "./styles.module.scss";

export default function Appearance(): React.ReactElement {
  const theme = useTheme();

  return (
    <fieldset
      className={styles.appearance}
      aria-describedby="theme-description"
    >
      <legend className={sectionStyles.title}>{TITLE}</legend>
      <p id="theme-description" className={styles.description}>
        {DESCRIPTION}
      </p>
      <div className={styles.options}>
        {THEME_OPTIONS.map(({ value, label }) => (
          <label key={value} className={styles.option}>
            <input
              type="radio"
              name="theme"
              value={value}
              checked={theme === value}
              onChange={() => setTheme(value)}
              className={styles.radio}
            />
            <span className={styles.card}>
              <span
                className={styles.preview}
                data-theme={value}
                aria-hidden="true"
              >
                <span className={styles.previewWindow}>
                  <span className={styles.previewSidebar} />
                  <span className={styles.previewContent}>
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
              </span>
              <span className={styles.label}>
                {label}
                <span className={styles.indicator} aria-hidden="true" />
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
