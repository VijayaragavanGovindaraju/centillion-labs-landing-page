"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/reducedMotion";
import { c } from "@/lib/content";

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      const root = rootRef.current;
      if (!root) return;

      gsap.from(root.querySelectorAll(".hero-reveal"), {
        opacity: 0,
        y: 18,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });

      const video = root.querySelector<HTMLElement>(".hero-video");
      if (video) {
        gsap.fromTo(
          video,
          { scale: 1.04 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.querySelector(".hero-media-wrap"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    },
    { scope: rootRef, dependencies: [reduce], revertOnUpdate: true },
  );

  return (
    <section ref={rootRef} className="hero" id="top">
      <div className="hero-media-wrap">
        {reduce ? (
          <Image
            fill
            priority
            sizes="100vw"
            className="hero-video"
            src={c.heroPoster}
            alt="Enterprise architecture showcase from Centillion Labs"
          />
        ) : (
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={c.heroPoster}
          >
            <source src={c.heroVideo} type="video/mp4" />
          </video>
        )}
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="container hero-inner">
        <div className="hero-meta-bar hero-reveal">
          <span>{c.heroMetaLeft}</span>
          <span className="hero-meta-right">{c.heroMetaRight}</span>
        </div>

        <div className="hero-bottom">
          <div className="hero-top">
            <p className="hero-lead hero-reveal">{c.heroSubtitle}</p>
            <div className="hero-actions hero-reveal">
              <a className="nordan-link" href="#palantir">
                <span>{c.heroCta}</span>
                <span className="arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a
                className="nordan-link hero-link-secondary"
                href="#green-book"
              >
                <span>{c.heroSecondaryCta}</span>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="hero-big-bar">
            <h1 className="hero-display-title hero-reveal">{c.heroDisplay}</h1>
          </div>
        </div>
      </div>
    </section>
  );
}
