"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./thinking-state.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const STAGES = [800, 600, 1800, 2600, 1600];

function useSequence(steps, resetKey) {
  const [stage, setStage] = useState(0);

  useEffect(() => setStage(0), [resetKey]);
  useEffect(() => {
    if (stage >= steps.length - 1) return undefined;
    const timer = window.setTimeout(() => setStage((value) => value + 1), steps[stage]);
    return () => window.clearTimeout(timer);
  }, [stage, steps]);

  return stage;
}

const VARIANTS = {
  Steps: {
    active: "Thinking",
    done: "Thought for 4 seconds",
    rows: [
      { primary: "Reading flavor briefs" },
      { primary: "Scanning supplier lists" },
      { primary: "Comparing tasting notes", secondary: "6 flavors" },
      { primary: "Writing the scoop report" },
    ],
  },
  Reasoning: {
    active: "Thinking",
    done: "Thought for 4 seconds",
    rows: [
      { primary: "Summer demand spikes for stone-fruit flavors — peach and apricot lead." },
      { primary: "I should check cone inventory before promoting a waffle-bowl special." },
    ],
  },
  Search: {
    active: "Searching the web",
    done: "Searched the web",
    query: "best waffle cone supplier",
    rows: [
      { primary: "Joy Cone", secondary: "joycone.com", href: "https://joycone.com/fs_products/waffle-cones/" },
      { primary: "WebstaurantStore", secondary: "webstaurantstore.com", href: "https://www.webstaurantstore.com/ice-cream-shop-supplies.html" },
      { primary: "The Konery", secondary: "thekonery.com", href: "https://www.thekonery.com/" },
    ],
  },
  Coding: {
    active: "Running tools",
    done: "Ran 3 tools",
    rows: [
      { primary: "Read", secondary: "flavors.ts", mono: true },
      { primary: "Edit", secondary: "ChurnSchedule.tsx", mono: true, add: 74, del: 41 },
      { primary: "Run", secondary: "npm run freeze", mono: true },
    ],
  },
};

const TONES = ["tone-accent", "tone-orange", "tone-green"];

function WebDot({ tone }) {
  return (
    <span className={cn("thinking-web-dot", tone)}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    </span>
  );
}

export function ThinkingState({ variant = "Steps", onSettled, className }) {
  const stage = useSequence(STAGES, variant);
  const [manualExpanded, setManualExpanded] = useState(null);
  const [selectedTool, setSelectedTool] = useState(null);
  const traceRef = useRef(null);
  const settledRef = useRef(false);
  const [lineHeight, setLineHeight] = useState(0);

  const current = VARIANTS[variant] ?? VARIANTS.Steps;
  const autoExpanded = stage >= 1 && stage < 4;
  const expanded = manualExpanded ?? autoExpanded;
  const working = stage < 3;
  const visible = stage < 2 ? 0 : stage === 2 ? Math.min(2, current.rows.length) : current.rows.length;

  useEffect(() => {
    setManualExpanded(null);
    setSelectedTool(null);
    settledRef.current = false;
  }, [variant]);

  useLayoutEffect(() => {
    if (traceRef.current) setLineHeight(traceRef.current.offsetHeight);
  }, [visible, expanded, variant, stage]);

  useEffect(() => {
    if (working || settledRef.current) return;
    settledRef.current = true;
    onSettled?.();
  }, [working, onSettled]);

  return (
    <div
      className={cn("aiui-thinking", className)}
      style={{
        minHeight: working || expanded ? 176 : undefined,
        transition: "min-height 400ms cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setManualExpanded((value) => !(value ?? autoExpanded))}
        className="thinking-trigger"
      >
        <svg className="thinking-spark" width="16" height="16" viewBox="0 0 24 24" fill={working ? "var(--think-ink-2)" : "var(--think-ink-3)"}>
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
        </svg>
        <span role="status" className="thinking-status">
          {working ? (
            <span className="thinking-active">{current.active}</span>
          ) : (
            <span className="thinking-done">{current.done}</span>
          )}
        </span>
        <svg
          className="thinking-chevron"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--think-ink-3)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)" }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        className="thinking-collapse"
        style={{
          gridTemplateRows: expanded ? "1fr" : "0fr",
          opacity: expanded ? 1 : 0,
        }}
      >
        <div className="thinking-overflow">
          <div className="thinking-trace">
            <span
              aria-hidden="true"
              className="thinking-line"
              style={{ height: lineHeight ? lineHeight - 2 : 0 }}
            />
            <div ref={traceRef} className="thinking-rows">
              {current.query ? (
                <div className="thinking-query">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--think-ink-3)" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                  </svg>
                  <span>{current.query}</span>
                </div>
              ) : null}

              {current.rows.slice(0, visible).map((row, index) => {
                const content = (
                  <>
                    {variant === "Search" ? <WebDot tone={TONES[index % TONES.length]} /> : null}
                    {variant === "Steps" ? (
                      index < visible - 1 || !working ? (
                        <svg className="thinking-row-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--think-ink-3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      ) : (
                        <span className="thinking-spinner" />
                      )
                    ) : null}
                    <span className={cn("thinking-primary", variant === "Reasoning" && "is-reasoning", variant === "Search" && "is-link")}>
                      {row.primary}
                    </span>
                    {row.secondary ? (
                      <span className={cn("thinking-secondary", row.mono && "is-mono")}>{row.secondary}</span>
                    ) : null}
                    {row.add !== undefined ? (
                      <span className="thinking-diff"><span>+{row.add}</span> <em>−{row.del}</em></span>
                    ) : null}
                  </>
                );
                const style = { animationDelay: `${index * 120}ms` };

                if (variant === "Search") {
                  return (
                    <a key={row.primary} href={row.href} target="_blank" rel="noreferrer" className="thinking-row is-interactive" style={style}>
                      {content}
                    </a>
                  );
                }

                if (variant === "Coding") {
                  const selected = selectedTool === row.primary;
                  return (
                    <button
                      key={row.primary}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedTool(selected ? null : row.primary)}
                      className={cn("thinking-row is-interactive", selected && "is-selected")}
                      style={style}
                    >
                      {content}
                    </button>
                  );
                }

                return <div key={row.primary} className="thinking-row" style={style}>{content}</div>;
              })}

              {variant === "Search" && stage >= 3 ? <span className="thinking-more">+7 more</span> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AgentActivity(props) {
  return <ThinkingState {...props} />;
}

export default ThinkingState;
