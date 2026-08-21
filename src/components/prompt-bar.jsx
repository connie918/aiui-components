"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  ChevronDown,
  Database,
  FileText,
  Globe2,
  Link2,
  Mic,
  Paperclip,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { ACCENTS, accentChain, createShader, playSweep } from "glimm";
import "./prompt-bar.css";

const RAINBOW = accentChain([
  ACCENTS.red,
  ACCENTS.orange,
  ACCENTS.yellow,
  ACCENTS.green,
  ACCENTS.cyan,
  ACCENTS.blue,
  ACCENTS.purple,
]);

const MODELS = [
  { key: "sprinkles-5", name: "Sprinkles 5", tag: "Flagship" },
  { key: "vanilla-1", name: "Vanilla 1", tag: "Basic" },
  { key: "freezer-burn", name: "Freezer Burn 0.4", tag: "Stale" },
];

const SOURCES = [
  { key: "attach", name: "Add photos & files", zh: "添加照片与文件", desc: "Upload from your computer", descZh: "从电脑上传", icon: Paperclip, attach: true },
  { key: "scoop", name: "Scoop Data", zh: "Scoop 数据", desc: "Sales & churn metrics", descZh: "销售与流失指标", icon: Database },
  { key: "flavors", name: "Flavor records", zh: "口味记录", desc: "26 makers, tags, links", descZh: "26 个品牌、标签和链接", icon: FileText },
  { key: "web", name: "Web search", zh: "网页搜索", desc: "Real-time news and info", descZh: "实时新闻与信息", icon: Globe2 },
  { key: "figma", name: "Figma", zh: "Figma", desc: "Design-to-code workflows", descZh: "设计到代码工作流", icon: Sparkles },
  { key: "slack", name: "Slack", zh: "Slack", desc: "Read and manage Slack", descZh: "读取和管理 Slack", icon: Link2 },
];

const COMMANDS = [
  { key: "compare", name: "/compare", desc: "Flavor vs. last summer", descZh: "与去年夏季对比" },
  { key: "churn-plan", name: "/churn-plan", desc: "Draft a churn schedule", descZh: "生成客户流失计划" },
  { key: "restock", name: "/restock", desc: "Build a reorder list", descZh: "建立补货清单" },
  { key: "draft-email", name: "/draft-email", desc: "Write a supplier email", descZh: "撰写供应商邮件" },
];

const FILES = ["flavor-chart.png", "summer-menu.pdf", "pos-export.csv"];

function parseToken(value) {
  const match = /(^|\s)([@/])([\w-]*)$/.exec(value);
  if (!match) return null;
  return { kind: match[2] === "@" ? "source" : "command", query: match[3].toLowerCase(), start: match.index + match[1].length };
}

