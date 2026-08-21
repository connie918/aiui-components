"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Box,
  Check,
  ChevronDown,
  Home,
  LogOut,
  PanelLeft,
  Plus,
  Search,
  Settings,
  SquarePen,
  UserPlus,
  X,
} from "lucide-react";
import "./sidebar-nav.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const textFor = (value, locale) => typeof value === "string" ? value : value?.[locale] ?? value?.en ?? "";

const DEFAULT_RECENTS = [
  { id: "suppliers", label: { en: "Supplier records", zh: "供应商记录" } },
  { id: "todos", label: { en: "Urgent to-dos this morning", zh: "今早紧急待办" } },
  { id: "flavor", label: { en: "Flavor page ticket", zh: "口味页面需求" } },
  { id: "workload", label: { en: "Workload summary", zh: "工作量汇总" } },
  { id: "offboarding", label: { en: "Off-board a supplier", zh: "移除供应商" } },
  { id: "restock", label: { en: "Batch restock function", zh: "批量补货功能" } },
  { id: "edits", label: { en: "Propose flavor edits", zh: "建议修改口味" } },
  { id: "subway", label: { en: "Subway surfing", zh: "地铁跑酷" } },
];

const COPY = {
  en: {
    workspace: "Creamery Ops", newChat: "New chat", home: "Home", library: "Library", invite: "Invite users",
    chats: "Chats", searchChats: "Search chats", searchHistory: "Search chat history", closeSearch: "Close chat search",
    none: "No chats found", upgrade: "Upgrade", collapse: "Collapse sidebar", expand: "Expand sidebar",
    newWorkspace: "New workspace", settings: "Workspace settings", inviteTeam: "Invite team members", signOut: "Sign out",
    navigation: "Workspace navigation",
  },
  zh: {
    workspace: "冰淇淋运营", newChat: "新对话", home: "首页", library: "资料库", invite: "邀请用户",
    chats: "对话", searchChats: "搜索对话", searchHistory: "搜索对话记录", closeSearch: "关闭对话搜索",
    none: "没有找到对话", upgrade: "升级", collapse: "收起侧边栏", expand: "展开侧边栏",
    newWorkspace: "新建工作区", settings: "工作区设置", inviteTeam: "邀请团队成员", signOut: "退出登录",
    navigation: "工作区导航",
  },
};

function RailButton({ icon, label, active = false, count, onClick }) {
  return (
    <button type="button" className="sidebar-nav-row" data-active={active || undefined} onClick={onClick}>
      <span className="sidebar-nav-icon">{icon}</span>
      <span className="sidebar-nav-copy">{label}</span>
      {count ? <small className="sidebar-nav-copy">{count}</small> : null}
    </button>
  );
}

