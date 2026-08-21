"use client";

/*
 * Expandable Tabs, adapted for the AIUI Components catalog.
 * Source: https://beui.dev/components/blocks/expandable-tabs
 * Copyright (c) 2026 Saurabh Chauhan
 * Licensed under MIT; keep licenses/beui-MIT.txt with redistributed copies.
 */

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useId,
  useRef,
  useState,
} from "react";
import "./expandable-tabs.css";

const EASE_OUT = [0.16, 1, 0.3, 1];
const SHELL_SPRING = { type: "spring", duration: 0.58, bounce: 0.06 };
const TAB_CHANGE_SPRING = { type: "spring", duration: 0.46, bounce: 0.04 };
const LABEL_OPEN = { type: "spring", duration: 0.38, bounce: 0.03 };
const LABEL_CLOSE = { duration: 0.16, ease: EASE_OUT };
const CONTENT_SPRING = { type: "spring", duration: 0.46, bounce: 0.08 };

const BAR_HEIGHT = 52;
const TAB_WIDTH = 32;
const BAR_PADDING_X = 16;
const BAR_GAP = 4;
const ROOT_BORDER = 2;
const ICON_WIDTH = 16;
const ACTIVE_LEFT_PADDING = 10;
const ACTIVE_RIGHT_PADDING = 16;
const LABEL_GAP = 7;
const PANEL_DOCK_GAP = 4;

const CONTENT_VARIANTS = {
  enter: { y: -8, scale: 0.98, opacity: 0, filter: "blur(4px)" },
  center: { y: 0, scale: 1, opacity: 1, filter: "blur(0px)" },
  exit: {
    y: -6,
    scale: 0.98,
    opacity: 0,
    filter: "blur(4px)",
    transition: { duration: 0.08, ease: EASE_OUT },
  },
};

const REDUCED_CONTENT_VARIANTS = {
  enter: { opacity: 0, filter: "blur(0px)" },
  center: { opacity: 1, filter: "blur(0px)" },
  exit: {
    opacity: 0,
    filter: "blur(0px)",
    transition: { duration: 0.08, ease: EASE_OUT },
  },
};

const cn = (...values) => values.filter(Boolean).join(" ");

function sameSize(a, b) {
  return a?.width === b?.width && a?.height === b?.height;
}

function sameWidths(a, b) {
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  return aKeys.length === bKeys.length && aKeys.every((key) => a[key] === b[key]);
}

function useContentSize() {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  const measure = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    const next = { width: element.offsetWidth, height: element.offsetHeight };
    setSize((current) => (sameSize(current, next) ? current : next));
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [measure]);

  return [ref, size];
}

