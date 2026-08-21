import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Command,
  Copy,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Sun,
  X,
} from "lucide-react";
import aiuiLogo from "./assets/aiui-logo.png";
import { componentGroups, components } from "./registry.js";
import { trackAiuiEvent } from "./analytics.js";

const packageCommands = {
  npm: "npm install @aiuicomponents/components",
  pnpm: "pnpm add @aiuicomponents/components",
  yarn: "yarn add @aiuicomponents/components",
  bun: "bun add @aiuicomponents/components",
};

const copyLabels = {
  en: { idle: "Copy source", done: "Copied" },
  zh: { idle: "复制源码", done: "已复制" },
};

async function writeClipboard(value) {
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

function CopyButton({ value, locale, compact = false, eventName, eventProperties }) {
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
    <button className={`icon-action${compact ? " is-compact" : ""}`} type="button" onClick={copy} aria-label={compact ? (copied ? copyLabels[locale].done : copyLabels[locale].idle) : undefined}>
      {copied ? <Check size={14} /> : <Clipboard size={14} />}
      {!compact && <span>{copied ? copyLabels[locale].done : copyLabels[locale].idle}</span>}
    </button>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="AIUI Components home">
      <img className="brand-mark" src={aiuiLogo} alt="" aria-hidden="true" />
      <span>AIUI Components</span>
    </a>
  );
}

