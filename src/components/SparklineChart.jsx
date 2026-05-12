import { useMemo } from "react";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const STATUS_COLORS = { safe: "#00ff88", warning: "#ffcc00", danger: "#ff4444" };

function TooltipContent({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1f2937", color: "#f1f5f9", padding: "4px 8px", borderRadius: 6, fontSize: 11 }}>
      {payload[0].value}
    </div>
  );
}

function Sparkline({ icon, label, unit, data, color }) {
  const chartData = useMemo(() => data.map((v, i) => ({ i, v })), [data]);
  const last = chartData.length - 1;

  return (
    <div className="rounded-2xl p-4" style={{ background: "#111827", border: "1px solid #1f2937" }}>
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-slate-300">{icon} {label}</span>
        <span className="text-xs text-slate-500">{unit}</span>
      </div>
      <div style={{ height: 80 }}>
        {chartData.length < 2 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-600">Waiting for data…</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
              <Tooltip content={<TooltipContent />} />
              <Line
                type="monotone"
                dataKey="v"
                stroke={color}
                strokeWidth={2}
                dot={(props) => props.index !== last ? null : (
                  <circle key="dot" cx={props.cx} cy={props.cy} r={4} fill={color} stroke="#111827" strokeWidth={2} />
                )}
                activeDot={{ r: 4, fill: color }}
                isAnimationActive
                animationDuration={300}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

const PARAMS = [
  { id: "temperature", icon: "🌡️", label: "Temperature", unit: "°C"  },
  { id: "ph",          icon: "🧪", label: "pH Level",    unit: "pH"  },
  { id: "tds",         icon: "💧", label: "TDS",         unit: "ppm" },
  { id: "turbidity",   icon: "🌊", label: "Turbidity",   unit: "NTU" },
];

export default function SparklineChart({ historyData, statuses }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Live Trend Charts (last 20 readings)</h3>
      <div className="grid grid-cols-2 gap-4">
        {PARAMS.map((p) => (
          <Sparkline
            key={p.id}
            icon={p.icon}
            label={p.label}
            unit={p.unit}
            data={historyData?.[p.id] ?? []}
            color={STATUS_COLORS[statuses?.[p.id] ?? "safe"]}
          />
        ))}
      </div>
    </div>
  );
}
