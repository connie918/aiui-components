"use client";

/*
 * Morphing Search, adapted for the AIUI Components catalog.
 * Source: https://beui.dev/components/blocks/morphing-search
 * Copyright (c) 2026 Saurabh Chauhan
 * Licensed under MIT; keep licenses/beui-MIT.txt with redistributed copies.
 */

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  BrainCircuit,
  LoaderCircle,
  MessageSquareText,
  Quote,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import "./morphing-search.css";

const EASE_OUT = [0.16, 1, 0.3, 1];
const SPRING_LAYOUT = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 0.6,
};
const SEARCH_MORPH = {
  type: "spring",
  duration: 0.58,
  bounce: 0.22,
};
const SEARCH_CLIP_TRANSITION = {
  duration: 0.32,
  ease: EASE_OUT,
};

const DEFAULT_ITEMS = [
  {
    id: "prompt-input",
    title: { en: "Prompt input", zh: "提示词输入框" },
    description: { en: "Compose, attach and send an AI request", zh: "编写、添加附件并发送 AI 请求" },
    keywords: ["composer", "input", "提示词", "输入"],
    icon: MessageSquareText,
  },
  {
    id: "thinking",
    title: { en: "Thinking", zh: "思考过程" },
    description: { en: "Show steps, search and reasoning traces", zh: "展示步骤、搜索和推理轨迹" },
    keywords: ["reasoning", "agent", "思考", "推理"],
    icon: BrainCircuit,
  },
  {
    id: "citations",
    title: { en: "Citations", zh: "引用来源" },
    description: { en: "Connect an answer to its evidence", zh: "将回答与证据来源关联" },
    keywords: ["source", "evidence", "引用", "来源"],
    icon: Quote,
  },
  {
    id: "tool-approval",
    title: { en: "Tool approval", zh: "工具授权" },
    description: { en: "Confirm sensitive agent actions", zh: "确认敏感的智能体操作" },
    keywords: ["permission", "tool", "授权", "工具"],
    icon: ShieldCheck,
  },
  {
    id: "loading-states",
    title: { en: "Loading states", zh: "加载状态" },
    description: { en: "Communicate long-running AI work", zh: "表达耗时较长的 AI 工作" },
    keywords: ["progress", "loading", "进度", "加载"],
    icon: LoaderCircle,
  },
];

const COPY = {
  en: {
    placeholder: "Search components",
    empty: "No results found.",
    dialog: "Search",
    results: "Search results",
    close: "Close search",
  },
  zh: {
    placeholder: "搜索组件",
    empty: "没有找到结果。",
    dialog: "搜索",
    results: "搜索结果",
    close: "关闭搜索",
  },
};

const cn = (...values) => values.filter(Boolean).join(" ");
const textFor = (value, locale) => typeof value === "string" ? value : value?.[locale] ?? value?.en ?? "";

function isEditableTarget(target) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable
    || target instanceof HTMLInputElement
    || target instanceof HTMLTextAreaElement
    || target instanceof HTMLSelectElement
  );
}

