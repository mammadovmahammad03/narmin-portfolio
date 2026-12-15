"use client";

import Image from "next/image";
import { useEffect, useRef, type RefObject } from "react";

import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";

import styles from "./PhoneMock.module.scss";

export type PhoneScreen = { src: string; alt: string };

type PhoneMockProps = {
  label: string;
  /**
   * Real captures to show inside the frames. Without them the mock falls back
   * to an abstract CSS composition rather than inventing a fake interface.
   */
  screens?: PhoneScreen[];
  /**
   * Element whose pointer movement drives the tilt. Defaults to the mock
   * itself; pass a card wrapper when an overlay button sits on top of the mock
   * and would otherwise swallow the pointer events.
   */
  hostRef?: RefObject<HTMLElement | null>;
};

export default function PhoneMock({ label, screens, hostRef }: PhoneMockProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const interactive = isDesktop && !reduced;

  useEffect(() => {
    const host = hostRef?.current ?? wrapper.current;
    const el = stage.current;
    if (!interactive || !host || !el) return;

    const opts = { duration: 1.1, ease: "power3.out" };
    const rx = gsap.quickTo(el, "rotationX", opts);
    const ry = gsap.quickTo(el, "rotationY", opts);

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      // Clamped so a pointer far from the mock cannot over-rotate it.
      ry(gsap.utils.clamp(-1.6, 1.6, dx) * 8);
      rx(gsap.utils.clamp(-1.6, 1.6, dy) * -6);
    };

    const onLeave = () => {
      rx(0);
      ry(0);
    };

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);

    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { rotationX: 0, rotationY: 0 });
    };
  }, [interactive, hostRef]);

  const back = screens?.[0];
  const front = screens?.[1] ?? screens?.[0];

  return (
    <div ref={wrapper} className={styles.perspective}>
      <div ref={stage} className={styles.stage}>
        <div className={styles.phone} data-depth="back">
          {back ? (
            <ShotScreen screen={back} priority={false} />
          ) : (
            <AbstractScreen variant="catalogue" label={label} />
          )}
        </div>
        <div className={styles.phone} data-depth="front">
          {front ? (
            <ShotScreen screen={front} priority={false} />
          ) : (
            <AbstractScreen variant="detail" label={label} />
          )}
        </div>
      </div>
    </div>
  );
}

function ShotScreen({
  screen,
  priority,
}: {
  screen: PhoneScreen;
  priority: boolean;
}) {
  return (
    <div className={styles.screen} data-shot="true">
      <Image
        src={screen.src}
        alt={screen.alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 45vw, 18vw"
        className={styles.shot}
      />
      <span className={styles.notch} />
    </div>
  );
}

/** Fallback when a project has no captures: composition without fake UI copy. */
function AbstractScreen({
  variant,
  label,
}: {
  variant: "catalogue" | "detail";
  label: string;
}) {
  return (
    <div className={styles.screen} data-variant={variant} aria-hidden="true">
      <span className={styles.notch} />

      <div className={styles.appBar}>
        <span className={styles.appTitle}>{label}</span>
        <span className={styles.avatar} />
      </div>

      {variant === "catalogue" ? (
        <>
          <div className={styles.hero}>
            <span className={styles.heroGlow} />
            <span className={styles.heroArc} />
          </div>
          <div className={styles.tileRow}>
            <span className={styles.tile} />
            <span className={styles.tile} />
            <span className={styles.tile} />
          </div>
          <div className={styles.lines}>
            <span style={{ width: "72%" }} />
            <span style={{ width: "44%" }} />
          </div>
        </>
      ) : (
        <>
          <div className={styles.figure}>
            <span className={styles.figureGlow} />
          </div>
          <div className={styles.lines}>
            <span style={{ width: "58%" }} />
            <span style={{ width: "88%" }} />
            <span style={{ width: "34%" }} />
          </div>
          <div className={styles.cta}>
            <span className={styles.ctaBar} />
            <span className={styles.ctaDot} />
          </div>
        </>
      )}

      <div className={styles.tabBar}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={styles.tab} data-active={i === 0} />
        ))}
      </div>
    </div>
  );
}