function GithubMark({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.35-1.29-1.7-1.29-1.7-1.05-.73.08-.71.08-.71 1.17.08 1.78 1.21 1.78 1.21 1.03 1.79 2.71 1.27 3.37.97.1-.76.4-1.27.73-1.56-2.57-.3-5.27-1.3-5.27-5.68 0-1.26.45-2.28 1.18-3.09-.12-.3-.51-1.48.11-3.06 0 0 .96-.31 3.16 1.18a10.8 10.8 0 0 1 5.76 0c2.2-1.5 3.16-1.18 3.16-1.18.62 1.58.23 2.76.11 3.06.74.81 1.18 1.83 1.18 3.09 0 4.4-2.71 5.38-5.29 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function Header({ locale, onToggleLocale, openSearch, openMenu, theme, setTheme }) {
  const labels = locale === "en"
    ? { docs: "Docs", elements: "Elements", resources: "Resources", about: "About", search: "Search", github: "Open GitHub repository" }
    : { docs: "文档", elements: "组件", resources: "资源", about: "关于", search: "搜索", github: "打开 GitHub 仓库" };
  return (
    <header className="site-header">
      <nav className="header-inner" aria-label="Primary navigation">
        <Brand />
        <div className="desktop-nav">
          <a href="#docs">{labels.docs}</a>
          <a className="is-current" href="#elements">{labels.elements}</a>
          <a href="#resources">{labels.resources}</a>
          <a href="#about">{labels.about}</a>
        </div>
        <div className="header-actions">
          <button className="search-trigger" type="button" onClick={openSearch}>
            <Search size={14} />
            <span>{labels.search}</span>
            <kbd><Command size={11} />K</kbd>
          </button>
          <button className="header-text-button" type="button" onClick={onToggleLocale}>
            {locale === "en" ? "中文" : "EN"}
          </button>
          <button className="header-icon-button" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            className="header-icon-button"
            href="https://github.com/connie918/aiui-components"
            target="_blank"
            rel="noreferrer"
            aria-label={labels.github}
            title={labels.github}
          >
            <GithubMark size={16} />
          </a>
          <button className="header-icon-button mobile-menu-button" type="button" onClick={openMenu} aria-label="Open component navigation">
            <Menu size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}

function ComponentNavigation({ activeId, onSelect, locale, query = "", onClose }) {
  const normalized = query.trim().toLowerCase();

  return (
    <nav className="component-nav" aria-label="Component catalog">
      <button className="catalog-heading" type="button" onClick={() => onSelect(components[0].id)}>
        <span>{locale === "en" ? "Elements" : "组件"}</span>
        <span>{components.length}</span>
      </button>
      {componentGroups.map((group) => {
        const entries = components.filter((item) => {
          const searchable = [item, ...item.alternatives]
            .map((implementation) => `${implementation.name} ${implementation.zh}`)
            .join(" ")
            .toLowerCase();
          return item.group === group.id && (!normalized || searchable.includes(normalized));
        });
        if (!entries.length) return null;
        return (
          <section className="nav-group" key={group.id}>
            <p>{locale === "en" ? group.label : group.labelZh}</p>
            <ul>
              {entries.map((item) => (
                <li key={item.id}>
                  <button className={item.id === activeId ? "is-active" : ""} type="button" onClick={() => { onSelect(item.id); onClose?.(); }}>
                    <span className="component-index">{String(item.index).padStart(2, "0")}</span>
                    <span className="component-name">{locale === "en" ? item.name : item.zh}</span>
                    {item.implementationCount > 1 ? <span className="implementation-count">{item.implementationCount}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </nav>
  );
}

function SearchDialog({ open, onClose, activeId, onSelect, locale }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="search-dialog" role="dialog" aria-modal="true" aria-label="Search components" onMouseDown={(event) => event.stopPropagation()}>
        <div className="search-field">
          <Search size={16} />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === "en" ? "Search components…" : "搜索组件…"} />
          <button type="button" onClick={onClose} aria-label="Close search"><X size={16} /></button>
        </div>
        <div className="search-results">
          <ComponentNavigation activeId={activeId} locale={locale} query={query} onSelect={onSelect} onClose={onClose} />
        </div>
      </section>
    </div>
  );
}

function CodeBlock({ code, locale, label, componentId }) {
  return (
    <section className="code-section">
      <div className="section-heading-row">
        <h2>{label}</h2>
        <CopyButton
          value={code}
          locale={locale}
          compact
          eventName="copy_source"
          eventProperties={{ component: componentId, location: "usage" }}
        />
      </div>
      <pre><code>{code}</code></pre>
    </section>
  );
}

function SourceFiles({ item, locale, sectionId = "source" }) {
  const [activeFile, setActiveFile] = useState(item.copyFiles[0].id);
  const current = item.copyFiles.find((file) => file.id === activeFile) ?? item.copyFiles[0];

  useEffect(() => {
    setActiveFile(item.copyFiles[0].id);
  }, [item]);

  return (
    <section className="code-section source-files" id={sectionId}>
      <div className="section-heading-row source-heading">
        <div>
          <h2>{locale === "en" ? "Copy-paste" : "复制完整组件"}</h2>
          <p>
            {locale === "en"
              ? "Copy the component, supporting files, styles, and example while preserving their paths."
              : "复制组件、依赖文件、样式和示例，并保留显示的目录结构。"}
          </p>
        </div>
        <CopyButton
          value={item.copyFiles.map((file) => `// ${file.name}\n${file.code}`).join("\n\n")}
          locale={locale}
          eventName="copy_source"
          eventProperties={{ component: item.id, location: "copy_paste" }}
        />
      </div>
      {item.dependencies.length ? (
        <div className="source-dependency">
          <span>{locale === "en" ? "Dependency" : "依赖"}</span>
          <code>npm install {item.dependencies.join(" ")}</code>
          <CopyButton
            value={`npm install ${item.dependencies.join(" ")}`}
            locale={locale}
            compact
            eventName="copy_install"
            eventProperties={{ component: item.id, manager: "npm", location: "dependency" }}
          />
        </div>
      ) : null}
      <div className="source-tabs" role="tablist" aria-label={locale === "en" ? "Source files" : "源码文件"}>
        {item.copyFiles.map((file) => (
          <button
            key={file.id}
            type="button"
            role="tab"
            aria-selected={current.id === file.id}
            onClick={() => setActiveFile(file.id)}
          >
            {file.name}
          </button>
        ))}
      </div>
      <pre><code>{current.code}</code></pre>
    </section>
  );
}

function PropsTable({ rows, locale, sectionId = "props" }) {
  return (
    <section className="doc-section" id={sectionId}>
      <h2>Props</h2>
      <div className="props-table" role="table" aria-label="Component props">
        <div className="props-row is-head" role="row">
          <span>Prop</span><span>Type</span><span>Default</span><span>{locale === "en" ? "Description" : "说明"}</span>
        </div>
        {rows.map((row) => (
          <div className="props-row" role="row" key={row.name}>
            <code>{row.name}</code><code>{row.type}</code><code>{row.defaultValue}</code><span>{locale === "en" ? row.description : row.zh}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PreviewStage({ item, locale, sectionId = "preview" }) {
  const [version, setVersion] = useState(0);
  const [copied, setCopied] = useState(false);
  const [previewVariant, setPreviewVariant] = useState(item.previewVariants?.[0]);
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const collapseTimer = useRef(null);
  const Demo = item.component;

  useEffect(() => {
    setPreviewVariant(item.previewVariants?.[0]);
  }, [item.id, item.previewVariants]);

  useEffect(() => () => window.clearTimeout(collapseTimer.current), []);

  const handlePreviewOpenChange = (open) => {
    window.clearTimeout(collapseTimer.current);
    if (open) {
      setPreviewExpanded(true);
      return;
    }
    collapseTimer.current = window.setTimeout(() => setPreviewExpanded(false), 380);
  };

  const restartPreview = () => {
    window.clearTimeout(collapseTimer.current);
    setPreviewExpanded(false);
    setVersion((current) => current + 1);
  };

  const copySource = async () => {
    const success = await writeClipboard(item.source);
    setCopied(success);
    if (success) {
      trackAiuiEvent("copy_source", { component: item.id, location: "preview" });
      window.setTimeout(() => setCopied(false), 1400);
    }
  };

  return (
    <section
      className={`preview-stage preview-${item.id}${previewExpanded ? " is-preview-expanded" : ""}`}
      id={sectionId}
      aria-label={`${item.name} preview`}
    >
      <div className="preview-actions">
        <button
          type="button"
          onClick={restartPreview}
          aria-label={locale === "en" ? "Restart preview" : "重新播放预览"}
          title={locale === "en" ? "Restart preview" : "重新播放预览"}
        >
          <RefreshCw size={15} />
        </button>
        <button
          type="button"
          onClick={copySource}
          aria-label={copied ? copyLabels[locale].done : copyLabels[locale].idle}
          title={copied ? copyLabels[locale].done : copyLabels[locale].idle}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <Demo
        key={version}
        locale={locale}
        variant={previewVariant}
        onOpenChange={item.id === "morphing-search" ? handlePreviewOpenChange : undefined}
      />
      {item.previewVariants ? (
        <div className="preview-variants" aria-label={locale === "en" ? "Preview variant" : "预览模式"}>
          {item.previewVariants.map((variant) => (
            <button
              key={variant}
              type="button"
              aria-pressed={previewVariant === variant}
              onClick={() => setPreviewVariant(variant)}
            >
              {variant}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function Article({ item, locale, onOpenMenu }) {
  const [manager, setManager] = useState("npm");
  const previous = components[item.index - 2];
  const next = components[item.index];
  const text = item.copy[locale];
  const implementations = [item, ...item.alternatives];
  const isGrouped = implementations.length > 1;

  return (
    <article className="component-article" key={item.id}>
      <button className="mobile-breadcrumb" type="button" onClick={onOpenMenu}><ChevronLeft size={14} /> {locale === "en" ? "Elements" : "组件"}</button>
      <p className="eyebrow">{String(item.index).padStart(2, "0")} / {String(components.length).padStart(2, "0")} · {locale === "en" ? item.groupLabel : item.groupLabelZh}</p>
      <h1>{locale === "en" ? item.name : item.zh}</h1>
      <p className="lede">{text.description}</p>

      <div className={`implementation-previews${isGrouped ? " is-grouped" : ""}`}>
        {implementations.map((implementation, implementationIndex) => (
          <section className="implementation-preview" key={implementation.id}>
            {isGrouped && implementationIndex > 0 ? (
              <div className="implementation-heading">
                <h2>{locale === "en" ? implementation.name : implementation.zh}</h2>
                <p>{implementation.copy[locale].description}</p>
              </div>
            ) : null}
            <PreviewStage item={implementation} locale={locale} sectionId={implementationIndex === 0 ? "preview" : `preview-${implementation.id}`} />
          </section>
        ))}
      </div>

      <section className="doc-section" id="installation">
        <div className="section-heading-row">
          <h2>{locale === "en" ? "Installation" : "安装"}</h2>
          <div className="package-tabs" aria-label="Package manager">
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
            eventName="copy_install"
            eventProperties={{ component: item.id, manager, location: "installation" }}
          />
        </div>
      </section>

      <div className={`implementation-docs-list${isGrouped ? " is-grouped" : ""}`}>
        {implementations.map((implementation, implementationIndex) => (
          <section className="implementation-docs" key={implementation.id}>
            {isGrouped ? (
              <header className="implementation-docs-heading">
                <h2>{locale === "en" ? implementation.name : implementation.zh}</h2>
              </header>
            ) : null}
            <CodeBlock
              label={locale === "en" ? "Usage" : "用法"}
              code={implementation.usage}
              locale={locale}
              componentId={implementation.id}
            />
            <PropsTable rows={implementation.props} locale={locale} sectionId={implementationIndex === 0 ? "props" : `props-${implementation.id}`} />
            <SourceFiles item={implementation} locale={locale} sectionId={implementationIndex === 0 ? "source" : `source-${implementation.id}`} />

            <section className="license-note" id={implementationIndex === 0 ? "license" : `license-${implementation.id}`}>
              <div>
                {implementation.sourceUrl ? (
                  <a href={implementation.sourceUrl} target="_blank" rel="noreferrer">{implementation.provenance}</a>
                ) : (
                  <span>{implementation.provenance}</span>
                )}
                <strong>{locale === "en" ? "Source & license" : "来源与许可证"}</strong>
              </div>
              <p>{locale === "en" ? implementation.licenseNote : implementation.licenseNoteZh}</p>
            </section>
          </section>
        ))}
      </div>

      <nav className="article-pagination" aria-label="Adjacent components">
        {previous ? <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("aiui:select", { detail: previous.id }))}><ChevronLeft size={14} /> {String(previous.index).padStart(2, "0")} {locale === "en" ? previous.name : previous.zh}</button> : <span />}
        {next ? <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("aiui:select", { detail: next.id }))}>{String(next.index).padStart(2, "0")} {locale === "en" ? next.name : next.zh} <ChevronRight size={14} /></button> : <span />}
      </nav>
    </article>
  );
}

function Footer({ locale }) {
  const labels = locale === "en"
    ? { product: "Product", elements: "Elements", docs: "Documentation", changelog: "Changelog", open: "Open source", license: "MIT license", source: "Source", contribute: "Contribute", community: "Community", contact: "Contact" }
    : { product: "产品", elements: "组件", docs: "文档", changelog: "更新记录", open: "开源", license: "MIT 许可证", source: "源码", contribute: "参与贡献", community: "社区", contact: "联系" };
  return (
    <footer id="about">
      <div className="footer-inner">
        <div className="footer-brand"><Brand /><p>{locale === "en" ? "Reusable interfaces for AI products." : "面向 AI 产品的可复用界面组件。"}</p></div>
        <div><p>{labels.product}</p><a href="#elements">{labels.elements}</a><a href="#docs">{labels.docs}</a><a href="#resources">{labels.changelog}</a></div>
        <div><p>{labels.open}</p><a href="#license">{labels.license}</a><a href="https://github.com/connie918/aiui-components" target="_blank" rel="noreferrer">{labels.source}</a><a href="https://github.com/connie918/aiui-components/issues" target="_blank" rel="noreferrer">{labels.contribute}</a></div>
        <div><p>{labels.community}</p><a href="https://www.npmjs.com/package/@aiuicomponents/components" onClick={() => trackAiuiEvent("npm_click", { location: "footer" })}>npm</a><a href="mailto:hello@aiuicomponents.com">{labels.contact}</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 AIUI Components</span><span>中文 / English</span></div>
    </footer>
  );
}

export function App() {
  const [activeId, setActiveId] = useState(components[0].id);
  const [locale, setLocale] = useState("en");
  const [theme, setTheme] = useState("dark");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useMemo(() => components.find((item) => item.id === activeId) ?? components[0], [activeId]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
  }, [theme, locale]);

  useEffect(() => {
    trackAiuiEvent("view_component", { component: active.id, locale });
  }, [active.id]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    const onSelect = (event) => {
      setActiveId(event.detail);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("aiui:select", onSelect);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("aiui:select", onSelect);
    };
  }, []);

  const selectComponent = (id) => {
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleLocale = () => {
    const nextLocale = locale === "en" ? "zh" : "en";
    setLocale(nextLocale);
    trackAiuiEvent("language_switch", { from: locale, to: nextLocale });
  };

  return (
    <div id="top" className="site-shell">
      <Header locale={locale} onToggleLocale={toggleLocale} openSearch={() => setSearchOpen(true)} openMenu={() => setMenuOpen(true)} theme={theme} setTheme={setTheme} />
      <main id="elements" className="catalog-layout">
        <aside className="desktop-sidebar"><ComponentNavigation activeId={activeId} locale={locale} onSelect={selectComponent} /></aside>
        <Article key={active.id} item={active} locale={locale} onOpenMenu={() => setMenuOpen(true)} />
      </main>
      <Footer locale={locale} />

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} activeId={activeId} onSelect={selectComponent} locale={locale} />
      {menuOpen && (
        <div className="mobile-drawer-backdrop" onMouseDown={() => setMenuOpen(false)}>
          <aside className="mobile-drawer" onMouseDown={(event) => event.stopPropagation()}>
            <div className="mobile-drawer-head"><Brand /><button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
            <button className="mobile-locale-button" type="button" onClick={toggleLocale}>
              <span>{locale === "en" ? "Language" : "语言"}</span>
              <strong>{locale === "en" ? "中文" : "English"}</strong>
            </button>
            <ComponentNavigation activeId={activeId} locale={locale} onSelect={selectComponent} onClose={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}
    </div>
  );
}
