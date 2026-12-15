"use client";

import type { DependencyList, RefObject } from "react";

import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { gsap } from "@/lib/gsap";

/**
 * Runs GSAP setup inside a scoped context and reverts every tween,
 * ScrollTrigger and inline style it created on unmount.
 *
 * Returning a function from `setup` registers extra cleanup (event listeners,
 * observers) that gsap.context() runs on revert.
 */
export function useGsap(
  setup: () => void | (() => void),
  deps: DependencyList = [],
  scope?: RefObject<HTMLElement | null>,
) {
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(setup, scope?.current ?? undefined);
    return () => ctx.revert();
  }, deps);
}
