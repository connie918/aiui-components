"use client";

import { useMemo, useState } from "react";
import "./filter-table.css";

const cn = (...values) => values.filter(Boolean).join(" ");

const DEFAULT_ROWS = [
  { task: "Restock mango sorbet", taskZh: "补货芒果雪葩", date: "Dec 03", status: "todo", owner: "Mango Moon Gelato" },
  { task: "Churn black sesame", taskZh: "制作黑芝麻批次", date: "Sep 22", status: "progress", owner: "Kumo Creamery" },
  { task: "Print summer menu", taskZh: "打印夏季菜单", date: "Jan 02", status: "todo", owner: "Coral Coast Sorbet" },
  { task: "Taste-test batch 42", taskZh: "试吃第 42 批", date: "Nov 08", status: "progress", owner: "Maple Orbit" },
  { task: "Order waffle cones", taskZh: "订购华夫甜筒", date: "Apr 14", status: "done", owner: "Aurora Scoops" },
];

const COPY = {
  en: {
    all: "All", todo: "To do", progress: "In progress", done: "Completed",
    task: "Task name", date: "Date", status: "Status", owner: "Advisor", region: "Scrollable task table",
  },
  zh: {
    all: "全部", todo: "待办", progress: "进行中", done: "已完成",
    task: "任务名称", date: "日期", status: "状态", owner: "负责人", region: "可滚动任务表格",
  },
};

const FILTERS = [
  { key: "all" },
  { key: "todo", dot: "#f09a2f" },
  { key: "progress", dot: "#16a6c7" },
  { key: "done", dot: "#25a878" },
];

export function FilterTable({ locale = "en", rows = DEFAULT_ROWS, className }) {
  const [filter, setFilter] = useState("all");
  const copy = COPY[locale] ?? COPY.en;
  const counts = useMemo(() => rows.reduce((result, row) => {
    result.all += 1;
    result[row.status] = (result[row.status] ?? 0) + 1;
    return result;
  }, { all: 0, todo: 0, progress: 0, done: 0 }), [rows]);

  return (
    <div className={cn("demo-filter-table", className)}>
      <div className="filter-table-filters" aria-label={locale === "zh" ? "按状态筛选" : "Filter by status"}>
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button key={item.key} type="button" aria-pressed={active} onClick={() => setFilter(item.key)}>
              {item.dot ? <span className="filter-table-dot" style={{ background: item.dot }} /> : null}
              {copy[item.key]}
              <small>{counts[item.key]}</small>
            </button>
          );
        })}
      </div>

      <div className="filter-table-region" role="region" tabIndex={0} aria-label={copy.region}>
        <div className="filter-table-grid filter-table-head" role="row">
          <span>{copy.task}</span><span>{copy.date}</span><span>{copy.status}</span><span>{copy.owner}</span>
        </div>
        {rows.map((row) => {
          const shown = filter === "all" || row.status === filter;
          return (
            <div
              className="filter-table-collapse"
              key={`${row.task}-${row.date}`}
              aria-hidden={!shown}
              style={{ gridTemplateRows: shown ? "1fr" : "0fr", opacity: shown ? 1 : 0 }}
            >
              <div>
                <div className="filter-table-grid filter-table-row" role="row">
                  <strong>{locale === "zh" ? row.taskZh ?? row.task : row.task}</strong>
                  <span>{row.date}</span>
                  <span><em className={`is-${row.status}`}>{copy[row.status]}</em></span>
                  <span title={row.owner}>{row.owner}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FilterTable;