function useLabelWidths(items) {
  const refs = useRef({});
  const [widths, setWidths] = useState({});

  const setLabelMeasureRef = useCallback(
    (id) => (node) => {
      refs.current[id] = node;
    },
    [],
  );

  const measure = useCallback(() => {
    const next = {};
    items.forEach((item) => {
      const node = refs.current[item.id];
      if (node) next[item.id] = Math.ceil(node.offsetWidth);
    });
    setWidths((current) => (sameWidths(current, next) ? current : next));
  }, [items]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    items.forEach((item) => {
      const node = refs.current[item.id];
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [items, measure]);

  return { setLabelMeasureRef, widths };
}

export function ExpandableTabs({
  items = [],
  value,
  defaultValue = null,
  onValueChange,
  className,
  classNames,
}) {
  const reduce = useReducedMotion();
  const instanceId = `expandable-tabs-${useId().replace(/:/g, "")}`;
  const rootRef = useRef(null);
  const [sizerRef, size] = useContentSize();
  const { setLabelMeasureRef, widths: labelWidths } = useLabelWidths(items);
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const activeId = controlled ? value : internal;
  const active = items.find((item) => item.id === activeId) ?? null;
  const visualActiveId = active?.id ?? null;

  const setActive = useCallback((next) => {
    if (!controlled) setInternal(next);
    onValueChange?.(next);
  }, [controlled, onValueChange]);

  useEffect(() => {
    if (!visualActiveId) return undefined;
    const handlePointerDown = (event) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setActive(null);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [setActive, visualActiveId]);

  const closedSize = {
    width: items.length * TAB_WIDTH + Math.max(0, items.length - 1) * BAR_GAP + BAR_PADDING_X + ROOT_BORDER,
    height: BAR_HEIGHT + ROOT_BORDER,
  };
  const openSize = size
    ? {
        width: Math.max(size.width + ROOT_BORDER, closedSize.width),
        height: Math.max(size.height + ROOT_BORDER, closedSize.height),
      }
    : closedSize;
  const targetSize = active ? openSize : closedSize;

  const getActiveTabWidth = useCallback((item) => Math.max(
    TAB_WIDTH,
    ACTIVE_LEFT_PADDING + ICON_WIDTH + LABEL_GAP + (labelWidths[item.id] ?? 0) + ACTIVE_RIGHT_PADDING,
  ), [labelWidths]);

  return (
    <>
      <motion.div
        ref={rootRef}
        initial={false}
        animate={{ width: targetSize.width, height: targetSize.height }}
        transition={reduce ? { duration: 0 } : SHELL_SPRING}
        style={{ transformOrigin: "bottom center" }}
        className={cn("expandable-tabs", className, classNames?.root)}
      >
        <div
          ref={sizerRef}
          aria-hidden="true"
          className={cn("expandable-tabs-sizer", classNames?.panel)}
          style={{ paddingBottom: BAR_HEIGHT + PANEL_DOCK_GAP }}
        >
          {items.map((item) => (
            <div key={item.id} className="expandable-tabs-size-item">{item.content}</div>
          ))}
        </div>

        <div
          className={cn("expandable-tabs-panel", classNames?.panel)}
          style={{ bottom: BAR_HEIGHT + PANEL_DOCK_GAP }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {active ? (
              <motion.div
                key={active.id}
                id={`${instanceId}-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`${instanceId}-tab-${active.id}`}
                variants={reduce ? REDUCED_CONTENT_VARIANTS : CONTENT_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={reduce ? { duration: 0.15, ease: EASE_OUT } : CONTENT_SPRING}
                className="expandable-tabs-panel-content"
                style={{ transformOrigin: "top center", willChange: "transform, opacity, filter" }}
              >
                {active.content}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div
          role="tablist"
          aria-label="Navigation tabs"
          aria-orientation="horizontal"
          className={cn("expandable-tabs-bar", classNames?.bar)}
          style={{ height: BAR_HEIGHT }}
        >
          {items.map((item) => {
            const isActive = item.id === visualActiveId;
            const activeTabWidth = getActiveTabWidth(item);
            const labelWidth = labelWidths[item.id] ?? 0;

            return (
              <motion.button
                key={item.id}
                id={`${instanceId}-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={isActive ? `${instanceId}-panel-${item.id}` : undefined}
                aria-label={item.label}
                onClick={() => setActive(isActive ? null : item.id)}
                layout={reduce ? false : "position"}
                animate={{ width: active && isActive ? activeTabWidth : TAB_WIDTH }}
                transition={reduce ? { duration: 0 } : TAB_CHANGE_SPRING}
                className={cn(
                  "expandable-tabs-tab",
                  isActive && "is-active",
                  classNames?.tab,
                  isActive && classNames?.activeTab,
                )}
              >
                {isActive ? <span className={cn("expandable-tabs-pill", classNames?.pill)} /> : null}
                <span className={cn("expandable-tabs-icon", classNames?.icon)}>{item.icon}</span>
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    width: isActive ? labelWidth : 0,
                    opacity: isActive ? 1 : 0,
                    marginLeft: isActive ? LABEL_GAP : 0,
                    filter: reduce || isActive ? "blur(0px)" : "blur(3px)",
                  }}
                  transition={reduce ? { duration: 0 } : isActive ? LABEL_OPEN : LABEL_CLOSE}
                  className={cn("expandable-tabs-label", classNames?.label)}
                >
                  {item.label}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      <div aria-hidden="true" className="expandable-tabs-label-sizer">
        {items.map((item) => (
          <span key={item.id} ref={setLabelMeasureRef(item.id)} className={classNames?.label}>{item.label}</span>
        ))}
      </div>
    </>
  );
}

function DemoIcon({ children }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

const ICONS = {
  overview: <DemoIcon><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></DemoIcon>,
  activity: <DemoIcon><path d="M4 14l4-4 4 3 7-8" /><path d="M15 5h4v4" /></DemoIcon>,
  files: <DemoIcon><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H10l2 2h5.5A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z" /></DemoIcon>,
  settings: <DemoIcon><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z" /></DemoIcon>,
};

const DEMO_COPY = {
  en: {
    tabs: { overview: "Overview", activity: "Activity", files: "Files", settings: "Settings" },
    overview: ["Workspace health", "All systems ready", "12 active agents"],
    activity: ["Recent activity", "Research completed", "Draft updated"],
    files: ["Project files", "Agent brief.md", "Evaluation.csv"],
    settings: ["Workspace settings", "Shared memory", "Tool permissions"],
  },
  zh: {
    tabs: { overview: "概览", activity: "动态", files: "文件", settings: "设置" },
    overview: ["工作区状态", "所有系统已就绪", "12 个活跃智能体"],
    activity: ["最近动态", "调研已完成", "草稿已更新"],
    files: ["项目文件", "智能体需求.md", "评估表.csv"],
    settings: ["工作区设置", "共享记忆", "工具权限"],
  },
};

function DemoPanel({ copy, accent }) {
  return (
    <div className="expandable-tabs-demo-panel">
      <div className="expandable-tabs-demo-heading">
        <span className="expandable-tabs-demo-mark" style={{ background: accent }} />
        <strong>{copy[0]}</strong>
      </div>
      <div className="expandable-tabs-demo-row"><span>{copy[1]}</span><span className="expandable-tabs-demo-status" /></div>
      <div className="expandable-tabs-demo-row"><span>{copy[2]}</span><span className="expandable-tabs-demo-chevron">›</span></div>
    </div>
  );
}

export function ExpandableTabsDemo({ locale = "en", className }) {
  const copy = DEMO_COPY[locale] ?? DEMO_COPY.en;
  const items = [
    { id: "overview", label: copy.tabs.overview, icon: ICONS.overview, content: <DemoPanel copy={copy.overview} accent="#8b7cff" /> },
    { id: "activity", label: copy.tabs.activity, icon: ICONS.activity, content: <DemoPanel copy={copy.activity} accent="#55c89f" /> },
    { id: "files", label: copy.tabs.files, icon: ICONS.files, content: <DemoPanel copy={copy.files} accent="#e7a95c" /> },
    { id: "settings", label: copy.tabs.settings, icon: ICONS.settings, content: <DemoPanel copy={copy.settings} accent="#70a7ff" /> },
  ];
  return <ExpandableTabs items={items} defaultValue="overview" className={className} />;
}

export default ExpandableTabsDemo;
