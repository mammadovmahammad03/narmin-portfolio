"use client";

import { useRef, useState } from "react";

import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { experience } from "@/data/experience";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Experience.module.scss";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  // The current role is open by default — that is the thing worth reading first.
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);

  useGsap(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      gsap.fromTo(
        root.current.querySelectorAll<HTMLElement>(`.${styles.item}`),
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current.querySelector(`.${styles.list}`),
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    [],
    root,
  );

  return (
    <section ref={root} id="experience" className={styles.experience}>
      <div className={styles.inner}>
        <SectionHeading
          index="02"
          label="Experience"
          title="Where the work happened."
        />

        <ul className={styles.list}>
          {experience.map((job) => {
            const open = openId === job.id;
            return (
              <li key={job.id} className={styles.item} data-open={open}>
                <h3 className={styles.headingWrap}>
                  <button
                    type="button"
                    className={styles.trigger}
                    onClick={() => setOpenId(open ? null : job.id)}
                    aria-expanded={open}
                    aria-controls={`panel-${job.id}`}
                    id={`trigger-${job.id}`}
                    data-cursor="link"
                  >
                    <span className={styles.company}>{job.company}</span>
                    <span className={styles.triggerMeta}>
                      <span className={styles.role}>{job.role}</span>
                      <span className={styles.period}>{job.period}</span>
                    </span>
                    <span className={styles.sign} aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>

                <div
                  className={styles.panel}
                  id={`panel-${job.id}`}
                  role="region"
                  aria-labelledby={`trigger-${job.id}`}
                >
                  <div className={styles.panelInner}>
                    <div className={styles.panelGrid}>
                      <p className={styles.summary}>{job.summary}</p>

                      <div className={styles.detail}>
                        <div className={styles.detailHead}>
                          {job.product ? (
                            <p className={styles.product}>{job.product}</p>
                          ) : null}
                          <p className={styles.detailLabel}>
                            {job.employment} — {job.location}
                            {job.url ? (
                              <>
                                {" — "}
                                <a
                                  className={styles.link}
                                  href={job.url}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  data-cursor="link"
                                >
                                  {job.urlLabel ?? "Website"}
                                </a>
                              </>
                            ) : null}
                          </p>
                        </div>
                        <ul className={styles.highlights}>
                          {job.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                        <ul className={styles.tags}>
                          {job.stack.map((tech) => (
                            <li key={tech} className={styles.tag}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
