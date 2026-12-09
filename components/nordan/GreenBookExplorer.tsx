"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/reducedMotion";
import { c } from "@/lib/content";

type ModuleCategory = "All" | "Core & Data" | "Applications" | "AI & Governance";

const CATEGORIES: readonly ModuleCategory[] = [
  "All",
  "Core & Data",
  "Applications",
  "AI & Governance",
];

const MARQUEE_SECONDS_PER_CARD = 5;
const CYLINDER_SPIN_DURATION = 28;
const CYLINDER_ANGLE_STEP = 60;
const CYLINDER_FACE_COUNT = 6;

interface CylinderPanelData {
  readonly id: string;
  readonly trackId: string;
  readonly trackIndex: number;
  readonly panelIndex: number;
  readonly metaLeft: string;
  readonly metaRight: string;
  readonly title: string;
  readonly summary: string;
  readonly body: string;
  readonly chips: readonly string[];
  readonly surface: "white" | "paper";
}

function getPanelIndexFromRotation(deg: number): number {
  const normalized = ((-deg % 360) + 360) % 360;
  return Math.round(normalized / CYLINDER_ANGLE_STEP) % CYLINDER_FACE_COUNT;
}

function getShortestDeltaMod360(fromMod: number, targetMod: number): number {
  let delta = targetMod - fromMod;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return delta;
}

function getNearestCylinderTarget(
  currentDeg: number,
  trackIndex: number,
): { targetDeg: number; targetPanelIndex: number } {
  const currentMod = ((currentDeg % 360) + 360) % 360;
  const candidateA = trackIndex;
  const candidateB = trackIndex + 3;

  const targetModA =
    ((-candidateA * CYLINDER_ANGLE_STEP) % 360 + 360) % 360;
  const targetModB =
    ((-candidateB * CYLINDER_ANGLE_STEP) % 360 + 360) % 360;

  const deltaA = getShortestDeltaMod360(currentMod, targetModA);
  const deltaB = getShortestDeltaMod360(currentMod, targetModB);

  if (Math.abs(deltaA) <= Math.abs(deltaB)) {
    return { targetDeg: currentDeg + deltaA, targetPanelIndex: candidateA };
  }
  return { targetDeg: currentDeg + deltaB, targetPanelIndex: candidateB };
}

/**
 * Shared WAI-ARIA tablist keyboard navigation for master-detail rails.
 */
function handleRailKeyDown<T extends { id: string }>(
  e: KeyboardEvent<HTMLButtonElement>,
  items: readonly T[],
  currentIndex: number,
  onSelect: (id: string) => void,
) {
  let nextIndex = -1;
  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    nextIndex = (currentIndex + 1) % items.length;
  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    nextIndex = (currentIndex - 1 + items.length) % items.length;
  } else if (e.key === "Home") {
    nextIndex = 0;
  } else if (e.key === "End") {
    nextIndex = items.length - 1;
  }

  if (nextIndex >= 0) {
    e.preventDefault();
    onSelect(items[nextIndex].id);
    const tabs =
      e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    tabs?.[nextIndex]?.focus();
  }
}

