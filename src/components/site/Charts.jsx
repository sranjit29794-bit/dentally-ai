import { useState } from "react";
import { cn } from "@/lib/utils";

export function AreaTrend({ data, height = 210, color = "#274F39", suffix = "", labels = true }) {
  const [active, setActive] = useState(null);
  const width = 620;
  const padTop = 14;
  const innerH = height - (labels ? 26 : 8) - padTop;
  const max = Math.max(...data.map((d) => d.value)) * 1.12 || 1;
  const step = data.length > 1 ? width / (data.length - 1) : width;
  const points = data.map((d, i) => ({
    x: i * step,
    y: padTop + innerH - (d.value / max) * innerH,
    ...d,
  }));
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${width},${padTop + innerH} L0,${padTop + innerH} Z`;
  const gid = `grad-${color.replace("#", "")}`;

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }} role="img">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((t) => (
          <line
            key={t}
            x1="0"
            x2={width}
            y1={padTop + innerH * t}
            y2={padTop + innerH * t}
            stroke="#EDF2ED"
            strokeWidth="1"
          />
        ))}
        <path d={area} fill={`url(#${gid})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <g key={`${p.label}-${i}`}>
            <circle
              cx={p.x}
              cy={p.y}
              r={active === i ? 4.5 : 2.6}
              fill="#fff"
              stroke={color}
              strokeWidth="1.8"
            />
            <rect
              x={p.x - step / 2}
              y={0}
              width={step}
              height={height}
              fill="transparent"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            />
            {labels ? (
              <text
                x={p.x}
                y={height - 4}
                textAnchor={i === 0 ? "start" : i === points.length - 1 ? "end" : "middle"}
                fontSize="10"
                fill="#8B9A92"
              >
                {p.label}
              </text>
            ) : null}
          </g>
        ))}
        {active !== null ? (
          <line
            x1={points[active].x}
            x2={points[active].x}
            y1={padTop}
            y2={padTop + innerH}
            stroke="#C6DCCB"
            strokeDasharray="3 3"
          />
        ) : null}
      </svg>
      {active !== null ? (
        <div
          className="pointer-events-none absolute -translate-x-1/2 rounded-lg border border-evergreen-100 bg-white px-2.5 py-1.5 text-[11px] shadow-soft"
          style={{ left: `${(active / Math.max(data.length - 1, 1)) * 100}%`, top: 0 }}
        >
          <span className="font-medium text-evergreen-950">
            {points[active].value}
            {suffix}
          </span>
          <span className="ml-1.5 text-evergreen-500">{points[active].label}</span>
        </div>
      ) : null}
    </div>
  );
}

export function Bars({ data, height = 170, color = "#9CC0A7", activeColor = "#274F39", suffix = "" }) {
  const [active, setActive] = useState(null);
  const max = Math.max(...data.map((d) => d.value)) || 1;
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div
          key={`${d.label}-${i}`}
          className="group flex h-full flex-1 flex-col justify-end gap-2"
          onMouseEnter={() => setActive(i)}
          onMouseLeave={() => setActive(null)}
        >
          <span
            className={cn(
              "text-center text-[10px] font-medium transition",
              active === i ? "text-evergreen-900" : "text-transparent"
            )}
          >
            {d.value}
            {suffix}
          </span>
          <div
            className="w-full rounded-t-[6px] transition-all duration-300"
            style={{
              height: `${Math.max((d.value / max) * 100, 4)}%`,
              background: active === i ? activeColor : color,
            }}
          />
          <span className="text-center text-[10px] text-evergreen-500">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({ segments, size = 168, thickness = 18, centerLabel, centerValue }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#EDF2ED" strokeWidth={thickness} />
        {segments.map((s) => {
          const length = (s.value / total) * circumference;
          const dash = `${length} ${circumference - length}`;
          const el = (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={dash}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += length;
          return el;
        })}
      </svg>
      <div className="w-full space-y-2.5">
        {centerValue ? (
          <div className="mb-3">
            <p className="font-display text-[26px] font-medium leading-none text-evergreen-950">{centerValue}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-evergreen-500">{centerLabel}</p>
          </div>
        ) : null}
        {segments.map((s) => (
          <div key={s.label} className="flex items-center justify-between gap-3 text-[12px]">
            <span className="flex items-center gap-2 text-evergreen-700">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="font-medium text-evergreen-950">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}