export function PromptBar({
  locale = "en",
  variant = "Rounded",
  demo = true,
  tall = false,
  placeholder,
  className = "",
  onSend,
}) {
  const [draft, setDraft] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [menu, setMenu] = useState(null);
  const [active, setActive] = useState(0);
  const [model, setModel] = useState(MODELS[1]);
  const [listening, setListening] = useState(false);
  const [auto, setAuto] = useState(demo);
  const [step, setStep] = useState(0);
  const [expanded, setExpanded] = useState(tall);
  const inputRef = useRef(null);
  const measureRef = useRef(null);
  const shaderRef = useRef(null);
  const canvasRef = useRef(null);
  const rootRef = useRef(null);
  const isZh = locale === "zh";
  const token = parseToken(draft);
  const activeMenu = menu ?? token?.kind ?? null;
  const query = menu ? "" : token?.query ?? "";
  const rows = activeMenu === "source"
    ? SOURCES.filter((item) => item.name.toLowerCase().includes(query))
    : activeMenu === "command"
      ? COMMANDS.filter((item) => item.name.slice(1).startsWith(query))
      : [];

  useEffect(() => {
    setActive(0);
  }, [activeMenu, query]);

  useEffect(() => {
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setMenu(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    shaderRef.current = createShader({ canvas: canvasRef.current, palette: RAINBOW, direction: "ltr", bandTight: 10, swellAmount: .85 });
    return () => shaderRef.current?.destroy();
  }, []);

  useEffect(() => {
    if (!auto) return undefined;
    const sequence = [
      { draft: "@", menu: null, hold: 900 },
      { draft: "@web", menu: null, hold: 1100 },
      { draft: "", menu: "command", hold: 1100 },
      { draft: "/compare", menu: null, hold: 1200 },
      { draft: "", menu: "model", hold: 1100 },
      { draft: "", menu: null, model: MODELS[0], hold: 1800 },
    ];
    const current = sequence[step % sequence.length];
    setDraft(current.draft);
    setMenu(current.menu);
    if (current.model) selectModel(current.model);
    const timer = window.setTimeout(() => setStep((value) => value + 1), current.hold);
    return () => window.clearTimeout(timer);
  }, [auto, step]);

  useEffect(() => {
    if (!listening) return undefined;
    const timer = window.setTimeout(() => {
      setDraft((value) => `${value}${value ? " " : ""}${isZh ? "对比开心果周末销量与去年夏季" : "Compare pistachio weekends to last summer"}`);
      setListening(false);
      inputRef.current?.focus();
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [listening, isZh]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    const measure = measureRef.current;
    if (!input || !measure) return;
    setExpanded(tall || draft.includes("\n") || measure.offsetWidth > 165);
    input.style.height = "0px";
    input.style.height = `${Math.min(Math.max(input.scrollHeight, 28), 96)}px`;
  }, [draft, tall]);

  const takeOver = () => setAuto(false);

  const celebrate = () => {
    if (!shaderRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    playSweep(shaderRef.current, { palette: RAINBOW, direction: "ltr", sweepMs: 570, outroMs: 80, peakAlpha: 1.3, bandTight: 10, brightness: 1.4, swellAmount: 1, waveSpeed: 1.8, easing: "easeOutExpo" });
  };

  const selectModel = (next) => {
    setModel(next);
    setMenu(null);
    if (next.key === "sprinkles-5") celebrate();
  };

  const choose = (item) => {
    if (item.attach) {
      setAttachments((value) => [...value, FILES[value.length % FILES.length]]);
      setDraft(token ? draft.slice(0, token.start) : draft);
    } else if (activeMenu === "source") {
      setDraft(`${token ? draft.slice(0, token.start) : draft}@${item.name} `);
    } else {
      setDraft(`${token ? draft.slice(0, token.start) : draft}${item.name} `);
    }
    setMenu(null);
    inputRef.current?.focus();
  };

  const canSend = draft.trim().length > 0 || attachments.length > 0;
  const send = () => {
    if (!canSend) return;
    onSend?.(draft.trim());
    setDraft("");
    setAttachments([]);
    setMenu(null);
  };

  return (
    <div
      ref={rootRef}
      className={`demo-prompt-bar${demo ? " is-demo" : ""}${variant === "Pill" ? " is-pill" : ""}${expanded ? " is-expanded" : ""} ${className}`.trim()}
      onPointerDownCapture={takeOver}
      onKeyDownCapture={takeOver}
    >
      <div className="prompt-bar-anchor">
        {(activeMenu === "source" || activeMenu === "command") && (
          <div className="prompt-bar-menu" role="listbox">
            {rows.length ? rows.map((item, index) => {
              const Icon = item.icon ?? Search;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="option"
                  aria-selected={active === index}
                  onPointerEnter={() => setActive(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(item)}
                >
                  <Icon size={14} />
                  <strong>{isZh ? item.zh ?? item.name : item.name}</strong>
                  <span>{isZh ? item.descZh ?? item.desc : item.desc}</span>
                </button>
              );
            }) : <p>{isZh ? "没有匹配项" : "No matches"}</p>}
            <small>{activeMenu === "source" ? (isZh ? "输入关键词搜索来源和文件" : "Type to search sources & files") : (isZh ? "输入关键词搜索命令" : "Type to search commands")}</small>
          </div>
        )}

        {activeMenu === "model" && (
          <div className="prompt-bar-menu prompt-bar-model-menu" role="listbox">
            {MODELS.map((item) => (
              <button key={item.key} type="button" role="option" aria-selected={item.key === model.key} onClick={() => selectModel(item)}>
                <Sparkles size={14} />
                <strong>{item.name}</strong>
                <span>{item.tag}</span>
                {item.key === model.key ? <Check size={13} /> : null}
              </button>
            ))}
          </div>
        )}

        <div className="prompt-bar-composer">
          <canvas ref={canvasRef} aria-hidden="true" />
          <span ref={measureRef} className="prompt-bar-measure" aria-hidden="true">{draft}</span>

          {attachments.length > 0 && (
            <div className="prompt-bar-files">
              {attachments.map((file, index) => (
                <span key={`${file}-${index}`}><FileText size={12} /> {file}<button type="button" aria-label={`${isZh ? "移除" : "Remove"} ${file}`} onClick={() => setAttachments((value) => value.filter((_, fileIndex) => fileIndex !== index))}><X size={10} /></button></span>
              ))}
            </div>
          )}

          <div className="prompt-bar-controls">
            <button type="button" className="prompt-bar-icon" aria-label={isZh ? "添加附件与来源" : "Add attachments and sources"} aria-expanded={activeMenu === "source"} onClick={() => setMenu(activeMenu === "source" ? null : "source")}><Plus size={15} /></button>
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              onChange={(event) => { setDraft(event.target.value); setMenu(null); }}
              onKeyDown={(event) => {
                if ((activeMenu === "source" || activeMenu === "command") && rows.length) {
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    setActive((value) => (value + (event.key === "ArrowDown" ? 1 : rows.length - 1)) % rows.length);
                    return;
                  }
                  if ((event.key === "Enter" && !event.shiftKey) || event.key === "Tab") {
                    event.preventDefault();
                    choose(rows[active]);
                    return;
                  }
                }
                if (event.key === "Escape") setMenu(null);
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); send(); }
              }}
              placeholder={listening ? (isZh ? "正在聆听…" : "Listening…") : placeholder ?? (isZh ? "输入消息…" : "Write a message…")}
              aria-label={isZh ? "提示词" : "Prompt"}
            />
            <button type="button" className="prompt-bar-model" aria-expanded={activeMenu === "model"} onClick={() => setMenu(activeMenu === "model" ? null : "model")}>{model.name}<ChevronDown size={11} /></button>
            <button type="button" className={`prompt-bar-icon${listening ? " is-listening" : ""}`} aria-label={isZh ? "语音输入" : "Start dictation"} aria-pressed={listening} onClick={() => setListening((value) => !value)}><Mic size={14} /></button>
            <button type="button" className="prompt-bar-send" disabled={!canSend} onClick={send} aria-label={isZh ? "发送" : "Send"}><ArrowUp size={15} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PromptBar;
