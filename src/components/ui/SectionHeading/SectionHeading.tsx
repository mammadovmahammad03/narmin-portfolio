"use client";

import { useRef } from "react";

import RevealText from "@/components/ui/RevealText/RevealText";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./SectionHeading.module.scss";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  align?: "start" | "end";
};

export default function SectionHeading({
  index,
  label,
  title,
  align = "start",
}: SectionHeadingProps) {
  const root = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const rule = root.current?.querySelector<HTMLElement>(`.${styles.rule}`);
      if (!rule || prefersReducedMotion()) return;

      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
        },
      );
    },
    [],
    root,
  );

  return (
    <div ref={root} className={styles.heading} data-align={align}>
      <div className={styles.meta}>
        <span className={styles.index}>{index}</span>
        <span className={styles.label}>{label}</span>
      </div>
      <span className={styles.rule} aria-hidden="true" />
      <RevealText as="h2" className={styles.title} stagger={0.06}>
        {title}
      </RevealText>
    </div>
  );
}
