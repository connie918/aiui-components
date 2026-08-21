import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import "./tool-approval.css";

const cn = (...values) => values.filter(Boolean).join(" ");

export function ToolApproval({ locale = "en", request, onDecision, className }) {
  const [decision, setDecision] = useState("pending");
  const content = request ?? {
    title: locale === "en" ? "Allow file update?" : "允许更新文件？",
    description: locale === "en" ? "The agent wants to edit one local file." : "Agent 想要编辑一个本地文件。",
    target: "src/components/prompt-input.tsx",
  };
  const decide = (value) => {
    setDecision(value);
    onDecision?.(value);
  };

  return (
    <div className={cn("demo-approval", className)}>
      <div className="approval-heading"><ShieldCheck size={18} /><div><strong>{content.title}</strong><span>{content.description}</span></div></div>
      <code>{content.target}</code>
      {decision === "pending" ? <div className="approval-actions">
        <button type="button" onClick={() => decide("denied")}>{locale === "en" ? "Deny" : "拒绝"}</button>
        <button className="is-primary" type="button" onClick={() => decide("allowed")}>{locale === "en" ? "Allow once" : "仅本次允许"}</button>
      </div> : <p className="approval-result"><Check size={14} /> {decision === "allowed" ? (locale === "en" ? "Allowed for this action" : "已允许本次操作") : (locale === "en" ? "Request denied" : "已拒绝请求")}</p>}
    </div>
  );
}
