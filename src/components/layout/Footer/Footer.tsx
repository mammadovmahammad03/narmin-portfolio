"use client";

import { useSmoothScroll } from "@/components/layout/SmoothScroll/SmoothScroll";
import { site } from "@/data/site";

import styles from "./Footer.module.scss";

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <p className={styles.name}>{site.fullName}</p>
          <p className={styles.role}>
            {site.role} — {site.location}
          </p>
        </div>

        <ul className={styles.links}>
          <li>
            <a href={`mailto:${site.email}`} data-cursor="link">
              Email
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="link"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.cv} download={site.cvFileName} data-cursor="link">
              CV
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              data-cursor="link"
              className={styles.top}
            >
              Back to top
            </button>
          </li>
        </ul>

        <p className={styles.copyright}>
          <span suppressHydrationWarning>&copy; {year}</span> — Designed and built
          in Baku.
        </p>
      </div>
    </footer>
  );
}
