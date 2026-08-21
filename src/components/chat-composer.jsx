"use client";

import { useEffect, useRef, useState } from "react";
import { Clock3, MoreHorizontal, Plus, Send } from "lucide-react";
import "./chat-composer.css";

const copy = {
  en: {
    tabs: ["Flavors", "Suppliers"],
    placeholder: "Prompt or tag a flavor with @",
    firstLabel: "Sales History",
    firstSub: "Flavor Data",
    firstBody: "Pulled 3 summers of mint chip sales for comparison.",
    secondLabel: "Comparison",
    secondSub: "Trend Detection",
    secondBody: "Mint chip is up 12% with stronger weekend peaks.",
  },
  zh: {
    tabs: ["口味", "供应商"],
    placeholder: "输入问题，或用 @ 标记一种口味",
    firstLabel: "销售历史",
    firstSub: "口味数据",
    firstBody: "已调取近三个夏季的薄荷巧克力销量用于对比。",
    secondLabel: "对比结果",
    secondSub: "趋势识别",
    secondBody: "薄荷巧克力销量增长 12%，周末峰值更明显。",
  },
};

function ResultSection({ label, sub, time, body, resolving }) {
  return (
    <div className={`chat-composer-result${resolving ? " is-resolving" : ""}`}>
      <div>
        <strong>{label}</strong>
        <span>{sub}</span>
        <span>{time}</span>
      </div>
      <p>{body}</p>
    </div>
  );
}

export function ChatComposer({ locale = "en", className = "", onSend }) {
  const labels = copy[locale] ?? copy.en;
  const [phase, setPhase] = useState("done");
  const [draft, setDraft] = useState("");
  const [submitted, setSubmitted] = useState(locale === "zh" ? "对比薄荷巧克力与去年夏季的销量" : "Compare mint chip to last summer");
  const [tab, setTab] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    let timer;
    if (phase === "sent") timer = window.setTimeout(() => setPhase("reply1"), 500);
    else if (phase === "reply1") timer = window.setTimeout(() => setPhase("reply2"), 1100);
    else if (phase === "reply2") timer = window.setTimeout(() => setPhase("done"), 900);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const canSend = draft.trim().length > 0;
  const send = () => {
    const value = draft.trim();
    if (!value) return;
    setSubmitted(value);
    setDraft("");
    setPhase("sent");
    onSend?.(value);
  };

  return (
    <div className={`demo-chat-composer ${className}`.trim()}>
      <header className="chat-composer-header">
        <div className="chat-composer-tabs">
          {labels.tabs.map((label, index) => (
            <button key={label} type="button" aria-pressed={tab === index} onClick={() => setTab(index)}>{label}</button>
          ))}
        </div>
        <div className="chat-composer-actions">
          <button type="button" aria-label={locale === "zh" ? "新建" : "New"}><Plus size={14} /></button>
          <button type="button" aria-label={locale === "zh" ? "历史" : "History"}><Clock3 size={14} /></button>
          <button type="button" aria-label={locale === "zh" ? "更多" : "More"}><MoreHorizontal size={14} /></button>
        </div>
      </header>

      <div className="chat-composer-thread" aria-live="polite">
        <div className="chat-composer-user"><span>{submitted}</span></div>
        {phase === "reply1" || phase === "reply2" || phase === "done" ? (
          <ResultSection label={labels.firstLabel} sub={labels.firstSub} time="4s" body={labels.firstBody} />
        ) : null}
        {phase === "reply2" || phase === "done" ? (
          <ResultSection label={labels.secondLabel} sub={labels.secondSub} time="2s" body={labels.secondBody} resolving={phase === "reply2"} />
        ) : null}
      </div>

      <div className="chat-composer-footer">
        <div className="chat-composer-field" onClick={() => inputRef.current?.focus()}>
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) send();
            }}
            placeholder={labels.placeholder}
            aria-label={locale === "zh" ? "对话提示词" : "Chat prompt"}
          />
          <button type="button" disabled={!canSend} onClick={send} aria-label={locale === "zh" ? "发送" : "Send"}>
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatComposer;
