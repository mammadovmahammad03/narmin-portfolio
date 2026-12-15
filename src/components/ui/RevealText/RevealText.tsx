"use client";

import {
  Fragment,
  useRef,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";

import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./RevealText.module.scss";

type RevealTextProps = {
  children: string;
  as?: ElementType;
  className?: string;
  /** Split into words (headlines) or reveal as one block (short lines). */
  mode?: "words" | "block";
  delay?: number;
  stagger?: number;
  /** Skip ScrollTrigger and play on mount — used inside the hero. */
  immediate?: boolean;
  /** Hold the reveal until an external cue (the loader finishing). */
  play?: boolean;
};

/**
 * Masked reveal: every unit sits in an overflow-hidden wrapper and rises into
 * place. Degrades to plain, fully visible text without JS or with reduced motion.
 */
export default function RevealText({
  children,
  as = "span",
  className,
  mode = "words",
  delay = 0,
  stagger = 0.08,
  immediate = false,
  play = true,
}: RevealTextProps) {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      if (!root.current || !play) return;

      if (prefersReducedMotion()) {
        gsap.set(root.current, { autoAlpha: 1 });
        return;
      }

      const targets = root.current.querySelectorAll<HTMLElement>(`.${styles.inner}`);
      if (!targets.length) return;

      gsap.set(root.current, { autoAlpha: 1 });
      gsap.fromTo(
        targets,
        { yPercent: 118, rotate: 2.5 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.15,
          delay,
          stagger,
          ease: "power4.out",
          scrollTrigger: immediate
            ? undefined
            : { trigger: root.current, start: "top 88%", once: true },
        },
      );
    },
    [children, delay, stagger, immediate, play],
    root,
  );

  const words = mode === "words" ? children.split(" ") : [children];

  // The separating space sits outside the mask — inside it, the inline-block
  // wrapper collapses the space and every word runs together.
  const units: ReactNode = words.map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      <span className={styles.mask}>
        <span className={styles.inner}>{word}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));

  // TypeScript resolves the props of a generic ElementType to `never`, so the
  // tag is narrowed to one concrete intrinsic element. Every allowed value of
  // `as` accepts exactly these props at runtime.
  const Tag = as as "span";

  return (
    <Tag
      ref={root as Ref<HTMLSpanElement>}
      className={[styles.reveal, className].filter(Boolean).join(" ")}
      // Hook for the <noscript> rule that un-hides text when JS never runs.
      data-reveal=""
    >
      {units}
    </Tag>
  );
}
