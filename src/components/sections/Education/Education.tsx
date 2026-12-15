"use client";

import { useRef } from "react";

import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { education, training, type Credential } from "@/data/education";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Education.module.scss";

export default function Education() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      gsap.fromTo(
        root.current.querySelectorAll<HTMLElement>(`.${styles.entry}`),
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current.querySelector(`.${styles.columns}`),
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    [],
    root,
  );

  return (
    <section ref={root} id="education" className={styles.education}>
      <div className={styles.inner}>
        <SectionHeading
          index="05"
          label="Credentials"
          title="Education & training."
        />

        <div className={styles.columns}>
          <Column label="Education" items={education} />
          <Column label="Training" items={training} />
        </div>
      </div>
    </section>
  );
}

function Column({ label, items }: { label: string; items: Credential[] }) {
  return (
    <div className={styles.column}>
      <p className={styles.columnLabel}>{label}</p>
      <ul>
        {items.map((item) => (
          <li className={styles.entry} key={item.id}>
            <p className={styles.period}>{item.period}</p>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.institution}>{item.institution}</p>
            <p className={styles.detail}>
              {item.detail}
              {item.meta ? <span className={styles.meta}>{item.meta}</span> : null}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
