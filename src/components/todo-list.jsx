import { useEffect, useState } from "react";
import { ListChecks } from "lucide-react";
import "./todo-list.css";

const cn = (...values) => values.filter(Boolean).join(" ");
const defaultItemsFor = (locale) => (locale === "en" ? ["Review source", "Implement interaction", "Run visual QA"] : ["检查来源", "实现交互", "完成视觉 QA"]).map((label, index) => ({ id: `todo-${index + 1}`, label, done: index === 0 }));

export function TodoList({ locale = "en", items, onChange, className }) {
  const [internalItems, setInternalItems] = useState(() => defaultItemsFor(locale));
  const todos = items ?? internalItems;

  useEffect(() => {
    if (items === undefined) setInternalItems(defaultItemsFor(locale));
  }, [locale, items]);

  const toggle = (id) => {
    const next = todos.map((item) => item.id === id ? { ...item, done: !item.done } : item);
    if (items === undefined) setInternalItems(next);
    onChange?.(next);
  };

  return (
    <div className={cn("demo-todos", className)}>
      <div className="demo-card-title"><ListChecks size={16} /> {locale === "en" ? "Launch checklist" : "发布清单"}<span>{todos.filter((item) => item.done).length}/{todos.length}</span></div>
      {todos.map((item) => <label key={item.id}><input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} /><span>{item.label}</span></label>)}
    </div>
  );
}
