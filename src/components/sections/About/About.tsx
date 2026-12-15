"use client";

import { useRef } from "react";

import RevealText from "@/components/ui/RevealText/RevealText";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { languages } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./About.module.scss";

/** Every row maps to a real entry on the CV or LinkedIn — nothing is inferred. */
const timeline = [
  { year: "2026 — Now", label: "Flutter Developer", detail: "AzeriMed MMC · Seba" },
  { year: "2026", label: "Freelance Flutter Developer", detail: "UNMATRIX" },
  { year: "2026", label: "Junior Flutter Developer", detail: "Codewus" },
  { year: "2025", label: "Flutter Intern", detail: "GreenTech MMC · GreenPay" },
  { year: "2025", label: "FullStack Developer Trainee", detail: "Peerstack Academy" },
  { year: "2020 — 2024", label: "B.Sc. Oil & Gas Engineering", detail: "ASOIU" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      gsap.fromTo(
        root.current.querySelectorAll<HTMLElement>(`.${styles.row}`),
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current.querySelector(`.${styles.aside}`),
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        root.current.querySelectorAll<HTMLElement>(`.${styles.body} p`),
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current.querySelector(`.${styles.body}`),
            start: "top 80%",
            once: true,
          },
        },
      );
    },
    [],
    root,
  );

  return (
    <section ref={root} id="about" className={styles.about}>
      <div className={styles.inner}>
        <SectionHeading index="01" label="About" title="Mobile first, by choice." />

        <div className={styles.grid}>
          <div className={styles.body}>
            <RevealText as="p" className={styles.lead} stagger={0.035}>
              Four years of oil and gas engineering, then a hard turn into software — and no regrets about either half.
            </RevealText>

            <p>
              I graduated from the Azerbaijan State Oil and Industry University
              with a GPA of 89/100, three of those years in the SABAH Honors
              Program for top-performing students. Somewhere in the middle of that
              I found front-end development, trained as a FullStack Developer at
              Peerstack Academy, and kept going.
            </p>

            <p>
              Flutter is where it clicked. A year at <em>GreenTech</em> supporting
              GreenPay covered the fundamentals — screens, REST APIs, Provider,
              and the habit of going back to clean up the structure. A remote role
              at <em>Codewus</em> kept me on the interface layer, and a freelance
              goal-tracking app for <em>UNMATRIX</em> meant building from Figma
              designs with Riverpod against a Django REST backend.
            </p>

            <p>
              Since April 2026 I have been at <em>AzeriMed MMC</em> full-time,
              developing and supporting the Seba app around Clean Architecture —
              data, domain and presentation kept apart on purpose — with BLoC
              handling state, GetIt wiring the dependencies and Firebase Cloud
              Messaging delivering notifications.
            </p>

            <p>
              What I care about is narrow and practical: interfaces that hold up on
              an actual device, state that behaves predictably, and data that
              arrives when the UI says it will.
            </p>
          </div>

          <aside className={styles.aside}>
            <p className={styles.asideLabel}>Track record</p>
            <ul className={styles.timeline}>
              {timeline.map((item) => (
                <li className={styles.row} key={`${item.year}-${item.label}`}>
                  <span className={styles.year}>{item.year}</span>
                  <span className={styles.rowBody}>
                    <span className={styles.rowLabel}>{item.label}</span>
                    <span className={styles.rowDetail}>{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className={styles.asideLabel}>Languages</p>
            <ul className={styles.languages}>
              {languages.map((language) => (
                <li className={styles.row} key={language.name}>
                  <span className={styles.rowLabel}>{language.name}</span>
                  <span className={styles.rowDetail}>{language.level}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
