import { useState, useEffect } from "react";

export default function Header({ connected, lastUpdated }) {
  const [timeAgo, setTimeAgo] = useState("—");

  useEffect(() => {
    function compute() {
      if (!lastUpdated) { setTimeAgo("—"); return; }
      const diff = Math.floor((Date.now() - new Date(lastUpdated).getTime()) / 1000);
      if (diff < 5)    setTimeAgo("just now");
      else if (diff < 60)   setTimeAgo(`${diff}s ago`);
      else if (diff < 3600) setTimeAgo(`${Math.floor(diff / 60)}m ago`);
      else setTimeAgo(new Date(lastUpdated).toLocaleTimeString());
    }
    compute();
    const id = setInterval(compute, 1000);
    return () => clearInterval(id);
  }, [lastUpdated]);

  return (
    <header style={{ background: "#0d1424", borderBottom: "1px solid #1f2937" }} className="px-4 py-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight">
            Aquarium Water Quality Monitor
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 font-medium tracking-wide">
            Live IoT Dashboard — ESP8266 + Firebase
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{
                backgroundColor: connected ? "#00ff88" : "#ff4444",
                animation: connected ? "connPulse 1.8s ease-in-out infinite" : "none",
              }}
            />
            <span className="text-xs font-bold" style={{ color: connected ? "#00ff88" : "#ff4444" }}>
              {connected ? "Live" : "Disconnected"}
            </span>
          </div>
          <span className="text-xs text-slate-500">Last updated: {timeAgo}</span>
        </div>
      </div>
    </header>
  );
}
