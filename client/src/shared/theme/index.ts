import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "./constants";
import type { Theme } from "./types";

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // Storage can be unavailable in a restricted browsing context
  }
  return DEFAULT_THEME;
}

let preference = readTheme();
const listeners = new Set<() => void>();

function updatePreference(theme: Theme): void {
  if (preference === theme) return;
  preference = theme;
  listeners.forEach((notify) => notify());
}

function onStorage(event: StorageEvent): void {
  if (event.key === THEME_STORAGE_KEY || event.key === null) {
    updatePreference(readTheme());
  }
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) {
    window.addEventListener("storage", onStorage);
    updatePreference(readTheme());
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) window.removeEventListener("storage", onStorage);
  };
}

export const getTheme = (): Theme => preference;

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme);
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;

  for (const animation of document.getAnimations()) {
    if (
      animation instanceof CSSTransition &&
      (animation.transitionProperty.endsWith("color") ||
        animation.transitionProperty === "box-shadow")
    ) {
      animation.finish();
    }
  }
}

export function setTheme(theme: Theme): void {
  updatePreference(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Keep the choice in memory for this tab
  }
}
