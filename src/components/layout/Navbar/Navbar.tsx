"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScroll/SmoothScroll";
import ThemeToggle from "@/components/layout/ThemeToggle/ThemeToggle";
import { navItems, site } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Navbar.module.scss";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(navItems[0].id);
  const panel = useRef<HTMLDivElement>(null);
  const { scrollTo, stop, start } = useSmoothScroll();

  /* --- Compact state once the hero is behind us ---------------------------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* --- Active section indicator ------------------------------------------- */
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Whichever tracked section owns the middle band of the viewport wins.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* --- Mobile panel -------------------------------------------------------- */
  // Only acts while the panel is open, so it can never race the loader's own
  // scroll lock on mount.
  useEffect(() => {
    if (!open) return;

    document.documentElement.classList.add("menuOpen");
    stop();

    return () => {
      document.documentElement.classList.remove("menuOpen");
      start();
    };
  }, [open, start, stop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useGsap(
    () => {
      const el = panel.current;
      if (!el) return;

      const links = el.querySelectorAll<HTMLElement>(`.${styles.panelWord}`);
      const meta = el.querySelectorAll<HTMLElement>(`.${styles.panelMeta} > *`);

      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: open ? 1 : 0, yPercent: 0 });
        gsap.set([links, meta], { yPercent: 0, autoAlpha: 1 });
        return;
      }

      if (open) {
        gsap
          .timeline()
          .set(el, { autoAlpha: 1, pointerEvents: "auto" })
          .fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "expo.inOut" },
          )
          .fromTo(
            links,
            { yPercent: 118, rotate: 3 },
            { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.07, ease: "power4.out" },
            "-=0.45",
          )
          .fromTo(
            meta,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 },
            "-=0.5",
          );
      } else {
        gsap.to(el, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.6,
          ease: "expo.inOut",
          onComplete: () => gsap.set(el, { autoAlpha: 0, pointerEvents: "none" }),
        });
      }
    },
    [open],
    panel,
  );

  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setOpen(false);
      // Let the panel start closing before the scroll takes over.
      window.setTimeout(() => scrollTo(id), open ? 220 : 0);
    },
    [open, scrollTo],
  );

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled} data-open={open}>
        <nav className={styles.bar} aria-label="Primary">
          <a
            href="#hero"
            className={styles.brand}
            onClick={(e) => go(e, "hero")}
            data-cursor="link"
          >
            <span className={styles.brandMark}>NG</span>
            <span className={styles.brandName}>{site.fullName}</span>
          </a>

          <ul className={styles.links}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  data-active={active === item.id}
                  data-cursor="link"
                  onClick={(e) => go(e, item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  <span className={styles.linkDot} aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <ThemeToggle />
            <button
              type="button"
              className={styles.toggle}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              data-cursor="link"
            >
              <span className={styles.toggleLabel}>{open ? "Close" : "Menu"}</span>
              <span className={styles.toggleIcon} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={panel}
        id="mobile-menu"
        className={styles.panel}
        data-open={open}
        inert={!open}
      >
        <ul className={styles.panelList}>
          {navItems.map((item, i) => (
            <li key={item.id} className={styles.panelItem}>
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                className={styles.panelLink}
              >
                <span className={styles.panelIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.panelMask}>
                  <span className={styles.panelWord}>{item.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.panelMeta}>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a href={site.cv} download={site.cvFileName}>
            Download CV
          </a>
          <span>{site.location}</span>
        </div>
      </div>
    </>
  );
}
