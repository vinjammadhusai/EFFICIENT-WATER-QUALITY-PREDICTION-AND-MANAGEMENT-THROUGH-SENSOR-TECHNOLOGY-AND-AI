const NAMES = { temperature: "Temperature", ph: "pH Level", tds: "TDS", turbidity: "Turbidity" };

export default function AlertBanner({ alerts, onDismiss }) {
  const active = Object.entries(alerts ?? {}).filter(([, v]) => !!v).map(([k]) => NAMES[k] ?? k);
  const hasAlert = active.length > 0;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transform: hasAlert ? "translateY(0)" : "translateY(-110%)",
        opacity: hasAlert ? 1 : 0,
        pointerEvents: hasAlert ? "auto" : "none",
        transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.5s",
      }}
    >
      <div
        style={{
          margin: "8px 16px 0",
          borderRadius: 12,
          border: "1px solid #b91c1c",
          background: "linear-gradient(135deg,#7f1d1d,#991b1b)",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        <p style={{ color: "#fff", fontWeight: 700, fontSize: 14, margin: 0, flex: 1 }}>
          ⚠️ ALERT — {active.join(", ")} out of safe range
        </p>
        <button
          onClick={onDismiss}
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "none",
            color: "#fff",
            width: 28,
            height: 28,
            borderRadius: "50%",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
