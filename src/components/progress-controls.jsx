"use client";

import { useState } from "react";
import "./progress-controls.css";

const DEFAULT_VALUES = {
  opacity: 0.48,
  scale: 1.5,
  rotation: 45,
};

const CONTROLS = [
  {
    key: "opacity",
    label: "Opacity",
    labelZh: "不透明度",
    min: 0,
    max: 1,
    step: 0.01,
    format: (value) => value.toFixed(2),
  },
  {
    key: "scale",
    label: "Scale",
    labelZh: "缩放",
    min: 0.5,
    max: 2.5,
    step: 0.1,
    format: (value) => value.toFixed(1),
  },
  {
    key: "rotation",
    label: "Rotation",
    labelZh: "旋转",
    min: 0,
    max: 360,
    step: 1,
    format: (value) => String(Math.round(value)),
  },
];

const TICKS = Array.from({ length: 7 }, (_, index) => (index + 2) * 10);

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number(value)));
}

function normalize(values = {}) {
  return CONTROLS.reduce((result, control) => {
    const candidate = values[control.key] ?? DEFAULT_VALUES[control.key];
    result[control.key] = clamp(candidate, control.min, control.max);
    return result;
  }, {});
}

function valueFromRatio(control, ratio) {
  const rawValue = control.min + clamp(ratio, 0, 1) * (control.max - control.min);
  const steppedValue = control.min + Math.round((rawValue - control.min) / control.step) * control.step;
  const precision = String(control.step).split(".")[1]?.length ?? 0;
  return Number(clamp(steppedValue, control.min, control.max).toFixed(precision));
}

export function ProgressControls({
  locale = "en",
  values,
  defaultValues,
  onChange,
  className = "",
}) {
  const [internalValues, setInternalValues] = useState(() => normalize({ ...DEFAULT_VALUES, ...defaultValues }));
  const currentValues = normalize({ ...internalValues, ...values });
  const isZh = locale === "zh";

  const updateValue = (key, nextValue) => {
    const nextValues = normalize({ ...currentValues, [key]: nextValue });
    setInternalValues(nextValues);
    onChange?.(nextValues, key);
  };

  const updateFromPointer = (event, control) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    updateValue(control.key, valueFromRatio(control, (event.clientX - bounds.left) / bounds.width));
  };

  const handlePointerDown = (event, control) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateFromPointer(event, control);
  };

  const handlePointerMove = (event, control) => {
    if (!event.currentTarget.hasPointerCapture?.(event.pointerId)) return;
    updateFromPointer(event, control);
  };

  const handleKeyDown = (event, control, value) => {
    const directionKeys = ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp"];
    if (![...directionKeys, "Home", "End"].includes(event.key)) return;

    event.preventDefault();
    if (event.key === "Home") return updateValue(control.key, control.min);
    if (event.key === "End") return updateValue(control.key, control.max);

    const direction = event.key === "ArrowRight" || event.key === "ArrowUp" ? 1 : -1;
    updateValue(control.key, value + control.step * direction);
  };

  return (
    <section
      className={`demo-progress-controls ${className}`.trim()}
      aria-label={isZh ? "参数进度控制" : "Parameter progress controls"}
    >
      {CONTROLS.map((control) => {
        const value = currentValues[control.key];
        const percent = ((value - control.min) / (control.max - control.min)) * 100;
        const label = isZh ? control.labelZh : control.label;
        const displayValue = control.format(value);

        return (
          <div
            className="progress-control-row"
            key={control.key}
            style={{ "--progress-percent": `${percent}%` }}
          >
            <span className="progress-control-fill" aria-hidden="true" />
            <span className="progress-control-ticks" aria-hidden="true">
              {TICKS.map((position) => (
                <span
                  className="progress-control-tick"
                  key={position}
                  style={{ "--tick-position": `${position}%` }}
                />
              ))}
            </span>
            <span className="progress-control-label">{label}</span>
            <output className="progress-control-value" htmlFor={`progress-${control.key}`}>
              {displayValue}
            </output>
            <input
              id={`progress-${control.key}`}
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={value}
              aria-label={label}
              aria-valuetext={`${label}: ${displayValue}`}
              onClick={(event) => updateFromPointer(event, control)}
              onKeyDown={(event) => handleKeyDown(event, control, value)}
              onPointerDown={(event) => handlePointerDown(event, control)}
              onPointerMove={(event) => handlePointerMove(event, control)}
              onChange={(event) => updateValue(control.key, event.target.value)}
            />
          </div>
        );
      })}
    </section>
  );
}

export default ProgressControls;
