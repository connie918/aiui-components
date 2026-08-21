"use client";

import { useEffect, useState } from "react";
import "./streaming-text.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const WORD_MS = 55;
const HOLD_MS = 3400;

const TOKENS = [
  ..."Pistachio is your fastest-growing flavor — sales are up 23% this month and margins beat vanilla by 8 points."
    .split(" ")
    .map((text) => ({ text })),
  { text: "", cite: true },
  ..."Stone-fruit flavors are trending in the same range."
    .split(" ")
    .map((text) => ({ text })),
];

const FOLLOW_UPS = [
  "Which flavors sell best in winter",
  "Compare gelato and soft serve margins",
];

const SOURCE_IMAGES = {
  scoop:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%231f7a5f'/%3E%3Cpath d='M20 36c0 7 5.4 12 12 12s12-5 12-12H20Z' fill='%23fff'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23bff3dd'/%3E%3Cpath d='M24 24c4-7 13-7 17 0' fill='none' stroke='%231f7a5f' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E",
  trends:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232f6fec'/%3E%3Cpath d='M15 43 27 31l8 7 14-18' fill='none' stroke='%23fff' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='49' cy='20' r='5' fill='%23bfe0ff'/%3E%3C/svg%3E",
  market:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23e56d24'/%3E%3Cpath d='M17 45V25h8v20h-8Zm11 0V16h8v29h-8Zm11 0V30h8v15h-8Z' fill='%23fff'/%3E%3Cpath d='M16 49h32' stroke='%23ffd6b8' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E",
};

const SOURCES = [
  { name: "Scoop Data", domain: "scoopdata.io", href: "https://scoopdata.io/", image: SOURCE_IMAGES.scoop },
  { name: "Trends Index", domain: "trends.google.com", href: "https://trends.google.com/trends/", image: SOURCE_IMAGES.trends },
  { name: "Market Basket", domain: "marketbasket.io", href: "https://marketbasket.io/", image: SOURCE_IMAGES.market },
];

function SourceChip() {
  const source = SOURCES[0];
  return (
    <a href={source.href} target="_blank" rel="noreferrer" className="streaming-source-chip">
      <img src={source.image} alt="" className="streaming-source-avatar" />
      <span>{source.domain}</span>
    </a>
  );
}

const ACTION_ICONS = [
  <g key="copy"><rect x="9" y="9" width="12" height="12" rx="2.5" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></g>,
  <path key="retry" d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6" />,
  <path key="up" d="M7 10v12M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z" />,
  <path key="down" d="M17 14V2M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z" />,
];

export function StreamingText({ loop = true, fill = false, onDone, className }) {
  const [count, setCount] = useState(0);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const done = count >= TOKENS.length;

  useEffect(() => {
    if (done && !loop) {
      onDone?.();
      return undefined;
    }

    const timer = window.setTimeout(
      () => setCount((value) => (value >= TOKENS.length ? 0 : value + 1)),
      done ? HOLD_MS : WORD_MS,
    );
    return () => window.clearTimeout(timer);
  }, [count, done, loop, onDone]);

  return (
    <div className={cn("aiui-streaming-text", fill && "is-fill", className)}>
      <p className="streaming-copy" aria-live="polite">
        {TOKENS.slice(0, count).map((token, index) =>
          token.cite ? (
            <SourceChip key={index} />
          ) : (
            <span key={index} className="streaming-token">{token.text}{" "}</span>
          ),
        )}
        {!done ? <span className="streaming-cursor" /> : null}
      </p>

      <div className="streaming-actions" style={{ opacity: done ? 1 : 0, pointerEvents: done ? "auto" : "none" }}>
        {ACTION_ICONS.map((icon, index) => (
          <button key={index} type="button" aria-label={["Copy", "Retry", "Helpful", "Not helpful"][index]}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {icon}
            </svg>
          </button>
        ))}
        <button
          type="button"
          aria-expanded={sourcesOpen}
          onClick={() => setSourcesOpen((value) => !value)}
          className="streaming-sources-trigger"
        >
          <span className="streaming-avatar-stack">
            {SOURCES.map((source) => <img key={source.domain} src={source.image} alt="" />)}
          </span>
          <span>10 sources</span>
        </button>
      </div>

      <div
        className="streaming-sources-collapse"
        style={{
          gridTemplateRows: done && sourcesOpen ? "1fr" : "0fr",
          opacity: done && sourcesOpen ? 1 : 0,
        }}
      >
        <div className="streaming-overflow">
          <div className="streaming-sources">
            {SOURCES.map((source) => (
              <a key={source.domain} href={source.href} target="_blank" rel="noreferrer">
                <img src={source.image} alt="" />
                <span>{source.name}</span>
                <em>{source.domain}</em>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="streaming-followups" style={{ opacity: done ? 1 : 0, pointerEvents: done ? "auto" : "none" }}>
        <p>Follow-ups</p>
        <div>
          {FOLLOW_UPS.map((text, index) => (
            <button
              key={text}
              type="button"
              style={done ? { animationDelay: `${index * 90}ms` } : { opacity: 0 }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--stream-ink-3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 10l-5 5 5 5" />
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
              </svg>
              {text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StreamingResponse(props) {
  return <StreamingText {...props} />;
}

export default StreamingText;
