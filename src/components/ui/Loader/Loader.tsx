"use client";

import { useRef, useState } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScroll/SmoothScroll";
import { useGsap } from "@/hooks/useGsap";
import { markAppReady } from "@/lib/appReady";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/data/site";

import styles from "./Loader.module.scss";

const SEEN_KEY = "narmin:intro-seen";

/* sessionStorage throws outright in some privacy modes — never let that
   strand the page behind the loader. */
const hasSeenIntro = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

const rememberIntro = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Not persisting the intro is harmless.
  }
};

/**
 * ~1.4s typographic intro. Plays once per session, skipped entirely for
 * reduced motion, and never blocks the page for more than its own duration.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const { stop, start } = useSmoothScroll();

  useGsap(() => {
    const el = root.current;
    if (!el) return;

    const seen = hasSeenIntro();

    const finish = () => {
      document.documentElement.classList.remove("isLoading");
      rememberIntro();
      start();
      setDone(true);
      markAppReady();
    };

    if (seen || prefersReducedMotion()) {
      finish();
      return;
    }

    document.documentElement.classList.add("isLoading");
    stop();
    window.scrollTo(0, 0);

    const counter = { value: 0 };
    const tl = gsap.timeline({ onComplete: finish });

    tl.to(counter, {
      value: 100,
      duration: 1.1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(counter.value)).padStart(
            3,
            "0",
          );
        }
      },
    })
      .fromTo(
        `.${styles.bar} span`,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
        0,
      )
      .fromTo(
        `.${styles.word}`,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "power4.out" },
        0.05,
      )
      .to(`.${styles.row}`, { opacity: 0, duration: 0.3 }, "+=0.05")
      .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.1");

    return () => {
      document.documentElement.classList.remove("isLoading");
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className={`${styles.loader} loaderRoot`} aria-hidden="true">
      <div className={styles.row}>
        <p className={styles.name}>
          {[site.firstName, site.lastName].map((word) => (
            <span className={styles.mask} key={word}>
              <span className={styles.word}>{word}</span>
            </span>
          ))}
        </p>
        <span className={styles.counter} ref={counterRef}>
          000
        </span>
      </div>
      <div className={styles.bar}>
        <span />
      </div>
    </div>
  );
}
