"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, Check, ChevronRight, ExternalLink, Link2, MoreHorizontal, Plus, RefreshCw, Search, Sparkles, X } from "lucide-react";
import "./records-table.css";

const cn = (...values) => values.filter(Boolean).join(" ");

const DEFAULT_ROWS = [
  { id: "aurora", name: "Aurora Scoops — Reykjavík", tags: ["Gelato", "Seasonal"], last: "9 days ago", strength: "strong", website: "aurora-scoops.example.com" },
  { id: "kumo", name: "Kumo Creamery — Tokyo", tags: ["B2C", "Cafe", "Vegan"], last: "3 weeks ago", strength: "strong", website: "kumo-creamery.example.com" },
  { id: "sol", name: "Sol y Nieve — Buenos Aires", tags: ["Gelato", "Local"], last: "2 months ago", strength: "weak", website: "sol-y-nieve.example.com" },
  { id: "maple", name: "Maple Orbit — Montréal", tags: ["B2B", "Wholesale", "Seasonal"], last: "15 days ago", strength: "weak", website: "maple-orbit.example.com" },
  { id: "blue", name: "Blue Fig Gelato — Florence", tags: ["Gelato", "Cafe"], last: "over 1 year ago", strength: "veryweak", website: "blue-fig.example.com" },
  { id: "cloud", name: "Cloudberry Cone — Helsinki", tags: ["Dairy-free", "Seasonal"], last: "No contact", strength: "none", website: "cloudberry-cone.example.com" },
  { id: "palm", name: "Palm Sugar Creamery — Bangkok", tags: ["B2C", "Vegan"], last: "3 months ago", strength: "veryweak", website: "palm-sugar.example.com" },
  { id: "coral", name: "Coral Coast Sorbet — Honolulu", tags: ["Sorbet", "Local"], last: "6 days ago", strength: "strong", website: "coral-coast.example.com" },
];

const STRENGTH = {
  strong: { rank: 3, color: "#25a878", en: "Very strong", zh: "很强" },
  weak: { rank: 2, color: "#f09a2f", en: "Weak", zh: "一般" },
  veryweak: { rank: 1, color: "#e15f67", en: "Very weak", zh: "较弱" },
  none: { rank: 0, color: "#666", en: "No communication", zh: "暂无沟通" },
};

const COPY = {
  en: {
    region: "Companies records table", company: "Company", categories: "Categories", last: "Last interaction", strength: "Connection strength", links: "Links", competitors: "Competitors",
    selectAll: "Select all companies", sortBy: "Sort by", newProperty: "New property", tableOptions: "Table options", type: "Type", tool: "Tool", grounding: "Grounding", inputs: "Inputs",
    prompt: "Find competitors for the selected company.", calculate: "Go calculate", add: "Add AI property", clear: "Clear selection", close: "Close configuration", count: "count", linksCount: "links", calculating: "Calculating…", noContact: "No contact",
  },
  zh: {
    region: "公司记录表格", company: "公司", categories: "分类", last: "最近互动", strength: "联系强度", links: "链接", competitors: "竞品",
    selectAll: "选择全部公司", sortBy: "排序", newProperty: "新增属性", tableOptions: "表格选项", type: "类型", tool: "工具", grounding: "事实核验", inputs: "输入字段",
    prompt: "查找所选公司的竞品。", calculate: "开始计算", add: "添加 AI 属性", clear: "清除选择", close: "关闭配置", count: "条记录", linksCount: "个链接", calculating: "计算中…", noContact: "暂无联系",
  },
};

const COMPETITORS = ["Frost & Ladle", "Polar Pint Co.", "Meltwater Creamery", "Cirrus Scoops", "Golden Churn", "Velvet Freeze"];
const competitorFor = (index) => `${COMPETITORS[index % COMPETITORS.length]}, ${COMPETITORS[(index + 2) % COMPETITORS.length]}`;

function Checkbox({ checked, mixed, label, onChange }) {
  return (
    <label className="records-checkbox" title={label}>
      <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} />
      <span>{mixed ? <i /> : checked ? <Check size={11} /> : null}</span>
    </label>
  );
}

