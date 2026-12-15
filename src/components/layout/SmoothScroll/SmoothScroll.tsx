"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollApi = {
  /** Scroll to an element id. Falls back to native scrolling without Lenis. */
  scrollTo: (targetId: string) => void;
  stop: () => void;
  start: () => void;
};

const ScrollContext = createContext<ScrollApi | null>(null);

export function useSmoothScroll(): ScrollApi {
  const ctx = useContext(ScrollContext);
  // Anything rendered outside the provider still gets working navigation.
  return (
    ctx ?? {
      scrollTo: (id) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      stop: () => {},
      start: () => {},
    }
  );
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  // Held in a ref, not state: nothing renders from it, so nothing should re-render.
  const lenisRef = useRef<Lenis | null>(null);

  // Display type reflows once the webfonts land, which moves every trigger.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // Reduced motion gets plain native scrolling — no interpolation at all.
    if (reduced) return;

    const instance = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      // Native momentum on touch beats a JS-interpolated approximation.
      syncTouch: false,
    });

    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    lenisRef.current = instance;
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback(
    (targetId: string) => {
      const el = document.getElementById(targetId);
      if (!el) return;

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(el, {
          duration: 1.4,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    },
    [reduced],
  );

  const api = useMemo<ScrollApi>(
    () => ({
      scrollTo,
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [scrollTo],
  );

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
