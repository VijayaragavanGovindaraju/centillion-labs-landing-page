"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const HOLD_DURATION_MS = 500;
const REWIND_DURATION_MS = 250;
const LAUNCH_FLASH_MS = 150;
const WORKBENCH_PATH = "/workbench";

const RING_SIZE = 88;
const RING_STROKE = 3;
const RING_RADIUS = RING_SIZE / 2 - RING_STROKE - 1;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function HoldToLaunchWorkbench() {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isRewinding, setIsRewinding] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [showEarlyHint, setShowEarlyHint] = useState(false);

  const isMountedRef = useRef(true);
  const isHoldingRef = useRef(false);
  const isLaunchingRef = useRef(false);
  const startTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const rewindTimerRef = useRef<number | null>(null);
  const launchTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (rewindTimerRef.current !== null) {
      window.clearTimeout(rewindTimerRef.current);
      rewindTimerRef.current = null;
    }
    if (launchTimerRef.current !== null) {
      window.clearTimeout(launchTimerRef.current);
      launchTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearTimers();
    };
  }, [clearTimers]);

  const startHold = useCallback(() => {
    if (isHoldingRef.current || isLaunchingRef.current) return;

    if (rewindTimerRef.current !== null) {
      window.clearTimeout(rewindTimerRef.current);
      rewindTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    isHoldingRef.current = true;
    startTimeRef.current = performance.now();
    setIsRewinding(false);
    setShowEarlyHint(false);
    setIsHolding(true);
    setProgress(0);

    const tick = (now: number) => {
      if (!isHoldingRef.current) return;

      const elapsed = now - startTimeRef.current;
      const nextProgress = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100);
      setProgress(nextProgress);

      if (elapsed >= HOLD_DURATION_MS) {
        isHoldingRef.current = false;
        isLaunchingRef.current = true;
        rafRef.current = null;
        setIsHolding(false);
        setIsLaunching(true);
        setProgress(100);

        void (async () => {
          const flashDelay = new Promise<void>((resolve) => {
            launchTimerRef.current = window.setTimeout(() => {
              launchTimerRef.current = null;
              resolve();
            }, LAUNCH_FLASH_MS);
          });

          try {
            await Promise.all([
              fetch("/api/unlock-workbench", { method: "POST" }),
              flashDelay,
            ]);
          } catch {
            await flashDelay;
          }

          if (!isMountedRef.current) return;
          // /workbench is an external proxy rewrite in next.config.mjs, so full navigation is required.
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination
          window.location.assign(WORKBENCH_PATH);
        })();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const cancelHold = useCallback(() => {
    if (!isHoldingRef.current || isLaunchingRef.current) return;

    isHoldingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    setIsHolding(false);
    setIsRewinding(true);
    setProgress(0);
    setShowEarlyHint(true);

    rewindTimerRef.current = window.setTimeout(() => {
      setIsRewinding(false);
      rewindTimerRef.current = null;
    }, REWIND_DURATION_MS);
  }, []);

  const ringReadout = isLaunching
    ? "100%"
    : isHolding
      ? `${Math.round(progress)}%`
      : "HOLD";

  const subLabel = isLaunching
    ? "ACCESS GRANTED // LAUNCHING..."
    : showEarlyHint
      ? "Keep holding for 0.5 seconds."
      : "Press and hold for 0.5 seconds to launch the simulation.";

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <div className="hold-workbench-wrap fade-in">
      <button
        type="button"
        className={`hold-workbench-module${isHolding ? " is-holding" : ""}${isLaunching ? " is-launching" : ""}`}
        aria-pressed={isHolding || isLaunching}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          startHold();
        }}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            if (!e.repeat) startHold();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            cancelHold();
          }
        }}
        onBlur={cancelHold}
      >
        <div className="hold-workbench-status">
          <span className="hold-workbench-dot" aria-hidden="true" />
          <span className="hold-workbench-status-text">
            INTERACTIVE ENVIRONMENT // READY
          </span>
        </div>

        <div className="hold-workbench-dial">
          {!isHolding && !isLaunching && (
            <span className="hold-workbench-radar" aria-hidden="true" />
          )}

          <svg
            className="hold-workbench-ring"
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            aria-hidden="true"
          >
            <circle
              className="hold-workbench-ring-track"
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RING_RADIUS}
              strokeWidth={RING_STROKE}
            />
            <circle
              className={`hold-workbench-ring-progress${isRewinding ? " is-rewinding" : ""}`}
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RING_RADIUS}
              strokeWidth={RING_STROKE}
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
            />
          </svg>

          <div className="hold-workbench-dial-inner">
            <svg
              className="hold-workbench-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
              <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
              <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
              <path d="M2 12a10 10 0 0 1 18-6" />
              <path d="M2 16h.01" />
              <path d="M21.8 16c.2-2 .131-5.354 0-6" />
              <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
              <path d="M8.65 22c.21-.66.45-1.32.57-2" />
              <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
            </svg>
            <span className="hold-workbench-readout">{ringReadout}</span>
          </div>
        </div>

        <span className="hold-workbench-title">Enter Live Workbench ↗</span>
        <span
          className={`hold-workbench-sub${showEarlyHint ? " is-warning" : ""}${isLaunching ? " is-launching" : ""}`}
          role="status"
          aria-live="polite"
        >
          {subLabel}
        </span>
      </button>
    </div>
  );
}
