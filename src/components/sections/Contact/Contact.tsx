"use client";

import { useRef } from "react";

import CopyEmail from "@/components/ui/CopyEmail/CopyEmail";
import MagneticButton from "@/components/ui/MagneticButton/MagneticButton";
import RevealText from "@/components/ui/RevealText/RevealText";
import { site } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Contact.module.scss";

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      gsap.fromTo(
        root.current.querySelectorAll<HTMLElement>("[data-fade]"),
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        },
      );
    },
    [],
    root,
  );

  return (
    <section ref={root} id="contact" className={styles.contact}>
      <div className={styles.inner}>
        <p className={styles.label} data-fade>
          <span className={styles.dot} aria-hidden="true" />
          {site.availability}
        </p>

        <h2 className={styles.title}>
          <RevealText as="span" className={styles.titleLine} stagger={0.05}>
            {"Let’s build"}
          </RevealText>
          <RevealText
            as="span"
            className={`${styles.titleLine} ${styles.titleAccent}`}
            stagger={0.05}
            delay={0.08}
          >
            {"something great."}
          </RevealText>
        </h2>

        <p className={styles.support} data-fade>
          Have an idea, a product or a team that needs another pair of hands on
          mobile? Let&rsquo;s talk.
        </p>

        <div className={styles.actions} data-fade>
          <MagneticButton variant="solid" href={`mailto:${site.email}`}>
            Send an email
            <Arrow />
          </MagneticButton>
          <MagneticButton
            variant="outline"
            href={site.cv}
            download={site.cvFileName}
            aria-label="Download CV (PDF)"
          >
            Download CV
          </MagneticButton>
          <MagneticButton
            variant="outline"
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
          >
            LinkedIn
            <Arrow />
          </MagneticButton>
        </div>

        <div className={styles.details} data-fade>
          <div className={styles.detail}>
            <p className={styles.detailLabel}>Email</p>
            <CopyEmail email={site.email} />
          </div>

          <div className={styles.detail}>
            <p className={styles.detailLabel}>Phone</p>
            <a className={styles.detailValue} href={site.phoneHref} data-cursor="link">
              {site.phone}
            </a>
          </div>

          <div className={styles.detail}>
            <p className={styles.detailLabel}>Location</p>
            <p className={styles.detailValue}>{site.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 11L11 3M11 3H4.5M11 3V9.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
    </svg>
  );
}
