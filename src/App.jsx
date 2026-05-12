import React, { useState, useEffect, useCallback, useMemo } from "react";
import { db, ref, onValue } from "./firebase";
import Header from "./components/Header";
import TrafficLight from "./components/TrafficLight";
import SensorCard, { getStatus } from "./components/SensorCard";
import RangeBar from "./components/RangeBar";
import SparklineChart from "./components/SparklineChart";
import AlertBanner from "./components/AlertBanner";

const MAX_HISTORY = 20;

const SENSOR_CONFIGS = [
  { id: "temperature", label: "Temperature", unit: "°C",  icon: "🌡️", safeMin: 24,  safeMax: 28,  alertMin: 22,  alertMax: 30  },
  { id: "ph",          label: "pH Level",    unit: "pH",  icon: "🧪", safeMin: 6.5, safeMax: 8.0, alertMin: 6.3, alertMax: 8.2 },
  { id: "tds",         label: "TDS",         unit: "ppm", icon: "💧", safeMin: 100, safeMax: 400, alertMin: 80,  alertMax: 500 },
  { id: "turbidity",   label: "Turbidity",   unit: "NTU", icon: "🌊", safeMin: 0,   safeMax: 5,   alertMin: 0,   alertMax: 8   },
];

function ErrorFallback({ error }) {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0f1e", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ color: "#f87171", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Something went wrong</p>
        <p style={{ color: "#94a3b8", fontSize: 14 }}>{error?.message ?? "Unknown error"}</p>
      </div>
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) return <ErrorFallback error={this.state.error} />;
    return this.props.children;
  }
}

function Dashboard() {
  const [sensorData,     setSensorData]     = useState({});
  const [alerts,         setAlerts]         = useState({});
  const [connected,      setConnected]      = useState(false);
  const [loading,        setLoading]        = useState(true);
  const [lastUpdated,    setLastUpdated]    = useState(null);
  const [historyData,    setHistoryData]    = useState({ temperature: [], ph: [], tds: [], turbidity: [] });
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [lastAlertKey,   setLastAlertKey]   = useState("");

  const appendHistory = useCallback((paramId, value) => {
    setHistoryData((prev) => {
      const arr = [...(prev[paramId] ?? []), value];
      return { ...prev, [paramId]: arr.slice(-MAX_HISTORY) };
    });
  }, []);

  useEffect(() => {
    const aquariumRef = ref(db, "aquarium");
    const unsubData = onValue(
      aquariumRef,
      (snapshot) => {
        setConnected(true);
        setLoading(false);
        const data = snapshot.val();
        console.log(`[Firebase] Update at ${new Date().toISOString()}`, data);
        if (!data) return;
        const sensors   = data.sensors ?? {};
        const newAlerts = data.alerts  ?? {};
        setSensorData(sensors);
        setAlerts(newAlerts);
        setLastUpdated(data.last_updated ?? null);
        SENSOR_CONFIGS.forEach(({ id }) => {
          const v = sensors[id];
          if (v !== undefined && v !== null) appendHistory(id, parseFloat(v));
        });
      },
      (error) => {
        console.error("[Firebase] Error:", error);
        setConnected(false);
      }
    );
    const unsubConn = onValue(ref(db, ".info/connected"), (snap) => setConnected(!!snap.val()));
    return () => { unsubData(); unsubConn(); };
  }, [appendHistory]);

  const alertCount = useMemo(() => Object.values(alerts).filter(Boolean).length, [alerts]);

  const statuses = useMemo(() => {
    const r = {};
    SENSOR_CONFIGS.forEach(({ id, safeMin, safeMax, alertMin, alertMax }) => {
      r[id] = getStatus(sensorData[id], safeMin, safeMax, alertMin, alertMax);
    });
    return r;
  }, [sensorData]);

  const alertKey = useMemo(
    () => Object.keys(alerts).filter(k => alerts[k]).sort().join(","),
    [alerts]
  );

  useEffect(() => {
    if (alertKey !== lastAlertKey) {
      setAlertDismissed(false);
      setLastAlertKey(alertKey);
    }
  }, [alertKey, lastAlertKey]);

  const handleDismiss = useCallback(() => setAlertDismissed(true), []);
  const visibleAlerts = useMemo(() => (alertDismissed ? {} : alerts), [alertDismissed, alerts]);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0f1e" }}>
      <Header connected={connected} lastUpdated={lastUpdated} />
      <AlertBanner alerts={visibleAlerts} onDismiss={handleDismiss} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex justify-center sm:justify-start flex-shrink-0 pt-2">
            <TrafficLight alertCount={alertCount} />
          </div>
          <div className="flex-1 min-w-0" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {SENSOR_CONFIGS.map((cfg) => (
                <SensorCard
                  key={cfg.id}
                  label={cfg.label}
                  value={sensorData[cfg.id] ?? null}
                  unit={cfg.unit}
                  icon={cfg.icon}
                  safeMin={cfg.safeMin}
                  safeMax={cfg.safeMax}
                  alertMin={cfg.alertMin}
                  alertMax={cfg.alertMax}
                  loading={loading}
                />
              ))}
            </div>
            <RangeBar sensors={loading ? {} : sensorData} />
          </div>
        </div>
        <SparklineChart historyData={historyData} statuses={statuses} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  );
}
