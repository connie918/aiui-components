import { useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import "./citations.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const defaultSources = [
  { title: "React documentation", url: "https://react.dev", meta: "react.dev" },
  { title: "WAI accessibility guidance", url: "https://www.w3.org/WAI/", meta: "w3.org" },
  { title: "AIUI interaction notes", url: "#notes", meta: "local" },
];

export function Citations({ locale = "en", text, sources = defaultSources, className }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("demo-citations", className)}>
      <p>{text ?? (locale === "en" ? "Grounded answers keep evidence close to the claim." : "有依据的回答会让证据靠近对应结论。")}<sup>1</sup></p>
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}><FileText size={14} /> {sources.length} {locale === "en" ? "sources" : "个来源"}<ChevronDown size={13} /></button>
      {open && <div className="citation-list">{sources.map((source) => <a href={source.url} key={source.url}>{source.title}<span>{source.meta}</span></a>)}</div>}
    </div>
  );
}
