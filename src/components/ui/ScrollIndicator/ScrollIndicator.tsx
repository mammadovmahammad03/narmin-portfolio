"use client";

import styles from "./ScrollIndicator.module.scss";

export default function ScrollIndicator({ label = "Scroll" }: { label?: string }) {
  return (
    <div className={styles.indicator} aria-hidden="true">
      <span className={styles.label}>{label}</span>
      <span className={styles.line}>
        <span className={styles.pulse} />
      </span>
    </div>
  );
}
