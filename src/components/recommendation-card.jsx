"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import "./recommendation-card.css";

const cn = (...values) => values.filter(Boolean).join(" ");

const OPTIONS = [
  {
    key: "high",
    signal: 3,
    tone: "green",
    copy: {
      en: {
        before: "Reorder waffle cones from",
        code: "cone_king",
        middle: "with lead time",
        value: "7_days",
        short: "Reorder from cone_king · 7-day lead",
        label: "High confidence",
        action: "Accept",
      },
      zh: {
        before: "从",
        code: "cone_king",
        middle: "补订华夫甜筒，交付周期",
        value: "7_days",
        short: "从 cone_king 补订 · 7 天交付",
        label: "高置信度",
        action: "接受",
      },
    },
  },
  {
    key: "review",
    signal: 2,
    tone: "orange",
    copy: {
      en: {
        before: "Switch vanilla to",
        code: "vanilla_madagascar",
        middle: "for peak season.",
        short: "Switch to vanilla_madagascar",
        label: "Needs review",
        action: "Configure",
      },
      zh: {
        before: "旺季将香草口味切换为",
        code: "vanilla_madagascar",
        middle: "。",
        short: "切换为 vanilla_madagascar",
        label: "需要复核",
        action: "配置",
      },
    },
  },
  {
    key: "none",
    signal: 0,
    tone: "muted",
    copy: {
      en: {
        before: "Fall back to a",
        strong: "full restock",
        middle: "across every SKU.",
        short: "Full restock across every SKU",
        label: "No signal",
        action: "Accept full restock",
      },
      zh: {
        before: "回退为对全部 SKU 进行",
        strong: "完整补货",
        middle: "。",
        short: "为全部 SKU 完整补货",
        label: "无明确依据",
        action: "接受完整补货",
      },
    },
  },
];

function ConfidenceMeter({ signal, tone }) {
  return (
    <span className={cn("recommendation-meter", `is-${tone}`)} aria-hidden="true">
      {[0, 1, 2].map((bar) => <span className={bar < signal ? "is-active" : undefined} key={bar} />)}
    </span>
  );
}

function OptionBody({ option, locale }) {
  const copy = option.copy[locale] ?? option.copy.en;
  return (
    <>
      {copy.before}{" "}
      {copy.code ? <code className={`is-${option.tone}`}>{copy.code}</code> : null}{" "}
      {copy.strong ? <strong>{copy.strong}</strong> : null}{" "}
      {copy.middle}
      {copy.value ? <> <code className={`is-${option.tone}`}>{copy.value}</code>.</> : null}
    </>
  );
}

export function RecommendationCard({ locale = "en", className, onAccept }) {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const active = OPTIONS[selected];
  const activeCopy = active.copy[locale] ?? active.copy.en;
  const others = OPTIONS.map((option, index) => ({ option, index })).filter(({ index }) => index !== selected);
  const labels = locale === "zh"
    ? { question: "要我提交这笔补货订单吗？", alternatives: "其他方案", otherOptions: "其他选项", accepted: "已接受" }
    : { question: "Want me to place this restock order?", alternatives: "Alternatives", otherOptions: "Other options", accepted: "Accepted" };

  const chooseOption = (index) => {
    setSelected(index);
    setAccepted(false);
  };

  const accept = () => {
    setAccepted(true);
    onAccept?.(active.key);
  };

  return (
    <section className={cn("demo-recommendation-card", className)}>
      <div className="recommendation-body">
        <strong>{labels.question}</strong>
        <p key={`${active.key}-${locale}`}><OptionBody option={active} locale={locale} /></p>
      </div>

      <div className="recommendation-drawer" style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}>
        <div>
          <div className="recommendation-options">
            <small>{labels.otherOptions}</small>
            {others.map(({ option, index }) => {
              const copy = option.copy[locale] ?? option.copy.en;
              return (
                <button type="button" onClick={() => chooseOption(index)} key={option.key}>
                  <ConfidenceMeter signal={option.signal} tone={option.tone} />
                  <span>{copy.short}</span>
                  <em>{copy.label}</em>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <footer>
        <span><ConfidenceMeter signal={active.signal} tone={active.tone} /><b>{activeCopy.label}</b></span>
        <div>
          <button className="recommendation-secondary" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{labels.alternatives}</button>
          <button className={cn("recommendation-primary", accepted && "is-accepted")} type="button" onClick={accept}>
            {accepted ? <Check size={14} /> : null}{accepted ? labels.accepted : activeCopy.action}
          </button>
        </div>
      </footer>
    </section>
  );
}

export default RecommendationCard;