export function MorphingSearch({
  locale = "en",
  items = DEFAULT_ITEMS,
  placeholder,
  shortcut = "f",
  iconOnly = false,
  emptyMessage,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onQueryChange,
  onSelect,
  className,
}) {
  const copy = COPY[locale] ?? COPY.en;
  const resolvedPlaceholder = placeholder ?? copy.placeholder;
  const resolvedEmptyMessage = emptyMessage ?? copy.empty;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [backgroundScrollLocked, setBackgroundScrollLocked] = useState(defaultOpen);
  const [anchorRect, setAnchorRect] = useState({ top: 16, left: 16, width: 288 });
  const open = controlledOpen ?? internalOpen;
  const controlled = controlledOpen !== undefined;
  const reduce = useReducedMotion();
  const uid = useId();
  const anchorRef = useRef(null);
  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(open);
  const transition = reduce ? { duration: 0 } : SPRING_LAYOUT;
  const morphTransition = reduce ? { duration: 0 } : SEARCH_MORPH;

  const localizedItems = useMemo(() => items.map((item) => ({
    ...item,
    resolvedTitle: textFor(item.title, locale),
    resolvedDescription: textFor(item.description, locale),
    resolvedKeywords: (item.keywords ?? []).map((keyword) => textFor(keyword, locale)),
  })), [items, locale]);

  const setOpen = useCallback((next) => {
    if (!controlled) setInternalOpen(next);
    onOpenChange?.(next);
  }, [controlled, onOpenChange]);

  const measureAnchor = useCallback(() => {
    const rect = anchorRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setAnchorRect({ top: rect.top, left: rect.left, width: rect.width });
  }, []);

  const openSearch = useCallback(() => {
    measureAnchor();
    setBackgroundScrollLocked(true);
    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setOpen(true);
  }, [measureAnchor, setOpen]);

  const updateQuery = useCallback((next) => {
    setQuery(next);
    setActiveIndex(0);
    onQueryChange?.(next);
  }, [onQueryChange]);

  const closeSearch = useCallback(() => {
    updateQuery("");
    setOpen(false);
  }, [setOpen, updateQuery]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) setBackgroundScrollLocked(true);
  }, [open]);

  useEffect(() => {
    measureAnchor();
    const anchor = anchorRef.current;
    const observer = anchor && typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(measureAnchor)
      : null;
    if (anchor) observer?.observe(anchor);
    window.addEventListener("resize", measureAnchor);
    document.addEventListener("scroll", measureAnchor, true);
    window.visualViewport?.addEventListener("resize", measureAnchor);
    window.visualViewport?.addEventListener("scroll", measureAnchor);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureAnchor);
      document.removeEventListener("scroll", measureAnchor, true);
      window.visualViewport?.removeEventListener("resize", measureAnchor);
      window.visualViewport?.removeEventListener("scroll", measureAnchor);
    };
  }, [measureAnchor]);

  useEffect(() => {
    if (!backgroundScrollLocked) return undefined;
    const preventBackgroundWheel = (event) => {
      const target = event.target;
      if (target instanceof Node && listRef.current?.contains(target)) return;
      event.preventDefault();
    };
    const preventBackgroundTouch = (event) => {
      const target = event.target;
      if (target instanceof Node && listRef.current?.contains(target)) return;
      event.preventDefault();
    };
    document.addEventListener("wheel", preventBackgroundWheel, { passive: false });
    document.addEventListener("touchmove", preventBackgroundTouch, { passive: false });
    return () => {
      document.removeEventListener("wheel", preventBackgroundWheel);
      document.removeEventListener("touchmove", preventBackgroundTouch);
    };
  }, [backgroundScrollLocked]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        closeSearch();
        return;
      }
      if (
        !open
        && shortcut
        && event.key.toLowerCase() === shortcut.toLowerCase()
        && !event.repeat
        && !event.metaKey
        && !event.ctrlKey
        && !event.altKey
        && !event.shiftKey
        && !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [closeSearch, open, openSearch, shortcut]);

  useEffect(() => {
    if (open) {
      updateQuery("");
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(frame);
    }
    if (wasOpenRef.current) {
      const frame = requestAnimationFrame(() => {
        const previousFocus = previousFocusRef.current;
        const focusTarget = previousFocus?.isConnected ? previousFocus : triggerRef.current;
        focusTarget?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [open, updateQuery]);

  useEffect(() => {
    wasOpenRef.current = open;
  }, [open]);

  const filteredItems = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return localizedItems;
    return localizedItems.filter((item) => [
      item.resolvedTitle,
      item.resolvedDescription,
      ...item.resolvedKeywords,
    ].join(" ").toLowerCase().includes(needle));
  }, [localizedItems, query]);

  useEffect(() => {
    if (activeIndex < filteredItems.length) return;
    setActiveIndex(Math.max(0, filteredItems.length - 1));
  }, [activeIndex, filteredItems.length]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const selectItem = useCallback((item) => {
    item.onSelect?.();
    onSelect?.(item);
    closeSearch();
  }, [closeSearch, onSelect]);

  const handleDialogKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((current) => Math.min(current + 1, filteredItems.length - 1));
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const item = filteredItems[activeIndex];
      if (item) selectItem(item);
      return;
    }
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(dialogRef.current.querySelectorAll(
      'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ));
    const first = focusable[0];
    const last = focusable.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const shellLayoutId = `${uid}-shell`;
  const listboxId = `${uid}-results`;
  const panelWidth = mounted
    ? Math.max(anchorRect.width, Math.min(448, window.innerWidth - anchorRect.left - 16))
    : anchorRect.width;
  const resultsHeight = mounted
    ? Math.max(96, Math.min(288, window.innerHeight - anchorRect.top - 80))
    : 288;
  const collapsedContentClip = `inset(0px ${Math.max(0, panelWidth - anchorRect.width)}px ${resultsHeight}px 0px round 12px)`;
  const expandedContentClip = "inset(0px 0px 0px 0px round 12px)";

  const overlay = mounted ? createPortal(
    <div aria-hidden={!open} inert={!open} className="morphing-search-portal">
      <AnimatePresence
        initial={false}
        mode="popLayout"
        onExitComplete={() => setBackgroundScrollLocked(false)}
      >
        {open ? (
          <motion.div key="morphing-search-overlay" className="morphing-search-overlay">
            <button
              type="button"
              aria-label={copy.close}
              className="morphing-search-backdrop"
              onClick={closeSearch}
            />

            <motion.div
              layoutId={shellLayoutId}
              aria-hidden="true"
              className="morphing-search-shell"
              style={{
                top: anchorRect.top,
                left: anchorRect.left,
                width: panelWidth,
                height: 48 + resultsHeight,
              }}
              transition={morphTransition}
            />

            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={copy.dialog}
              onKeyDown={handleDialogKeyDown}
              initial={reduce ? false : { opacity: 0, clipPath: collapsedContentClip }}
              animate={{ opacity: 1, clipPath: expandedContentClip }}
              exit={{
                opacity: 0,
                clipPath: collapsedContentClip,
                transition: reduce
                  ? { duration: 0 }
                  : { clipPath: SEARCH_CLIP_TRANSITION, opacity: SEARCH_MORPH },
              }}
              transition={reduce
                ? { duration: 0 }
                : { clipPath: SEARCH_CLIP_TRANSITION, opacity: SEARCH_MORPH }}
              className="morphing-search-dialog"
              style={{ top: anchorRect.top, left: anchorRect.left, width: panelWidth }}
            >
              <div className={cn("morphing-search-input-row", iconOnly && "is-icon-only")}>
                <Search size={16} aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => updateQuery(event.target.value)}
                  role="combobox"
                  aria-label={resolvedPlaceholder}
                  aria-expanded="true"
                  aria-controls={listboxId}
                  aria-autocomplete="list"
                  aria-activedescendant={filteredItems.length > 0 ? `${uid}-option-${activeIndex}` : undefined}
                  placeholder={resolvedPlaceholder}
                />
                <kbd>Esc</kbd>
              </div>

              <motion.div
                ref={listRef}
                id={listboxId}
                role="listbox"
                aria-label={copy.results}
                transition={reduce ? { duration: 0 } : undefined}
                variants={reduce ? undefined : {
                  closed: {
                    opacity: 0,
                    transform: "translateY(6px)",
                    transition: { duration: 0.16, delay: 0.18, ease: EASE_OUT },
                  },
                  open: {
                    opacity: 1,
                    transform: "translateY(0px)",
                    transition: { duration: 0.16, ease: EASE_OUT },
                  },
                }}
                initial={reduce ? { opacity: 1, transform: "translateY(0px)" } : "closed"}
                animate={reduce ? { opacity: 1, transform: "translateY(0px)" } : "open"}
                exit={reduce ? undefined : "closed"}
                className="morphing-search-results"
                style={{ maxHeight: resultsHeight }}
              >
                {filteredItems.length > 0 ? filteredItems.map((item, index) => {
                  const Icon = item.icon;
                  const active = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`${uid}-option-${index}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      data-index={index}
                      onMouseMove={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => selectItem(item)}
                      className="morphing-search-result"
                    >
                      {active ? (
                        <motion.span
                          layoutId={`${uid}-active-result`}
                          className="morphing-search-result-highlight"
                          transition={transition}
                        />
                      ) : null}
                      {Icon ? <Icon size={16} className="morphing-search-result-icon" aria-hidden="true" /> : null}
                      <span className="morphing-search-result-copy">
                        <strong>{item.resolvedTitle}</strong>
                        {item.resolvedDescription ? <small>{item.resolvedDescription}</small> : null}
                      </span>
                    </button>
                  );
                }) : (
                  <p className="morphing-search-empty">{resolvedEmptyMessage}</p>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>,
    document.body,
  ) : null;

  return (
    <LayoutGroup id={uid}>
      <div
        ref={anchorRef}
        className={cn("demo-morphing-search", iconOnly && "is-icon-only", className)}
      >
        {!open ? (
          <motion.button
            ref={triggerRef}
            key="morphing-search-trigger"
            layoutId={shellLayoutId}
            type="button"
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-label={resolvedPlaceholder}
            onClick={openSearch}
            transition={morphTransition}
            className="morphing-search-trigger"
          />
        ) : null}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: open ? 0 : 1 }}
          transition={reduce ? { duration: 0 } : {
            duration: 0.1,
            delay: open ? 0.1 : 0.12,
            ease: EASE_OUT,
          }}
          className={cn(
            "morphing-search-trigger-content",
            backgroundScrollLocked && "is-layered",
          )}
        >
          <Search size={16} aria-hidden="true" />
          {!iconOnly ? (
            <>
              <span>{resolvedPlaceholder}</span>
              {shortcut ? <kbd>{shortcut.toUpperCase()}</kbd> : null}
            </>
          ) : null}
        </motion.div>
      </div>
      {overlay}
    </LayoutGroup>
  );
}

export default MorphingSearch;
