"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, GripVertical, Plus } from "lucide-react";
import "./shared.css";
import "./flowchart.css";

const PROPERTY_OPTIONS = {
  en: ["Flavor", "Topping", "Size", "Scoops"],
  zh: ["口味", "配料", "尺寸", "球数"],
};

const VALUE_OPTIONS = {
  en: ["Pistachio", "Rocky Road", "Mint Chip", "Bubblegum"],
  zh: ["开心果", "巧克力棉花糖", "薄荷巧克力", "泡泡糖"],
};

function useDrag(canvasRef, initial) {
  const [position, setPosition] = useState(initial);
  const dragRef = useRef(null);

  const onPointerDown = (event) => {
    if (event.target.closest("button, select")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add("is-dragging");
  };

  const onPointerMove = (event) => {
    if (!dragRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current.getBoundingClientRect();
    const node = event.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(event.clientX - canvas.left - dragRef.current.x, canvas.width - node.width - 10));
    const y = Math.max(10, Math.min(event.clientY - canvas.top - dragRef.current.y, canvas.height - node.height - 10));
    setPosition({ x, y });
  };

  const onPointerUp = (event) => {
    dragRef.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    event.currentTarget.classList.remove("is-dragging");
  };

  return { position, dragProps: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}

export function Flowchart({ locale = "en", onSelect, className = "" }) {
  const isZh = locale === "zh";
  const canvasRef = useRef(null);
  const trigger = useDrag(canvasRef, { x: 18, y: 42 });
  const condition = useDrag(canvasRef, { x: 235, y: 118 });
  const [selected, setSelected] = useState("condition");
  const [property, setProperty] = useState(0);
  const [value, setValue] = useState(0);
  const [extraRule, setExtraRule] = useState(false);
  const [canvasWidth, setCanvasWidth] = useState(500);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    const observer = new ResizeObserver(([entry]) => setCanvasWidth(entry.contentRect.width));
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  const pick = (id) => {
    setSelected(id);
    onSelect?.(id);
  };

  const startX = Math.min(trigger.position.x + 162, canvasWidth - 20);
  const startY = trigger.position.y + 35;
  const endX = condition.position.x;
  const endY = condition.position.y + 48;
  const bend = Math.max(42, Math.abs(endX - startX) * .48);
  const path = `M ${startX} ${startY} C ${startX + bend} ${startY}, ${endX - bend} ${endY}, ${endX} ${endY}`;

  return (
    <section className={`demo-flowchart ${className}`.trim()} aria-label={isZh ? "可编辑流程图" : "Editable flowchart"}>
      <div className="flowchart-canvas" ref={canvasRef}>
        <svg className="flowchart-links" aria-hidden viewBox={`0 0 ${canvasWidth} 330`} preserveAspectRatio="none">
          <path d={path} />
          <circle cx={endX} cy={endY} r="3" />
        </svg>

        <article
          className={`flow-node flow-trigger ${selected === "trigger" ? "is-selected" : ""}`}
          style={{ transform: `translate(${trigger.position.x}px, ${trigger.position.y}px)` }}
          {...trigger.dragProps}
          onClick={() => pick("trigger")}
        >
          <span className="flow-trigger-icon" aria-hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2 4.8 13.2h6.1L10 22l9.2-12.4h-6.3L13 2Z" /></svg>
          </span>
          <span><small>{isZh ? "触发器" : "Trigger"}</small><strong>{isZh ? "新订单已创建" : "New order created"}</strong></span>
          <GripVertical className="flow-grip" aria-hidden size={14} />
        </article>

        <article
          className={`flow-node flow-condition ${selected === "condition" ? "is-selected" : ""}`}
          style={{ transform: `translate(${condition.position.x}px, ${condition.position.y}px)` }}
          {...condition.dragProps}
          onClick={() => pick("condition")}
        >
          <header>
            <span className="flow-condition-icon" aria-hidden>◇</span>
            <span><small>{isZh ? "条件" : "Condition"}</small><strong>{isZh ? "如果 / 否则" : "If / Else"}</strong></span>
            <GripVertical className="flow-grip" aria-hidden size={14} />
          </header>

          <div className="flow-rule">
            <select aria-label={isZh ? "属性" : "Property"} value={property} onChange={(event) => setProperty(Number(event.target.value))}>
              {PROPERTY_OPTIONS[isZh ? "zh" : "en"].map((option, index) => <option value={index} key={option}>{option}</option>)}
            </select>
            <span className="flow-operator">{isZh ? "等于" : "is"}</span>
            <select aria-label={isZh ? "值" : "Value"} value={value} onChange={(event) => setValue(Number(event.target.value))}>
              {VALUE_OPTIONS[isZh ? "zh" : "en"].map((option, index) => <option value={index} key={option}>{option}</option>)}
            </select>
          </div>

          {extraRule ? (
            <div className="flow-rule flow-rule-extra">
              <select aria-label={isZh ? "第二个属性" : "Second property"} defaultValue="1">
                {PROPERTY_OPTIONS[isZh ? "zh" : "en"].map((option, index) => <option value={index} key={option}>{option}</option>)}
              </select>
              <span className="flow-operator">{isZh ? "等于" : "is"}</span>
              <select aria-label={isZh ? "第二个值" : "Second value"} defaultValue="1">
                {VALUE_OPTIONS[isZh ? "zh" : "en"].map((option, index) => <option value={index} key={option}>{option}</option>)}
              </select>
            </div>
          ) : null}

          <button type="button" className="flow-add-rule" onClick={(event) => { event.stopPropagation(); setExtraRule((visible) => !visible); }}>
            <Plus aria-hidden size={13} />{extraRule ? (isZh ? "移除条件" : "Remove condition") : (isZh ? "添加条件" : "Add condition")}<ChevronDown aria-hidden size={12} />
          </button>
        </article>

        <div className="flowchart-hint" aria-hidden>{isZh ? "拖动节点重新排列" : "Drag nodes to rearrange"}</div>
      </div>
    </section>
  );
}

export default Flowchart;
