"use client";

import { useRef } from "react";

import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Marquee.module.scss";

type MarqueeProps = {
  items: readonly string[];
  /** Seconds for one full pass. Larger = slower. */
  duration?: number;
  reverse?: boolean;
};

export default function Marquee({
  items,
  duration = 38,
  reverse = false,
}: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const el = root.current;
      const track = el?.querySelector<HTMLElement>(`.${styles.track}`);
      if (!el || !track || prefersReducedMotion()) return;

      // The list is rendered twice, so a 50% shift lands on an identical frame.
      const tween = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration,
          ease: "none",
          repeat: -1,
        },
      );

      // Ease down rather than stop dead when the pointer enters.
      const slow = () => gsap.to(tween, { timeScale: 0.15, duration: 0.6 });
      const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.6 });
      el.addEventListener("pointerenter", slow);
      el.addEventListener("pointerleave", resume);

      // gsap.context() calls this on revert.
      return () => {
        el.removeEventListener("pointerenter", slow);
        el.removeEventListener("pointerleave", resume);
      };
    },
    [duration, reverse],
    root,
  );

  return (
    <div ref={root} className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((pass) => (
          <ul className={styles.list} key={pass}>
            {items.map((item, i) => (
              <li className={styles.item} key={`${pass}-${item}-${i}`}>
                <span>{item}</span>
                <span className={styles.dot} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
