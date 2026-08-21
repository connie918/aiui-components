"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import "./shared.css";
import "./code-block.css";

const DEFAULT_LINES = [
  [{ t: "export async function ", c: "kw" }, { t: "churnBatch", c: "fn" }, { t: "() {", c: "dim" }],
  [{ t: "  const ", c: "kw" }, { t: "flavor = " }, { t: "await ", c: "kw" }, { t: "getFlavor", c: "fn" }, { t: "(", c: "dim" }, { t: '"pistachio"', c: "str" }, { t: ");", c: "dim" }],
  [{ t: "  const ", c: "kw" }, { t: "base = " }, { t: "await ", c: "kw" }, { t: "dairy." }, { t: "fetch", c: "fn" }, { t: "({ flavor });", c: "dim" }],
  [{ t: "  await ", c: "kw" }, { t: "freezer." }, { t: "store", c: "fn" }, { t: "(base, { temp: ", c: "dim" }, { t: '"-14C"', c: "str" }, { t: " });", c: "dim" }],
  [{ t: "  return ", c: "kw" }, { t: "base.gallons;" }],
  [{ t: "}", c: "dim" }],
];

const DEFAULT_RAW = `export async function churnBatch() {
  const flavor = await getFlavor("pistachio");
  const base = await dairy.fetch({ flavor });
  await freezer.store(base, { temp: "-14C" });
  return base.gallons;
}`;

async function writeClipboard(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Copy failed");
}

export function CodeBlock({
  locale = "en",
  filename = "churn.ts",
  language = "TypeScript",
  lines = DEFAULT_LINES,
  raw = DEFAULT_RAW,
  onCopy,
  className = "",
}) {
  const isZh = locale === "zh";
  const [count, setCount] = useState(0);
  const [copyState, setCopyState] = useState("idle");
  const copyTimerRef = useRef(null);
  const done = count >= lines.length;

  useEffect(() => setCount(0), [lines]);
  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(
      () => setCount((current) => Math.min(current + 1, lines.length)),
      count === 0 ? 400 : 240,
    );
    return () => window.clearTimeout(timer);
  }, [count, done, lines.length]);

  const copy = useCallback(async () => {
    try {
      await writeClipboard(raw);
      setCopyState("copied");
      onCopy?.(raw);
    } catch {
      setCopyState("error");
    }
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState("idle"), 1500);
  }, [onCopy, raw]);

  const copyLabel = copyState === "copied"
    ? (isZh ? "已复制" : "Copied")
    : copyState === "error"
      ? (isZh ? "复制失败" : "Copy failed")
      : (isZh ? "复制" : "Copy");

  return (
    <section className={`demo-code-block ${className}`.trim()} aria-label={isZh ? "流式代码块" : "Streaming code block"}>
      <header className="code-block-header">
        <span className="code-block-file">
          <strong>{filename}</strong>
          <small>{language}</small>
        </span>
        <button type="button" className={`code-block-copy is-${copyState}`} onClick={copy} aria-label={copyLabel}>
          {copyState === "copied" ? <Check aria-hidden size={12} /> : <Copy aria-hidden size={12} />}
          <span>{copyLabel}</span>
        </button>
      </header>

      <pre className="code-block-pre" aria-live="polite">
        <code>
          {lines.slice(0, count).map((line, lineIndex) => (
            <span className="code-block-line" key={`${lineIndex}-${line.map((token) => token.t).join("")}`}>
              <span className="code-block-number" aria-hidden>{lineIndex + 1}</span>
              <span className="code-block-content">
                {line.map((token, tokenIndex) => (
                  <span className={token.c ? `tok-${token.c}` : undefined} key={`${tokenIndex}-${token.t}`}>{token.t}</span>
                ))}
                {lineIndex === count - 1 && !done ? <span className="code-block-caret" aria-hidden /> : null}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </section>
  );
}

export default CodeBlock;
