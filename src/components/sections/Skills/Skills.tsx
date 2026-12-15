"use client";

import { useRef, useState } from "react";

import Marquee from "@/components/ui/Marquee/Marquee";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { marqueeSkills, skillGroups } from "@/data/skills";
import { useGsap } from "@/hooks/useGsap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

import styles from "./Skills.module.scss";

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [activeId, setActiveId] = useState(skillGroups[0].id);

  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0];

  /**
   * Roving tabindex means only the selected tab is reachable with Tab, so the
   * arrow keys have to move between them — otherwise two of the three
   * categories become unreachable by keyboard entirely.
   */
  const onTabKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;

    let nextIndex: number | null = null;
    if (step !== 0) {
      const current = skillGroups.findIndex((group) => group.id === activeId);
      nextIndex = (current + step + skillGroups.length) % skillGroups.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = skillGroups.length - 1;
    }

    if (nextIndex === null) return;

    e.preventDefault();
    const next = skillGroups[nextIndex];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  // Re-runs on every category switch, so the incoming list always animates.
  useGsap(
    () => {
      if (!listRef.current || prefersReducedMotion()) return;

      gsap.fromTo(
        listRef.current.querySelectorAll<HTMLElement>("li"),
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            once: true,
          },
        },
      );
    },
    [activeId],
    root,
  );

  return (
    <section ref={root} id="skills" className={styles.skills}>
      <div className={styles.inner}>
        <SectionHeading index="03" label="Skills" title="The working toolkit." />

        <div className={styles.grid}>
          <ul
            className={styles.categories}
            role="tablist"
            aria-label="Skill categories"
            onKeyDown={onTabKeyDown}
          >
            {skillGroups.map((group) => {
              const selected = group.id === activeId;
              return (
                // role="none" — a listitem is not a valid child of a tablist.
                <li key={group.id} role="none">
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${group.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${group.id}`}
                    tabIndex={selected ? 0 : -1}
                    className={styles.category}
                    data-active={selected}
                    onClick={() => setActiveId(group.id)}
                    data-cursor="link"
                  >
                    <span className={styles.categoryIndex}>{group.index}</span>
                    <span className={styles.categoryName}>{group.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            className={styles.panel}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            tabIndex={0}
          >
            <p className={styles.caption}>{active.caption}</p>
            <ul className={styles.items} ref={listRef} key={active.id}>
              {active.items.map((item, i) => (
                <li key={item} className={styles.item} data-cursor="link">
                  <span className={styles.itemIndex}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.itemName}>{item}</span>
                  <span className={styles.itemRule} aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.strip}>
        <Marquee items={marqueeSkills} duration={44} />
      </div>
    </section>
  );
}