export default function GreenBookExplorer() {
  const { greenBook } = c;
  const reducedMotion = useReducedMotion();

  const [activeLayerId, setActiveLayerId] = useState<string>(
    greenBook.layers[0].id,
  );
  const [activeCategory, setActiveCategory] = useState<ModuleCategory>("All");
  const [isMarqueePaused, setIsMarqueePaused] = useState<boolean>(false);
  const [activePanelIndex, setActivePanelIndex] = useState<number>(0);
  const [isCylinderPaused, setIsCylinderPaused] = useState<boolean>(false);

  const marqueeSectionRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);
  const isMarqueePausedRef = useRef<boolean>(false);

  const cylinderSectionRef = useRef<HTMLDivElement>(null);
  const cylinderStageRef = useRef<HTMLDivElement>(null);
  const cylinderRef = useRef<HTMLDivElement>(null);
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);
  const snapTweenRef = useRef<gsap.core.Tween | null>(null);
  const timeScaleTweenRef = useRef<gsap.core.Tween | null>(null);
  const isPausedRef = useRef<boolean>(false);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startRot: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startRot: 0,
    moved: false,
  });

  const activeLayerIndex = Math.max(
    0,
    greenBook.layers.findIndex((l) => l.id === activeLayerId),
  );
  const activeLayer = greenBook.layers[activeLayerIndex];

  const filteredModules = useMemo(() => {
    if (activeCategory === "All") return greenBook.modules;
    return greenBook.modules.filter((m) => m.category === activeCategory);
  }, [activeCategory, greenBook.modules]);

  const marqueeGroupModules = useMemo(() => {
    const repeatCount = Math.max(1, Math.ceil(5 / filteredModules.length));
    return Array.from({ length: repeatCount }, () => filteredModules).flat();
  }, [filteredModules]);

  const marqueeDuration =
    marqueeGroupModules.length * MARQUEE_SECONDS_PER_CARD;

  useGSAP(
    () => {
      const track = marqueeTrackRef.current;
      if (!track) return;

      marqueeTweenRef.current?.kill();
      marqueeTweenRef.current = null;
      gsap.set(track, { xPercent: 0 });

      if (reducedMotion) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        duration: marqueeDuration,
        ease: "none",
        repeat: -1,
      });
      if (isMarqueePausedRef.current) {
        tween.pause();
      }
      marqueeTweenRef.current = tween;
    },
    {
      scope: marqueeSectionRef,
      dependencies: [activeCategory, marqueeDuration, reducedMotion],
      revertOnUpdate: true,
    },
  );

  const pauseMarquee = useCallback(() => {
    if (reducedMotion) return;
    isMarqueePausedRef.current = true;
    setIsMarqueePaused(true);
    marqueeTweenRef.current?.pause();
  }, [reducedMotion]);

  const resumeMarquee = useCallback(() => {
    if (reducedMotion) return;
    isMarqueePausedRef.current = false;
    setIsMarqueePaused(false);
    marqueeTweenRef.current?.play();
  }, [reducedMotion]);

  const trackPills = useMemo(
    () => [
      { id: greenBook.tracks[0].id, label: "01 South of Ontology" },
      { id: greenBook.tracks[1].id, label: "02 North of Ontology" },
      { id: greenBook.tracks[2].id, label: "03 Across Platform" },
    ],
    [greenBook.tracks],
  );

  const cylinderPanels: readonly CylinderPanelData[] = useMemo(() => {
    const repeated = [...greenBook.tracks, ...greenBook.tracks];
    return repeated.map((track, idx) => ({
      id: `${track.id}-${idx < 3 ? "a" : "b"}`,
      trackId: track.id,
      trackIndex: idx % 3,
      panelIndex: idx,
      metaLeft: `TRACK ${track.code}`,
      metaRight: track.direction,
      title: track.title,
      summary: track.summary,
      body: track.body,
      chips: track.mappedModules,
      surface: idx % 2 === 0 ? "white" : "paper",
    }));
  }, [greenBook.tracks]);

  const activeTrackIndex = activePanelIndex % 3;

  const syncPanelFromElement = useCallback(() => {
    const cylinder = cylinderRef.current;
    if (!cylinder) return;
    const rot = Number(gsap.getProperty(cylinder, "rotationY")) || 0;
    const nextIdx = getPanelIndexFromRotation(rot);
    setActivePanelIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  }, []);

  const startContinuousSpin = useCallback(() => {
    const cylinder = cylinderRef.current;
    if (!cylinder || reducedMotion || isPausedRef.current) return;

    spinTweenRef.current?.kill();
    timeScaleTweenRef.current?.kill();

    const tween = gsap.to(cylinder, {
      rotationY: "-=360",
      duration: CYLINDER_SPIN_DURATION,
      ease: "none",
      repeat: -1,
      onUpdate: syncPanelFromElement,
    });
    spinTweenRef.current = tween;
  }, [reducedMotion, syncPanelFromElement]);

  useGSAP(
    () => {
      const cylinder = cylinderRef.current;
      if (!cylinder) return;

      spinTweenRef.current?.kill();
      snapTweenRef.current?.kill();
      timeScaleTweenRef.current?.kill();

      if (reducedMotion) {
        gsap.set(cylinder, { rotationY: 0 });
        return;
      }

      gsap.set(cylinder, { rotationY: 0 });
      setActivePanelIndex(0);
      if (!isPausedRef.current) {
        startContinuousSpin();
      }
    },
    {
      scope: cylinderSectionRef,
      dependencies: [reducedMotion, startContinuousSpin],
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    if (reducedMotion && cylinderRef.current) {
      gsap.set(cylinderRef.current, {
        rotationY: -activePanelIndex * CYLINDER_ANGLE_STEP,
      });
    }
  }, [activePanelIndex, reducedMotion]);

  const pauseCylinderRotation = useCallback(() => {
    if (reducedMotion) return;
    isPausedRef.current = true;
    setIsCylinderPaused(true);

    const tween = spinTweenRef.current;
    if (!tween) return;
    timeScaleTweenRef.current?.kill();
    timeScaleTweenRef.current = gsap.to(tween, {
      timeScale: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => {
        tween.pause();
      },
    });
  }, [reducedMotion]);

  const resumeCylinderRotation = useCallback(() => {
    if (reducedMotion || dragStateRef.current.active) return;
    isPausedRef.current = false;
    setIsCylinderPaused(false);

    if (snapTweenRef.current?.isActive()) return;

    const tween = spinTweenRef.current;
    if (tween) {
      timeScaleTweenRef.current?.kill();
      tween.play();
      timeScaleTweenRef.current = gsap.to(tween, {
        timeScale: 1,
        duration: 0.4,
        ease: "power2.inOut",
      });
    } else {
      startContinuousSpin();
    }
  }, [reducedMotion, startContinuousSpin]);

  const handleSelectTrack = useCallback(
    (trackId: string) => {
      const targetTrackIndex = trackPills.findIndex(
        (pill) => pill.id === trackId,
      );
      if (targetTrackIndex < 0) return;

      const cylinder = cylinderRef.current;
      if (!cylinder) {
        setActivePanelIndex(targetTrackIndex);
        return;
      }

      spinTweenRef.current?.kill();
      spinTweenRef.current = null;
      snapTweenRef.current?.kill();
      timeScaleTweenRef.current?.kill();

      if (reducedMotion) {
        setActivePanelIndex(targetTrackIndex);
        gsap.set(cylinder, {
          rotationY: -targetTrackIndex * CYLINDER_ANGLE_STEP,
        });
        return;
      }

      const currentRot = Number(gsap.getProperty(cylinder, "rotationY")) || 0;
      const { targetDeg, targetPanelIndex } = getNearestCylinderTarget(
        currentRot,
        targetTrackIndex,
      );

      setActivePanelIndex(targetPanelIndex);

      snapTweenRef.current = gsap.to(cylinder, {
        rotationY: targetDeg,
        duration: 0.78,
        ease: "power3.inOut",
        onUpdate: syncPanelFromElement,
        onComplete: () => {
          setActivePanelIndex(targetPanelIndex);
          if (!isPausedRef.current) {
            startContinuousSpin();
          }
        },
      });
    },
    [reducedMotion, startContinuousSpin, syncPanelFromElement, trackPills],
  );

  const handleCylinderPointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (reducedMotion) return;
      const cylinder = cylinderRef.current;
      if (!cylinder) return;

      spinTweenRef.current?.kill();
      spinTweenRef.current = null;
      snapTweenRef.current?.kill();
      timeScaleTweenRef.current?.kill();

      dragStateRef.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startRot: Number(gsap.getProperty(cylinder, "rotationY")) || 0,
        moved: false,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      isPausedRef.current = true;
      setIsCylinderPaused(true);
    },
    [reducedMotion],
  );

  const handleCylinderPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== e.pointerId) return;
      const cylinder = cylinderRef.current;
      if (!cylinder) return;

      const dx = e.clientX - drag.startX;
      if (Math.abs(dx) > 4) {
        drag.moved = true;
      }
      gsap.set(cylinder, { rotationY: drag.startRot + dx * 0.4 });
      syncPanelFromElement();
    },
    [syncPanelFromElement],
  );

  const handleCylinderPointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== e.pointerId) return;

      drag.active = false;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }

      const cylinder = cylinderRef.current;
      if (!cylinder) return;

      const currentRot = Number(gsap.getProperty(cylinder, "rotationY")) || 0;
      const snappedRot =
        Math.round(currentRot / CYLINDER_ANGLE_STEP) * CYLINDER_ANGLE_STEP;
      const snappedIdx = getPanelIndexFromRotation(snappedRot);
      const hoveringStage =
        cylinderStageRef.current?.matches(":hover") ?? false;

      snapTweenRef.current?.kill();
      snapTweenRef.current = gsap.to(cylinder, {
        rotationY: snappedRot,
        duration: 0.45,
        ease: "power2.out",
        onUpdate: syncPanelFromElement,
        onComplete: () => {
          setActivePanelIndex(snappedIdx);
          if (!hoveringStage) {
            isPausedRef.current = false;
            setIsCylinderPaused(false);
            startContinuousSpin();
          }
        },
      });
    },
    [startContinuousSpin, syncPanelFromElement],
  );

  return (
    <section className="greenbook-section section-pad" id="green-book">
      <div className="container">
        <div className="greenbook-head">
          <span className="eyebrow">{greenBook.eyebrow}</span>
          <h2>{greenBook.title}</h2>
          <p className="greenbook-lead">{greenBook.lead}</p>
        </div>

        {/* Part A — 5-Layer Foundry Stack */}
        <div className="gb-block">
          <div className="gb-subhead">
            <span className="gb-step-label">
              01 // 5-LAYER FOUNDRY STACK EXPLORER
            </span>
            <p className="gb-subnote">
              Inspect each layer of the Palantir Green Book reference stack and
              its runtime boundaries.
            </p>
          </div>

          <div className="gb-master-detail">
            <div
              className="gb-selector-rail"
              role="tablist"
              aria-label="5-Layer Foundry Stack"
            >
              {greenBook.layers.map((layer, index) => {
                const selected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    id={`layer-tab-${layer.id}`}
                    type="button"
                    role="tab"
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`layer-panel-${layer.id}`}
                    className={`gb-rail-btn${selected ? " is-active" : ""}`}
                    onClick={() => setActiveLayerId(layer.id)}
                    onKeyDown={(e) =>
                      handleRailKeyDown(
                        e,
                        greenBook.layers,
                        index,
                        setActiveLayerId,
                      )
                    }
                  >
                    <span className="gb-rail-index">{layer.code}</span>
                    <span className="gb-rail-title">{layer.name}</span>
                    <span className="gb-rail-arrow" aria-hidden="true">
                      {selected ? "●" : "→"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeLayer.id}
              id={`layer-panel-${activeLayer.id}`}
              role="tabpanel"
              aria-labelledby={`layer-tab-${activeLayer.id}`}
              className="gb-detail-viewport"
            >
              <div className="gb-detail-top">
                <span className="gb-mono-badge">
                  LAYER {activeLayer.code} · {activeLayer.plane}
                </span>
              </div>
              <h3>{activeLayer.name}</h3>
              <p className="gb-detail-summary">{activeLayer.summary}</p>
              <p className="gb-detail-body">{activeLayer.details}</p>
              <div className="gb-chip-row" aria-label="Layer components">
                {activeLayer.components.map((comp) => (
                  <span key={comp} className="gb-chip">
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part B — 10 Core Foundry & AIP Modules Full-Bleed Marquee */}
        <div className="gb-block" ref={marqueeSectionRef}>
          <div className="gb-subhead gb-subhead--split">
            <div>
              <span className="gb-step-label">
                02 // 10 CORE FOUNDRY &amp; AIP MODULES
              </span>
              <p className="gb-subnote">
                Filter by domain or hover over any module card to pause and inspect
                how Centillion configures it in production.
              </p>
            </div>
            <div className="gb-marquee-toolbar">
              <div
                className="gb-filter-tabs"
                role="group"
                aria-label="Filter modules by category"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeCategory === cat}
                    className={`gb-filter-btn${activeCategory === cat ? " is-active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="gb-marquee-status" aria-live="polite">
                {reducedMotion
                  ? "REDUCED MOTION // SCROLL"
                  : isMarqueePaused
                    ? "PAUSED"
                    : "STREAMING"}
              </span>
            </div>
          </div>

          <div
            className="gb-marquee-bleed"
            onMouseEnter={pauseMarquee}
            onMouseLeave={resumeMarquee}
            onFocus={pauseMarquee}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                resumeMarquee();
              }
            }}
          >
            <div className="gb-marquee-track" ref={marqueeTrackRef}>
              {(reducedMotion ? [0] : [0, 1]).map((groupIdx) => {
                const itemsToRender = reducedMotion
                  ? filteredModules
                  : marqueeGroupModules;
                return (
                  <div
                    key={groupIdx}
                    className="gb-marquee-group"
                    aria-hidden={groupIdx === 1}
                  >
                    {itemsToRender.map((mod, itemIndex) => {
                      const canonicalIdx = greenBook.modules.findIndex(
                        (item) => item.id === mod.id,
                      );
                      const modNum = String(canonicalIdx + 1).padStart(2, "0");
                      const capTags = mod.tag
                        .split("·")
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isFirstUniquePass =
                        groupIdx === 0 && itemIndex < filteredModules.length;

                      return (
                        <article
                          key={`${groupIdx}-${itemIndex}-${mod.id}`}
                          className="gb-marquee-card"
                          tabIndex={isFirstUniquePass ? 0 : -1}
                          aria-hidden={!isFirstUniquePass}
                        >
                          <div className="gb-marquee-card-top">
                            <span className="gb-marquee-eyebrow">
                              {modNum} · {mod.name}
                            </span>
                          </div>
                          <h3 className="gb-marquee-title">{mod.name}</h3>
                          <p className="gb-marquee-desc">{mod.summary}</p>
                          <div className="gb-marquee-bottom">
                            <span className="gb-marquee-cat">
                              {mod.category}
                            </span>
                            <div
                              className="gb-chip-row"
                              aria-label={`${mod.name} capabilities`}
                            >
                              {capTags.map((tag) => (
                                <span key={tag} className="gb-chip">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part C — 3 Engineering Tracks 3D Rotating Cylinder Carousel */}
        <div className="gb-block gb-block--last" ref={cylinderSectionRef}>
          <div className="gb-subhead gb-subhead--split">
            <div>
              <span className="gb-step-label">
                03 // THREE ENGINEERING TRACKS AROUND THE ONTOLOGY
              </span>
              <p className="gb-subnote">
                Explore how Foundry modules support data engineering,
                frontline applications, and governed AI inside a continuous 3D
                cylindrical carousel.
              </p>
            </div>
            <div className="gb-cyl-status" aria-live="polite">
              <span
                className={`gb-cyl-dot${
                  reducedMotion || isCylinderPaused ? " is-paused" : ""
                }`}
                aria-hidden="true"
              />
              <span>
                {reducedMotion
                  ? "REDUCED MOTION // MANUAL SELECTION"
                  : isCylinderPaused
                    ? "PAUSED // INSPECTING"
                    : "AUTO-ROTATING // HOVER TO INSPECT"}
              </span>
            </div>
          </div>

          <div
            className="gb-cyl-controls"
            role="tablist"
            aria-label="Engineering Track Cylinder Faces"
          >
            {trackPills.map((pill, index) => {
              const selected = index === activeTrackIndex;
              return (
                <button
                  key={pill.id}
                  id={`cyl-tab-${pill.id}`}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`cyl-panel-${pill.id}-${
                    activePanelIndex >= 3 ? "b" : "a"
                  }`}
                  className={`gb-cyl-pill${selected ? " is-active" : ""}`}
                  onClick={() => handleSelectTrack(pill.id)}
                  onKeyDown={(e) =>
                    handleRailKeyDown(e, trackPills, index, handleSelectTrack)
                  }
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div
            className="gb-cyl-stage"
            ref={cylinderStageRef}
            onMouseEnter={pauseCylinderRotation}
            onMouseLeave={resumeCylinderRotation}
            onFocus={pauseCylinderRotation}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                resumeCylinderRotation();
              }
            }}
          >
            <div
              className="gb-cyl-scene"
              onPointerDown={handleCylinderPointerDown}
              onPointerMove={handleCylinderPointerMove}
              onPointerUp={handleCylinderPointerUp}
              onPointerCancel={handleCylinderPointerUp}
              aria-label="Interactive 3D cylindrical carousel of engineering tracks. Drag horizontally or hover over the carousel to pause it."
            >
              <div className="gb-cyl-depth">
                <div className="gb-cyl-drum" ref={cylinderRef}>
                  {cylinderPanels.map((panel, index) => {
                    const isFront = index === activePanelIndex;
                    return (
                      <article
                        key={panel.id}
                        id={`cyl-panel-${panel.id}`}
                        role="tabpanel"
                        aria-labelledby={`cyl-tab-${panel.trackId}`}
                        aria-hidden={!isFront}
                        className={`gb-cyl-face gb-cyl-face--${index} gb-cyl-face--${panel.surface}${
                          isFront ? " is-front" : ""
                        }`}
                      >
                        <div className="gb-cyl-face-inner">
                          <div className="gb-cyl-face-meta">
                            <span className="gb-track-code">
                              {panel.metaLeft}
                            </span>
                            <span className="gb-mono-badge">
                              {panel.metaRight}
                            </span>
                          </div>
                          <h3 className="gb-cyl-face-title">{panel.title}</h3>
                          <p className="gb-cyl-face-summary">{panel.summary}</p>
                          <p className="gb-cyl-face-body">{panel.body}</p>
                          <div
                            className="gb-chip-row"
                            aria-label={`${panel.title} modules`}
                          >
                            {panel.chips.map((chip) => (
                              <span
                                key={chip}
                                className={`gb-chip${
                                  panel.surface === "white"
                                    ? " gb-chip--track"
                                    : ""
                                }`}
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
