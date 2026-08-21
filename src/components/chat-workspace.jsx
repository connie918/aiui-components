import { useEffect, useState } from "react";
import { ArrowUp, Bot, User } from "lucide-react";
import "./chat-workspace.css";

const cn = (...values) => values.filter(Boolean).join(" ");

const defaultMessagesFor = (locale) => [
  { id: "question", role: "user", text: locale === "en" ? "Summarize the key decisions." : "帮我总结关键决策。" },
  { id: "answer", role: "assistant", text: locale === "en" ? "I found three decisions and two open questions." : "我找到了三项决策和两个待确认问题。" },
];

export function ChatWorkspace({ locale = "en", messages, defaultMessages, placeholder, onSend, className }) {
  const [internalMessages, setInternalMessages] = useState(() => defaultMessages ?? defaultMessagesFor(locale));
  const [value, setValue] = useState("");
  const items = messages ?? internalMessages;

  useEffect(() => {
    if (messages === undefined && defaultMessages === undefined) setInternalMessages(defaultMessagesFor(locale));
  }, [locale, messages, defaultMessages]);

  const send = () => {
    const content = value.trim();
    if (!content) return;
    const nextMessage = { id: `message-${Date.now()}`, role: "user", text: content };
    onSend?.(nextMessage);
    if (messages === undefined) setInternalMessages((current) => [...current, nextMessage]);
    setValue("");
  };

  return (
    <div className={cn("demo-chat", className)}>
      <div className="demo-chat-messages" aria-live="polite">
        {items.map((message, index) => (
          <div className={cn("demo-message", message.role)} key={message.id ?? `${message.role}-${index}`}>
            <span aria-hidden="true">{message.role === "user" ? <User size={14} /> : <Bot size={14} />}</span>
            <p>{message.text ?? message.content}</p>
          </div>
        ))}
      </div>
      <div className="demo-composer">
        <input
          aria-label={locale === "en" ? "Prompt" : "输入问题"}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) send();
          }}
          placeholder={placeholder ?? (locale === "en" ? "Ask a follow-up…" : "继续追问…")}
        />
        <button type="button" onClick={send} disabled={!value.trim()} aria-label={locale === "en" ? "Send" : "发送"}>
          <ArrowUp size={15} />
        </button>
      </div>
    </div>
  );
}