function HeaderButton({ label, column, sort, onSort, onOpen, sortable = false, sortBy = "Sort by" }) {
  const active = sort.key === column;
  return (
    <div className="records-header-button">
      <button type="button" className="records-header-pick" onClick={() => onOpen(column)}>{label}</button>
      {sortable ? (
        <button
          type="button"
          aria-label={`${sortBy} ${label}`}
          className={cn("records-sort-button", active && sort.dir === -1 && "is-desc")}
          onClick={() => onSort(column)}
        ><ArrowDown size={11} /></button>
      ) : null}
    </div>
  );
}

export function RecordsTable({ locale = "en", rows = DEFAULT_ROWS, className }) {
  const copy = COPY[locale] ?? COPY.en;
  const [selected, setSelected] = useState(new Set());
  const [sort, setSort] = useState({ key: "company", dir: 1 });
  const [configColumn, setConfigColumn] = useState(null);
  const [grounding, setGrounding] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aiAdded, setAiAdded] = useState(false);
  const [calculation, setCalculation] = useState(null);

  const visibleRows = useMemo(() => [...rows].sort((a, b) => {
    let value = 0;
    if (sort.key === "company") value = a.name.localeCompare(b.name);
    if (sort.key === "last") value = a.last.localeCompare(b.last);
    if (sort.key === "strength") value = STRENGTH[a.strength].rank - STRENGTH[b.strength].rank;
    return value * sort.dir;
  }), [rows, sort]);

  useEffect(() => {
    if (!calculation) return undefined;
    if (calculation.resolved >= visibleRows.length) {
      setCalculation(null);
      return undefined;
    }
    const timer = window.setTimeout(() => setCalculation((current) => current ? { ...current, resolved: current.resolved + 1 } : null), 180);
    return () => window.clearTimeout(timer);
  }, [calculation, visibleRows.length]);

  const allSelected = visibleRows.length > 0 && visibleRows.every((row) => selected.has(row.id));
  const mixed = !allSelected && visibleRows.some((row) => selected.has(row.id));
  const toggleSort = (key) => setSort((current) => current.key === key ? { key, dir: current.dir * -1 } : { key, dir: 1 });
  const toggleRow = (id) => setSelected((current) => {
    const next = new Set(current);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
  const toggleAll = () => setSelected((current) => {
    const next = new Set(current);
    if (allSelected) visibleRows.forEach((row) => next.delete(row.id));
    else visibleRows.forEach((row) => next.add(row.id));
    return next;
  });

  return (
    <div className={cn("demo-records-table", className)}>
      <div className="records-toolbar">
        <span><Sparkles size={13} /> {locale === "zh" ? "AI 记录表" : "AI records"}</span>
        <div>
          <button type="button" aria-label={copy.newProperty} title={copy.newProperty} onClick={() => setMenuOpen((open) => !open)}><Plus size={14} /></button>
          <button type="button" aria-label={copy.tableOptions} title={copy.tableOptions} onClick={() => setSelected(new Set())}><MoreHorizontal size={14} /></button>
        </div>
      </div>

      {menuOpen ? (
        <div className="records-add-menu">
          <small>{copy.newProperty}</small>
          <button type="button" onClick={() => { setAiAdded(true); setMenuOpen(false); setConfigColumn("competitors"); }}><Sparkles size={13} />{copy.add}<ChevronRight size={12} /></button>
          <button type="button" onClick={() => { setSelected(new Set()); setMenuOpen(false); }}><X size={13} />{copy.clear}</button>
        </div>
      ) : null}

      <div className="records-scroll" role="region" tabIndex={0} aria-label={copy.region}>
        <table>
          <thead><tr>
            <th className="records-company-head">
              <div className="records-company-layout">
                <Checkbox checked={allSelected} mixed={mixed} onChange={toggleAll} label={copy.selectAll} />
                <HeaderButton label={copy.company} column="company" sort={sort} onSort={toggleSort} onOpen={setConfigColumn} sortable sortBy={copy.sortBy} />
              </div>
            </th>
            <th><HeaderButton label={copy.categories} column="categories" sort={sort} onSort={toggleSort} onOpen={setConfigColumn} /></th>
            <th><HeaderButton label={copy.last} column="last" sort={sort} onSort={toggleSort} onOpen={setConfigColumn} sortable sortBy={copy.sortBy} /></th>
            <th><HeaderButton label={copy.strength} column="strength" sort={sort} onSort={toggleSort} onOpen={setConfigColumn} sortable sortBy={copy.sortBy} /></th>
            <th><HeaderButton label={copy.links} column="links" sort={sort} onSort={toggleSort} onOpen={setConfigColumn} /></th>
            {aiAdded ? <th><HeaderButton label={copy.competitors} column="competitors" sort={sort} onSort={toggleSort} onOpen={setConfigColumn} /></th> : null}
          </tr></thead>
          <tbody>{visibleRows.map((row, index) => {
            const strength = STRENGTH[row.strength];
            const calculating = calculation && index >= calculation.resolved;
            return (
              <tr key={row.id} className={selected.has(row.id) ? "is-selected" : undefined}>
                <td className="records-company-cell">
                  <div className="records-company-layout">
                    <Checkbox checked={selected.has(row.id)} onChange={() => toggleRow(row.id)} label={`${copy.company}: ${row.name}`} />
                    <b>{row.name.slice(0, 1)}</b>
                    <span>{row.name}</span>
                  </div>
                </td>
                <td><span className="records-tags">{row.tags.map((tag) => <i key={tag}>{tag}</i>)}</span></td>
                <td className={row.last === "No contact" ? "is-muted" : undefined}>{row.last === "No contact" ? copy.noContact : row.last}</td>
                <td><span className="records-strength"><i style={{ background: strength.color }} />{strength[locale] ?? strength.en}</span></td>
                <td>{row.website ? <a href={`https://${row.website}`} target="_blank" rel="noreferrer"><Link2 size={11} />{row.website}<ExternalLink size={10} /></a> : "—"}</td>
                {aiAdded ? <td>{calculating ? <span className="records-calculating"><RefreshCw size={11} />{copy.calculating}</span> : competitorFor(index)}</td> : null}
              </tr>
            );
          })}</tbody>
          <tfoot><tr><td><strong>{rows.length}</strong> {copy.count}</td><td>—</td><td>—</td><td>—</td><td>{rows.filter((row) => row.website).length} {copy.linksCount}</td>{aiAdded ? <td>{calculation ? copy.calculating : `${rows.length}/${rows.length}`}</td> : null}</tr></tfoot>
        </table>
      </div>

      {configColumn ? (
        <section className="records-config" aria-label={`${configColumn} configuration`}>
          <header><strong>{copy[configColumn] ?? configColumn}</strong><button type="button" aria-label={copy.close} onClick={() => setConfigColumn(null)}><X size={13} /></button></header>
          <dl>
            <div><dt>{copy.type}</dt><dd>Text <ChevronRight size={11} /></dd></div>
            <div><dt>{copy.tool}</dt><dd><Sparkles size={11} /> Sprinkles 5 <ChevronRight size={11} /></dd></div>
            <div><dt>{copy.grounding}</dt><dd><button className={grounding ? "is-on" : undefined} role="switch" aria-checked={grounding} onClick={() => setGrounding((value) => !value)}><span /></button></dd></div>
            <div><dt>{copy.inputs}</dt><dd><em>{copy.company}</em></dd></div>
          </dl>
          <label><span className="sr-only">Prompt</span><textarea defaultValue={configColumn === "competitors" ? copy.prompt : ""} placeholder={copy.prompt} /></label>
          <button className="records-calculate" type="button" onClick={() => { if (configColumn === "competitors") setAiAdded(true); setCalculation({ column: configColumn, resolved: 0 }); setConfigColumn(null); }}><Search size={13} />{copy.calculate}</button>
        </section>
      ) : null}
    </div>
  );
}

export default RecordsTable;
