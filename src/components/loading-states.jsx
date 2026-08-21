"use client";

import { useEffect, useState } from "react";
import "./loading-states.css";

const cn = (...values) => values.filter(Boolean).join(" ");

const chevron = Array.from({ length: 9 }, (_, index) => {
  const row = Math.floor(index / 3);
  const column = index % 3;
  return (column + Math.abs(row - 1)) * 90;
});

const ORBIT_ORDER = [0, 1, 2, 5, 8, 7, 6, 3];
const orbit = Array.from({ length: 9 }, (_, index) => {
  const order = ORBIT_ORDER.indexOf(index);
  return order === -1 ? null : order * 110;
});

const PATTERNS = {
  Drive: { delays: chevron, dur: 650, round: false },
  Dots: { delays: chevron, dur: 650, round: true },
  Orbit: { delays: orbit, dur: 950, round: false },
};

function LoaderGrid({ delays, dur, round }) {
  return (
    <span aria-hidden="true" className="aiui-loader-grid">
      {delays.map((delay, index) => (
        <span
          key={index}
          className={cn("aiui-loader-cell", round && "is-round")}
          style={{
            opacity: delay === null ? 0.07 : 0.15,
            animation: delay === null ? "none" : `aiui-pixel-on ${dur}ms ease-in-out ${delay}ms infinite`,
          }}
        />
      ))}
    </span>
  );
}

function useElapsed() {
  const [deciseconds, setDeciseconds] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setDeciseconds((value) => value + 1), 100);
    return () => window.clearInterval(timer);
  }, []);

  const total = deciseconds / 10;
  if (total < 60) return `${total.toFixed(1)}s`;
  return `${Math.floor(total / 60)}m ${(total % 60).toFixed(1)}s`;
}

export function LoadingState({
  label,
  variant = "Drive",
  videoSrc = "/subway-surfers.mp4",
  className,
}) {
  const elapsed = useElapsed();
  const surfer = variant === "Surfer";
  const resolvedLabel = label ?? (surfer ? "Subway surfing" : "Churning");
  const [videoOk, setVideoOk] = useState(true);
  const pattern = PATTERNS[variant] ?? PATTERNS.Drive;

  const labelElement = <span className="aiui-loading-label">{resolvedLabel}</span>;
  const elapsedElement = <span className="aiui-loading-elapsed">{elapsed}</span>;

  if (surfer) {
    return (
      <div role="status" className={cn("aiui-loading-state is-surfer", className)}>
        <div className="aiui-loading-line">
          <LoaderGrid {...PATTERNS.Drive} />
          {labelElement}
          {elapsedElement}
        </div>

        <div className="aiui-surfer-card">
          <div className="aiui-surfer-media">
            {videoOk ? (
              <video
                src={videoSrc}
                autoPlay
                muted
                loop
                playsInline
                onError={() => setVideoOk(false)}
              />
            ) : (
              <div className="aiui-surfer-fallback">
                <LoaderGrid {...PATTERNS.Drive} />
                <span>Video unavailable</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div role="status" className={cn("aiui-loading-state", className)}>
      <div className="aiui-loading-line">
        <LoaderGrid {...pattern} />
        {labelElement}
        {elapsedElement}
      </div>
    </div>
  );
}

// Keep the original package export stable while offering the singular component name.
export function LoadingStates(props) {
  return <LoadingState {...props} />;
}

export default LoadingState;
