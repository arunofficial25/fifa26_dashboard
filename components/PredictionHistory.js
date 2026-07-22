export default function PredictionHistory({ history, limit }) {
  if (!history || history.length === 0) return null;
  const rows = limit ? history.slice(0, limit) : history;

  const correct = history.filter((h) => h.result === "correct").length;
  const accuracy = ((correct / history.length) * 100).toFixed(1);

  return (
    <div className="card" style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "18px" }}>
        <span className="eyebrow">Live Prediction Track Record</span>
        <span className="mono" style={{ fontSize: "20px", color: "var(--accent-confirmed)" }}>{accuracy}%</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
        {rows.map((h, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 4px", borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none", fontSize: "14px" }}>
            <span style={{ color: "var(--text-muted)" }}>{h.match}</span>
            <span style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: "13px" }}>{h.predicted} → {h.actual}</span>
              <span style={{ color: h.result === "correct" ? "var(--accent-confirmed)" : "#FF5C5C" }}>
                {h.result === "correct" ? "✓" : "✕"}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
