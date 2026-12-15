import type { Metadata } from "next";
import Link from "next/link";

import styles from "./not-found.module.scss";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className={styles.inner}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>This page does not exist.</h1>
        <p className={styles.copy}>
          The link is broken or the page has moved. Everything worth seeing is on
          the home page.
        </p>
        <Link href="/" className={styles.link} data-cursor="link">
          Back to the portfolio
          <span className={styles.arrow} aria-hidden="true">
            &rarr;
          </span>
        </Link>
      </div>
    </section>
  );
}
