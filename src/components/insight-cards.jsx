"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, TrendingUp, TriangleAlert } from "lucide-react";
import "./shared.css";
import "./insight-cards.css";

const COMPARE = [
  { name: "Mint Chip", zh: "薄荷巧克力", color: "#7ac79d", values: [38, 42, 41, 48, 51, 55, 62, 65, 72, 78, 84, 92] },
  { name: "Pistachio", zh: "开心果", color: "#b9a9ff", values: [44, 46, 49, 53, 58, 61, 64, 70, 73, 81, 89, 104] },
];

const ANOMALY = {
  spend: [22, 25, 24, 28, 31, 30, 34, 39, 37, 41, 78, 46],
  usage: [31, 33, 36, 35, 38, 41, 43, 47, 49, 52, 84, 57],
};

const PAGES = ["compare", "anomaly", "allocation"];

function chartPoints(values, width, height, min, max) {
  const xStep = width / Math.max(values.length - 1, 1);
  return values.map((value, index) => {
    const x = index * xStep;
    const y = height - ((value - min) / Math.max(max - min, 1)) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

function LineChart({ series, locale, suffix = "", alertIndex = -1 }) {
  const [hoverIndex, setHoverIndex] = useState(series[0].values.length - 1);
  const values = series.flatMap((entry) => entry.values);
  const min = Math.min(...values) - 5;
  const max = Math.max(...values) + 5;
  const width = 360;
  const height = 118;
  const count = series[0].values.length;
  const move = (clientX, rect) => {
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setHoverIndex(Math.round(ratio * (count - 1)));
  };

  return (
    <div
      className="insight-chart"
      tabIndex={0}
      role="img"
      aria-label={locale === "zh" ? "可检查的数据趋势图" : "Inspectable data trend chart"}
      onPointerMove={(event) => move(event.clientX, event.currentTarget.getBoundingClientRect())}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") setHoverIndex((index) => Math.max(0, index - 1));
        if (event.key === "ArrowRight") setHoverIndex((index) => Math.min(count - 1, index + 1));
      }}
    >
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden>
        {[.25, .5, .75].map((ratio) => <line key={ratio} x1="0" x2={width} y1={height * ratio} y2={height * ratio} className="insight-gridline" />)}
        {alertIndex >= 0 ? <line x1={alertIndex * (width / (count - 1))} x2={alertIndex * (width / (count - 1))} y1="0" y2={height} className="insight-alert-line" /> : null}
        {series.map((entry) => (
          <polyline key={entry.name} points={chartPoints(entry.values, width, height, min, max)} fill="none" stroke={entry.color} strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        ))}
        <line x1={hoverIndex * (width / (count - 1))} x2={hoverIndex * (width / (count - 1))} y1="0" y2={height} className="insight-hover-line" />
      </svg>
      <div className="insight-tooltip" style={{ left: `${(hoverIndex / (count - 1)) * 100}%` }}>
        {series.map((entry) => (
          <span key={entry.name}><i style={{ background: entry.color }} />{locale === "zh" ? entry.zh : entry.name}<b>{entry.values[hoverIndex]}{suffix}</b></span>
        ))}
      </div>
    </div>
  );
}

function CompareCard({ locale }) {
  const isZh = locale === "zh";
  return (
    <div className="insight-page">
      <div className="insight-heading">
        <span className="insight-icon"><TrendingUp aria-hidden size={16} /></span>
        <div><small>{isZh ? "增长洞察" : "Growth insight"}</small><h3>{isZh ? "开心果正在超过薄荷巧克力" : "Pistachio is overtaking Mint Chip"}</h3></div>
      </div>
      <LineChart series={COMPARE} locale={locale} suffix="%" />
      <p>{isZh ? "过去 12 周，开心果的增长速度提高了 23%。" : "Pistachio accelerated 23% across the last 12 weeks."}</p>
    </div>
  );
}

function AnomalyCard({ locale }) {
  const isZh = locale === "zh";
  const [metric, setMetric] = useState("spend");
  const series = useMemo(() => [{
    name: metric === "spend" ? "Spend" : "Usage",
    zh: metric === "spend" ? "支出" : "用量",
    color: metric === "spend" ? "#ef9d62" : "#70bad3",
    values: ANOMALY[metric],
  }], [metric]);
  return (
    <div className="insight-page">
      <div className="insight-heading">
        <span className="insight-icon is-alert"><TriangleAlert aria-hidden size={16} /></span>
        <div><small>{isZh ? "异常检测" : "Anomaly detected"}</small><h3>{isZh ? "周四支出超过正常范围" : "Thursday spend exceeded its range"}</h3></div>
      </div>
      <div className="insight-segmented" aria-label={isZh ? "指标" : "Metric"}>
        {[["spend", isZh ? "支出" : "Spend"], ["usage", isZh ? "用量" : "Usage"]].map(([id, label]) => <button type="button" key={id} className={metric === id ? "is-active" : ""} onClick={() => setMetric(id)}>{label}</button>)}
      </div>
      <LineChart series={series} locale={locale} suffix={metric === "spend" ? "k" : "%"} alertIndex={10} />
      <p>{isZh ? "峰值比 30 天基线高 41%，建议检查批量订购记录。" : "The peak is 41% above the 30-day baseline. Check the bulk order log."}</p>
    </div>
  );
}

function AllocationCard({ locale }) {
  const isZh = locale === "zh";
  const [choice, setChoice] = useState(1);
  const options = [
    { en: "Conservative", zh: "稳健", bars: [58, 27, 15] },
    { en: "Balanced", zh: "均衡", bars: [42, 36, 22] },
    { en: "Growth", zh: "增长", bars: [28, 39, 33] },
  ];
  const active = options[choice];
  return (
    <div className="insight-page insight-allocation">
      <div className="insight-heading">
        <span className="insight-icon"><Sparkles aria-hidden size={16} /></span>
        <div><small>{isZh ? "建议" : "Recommendation"}</small><h3>{isZh ? "为下个周期重新分配预算" : "Reallocate the next-cycle budget"}</h3></div>
      </div>
      <div className="allocation-bar" aria-label={isZh ? "预算分配" : "Budget allocation"}>
        {active.bars.map((value, index) => <span key={index} style={{ width: `${value}%` }}><b>{value}%</b></span>)}
      </div>
      <div className="allocation-legend">
        <span><i />{isZh ? "库存" : "Inventory"}</span><span><i />{isZh ? "营销" : "Marketing"}</span><span><i />{isZh ? "试验" : "Experiments"}</span>
      </div>
      <div className="allocation-options">
        {options.map((option, index) => <button type="button" key={option.en} className={choice === index ? "is-active" : ""} onClick={() => setChoice(index)}><span>{isZh ? option.zh : option.en}</span><ArrowRight aria-hidden size={13} /></button>)}
      </div>
    </div>
  );
}

export function InsightCards({ locale = "en", onPageChange, className = "" }) {
  const isZh = locale === "zh";
  const [page, setPage] = useState(0);
  const setNext = (next) => {
    const normalized = (next + PAGES.length) % PAGES.length;
    setPage(normalized);
    onPageChange?.(PAGES[normalized]);
  };

  return (
    <section className={`demo-insight-cards ${className}`.trim()} aria-label={isZh ? "AI 洞察卡片" : "AI insight cards"}>
      <div className="insight-card-shell" aria-live="polite">
        {page === 0 ? <CompareCard locale={locale} /> : null}
        {page === 1 ? <AnomalyCard locale={locale} /> : null}
        {page === 2 ? <AllocationCard locale={locale} /> : null}
      </div>
      <footer className="insight-pagination">
        <button type="button" onClick={() => setNext(page - 1)} aria-label={isZh ? "上一个洞察" : "Previous insight"}><ChevronLeft aria-hidden size={15} /></button>
        <span>{PAGES.map((id, index) => <i className={page === index ? "is-active" : ""} key={id} />)}</span>
        <button type="button" onClick={() => setNext(page + 1)} aria-label={isZh ? "下一个洞察" : "Next insight"}><ChevronRight aria-hidden size={15} /></button>
      </footer>
    </section>
  );
}

export default InsightCards;
