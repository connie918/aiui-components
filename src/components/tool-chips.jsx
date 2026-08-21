"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, FileText, PenLine, Sparkles, Terminal } from "lucide-react";
import "./tool-chips.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const STEP_MS = 700;

const ICONS = {
  think: Sparkles,
  write: PenLine,
  run: Terminal,
  read: FileText,
};

const COPY = {
  en: {
    summary: "4 tool calls, 2 messages",
    more: "+2 more",
    diffLabel: (file) => `Show diff for ${file}`,
    rows: [
      { icon: "think", label: "Thinking", chip: "Planning the churn schedule…", detail: ["Weekend demand carries pistachio, so it churns first.", "Batch capacity leaves two evening freezer windows."] },
      { icon: "write", label: "Write 204 lines", chip: "ChurnSchedule.tsx", mono: true, detailMono: true, detail: ["+ const windows = slots.filter((s) => s.temp <= -12)", "+ return schedule(windows, { hero: \"pistachio\" })"] },
      { icon: "run", label: "Rebuild and verify", chip: "npm run freeze", mono: true, detailMono: true, detail: ["✓ built in 1.2s", "✓ 34 checks passed"] },
      { icon: "read", label: "Read image", chip: "flavor-chart.png", mono: true, detail: ["1280 × 720 · line chart, three summers.", "Mint chip trends up 12% through July."] },
    ],
  },
  zh: {
    summary: "4 次工具调用，2 条消息",
    more: "另外 2 项",
    diffLabel: (file) => `查看 ${file} 的差异`,
    rows: [
      { icon: "think", label: "思考中", chip: "正在规划生产排期…", detail: ["周末开心果需求最高，因此优先生产。", "当前产能还能安排两个晚间冷冻窗口。"] },
      { icon: "write", label: "写入 204 行", chip: "ChurnSchedule.tsx", mono: true, detailMono: true, detail: ["+ const windows = slots.filter((s) => s.temp <= -12)", "+ return schedule(windows, { hero: \"pistachio\" })"] },
      { icon: "run", label: "重新构建并验证", chip: "npm run freeze", mono: true, detailMono: true, detail: ["✓ 1.2 秒完成构建", "✓ 34 项检查通过"] },
      { icon: "read", label: "读取图片", chip: "flavor-chart.png", mono: true, detail: ["1280 × 720 · 三年夏季销量折线图。", "薄荷巧克力到七月增长了 12%。"] },
    ],
  },
};

const DIFFS = [
  { file: "flavors.css", add: 13, del: 0 },
  { file: "ChurnSchedule.tsx", add: 74, del: 41 },
  { file: "menu.ts", add: 8, del: 2 },
];

const DIFF_LINES = {
  "flavors.css": [
    { text: ".scoop-card {", tone: "ctx" },
    { text: "  gap: 14px;", tone: "del" },
    { text: "  gap: 12px;", tone: "add" },
    { text: "  container-type: inline-size;", tone: "add" },
    { text: "}", tone: "ctx" },
  ],
  "ChurnSchedule.tsx": [
    { text: "const slots = coldSlots(week);", tone: "ctx" },
    { text: "const windows = slots;", tone: "del" },
    { text: "const windows = slots.filter(", tone: "add" },
    { text: "  (s) => s.temp <= -12,", tone: "add" },
    { text: ");", tone: "add" },
  ],
  "menu.ts": [
    { text: "export const hero = \"mint-chip\";", tone: "del" },
    { text: "export const hero = \"pistachio\";", tone: "add" },
  ],
};

