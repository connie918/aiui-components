"use client";

import { useEffect, useState } from "react";
import { AlignLeft, ExternalLink } from "lucide-react";
import "./context-cards.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const textFor = (value, locale) => typeof value === "string" ? value : value?.[locale] ?? value?.en ?? "";

const DEFAULT_CHUNKS = [
  {
    title: { en: "Vendor onboarding rule", zh: "供应商准入规则" },
    chars: { en: "290 characters", zh: "290 个字符" },
    body: {
      en: "Cold-chain certification must be verified before a new dairy can be added to the reorder workflow.",
      zh: "新的乳品供应商加入补货流程前，必须先完成冷链认证核验。",
    },
    source: "Dairy Onboarding SOP.pdf",
    badge: "PDF",
    tone: "red",
  },
  {
    title: { en: "Seasonal demand row", zh: "季节需求数据行" },
    chars: { en: "1,250 characters", zh: "1,250 个字符" },
    body: {
      en: "Q4 velocity table: pistachio +18%, vanilla +6%, rocky road -11%; retire flavors below 40 scoops weekly.",
      zh: "第四季度销量：开心果 +18%、香草 +6%、巧克力坚果 -11%；每周低于 40 份的口味将被淘汰。",
    },
    source: "Sales Velocity Export.csv",
    badge: "CSV",
    tone: "green",
  },
];

export function ContextCards({ locale = "en", chunks = DEFAULT_CHUNKS, className }) {
  const [chipsShown, setChipsShown] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setChipsShown(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={cn("demo-context-cards", className)}>
      <div className="context-summary">
        <strong>{locale === "zh" ? "全部片段" : "All chunks"}</strong>
        <span>{chunks.length}</span>
      </div>

      {chunks.map((chunk, index) => (
        <article
          className="context-card"
          key={`${textFor(chunk.title, locale)}-${index}`}
          style={{ "--context-index": index }}
        >
          <header>
            <span><AlignLeft size={11} /> <em>{textFor(chunk.title, locale)}</em></span>
            <small>{textFor(chunk.chars, locale)}</small>
          </header>
          <p>{textFor(chunk.body, locale)}</p>
          <footer>
            <span
              className="context-source-chip"
              style={{
                opacity: chipsShown ? 1 : 0,
                transform: chipsShown ? "scale(1)" : "scale(.95)",
                transitionDelay: `${index * 80}ms`,
              }}
            >
              <b className={chunk.tone === "green" ? "is-green" : "is-red"}>{chunk.badge}</b>
              {chunk.source}
              <ExternalLink size={9} />
            </span>
          </footer>
        </article>
      ))}
    </div>
  );
}

export default ContextCards;
