import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { ArrowUpRight, Check, Copy, MoreHorizontal, Play, RotateCcw, X } from "lucide-react";
import aiuiLogo from "../assets/aiui-logo.png";
import { trackAiuiEvent } from "../analytics.js";
import { sectionLabels, sections } from "../site-navigation.js";
import { craftCases } from "./cases.js";
import { loadSource, writeClipboard } from "./source.js";
import "./styles.css";

const pick = (field, locale) => field[locale] ?? field.en;
const labels = {
  en: { prompt: "Prompt", code: "Code", more: "View prompt, code, and references", play: "Try interaction", stop: "End preview", restart: "Restart preview", viewPrompt: "View prompt", viewCode: "View source", loading: "Loading…", copied: "Copied", copyError: "Copy unavailable. The text is open for manual copying.", sourceError: "Source could not be loaded. Try again.", retry: "Try again", sourceTitle: "References", language: "Prompt language", previewError: "Preview could not be loaded.", openDemo: "Open standalone demo" },
  zh: { prompt: "Prompt", code: "代码", more: "查看 Prompt、代码和来源", play: "体验交互", stop: "结束体验", restart: "重新体验", viewPrompt: "展开 Prompt", viewCode: "展开源码", loading: "加载中…", copied: "已复制", copyError: "暂时无法复制，已展开原文，可手动选中复制。", sourceError: "源码暂时无法加载，请重试。", retry: "重试", sourceTitle: "参考来源", language: "Prompt 语言", previewError: "演示暂时无法加载。", openDemo: "独立打开演示" },
};

function Header({ locale, onToggle }) {
  const home = `/?lang=${locale}`;
  return (
    <header className="craft-header">
      <nav className="craft-header-inner" aria-label={locale === "zh" ? "主导航" : "Primary navigation"}>
        <a className="craft-brand" href={home}><img src={aiuiLogo} alt="" aria-hidden="true" /><span>AIUI Components</span></a>
        <div className="craft-nav">
          {sections.map((id) => (
            <a key={id} href={`${home}#${id}`}>
              {sectionLabels[locale][id]}
            </a>
          ))}
        </div>
        <button className="craft-locale" type="button" onClick={onToggle} aria-label={locale === "zh" ? "切换到英文" : "Switch to Chinese"}>{locale === "en" ? "中文" : "EN"}</button>
      </nav>
    </header>
  );
}

