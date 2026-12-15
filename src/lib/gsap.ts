"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once, on the client only — ScrollTrigger touches window at import time.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Sensible editorial defaults so individual tweens stay short.
  gsap.defaults({ ease: "power3.out", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

/** Read the user's motion preference imperatively, inside GSAP setup code. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
