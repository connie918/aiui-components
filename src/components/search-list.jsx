"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import "./search-list.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const textFor = (value, locale) => typeof value === "string" ? value : value?.[locale] ?? value?.en ?? "";

const DEFAULT_ITEMS = [
  { en: "Forecast summer demand", zh: "预测夏季需求" },
  { en: "Find waffle cone suppliers", zh: "查找华夫甜筒供应商" },
  { en: "Compare seasonal flavors", zh: "比较季节限定口味" },
  { en: "Draft flavor launch plan", zh: "起草新品上市计划" },
  { en: "Check cold-chain status", zh: "检查冷链状态" },
  { en: "Audit sugar costs", zh: "审核糖原料成本" },
  { en: "Retire low sellers", zh: "下架低销量产品" },
];

const COPY = {
  en: {
    placeholder: "Search flavors…",
    inputLabel: "Search flavors",
    clear: "Clear search",
    emptyTitle: "No results found",
    emptyBody: "Adjust your search to try again",
    results: "Search results",
  },
  zh: {
    placeholder: "搜索口味…",
    inputLabel: "搜索口味",
    clear: "清除搜索",
    emptyTitle: "没有找到结果",
    emptyBody: "调整关键词后重试",
    results: "搜索结果",
  },
};

export function SearchList({ locale = "en", items = DEFAULT_ITEMS, onSelect, className }) {
  const [query, setQuery] = useState("");
  const copy = COPY[locale] ?? COPY.en;
  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return items.slice(0, 5);
    return items.filter((item) => textFor(item, locale).toLocaleLowerCase().includes(normalized));
  }, [items, locale, query]);
  const empty = query.trim().length > 2 && results.length === 0;

  const pick = (item) => {
    const label = textFor(item, locale);
    setQuery(label);
    onSelect?.(item, label);
  };

  return (
    <div className={cn("demo-search-list", className)}>
      <div className="search-list-card">
        <div className="search-list-input-row">
          <Search size={14} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.inputLabel}
          />
          {query ? (
            <button type="button" aria-label={copy.clear} title={copy.clear} onClick={() => setQuery("")}>
              <X size={12} />
            </button>
          ) : null}
        </div>

        {empty ? (
          <div className="search-list-empty" role="status">
            <span><Search size={15} /></span>
            <strong>{copy.emptyTitle}</strong>
            <small>{copy.emptyBody}</small>
          </div>
        ) : (
          <div className="search-list-results" role="listbox" aria-label={copy.results}>
            {results.map((item) => {
              const label = textFor(item, locale);
              return (
                <button key={label} type="button" role="option" aria-selected={query === label} onClick={() => pick(item)}>
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchList;
