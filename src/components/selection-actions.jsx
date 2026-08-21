"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  ChevronRight,
  CircleHelp,
  RefreshCw,
  Scissors,
  Sparkles,
  SpellCheck,
  Smile,
  X,
} from "lucide-react";
import "./shared.css";
import "./selection-actions.css";

const ACTIONS = [
  { id: "explain", en: "Explain", zh: "解释", icon: CircleHelp },
  { id: "improve", en: "Improve", zh: "优化", icon: Sparkles },
  { id: "shorten", en: "Shorten", zh: "缩短", icon: Scissors },
  { id: "tone", en: "Tone", zh: "语气", icon: Smile },
  { id: "grammar", en: "Grammar", zh: "语法", icon: SpellCheck },
];

const COPY = {
  en: {
    paragraph: "The seasonal launch should feel decisive, but the current plan still leaves the recommendation too open-ended for the team.",
    selection: "the current plan still leaves the recommendation too open-ended",
    prompt: "Ask AI to edit the selection…",
    thinking: "Working on the selection",
    result: "The current plan needs a clearer recommendation so the team can move forward confidently.",
    keep: "Keep",
    discard: "Discard",
    retry: "Try again",
  },
  zh: {
    paragraph: "本次季节新品发布需要更果断，但当前方案仍让团队面对一个过于开放的选择。",
    selection: "当前方案仍让团队面对一个过于开放的选择",
    prompt: "让 AI 编辑所选内容…",
    thinking: "正在处理所选内容",
    result: "当前方案需要给出更清晰的推荐，帮助团队更有把握地继续推进。",
    keep: "保留",
    discard: "放弃",
    retry: "重试",
  },
};

function HighlightedParagraph({ copy }) {
  const [before, after = ""] = copy.paragraph.split(copy.selection);
  return (
    <p className="selection-copy">
      {before}<mark>{copy.selection}</mark>{after}
    </p>
  );
}

export function SelectionActions({ locale = "en", onKeep, onDiscard, className = "" }) {
  const copy = COPY[locale] ?? COPY.en;
  const isZh = locale === "zh";
  const [mode, setMode] = useState("idle");
  const [action, setAction] = useState("improve");
  const [promptOpen, setPromptOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [streamed, setStreamed] = useState("");
  const [kept, setKept] = useState(false);
  const timerRef = useRef(null);

  const result = useMemo(() => {
    if (prompt.trim()) {
      return isZh
        ? `已根据“${prompt.trim()}”调整：${copy.result}`
        : `Adjusted for “${prompt.trim()}”: ${copy.result}`;
    }
    return copy.result;
  }, [copy.result, isZh, prompt]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (mode !== "streaming") return undefined;
    const pieces = isZh ? Array.from(result) : result.split(/(\s+)/);
    let index = 0;
    setStreamed("");
    const interval = window.setInterval(() => {
      index += 1;
      setStreamed(pieces.slice(0, index).join(""));
      if (index >= pieces.length) {
        window.clearInterval(interval);
        setMode("result");
      }
    }, isZh ? 45 : 65);
    return () => window.clearInterval(interval);
  }, [isZh, mode, result]);

  const run = (nextAction = action) => {
    window.clearTimeout(timerRef.current);
    setAction(nextAction);
    setKept(false);
    setPromptOpen(false);
    setMode("thinking");
    timerRef.current = window.setTimeout(() => setMode("streaming"), 760);
  };

  const reset = () => {
    window.clearTimeout(timerRef.current);
    setMode("idle");
    setStreamed("");
    setKept(false);
  };

  const keep = () => {
    setKept(true);
    onKeep?.(result);
  };

  const discard = () => {
    reset();
    onDiscard?.();
  };

  return (
    <section className={`demo-selection-actions ${className}`.trim()} aria-label={isZh ? "划词 AI 操作" : "AI selection actions"}>
      <HighlightedParagraph copy={copy} />

      <div className={`selection-action-bar is-${mode}`}>
        {mode === "idle" ? (
          <>
            <div className="selection-action-list" aria-label={isZh ? "编辑操作" : "Editing actions"}>
              {ACTIONS.map(({ id, en, zh, icon: Icon }) => (
                <button key={id} type="button" className={action === id ? "is-active" : ""} onClick={() => run(id)}>
                  <Icon aria-hidden size={14} />
                  <span>{isZh ? zh : en}</span>
                </button>
              ))}
            </div>
            <button type="button" className="selection-more" aria-expanded={promptOpen} onClick={() => setPromptOpen((open) => !open)}>
              <ChevronRight aria-hidden size={14} />
              <span className="sr-only">{copy.prompt}</span>
            </button>
          </>
        ) : null}

        {mode === "thinking" ? (
          <div className="selection-thinking" role="status">
            <Sparkles aria-hidden size={15} />
            <span>{copy.thinking}</span>
            <i aria-hidden><b /><b /><b /></i>
          </div>
        ) : null}

        {mode === "streaming" || mode === "result" ? (
          <div className="selection-result">
            <p aria-live="polite">{streamed || result}</p>
            {mode === "result" ? (
              <div className="selection-result-actions">
                <button type="button" className="is-primary" onClick={keep} disabled={kept}>
                  <Check aria-hidden size={13} />{kept ? (isZh ? "已保留" : "Kept") : copy.keep}
                </button>
                <button type="button" onClick={discard}><X aria-hidden size={13} />{copy.discard}</button>
                <button type="button" onClick={() => run(action)}><RefreshCw aria-hidden size={13} />{copy.retry}</button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {promptOpen && mode === "idle" ? (
        <form className="selection-prompt" onSubmit={(event) => { event.preventDefault(); if (prompt.trim()) run("custom"); }}>
          <input autoFocus value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder={copy.prompt} aria-label={copy.prompt} />
          <button type="submit" disabled={!prompt.trim()} aria-label={isZh ? "发送" : "Send"}><ArrowUp aria-hidden size={15} /></button>
        </form>
      ) : null}
    </section>
  );
}

export default SelectionActions;