function Demo({ entry, title, version }) {
  const frame = useRef(null);
  const [height, setHeight] = useState(entry.preview.initialHeight);
  const limit = entry.preview.maxHeight ?? 720;
  useEffect(() => {
    if (entry.preview.aspectRatio) return;
    const receive = (event) => {
      if (event.source !== frame.current?.contentWindow || event.data?.type !== "vibe-craft:resize") return;
      const value = event.data.height;
      if (typeof value === "number" && Number.isFinite(value)) setHeight(Math.max(200, Math.min(limit, Math.ceil(value))));
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [limit, entry.preview.aspectRatio]);
  const style = entry.preview.aspectRatio ? { aspectRatio: entry.preview.aspectRatio, height: "auto" } : { height };
  return <iframe key={version} ref={frame} src={entry.preview.src} title={title} sandbox="allow-scripts" style={style} onLoad={() => frame.current?.contentWindow?.postMessage({ type: "vibe-craft:measure" }, "*")} />;
}

function CopyAction({ kind, entry, locale, promptLanguage, onError, onSuccess }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);
  const t = labels[locale];
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    clearTimeout(timer.current);
    setStatus("loading");
    let content;
    try {
      content = kind === "prompt" ? pick(entry.prompt, promptLanguage) : loadSource(entry);
      await writeClipboard(content);
      setStatus("copied");
      onSuccess();
      trackAiuiEvent(kind === "code" ? "copy_source" : "copy_prompt", { component: entry.slug, location: "craft", language: promptLanguage });
      timer.current = setTimeout(() => setStatus("idle"), 1600);
    } catch {
      setStatus("idle");
      onError(kind, content);
    }
  };
  return (
    <button className="craft-tool" type="button" disabled={status === "loading"} onClick={copy} aria-label={locale === "zh" ? `复制${kind === "prompt" ? " Prompt" : "代码"}` : `Copy ${kind}`}>
      {status === "copied" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      <span>{status === "copied" ? t.copied : status === "loading" ? t.loading : kind === "prompt" ? t.prompt : t.code}</span>
      <span className="craft-sr" role="status">{status === "copied" ? t.copied : ""}</span>
    </button>
  );
}

function Case({ entry, locale, active, onActivate, onStop }) {
  const t = labels[locale];
  const [version, setVersion] = useState(0);
  const [chosenLanguage, setChosenLanguage] = useState(null);
  const language = chosenLanguage ?? locale;
  const [toolsOpen, setToolsOpen] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [source, setSource] = useState(null);
  const [sourceError, setSourceError] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const sourceField = useRef(null);
  const title = pick(entry.title, locale);

  async function revealSource() {
    setSourceError(false);
    try { setSource(await loadSource(entry)); }
    catch { setSourceError(true); }
  }
  const handleCopyError = (kind, content) => {
    setToolsOpen(true);
    if (kind === "prompt") { setPromptOpen(true); setCopyError(true); }
    else {
      setCodeOpen(true); setSourceError(false); setCopyError(false);
      Promise.resolve(content).then((text) => { setSource(text); setCopyError(true); }).catch(() => setSourceError(true));
    }
  };
  return (
    <article id={entry.slug} className={`craft-case${entry.preview.layout === "wide" ? " craft-case-wide" : ""}`}>
      <h2 className="craft-sr">{title}</h2>
      <div className="craft-preview">
        {active ? <Demo entry={entry} title={pick(entry.preview.alt, locale)} version={version} /> : (
          <button className="craft-poster" type="button" onClick={() => { onActivate(); trackAiuiEvent("view_component", { component: entry.slug, location: "craft", locale }); }} style={entry.preview.aspectRatio ? { aspectRatio: entry.preview.aspectRatio } : { height: entry.preview.initialHeight }} aria-label={`${t.play} · ${title}`}>
            <img src={entry.preview.poster} alt={pick(entry.preview.alt, locale)} width={entry.preview.posterWidth} height={entry.preview.posterHeight} loading="lazy" decoding="async" />
            <span className="craft-play"><Play size={12} aria-hidden="true" />{t.play}</span>
          </button>
        )}
        {active ? <div className="craft-playback"><button className="craft-tool craft-icon" type="button" onClick={() => setVersion((v) => v + 1)} aria-label={t.restart}><RotateCcw size={14} aria-hidden="true" /></button><button className="craft-tool craft-icon" type="button" onClick={onStop} aria-label={t.stop}><X size={14} aria-hidden="true" /></button></div> : null}
      </div>
      <div className="craft-actions">
        <CopyAction kind="prompt" entry={entry} locale={locale} promptLanguage={language} onError={handleCopyError} onSuccess={() => setCopyError(false)} />
        <CopyAction kind="code" entry={entry} locale={locale} promptLanguage={language} onError={handleCopyError} onSuccess={() => setCopyError(false)} />
        <button className="craft-tool craft-icon" type="button" aria-label={t.more} aria-expanded={toolsOpen} onClick={() => setToolsOpen((open) => !open)}><MoreHorizontal size={16} aria-hidden="true" /></button>
      </div>
      {toolsOpen ? (
        <div className="craft-tools-body">
          {copyError ? <p className="craft-feedback" role="status">{t.copyError}</p> : null}
          <div className="craft-prompt-languages" role="group" aria-label={t.language}><span>Prompt</span>{["zh", "en"].map((value) => <button key={value} type="button" aria-pressed={language === value} onClick={() => setChosenLanguage(value)}>{value === "zh" ? "中文" : "EN"}</button>)}</div>
          <details open={promptOpen} onToggle={(event) => setPromptOpen(event.currentTarget.open)}><summary>{t.viewPrompt}</summary>{promptOpen ? <pre lang={language === "zh" ? "zh-CN" : "en"}>{pick(entry.prompt, language)}</pre> : null}</details>
          <details open={codeOpen} onToggle={(event) => { const open = event.currentTarget.open; setCodeOpen(open); if (open && !source) revealSource(); }}>
            <summary>{t.viewCode}<span>{entry.implementation.filename}</span></summary>
            {codeOpen ? sourceError ? <div className="craft-feedback" role="alert">{t.sourceError}<button className="craft-tool" type="button" onClick={revealSource}>{t.retry}</button></div> : source ? <textarea ref={sourceField} className="craft-source" value={source} readOnly spellCheck={false} aria-label={t.viewCode} onFocus={copyError ? () => sourceField.current?.select() : undefined} /> : <p className="craft-feedback" role="status">{t.loading}</p> : null}
          </details>
          <div className="craft-references" aria-label={t.sourceTitle}>{entry.sources.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{pick(link.title, locale)}<ArrowUpRight size={12} aria-hidden="true" /></a>)}<a href={entry.preview.src} target="_blank" rel="noreferrer">{t.openDemo}<ArrowUpRight size={12} aria-hidden="true" /></a></div>
          <p className="craft-boundary">{pick(entry.boundary, locale)}</p>
        </div>
      ) : null}
    </article>
  );
}

function Craft() {
  const [locale, setLocale] = useState(() => new URLSearchParams(window.location.search).get("lang") === "zh" ? "zh" : "en");
  const [active, setActive] = useState(null);
  useEffect(() => { document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"; }, [locale]);
  useEffect(() => {
    // React mounts after the browser's initial fragment lookup.
    const entry = craftCases.find((item) => `#${item.slug}` === window.location.hash);
    if (entry) document.getElementById(entry.slug)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);
  function toggleLocale() {
    const next = locale === "en" ? "zh" : "en";
    setLocale(next);
    const url = new URL(window.location.href); url.searchParams.set("lang", next); window.history.replaceState(null, "", url);
    trackAiuiEvent("language_switch", { from: locale, to: next, location: "craft" });
  }
  return <><Header locale={locale} onToggle={toggleLocale} /><main className="craft-main"><h1 className="craft-sr">{locale === "zh" ? "如何让 Vibe 产品更有质感" : "Craft — considered interface details"}</h1><section className="craft-gallery" aria-label={locale === "zh" ? "质感案例画廊" : "Craft gallery"}>{craftCases.map((entry) => <Case key={entry.slug} entry={entry} locale={locale} active={active === entry.slug} onActivate={() => setActive(entry.slug)} onStop={() => setActive(null)} />)}</section></main><Analytics /></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><Craft /></React.StrictMode>);
