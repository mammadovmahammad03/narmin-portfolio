"use client";

import { useCallback, useRef, useState } from "react";

import PhoneMock from "@/components/ui/PhoneMock/PhoneMock";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { projects, type Project } from "@/data/projects";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import ProjectCase from "./ProjectCase";
import styles from "./Projects.module.scss";

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const close = useCallback(() => setOpenProject(null), []);

  useGsap(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      root.current.querySelectorAll<HTMLElement>(`.${styles.card}`).forEach((card) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 60 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          },
        );

        // The mock drifts against the page as the card passes through.
        const visual = card.querySelector(`.${styles.visual}`);
        if (visual) {
          gsap.fromTo(
            visual,
            { yPercent: 6 },
            {
              yPercent: -6,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        }
      });
    },
    [],
    root,
  );

  return (
    <section ref={root} id="work" className={styles.projects}>
      <div className={styles.inner}>
        <SectionHeading
          index="04"
          label="Selected work"
          title="One project, taken seriously."
        />

        <ul className={styles.list}>
          {projects.map((project, i) => (
            <li key={project.id}>
              <ProjectCard
                project={project}
                index={i + 1}
                total={projects.length}
                onOpen={() => setOpenProject(project)}
              />
            </li>
          ))}
        </ul>
      </div>

      <ProjectCase project={openProject} onClose={close} />
    </section>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  onOpen: () => void;
};

function ProjectCard({ project, index, total, onOpen }: ProjectCardProps) {
  const card = useRef<HTMLElement>(null);

  return (
    <article ref={card} className={styles.card} data-cursor="project">
      {/* Full-bleed hit area keeps the whole card clickable while staying a
          real, focusable button for keyboard and screen reader users. */}
      <button
        type="button"
        className={styles.hit}
        onClick={onOpen}
        aria-label={`Open the ${project.title} case study`}
      />

      <div className={styles.content}>
        <p className={styles.index}>
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.tagline}>{project.tagline}</p>

        <dl className={styles.meta}>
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
            <dt>Status</dt>
            <dd className={styles.statusValue}>{project.status}</dd>
          </div>
        </dl>

        <ul className={styles.tags}>
          {project.stack.map((tech) => (
            <li key={tech} className={styles.tag}>
              {tech}
            </li>
          ))}
        </ul>

        <span className={styles.cue} aria-hidden="true">
          View case study
          <span className={styles.cueLine} />
        </span>
      </div>

      <div className={styles.visual}>
        <PhoneMock
          label={project.title}
          screens={project.screens}
          hostRef={card}
        />
      </div>
    </article>
  );
}