export function SidebarNav({
  locale = "en",
  activeTitle,
  className,
  fill = false,
  onNewChat,
  onPick,
  recents = DEFAULT_RECENTS,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("chats");
  const [demoActiveTitle, setDemoActiveTitle] = useState(null);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const copy = COPY[locale] ?? COPY.en;
  const selectedTitle = activeTitle === undefined ? demoActiveTitle : activeTitle;

  const visibleRecents = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return recents.filter((item) => textFor(item.label, locale).toLocaleLowerCase().includes(normalized));
  }, [locale, query, recents]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!workspaceOpen) return undefined;
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setWorkspaceOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [workspaceOpen]);

  const navItems = [
    { key: "home", label: copy.home, icon: <Home size={17} /> },
    { key: "library", label: copy.library, icon: <BookOpen size={17} /> },
    { key: "invite", label: copy.invite, icon: <UserPlus size={17} />, count: "3/10" },
  ];

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <div ref={rootRef} className={cn("demo-sidebar-nav", collapsed && "is-collapsed", fill && "is-fill", className)}>
      <aside aria-label={copy.navigation}>
        <div className="sidebar-nav-topbar">
          {!collapsed ? (
            <button
              type="button"
              className="sidebar-nav-workspace"
              aria-expanded={workspaceOpen}
              onClick={() => setWorkspaceOpen((open) => !open)}
            >
              <span className="sidebar-nav-icon"><Box size={18} /></span>
              <span className="sidebar-nav-copy">{copy.workspace}</span>
              <ChevronDown className="sidebar-nav-copy" size={14} />
            </button>
          ) : null}
          <button
            type="button"
            className="sidebar-nav-collapse"
            aria-label={collapsed ? copy.expand : copy.collapse}
            title={collapsed ? copy.expand : copy.collapse}
            onClick={() => {
              setCollapsed((value) => !value);
              setWorkspaceOpen(false);
              closeSearch();
            }}
          >
            <PanelLeft size={17} />
          </button>
        </div>

        <nav className="sidebar-nav-primary">
          <RailButton icon={<SquarePen size={17} />} label={copy.newChat} onClick={() => {
            if (activeTitle === undefined) setDemoActiveTitle(null);
            onNewChat?.();
          }} />
          {navItems.map((item) => (
            <RailButton
              key={item.key}
              icon={item.icon}
              label={item.label}
              count={item.count}
              active={activeNav === item.key}
              onClick={() => setActiveNav(item.key)}
            />
          ))}
        </nav>

        <div className="sidebar-nav-history" aria-hidden={collapsed} inert={collapsed}>
          <div className="sidebar-nav-history-head sidebar-nav-copy">
            <span aria-hidden={searchOpen}><ChevronDown size={14} /> {copy.chats}</span>
            <button
              type="button"
              aria-label={copy.searchChats}
              aria-expanded={searchOpen}
              aria-hidden={searchOpen}
              tabIndex={searchOpen ? -1 : 0}
              onClick={() => setSearchOpen(true)}
            >
              <Search size={15} />
            </button>
            <div className="sidebar-nav-search" data-open={searchOpen || undefined} aria-hidden={!searchOpen}>
              <Search size={14} />
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => { if (event.key === "Escape") closeSearch(); }}
                aria-label={copy.searchHistory}
                placeholder={copy.searchChats}
                tabIndex={searchOpen ? 0 : -1}
              />
              <button type="button" aria-label={copy.closeSearch} tabIndex={searchOpen ? 0 : -1} onClick={closeSearch}><X size={14} /></button>
            </div>
          </div>

          <div className="sidebar-nav-recents">
            {visibleRecents.map((item) => {
              const label = textFor(item.label, locale);
              const active = label === selectedTitle;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="sidebar-nav-recent sidebar-nav-copy"
                  data-active={active || undefined}
                  title={label}
                  onClick={() => {
                    setActiveNav("chats");
                    if (activeTitle === undefined) setDemoActiveTitle(label);
                    onPick?.(item.id, label, item.prompt);
                  }}
                >
                  {label}
                </button>
              );
            })}
            {query && visibleRecents.length === 0 ? <p className="sidebar-nav-copy">{copy.none}</p> : null}
          </div>
        </div>

        <div className="sidebar-nav-footer sidebar-nav-copy" aria-hidden={collapsed} inert={collapsed}>
          <button type="button" onClick={onNewChat}>{copy.upgrade}</button>
        </div>
      </aside>

      {workspaceOpen ? (
        <div className="sidebar-nav-workspace-menu" role="menu">
          <button type="button" role="menuitem" onClick={() => setWorkspaceOpen(false)}>
            <b>C</b><span>{copy.workspace}</span><Check size={15} />
          </button>
          <hr />
          <button type="button" role="menuitem" onClick={() => setWorkspaceOpen(false)}><Plus size={15} /><span>{copy.newWorkspace}</span></button>
          <button type="button" role="menuitem" onClick={() => setWorkspaceOpen(false)}><Settings size={15} /><span>{copy.settings}</span></button>
          <button type="button" role="menuitem" onClick={() => setWorkspaceOpen(false)}><UserPlus size={15} /><span>{copy.inviteTeam}</span></button>
          <hr />
          <button type="button" role="menuitem" onClick={() => setWorkspaceOpen(false)}><LogOut size={15} /><span>{copy.signOut}</span></button>
        </div>
      ) : null}
    </div>
  );
}

export default SidebarNav;
