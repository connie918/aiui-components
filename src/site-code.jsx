import { useState } from "react";
import { Check, Clipboard } from "lucide-react";
import { trackAiuiEvent } from "./analytics.js";

const packageCommands = {
  npm: "npm install @aiuicomponents/components",
  pnpm: "pnpm add @aiuicomponents/components",
  yarn: "yarn add @aiuicomponents/components",
  bun: "bun add @aiuicomponents/components",
};

export const copyLabels = {
  en: { idle: "Copy source", done: "Copied" },
  zh: { idle: "复制源码", done: "已复制" },
};

export async function writeClipboard(value) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path for restricted preview browsers.
  }

  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
}

export function CopyButton({ value, locale, compact = false, label = copyLabels[locale].idle, eventName, eventProperties }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const success = await writeClipboard(value);
    setCopied(success);
    if (success) {
      if (eventName) trackAiuiEvent(eventName, eventProperties);
      window.setTimeout(() => setCopied(false), 1400);
    }
  };

  return (
    <button className={`icon-action${compact ? " is-compact" : ""}`} type="button" onClick={copy} aria-label={compact ? (copied ? copyLabels[locale].done : label) : undefined}>
      {copied ? <Check size={14} /> : <Clipboard size={14} />}
      {!compact && <span>{copied ? copyLabels[locale].done : label}</span>}
    </button>
  );
}

export function Installation({ locale, componentId, location = "installation" }) {
  const [manager, setManager] = useState("npm");

  return (
    <section className="doc-section" id="installation">
      <div className="section-heading-row">
        <h2>{locale === "en" ? "Installation" : "安装"}</h2>
        <div className="package-tabs" aria-label={locale === "en" ? "Package manager" : "包管理器"}>
          {Object.keys(packageCommands).map((name) => (
            <button key={name} type="button" aria-pressed={manager === name} onClick={() => setManager(name)}>{name}</button>
          ))}
        </div>
      </div>
      <div className="command-row">
        <code>{packageCommands[manager]}</code>
        <CopyButton
          value={packageCommands[manager]}
          locale={locale}
          compact
          label={locale === "en" ? "Copy install command" : "复制安装命令"}
          eventName="copy_install"
          eventProperties={{ ...(componentId && { component: componentId }), manager, location }}
        />
      </div>
    </section>
  );
}

export function CodeBlock({ code, locale, label, componentId, location = "usage" }) {
  return (
    <section className="code-section">
      <div className="section-heading-row">
        <h2>{label}</h2>
        <CopyButton
          value={code}
          locale={locale}
          compact
          eventName="copy_source"
          eventProperties={{ component: componentId, location }}
        />
      </div>
      <pre><code>{code}</code></pre>
    </section>
  );
}
