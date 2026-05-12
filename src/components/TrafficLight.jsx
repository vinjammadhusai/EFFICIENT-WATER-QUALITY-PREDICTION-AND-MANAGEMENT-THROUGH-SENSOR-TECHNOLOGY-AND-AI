import { useMemo } from "react";

const LIGHTS = [
  { id: "red",    color: "#ff4444", animName: "glowRed"    },
  { id: "yellow", color: "#ffcc00", animName: "glowYellow" },
  { id: "green",  color: "#00ff88", animName: "glowGreen"  },
];

function getActiveLight(alertCount) {
  if (alertCount === 0) return "green";
  if (alertCount <= 2)  return "yellow";
  return "red";
}

function getStatusLabel(alertCount) {
  if (alertCount === 0) return { text: "ALL SAFE", color: "#00ff88" };
  if (alertCount <= 2)  return { text: "WARNING",  color: "#ffcc00" };
  return                        { text: "DANGER",   color: "#ff4444" };
}

export default function TrafficLight({ alertCount }) {
  const activeLight = useMemo(() => getActiveLight(alertCount), [alertCount]);
  const statusLabel = useMemo(() => getStatusLabel(alertCount), [alertCount]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        style={{
          width: 100,
          height: 280,
          background: "#1a1f2e",
          border: "2px solid #374151",
          borderRadius: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "18px 0",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {LIGHTS.map((light) => {
          const isActive = light.id === activeLight;
          return (
            <div
              key={light.id}
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                backgroundColor: isActive ? light.color : "rgba(255,255,255,0.04)",
                border: isActive ? `2px solid ${light.color}` : "2px solid rgba(100,116,139,0.25)",
                animation: isActive ? `${light.animName} 2s ease-in-out infinite` : "none",
                transition: "background-color 0.5s, border-color 0.5s",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 8, left: 8,
                  width: 16, height: 16,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="text-center">
        <p className="text-lg font-black tracking-widest uppercase" style={{ color: statusLabel.color }}>
          {statusLabel.text}
        </p>
        <p className="text-xs text-slate-500 mt-0.5">System Status</p>
      </div>
    </div>
  );
}