export function ToolChips({ locale = "en", className }) {
  const labels = COPY[locale] ?? COPY.en;
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(true);
  const [openRows, setOpenRows] = useState(() => new Set());
  const [preview, setPreview] = useState(null);
  const total = labels.rows.length + 1;

  useEffect(() => {
    if (step >= total) return undefined;
    const timer = window.setTimeout(() => setStep((value) => value + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [step, total]);

  useEffect(() => {
    if (!preview) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [preview]);

  const toggleRow = (label) => {
    setOpenRows((current) => {
      const next = new Set(current);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const openPreview = (file) => (event) => {
    const anchor = event.currentTarget.closest("[data-diffchip]");
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const previewHeight = 38 + (DIFF_LINES[file]?.length ?? 0) * 19;
    const fitsBelow = rect.bottom + 6 + previewHeight <= window.innerHeight - 12;
    setPreview({
      file,
      x: Math.max(12, Math.min(rect.left, window.innerWidth - 300)),
      ...(fitsBelow ? { top: rect.bottom + 6 } : { bottom: window.innerHeight - rect.top + 6 }),
    });
  };

  const closePreview = (file) => () => setPreview((current) => current?.file === file ? null : current);

  return (
    <div className={cn("demo-tool-chips", className)}>
      <button className="tool-run-trigger" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <ChevronDown size={12} style={{ transform: open ? "rotate(0deg)" : "rotate(-90deg)" }} />
        <span>{labels.summary}</span>
      </button>

      <div className="tool-run-collapse" style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}>
        <div className="tool-run-overflow">
          <div className="tool-call-list">
            {labels.rows.slice(0, step).map((row) => {
              const rowOpen = openRows.has(row.label);
              const Icon = ICONS[row.icon];
              return (
                <div className="tool-call" key={row.label}>
                  <button type="button" aria-expanded={rowOpen} onClick={() => toggleRow(row.label)}>
                    <span className="tool-row-icon"><Icon size={13} /><ChevronDown size={12} className="tool-row-chevron" style={{ transform: rowOpen ? "rotate(0deg)" : "rotate(-90deg)" }} /></span>
                    <strong>{row.label}</strong>
                    <span className={cn("tool-inline-chip", row.mono && "is-mono")}>{row.chip}</span>
                  </button>
                  <div className="tool-detail-collapse" style={{ gridTemplateRows: rowOpen ? "1fr" : "0fr", opacity: rowOpen ? 1 : 0 }}>
                    <div>
                      <p>{row.detail.map((line) => <span className={cn(row.detailMono && "is-mono", line.startsWith("+") && "is-add")} key={line}>{line}</span>)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {step >= total ? (
            <div className="tool-diff-chips">
              {DIFFS.map((diff, index) => (
                <span data-diffchip key={diff.file} onMouseEnter={openPreview(diff.file)} onMouseLeave={closePreview(diff.file)}>
                  <button
                    type="button"
                    aria-expanded={preview?.file === diff.file}
                    aria-label={labels.diffLabel(diff.file)}
                    aria-describedby={preview?.file === diff.file ? `tool-diff-${index}` : undefined}
                    onFocus={openPreview(diff.file)}
                    onBlur={closePreview(diff.file)}
                    style={{ "--diff-index": index }}
                  >
                    <span>{diff.file}</span><em>+{diff.add}</em>{diff.del > 0 ? <i>−{diff.del}</i> : null}
                  </button>
                </span>
              ))}
              <button className="tool-more" type="button">{labels.more}</button>
            </div>
          ) : null}
        </div>
      </div>

      {preview && typeof document !== "undefined" ? createPortal(
        <div
          className="tool-diff-preview"
          id={`tool-diff-${DIFFS.findIndex((diff) => diff.file === preview.file)}`}
          role="tooltip"
          style={{ left: preview.x, top: preview.top, bottom: preview.bottom, transformOrigin: preview.top === undefined ? "bottom left" : "top left" }}
        >
          <header><span>{preview.file}</span><b><em>+{DIFFS.find((diff) => diff.file === preview.file)?.add}</em>{(DIFFS.find((diff) => diff.file === preview.file)?.del ?? 0) > 0 ? <i> −{DIFFS.find((diff) => diff.file === preview.file)?.del}</i> : null}</b></header>
          <div>{(DIFF_LINES[preview.file] ?? []).map((line, index) => <p className={`is-${line.tone}`} key={`${line.text}-${index}`}><span>{line.tone === "add" ? "+" : line.tone === "del" ? "−" : " "}</span>{line.text}</p>)}</div>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}

export default ToolChips;
