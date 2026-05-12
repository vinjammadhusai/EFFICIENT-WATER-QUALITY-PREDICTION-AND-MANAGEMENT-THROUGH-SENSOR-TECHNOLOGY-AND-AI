import { useMemo } from "react";

export function getStatus(value, safeMin, safeMax, alertMin, alertMax) {
  if (value === null || value === undefined) return "safe";
  if (value >= safeMin && value <= safeMax)   return "safe";
  if (value >= alertMin && value <= alertMax) return "warning";
  return "danger";
}

const STATUS = {
  safe:    { color: "#00ff88", dot: "#00ff88", border: "#00ff88", bg: "rgba(0,255,136,0.04)"  },
  warning: { color: "#ffcc00", dot: "#ffcc00", border: "#ffcc00", bg: "rgba(255,204,0,0.04)"  },
  danger:  { color: "#ff4444", dot: "#ff4444", border: "#ff4444", bg: "rgba(255,68,68,0.06)"  },
};

function Skeleton() {
  return (
    <div style={{ background: "#111827", border: "1px solid #1f2937", borderBottomWidth: 3, borderRadius: 16 }} className="p-4 relative">
      <div className="w-2.5 h-2.5 rounded-full bg-slate-700 animate-pulse absolute top-4 right-4" />
      <div className="w-9 h-9 rounded-lg bg-slate-700 animate-pulse mb-3" />
      <div className="h-3 w-20 bg-slate-700 rounded animate-pulse mb-4" />
      <div className="h-12 w-28 bg-slate-700 rounded animate-pulse mb-2" />
      <div className="h-3 w-24 bg-slate-700 rounded animate-pulse" />
    </div>
  );
}

export default function SensorCard({ label, value, unit, safeMin, safeMax, alertMin, alertMax, icon, loading }) {
  const status = useMemo(
    () => getStatus(value, safeMin, safeMax, alertMin, alertMax),
    [value, safeMin, safeMax, alertMin, alertMax]
  );

  if (loading) return <Skeleton />;

  const s = STATUS[status];
  const dec = unit === "pH" ? 2 : unit === "°C" || unit === "NTU" ? 1 : 0;
  const display = value !== null && value !== undefined ? Number(value).toFixed(dec) : "—";

  return (
    <div
      style={{
        background: `linear-gradient(135deg, #111827 0%, ${s.bg} 100%)`,
        border: `1px solid ${s.border}`,
        borderBottomWidth: 3,
        borderRadius: 16,
        transition: "border-color 0.4s",
      }}
      className="p-4 relative"
    >
      <div
        className="w-2.5 h-2.5 rounded-full absolute top-4 right-4 transition-all duration-500"
        style={{ backgroundColor: s.dot, boxShadow: `0 0 6px 2px ${s.dot}55` }}
      />
      <span className="text-2xl mb-2 block">{icon}</span>
      <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <span
          className="font-extrabold transition-all duration-500 tabular-nums leading-none"
          style={{ fontSize: 48, color: s.color }}
        >
          {display}
        </span>
        <span className="text-sm text-slate-400 font-medium">{unit}</span>
      </div>
      <p className="text-xs text-slate-500 mt-3">Safe: {safeMin} – {safeMax} {unit}</p>
    </div>
  );
}
