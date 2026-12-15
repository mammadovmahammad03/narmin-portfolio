"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScroll/SmoothScroll";
import MagneticButton from "@/components/ui/MagneticButton/MagneticButton";
import RevealText from "@/components/ui/RevealText/RevealText";
import ScrollIndicator from "@/components/ui/ScrollIndicator/ScrollIndicator";
import { site } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useAppReady } from "@/lib/appReady";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Hero.module.scss";

// ~500 KB of WebGL never reaches phones or reduced-motion users.
const HeroScene = dynamic(() => import("@/components/three/HeroScene/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const ready = useAppReady();
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGsap(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      const fades = root.current.querySelectorAll<HTMLElement>("[data-fade]");
      gsap.set(fades, { autoAlpha: 0, y: 24 });

      if (ready) {
        gsap.to(fades, {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.09,
          delay: 0.55,
          ease: "power3.out",
        });
      }

      // Content drifts away slightly faster than the page — a quiet parallax.
      gsap.to(root.current.querySelector(`.${styles.inner}`), {
        yPercent: -12,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    [ready],
    root,
  );

  return (
    <section ref={root} id="hero" className={styles.hero}>
      {isDesktop && !reduced ? <HeroScene /> : <div className={styles.fallback} />}

      <div className={styles.inner}>
        <div className={styles.topMeta} data-fade>
          <span className={styles.metaItem}>
            <span className={styles.metaKey}>Role</span>
            {site.role}
          </span>
          <span className={styles.metaItem}>
            <span className={styles.metaKey}>Based in</span>
            {site.location}
          </span>
          <span className={styles.metaItem} data-status>
            <span className={styles.pulse} aria-hidden="true" />
            {site.availability}
          </span>
        </div>

        <h1 className={styles.title}>
          <RevealText
            as="span"
            className={`${styles.titleLine} ${styles.titleFirst}`}
            mode="block"
            immediate
            play={ready}
            delay={0.1}
          >
            {site.firstName}
          </RevealText>
          <RevealText
            as="span"
            className={`${styles.titleLine} ${styles.titleLast}`}
            mode="block"
            immediate
            play={ready}
            delay={0.22}
          >
            {site.lastName}
          </RevealText>
        </h1>

        <div className={styles.bottom}>
          <div className={styles.statement} data-fade>
            <p>
              I build mobile applications with <strong>Flutter</strong> — Clean
              Architecture, BLoC and Riverpod for state, REST APIs and Firebase
              wired end to end. Currently doing that full-time at{" "}
              <strong>AzeriMed MMC</strong>.
            </p>
            <div className={styles.actions}>
              <MagneticButton
                variant="solid"
                onClick={() => scrollTo("work")}
                aria-label="Jump to selected work"
              >
                Selected work
                <Arrow />
              </MagneticButton>
              <MagneticButton
                variant="outline"
                href={site.cv}
                download={site.cvFileName}
                aria-label="Download CV (PDF)"
              >
                Download CV
                <DownloadIcon />
              </MagneticButton>
              <MagneticButton variant="ghost" onClick={() => scrollTo("contact")}>
                Get in touch
              </MagneticButton>
            </div>
          </div>

          <div className={styles.indicator} data-fade>
            <ScrollIndicator />
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadIcon() {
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
        d="M7 2V9.5M7 9.5L3.75 6.25M7 9.5L10.25 6.25M2.5 12H11.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
    </svg>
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
