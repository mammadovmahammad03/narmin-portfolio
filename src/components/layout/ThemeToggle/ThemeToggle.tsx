"use client";

import { useSyncExternalStore } from "react";

import styles from "./ThemeToggle.module.scss";

type Theme = "dark" | "light";
const STORAGE_KEY = "narmin:theme";

/**
 * The <html data-theme> attribute is the source of truth — the blocking script
 * in <head> sets it before first paint. Reading it as an external store keeps
 * React in sync without an effect-driven cascade, and stays SSR-safe.
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "dark" as Theme);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode — the choice simply does not persist.
    }
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      data-cursor="link"
      data-theme-state={theme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      aria-pressed={theme === "light"}
    >
      <span className={styles.track}>
        <span className={styles.thumb} />
      </span>
      <span className={styles.srOnly}>Theme</span>
    </button>
  );
}
