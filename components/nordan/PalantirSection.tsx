"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/reducedMotion";
import { c } from "@/lib/content";
import HoldToLaunchWorkbench from "@/components/nordan/HoldToLaunchWorkbench";

export default function PalantirSection() {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      const root = rootRef.current;
      if (!root) return;

      gsap.from(root.querySelectorAll(".fade-in"), {
        opacity: 0,
        y: 18,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: root,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: rootRef, dependencies: [reduce], revertOnUpdate: true },
  );

  return (
    <section
      ref={rootRef}
      className="mission palantir-band section-pad"
      id="palantir"
    >
      <div className="container">
        <div className="palantir-hero-grid">
          <div className="palantir-hero-copy">
            <span className="eyebrow fade-in">{c.palantirSection.eyebrow}</span>
            <h2 className="fade-in">{c.palantirSection.title}</h2>
            <p className="palantir-body fade-in">{c.palantirSection.body}</p>
          </div>

          <div className="palantir-hero-action">
            <HoldToLaunchWorkbench />
          </div>
        </div>

        <div className="palantir-pillars-grid">
          {c.palantirSection.pillars.map((pillar) => (
            <article className="palantir-pillar fade-in" key={pillar.num}>
              <h3>{pillar.num}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>

        <a className="nordan-link fade-in" href="#green-book">
          <span>{c.palantirSection.cta}</span>
          <span className="arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
