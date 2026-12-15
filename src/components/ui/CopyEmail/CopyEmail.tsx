"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./CopyEmail.module.scss";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked (insecure context / permissions) — the mailto link
      // next to this button is still there.
    }
  };

  return (
    <button
      type="button"
      className={styles.copy}
      onClick={copy}
      data-cursor="link"
      data-copied={copied}
    >
      <span className={styles.value}>{email}</span>
      <span className={styles.status} aria-hidden="true">
        {copied ? "Copied" : "Copy"}
      </span>
      <span role="status" aria-live="polite" className={styles.srOnly}>
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
