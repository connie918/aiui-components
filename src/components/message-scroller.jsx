import { useMemo, useRef } from "react";
import { ArrowDown } from "lucide-react";
import "./message-scroller.css";

const cn = (...values) => values.filter(Boolean).join(" ");

export function MessageScroller({ locale = "en", messages, className }) {
  const viewportRef = useRef(null);
  const defaults = useMemo(() => Array.from({ length: 9 }, (_, index) => ({
    id: `message-${index + 1}`,
    role: index % 3 === 0 ? "user" : "assistant",
    text: locale === "en" ? `Message ${index + 1} keeps the conversation readable.` : `第 ${index + 1} 条消息保持对话清晰可读。`,
  })), [locale]);
  const items = messages ?? defaults;

  const scrollToLatest = () => {
    const viewport = viewportRef.current;
    viewport?.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
  };

  return (
    <div className={cn("demo-scroller-shell", className)}>
      <div className="demo-scroller" ref={viewportRef} tabIndex={0}>
        {items.map((item, index) => <p className={item.role} key={item.id ?? index}>{item.text ?? item.content}</p>)}
      </div>
      <button type="button" onClick={scrollToLatest}><ArrowDown size={14} /> {locale === "en" ? "Latest" : "回到最新"}</button>
    </div>
  );
}
