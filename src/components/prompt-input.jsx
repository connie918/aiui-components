import { useState } from "react";
import { ArrowUp, Paperclip, Square } from "lucide-react";
import "./prompt-input.css";

const cn = (...values) => values.filter(Boolean).join(" ");

export function PromptInput({ locale = "en", defaultValue = "", running, onSubmit, onStop, onAttach, className }) {
  const [value, setValue] = useState(defaultValue);
  const [internalRunning, setInternalRunning] = useState(false);
  const isRunning = running ?? internalRunning;

  const handlePrimary = () => {
    if (isRunning) {
      onStop?.();
      if (running === undefined) setInternalRunning(false);
      return;
    }
    const content = value.trim();
    if (!content) return;
    onSubmit?.(content);
    if (running === undefined) setInternalRunning(true);
  };

  return (
    <div className={cn("demo-prompt-shell", className)}>
      <textarea
        aria-label={locale === "en" ? "Prompt" : "Prompt 输入"}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            handlePrimary();
          }
        }}
        placeholder={locale === "en" ? "Describe what you want the agent to do…" : "描述你希望 Agent 完成的任务…"}
      />
      <div className="demo-prompt-actions">
        <button type="button" onClick={onAttach}><Paperclip size={15} /> {locale === "en" ? "Attach" : "附件"}</button>
        <button className="is-primary" type="button" onClick={handlePrimary} disabled={!value.trim() && !isRunning}>
          {isRunning ? <Square size={13} /> : <ArrowUp size={14} />}
          {isRunning ? (locale === "en" ? "Stop" : "停止") : (locale === "en" ? "Send" : "发送")}
        </button>
      </div>
    </div>
  );
}
