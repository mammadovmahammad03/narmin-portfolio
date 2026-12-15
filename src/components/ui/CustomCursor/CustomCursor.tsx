"use client";

import { useEffect, useRef, useState } from "react";

import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";

import styles from "./CustomCursor.module.scss";

/** Elements opt in with `data-cursor="link" | "project" | "drag" | "hidden"`. */
type CursorState = "default" | "link" | "project" | "drag" | "hidden";

/** States that fill the ring and show the open-in arrow instead of a dot. */
const ARROW_STATES: ReadonlySet<CursorState> = new Set<CursorState>([
  "project",
  "drag",
]);

export default function CustomCursor() {
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const enabled = isDesktop && !reduced;

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.dataset.customCursor = "true";
    return () => {
      delete document.documentElement.dataset.customCursor;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return;

    // Centre both elements on the pointer. xPercent/yPercent are relative to
    // each element's own size and live in the same transform as x/y below.
    gsap.set([ringRef.current, dotRef.current], { xPercent: -50, yPercent: -50 });

    // quickTo keeps this off the React render path entirely.
    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.55, ease: "power3" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.55, ease: "power3" });
    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.12, ease: "power2" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.12, ease: "power2" });

    const onMove = (e: PointerEvent) => {
      setVisible(true);
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]",
      );
      const next = (target?.dataset.cursor as CursorState) ?? "default";
      setState((prev) => (prev === next ? prev : next));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className={styles.root} aria-hidden="true">
      <div
        ref={ringRef}
        className={styles.ring}
        data-state={state}
        data-visible={visible}
      >
        {ARROW_STATES.has(state) ? <ArrowIcon /> : null}
      </div>
      <div ref={dotRef} className={styles.dot} data-state={state} data-visible={visible} />
    </div>
  );
}

/** Same open-in glyph the buttons use, so the language stays consistent. */
function ArrowIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 11L11 3M11 3H4.5M11 3V9.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="square"
      />
    </svg>
  );
}
