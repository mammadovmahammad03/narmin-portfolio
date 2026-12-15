"use client";

import { useEffect, useRef } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScroll/SmoothScroll";
import PhoneMock from "@/components/ui/PhoneMock/PhoneMock";
import type { Project } from "@/data/projects";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./ProjectCase.module.scss";

type ProjectCaseProps = {
  project: Project | null;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectCase({ project, onClose }: ProjectCaseProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const open = Boolean(project);
  const { stop, start } = useSmoothScroll();

  /* --- Scroll lock, focus move, focus trap, Escape ------------------------- */
  useEffect(() => {
    if (!open) return;

    restoreFocus.current = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add("menuOpen");
    stop();
    closeButton.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog.current) return;

      const focusable = Array.from(
        dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("menuOpen");
      start();
      restoreFocus.current?.focus();
    };
  }, [open, onClose, start, stop]);

  /* --- Entrance ------------------------------------------------------------ */
  useGsap(
    () => {
      const el = dialog.current;
      if (!el || !open) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
        return;
      }

      gsap
        .timeline()
        .fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
        )
        .fromTo(
          el.querySelectorAll<HTMLElement>("[data-stagger]"),
          { autoAlpha: 0, y: 34 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" },
          "-=0.45",
        );
    },
    [open],
    dialog,
  );

  if (!project) return null;

  return (
    <div
      ref={dialog}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
    >
      <div className={styles.bar}>
        <span className={styles.barLabel}>Case study</span>
        <button
          ref={closeButton}
          type="button"
          className={styles.close}
          onClick={onClose}
          data-cursor="link"
        >
          Close
          <span className={styles.closeIcon} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div className={styles.scroll}>
        <div className={styles.inner}>
          <header className={styles.header}>
            <p className={styles.status} data-stagger>
              <span className={styles.dot} aria-hidden="true" />
              {project.status}
            </p>
            <h2 id="case-title" className={styles.title} data-stagger>
              {project.title}
            </h2>
            <p className={styles.tagline} data-stagger>
              {project.tagline}
            </p>
          </header>

          <div className={styles.body}>
            <div className={styles.copy}>
              <section className={styles.block} data-stagger>
                <h3 className={styles.blockLabel}>Overview</h3>
                <p className={styles.paragraph}>{project.overview}</p>
              </section>

              <section className={styles.block} data-stagger>
                <h3 className={styles.blockLabel}>Responsibilities</h3>
                <ul className={styles.list}>
                  {project.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className={styles.block} data-stagger>
                <h3 className={styles.blockLabel}>Stack</h3>
                <ul className={styles.tags}>
                  {project.stack.map((tech) => (
                    <li key={tech} className={styles.tag}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <dl className={styles.facts} data-stagger>
                <div>
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Storefront</dt>
                  <dd>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noreferrer noopener">
                        {project.urlLabel ?? "Visit"}
                      </a>
                    ) : (
                      "Not public yet"
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <div className={styles.visual} data-stagger>
              <PhoneMock label={project.title} screens={project.screens} />
              <p className={styles.caption}>{project.screensCaption}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
