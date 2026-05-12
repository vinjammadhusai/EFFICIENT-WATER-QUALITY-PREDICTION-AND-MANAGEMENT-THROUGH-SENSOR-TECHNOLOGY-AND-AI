import { useMemo } from "react";

const COLORS = {
  safe:    { fill: "linear-gradient(90deg,#00c96a,#00ff88)", text: "#00ff88" },
  warning: { fill: "linear-gradient(90deg,#d4a800,#ffcc00)", text: "#ffcc00" },
  danger:  { fill: "linear-gradient(90deg,#cc2222,#ff4444)", text: "#ff4444" },
};

function barStatus(value, safeMin, safeMax, min, max) {
  if (value === null || value === undefined) return "safe";
  const buffer = (max - min) * 0.1;
  if (value >= safeMin && value <= safeMax) return "safe";
  if (value >= safeMin - buffer && value <= safeMax + buffer) return "warning";
  return "danger";
}

function Bar({ icon, label, value, unit, min, max, safeMin, safeMax, decimals }) {
  const pct = useMemo(() => {
    if (value === null || value === undefined) return 0;
    return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  }, [value, min, max]);

  const status = useMemo(() => barStatus(value, safeMin, safeMax, min, max), [value, safeMin, safeMax, min, max]);
  const c = COLORS[status];
  const display = value !== null && value !== undefined ? `${Number(value).toFixed(decimals)} ${unit}` : `— ${unit}`;
  const safeL = ((safeMin - min) / (max - min)) * 100;
  const safeW = ((safeMax - safeMin) / (max - min)) * 100;

  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-semibold text-slate-300">{icon} {label}</span>
        <span className="text-xs font-bold tabular-nums" style={{ color: c.text }}>{display}</span>
      </div>
      <div className="relative h-2.5 rounded-full overflow-hidden" style={{ background: "#1f2937" }}>
        <div className="absolute top-0 h-full rounded-full" style={{ left: `${safeL}%`, width: `${safeW}%`, background: "rgba(0,255,136,0.1)" }} />
        <div className="absolute left-0 top-0 h-full rounded-full" style={{ width: `${pct}%`, background: c.fill, transition: "width 0.7s cubic-bezier(0.4,0,0.2,1)" }} />
        {value !== null && value !== undefined && (
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
            style={{ left: `${pct}%`, backgroundColor: c.text, border: "2px solid #111827", transition: "left 0.7s cubic-bezier(0.4,0,0.2,1)" }}
          />
        )}
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-slate-600">{min}</span>
        <span className="text-xs text-slate-600">{max}</span>
      </div>
    </div>
  );
}

const BARS = [
  { id: "temperature", icon: "🌡️", label: "Temperature", unit: "°C",  min: 0,  max: 50,  safeMin: 24,  safeMax: 28,  decimals: 1 },
  { id: "ph",          icon: "🧪", label: "pH Level",    unit: "pH",  min: 0,  max: 14,  safeMin: 6.5, safeMax: 8.0, decimals: 2 },
  { id: "tds",         icon: "💧", label: "TDS",         unit: "ppm", min: 0,  max: 800, safeMin: 100, safeMax: 400, decimals: 0 },
  { id: "turbidity",   icon: "🌊", label: "Turbidity",   unit: "NTU", min: 0,  max: 20,  safeMin: 0,   safeMax: 5,   decimals: 1 },
];

export default function RangeBar({ sensors }) {
  return (
    <div className="rounded-2xl p-5" style={{ background: "#111827", border: "1px solid #1f2937" }}>
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-5">Parameter Range Bars</h3>
      {BARS.map((b) => (
        <Bar key={b.id} {...b} value={sensors?.[b.id] ?? null} />
      ))}
    </div>
  );
}
