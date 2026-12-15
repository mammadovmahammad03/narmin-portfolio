"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";

import styles from "./MagneticButton.module.scss";

type BaseProps = {
  children: ReactNode;
  className?: string;
  /** How far the element is allowed to drift towards the pointer, in px. */
  strength?: number;
  variant?: "solid" | "outline" | "ghost";
};

type AnchorProps = BaseProps &
  ComponentPropsWithoutRef<"a"> & { href: string };
type ButtonProps = BaseProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

export default function MagneticButton(props: AnchorProps | ButtonProps) {
  const {
    children,
    className,
    strength = 18,
    variant = "outline",
    ...rest
  } = props;

  const ref = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const magnetic = isDesktop && !reduced;

  const setters = useRef<{
    x: ReturnType<typeof gsap.quickTo>;
    y: ReturnType<typeof gsap.quickTo>;
    lx: ReturnType<typeof gsap.quickTo>;
    ly: ReturnType<typeof gsap.quickTo>;
  } | null>(null);

  useEffect(() => {
    if (!magnetic || !ref.current || !labelRef.current) {
      setters.current = null;
      return;
    }

    const opts = { duration: 0.7, ease: "elastic.out(1, 0.5)" };
    setters.current = {
      x: gsap.quickTo(ref.current, "x", opts),
      y: gsap.quickTo(ref.current, "y", opts),
      lx: gsap.quickTo(labelRef.current, "x", opts),
      ly: gsap.quickTo(labelRef.current, "y", opts),
    };

    const el = ref.current;
    const label = labelRef.current;
    return () => {
      gsap.set([el, label], { x: 0, y: 0 });
      setters.current = null;
    };
  }, [magnetic]);

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      const s = setters.current;
      if (!s || !ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      s.x(dx * strength);
      s.y(dy * strength);
      // The label trails the shell slightly — that lag is what sells it.
      s.lx(dx * strength * 0.35);
      s.ly(dy * strength * 0.35);
    },
    [strength],
  );

  const onLeave = useCallback(() => {
    const s = setters.current;
    if (!s) return;
    s.x(0);
    s.y(0);
    s.lx(0);
    s.ly(0);
  }, []);

  const shared = {
    ref: ref as never,
    className: [styles.button, styles[variant], className].filter(Boolean).join(" "),
    "data-cursor": "link",
    onPointerMove: magnetic ? onMove : undefined,
    onPointerLeave: magnetic ? onLeave : undefined,
  };

  const inner = (
    <span ref={labelRef} className={styles.label}>
      {children}
    </span>
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <a {...shared} {...(rest as ComponentPropsWithoutRef<"a">)} href={props.href}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      {...shared}
      {...(rest as ComponentPropsWithoutRef<"button">)}
    >
      {inner}
    </button>
  );
}
