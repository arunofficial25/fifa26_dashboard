export default function ProbabilityBars({ rankings }) {
  if (!rankings || rankings.length === 0) return null;
  const max = rankings[0].Probability;

  return (
    <div className="card" style={{ padding: "24px" }}>
      <div className="eyebrow" style={{ marginBottom: "16px" }}>Champion Probability</div>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {rankings.map((r, i) => (
          <div key={r.Team}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
              <span style={{ fontSize: "14px", fontWeight: 500 }}>
                {i === 0 ? "🏆 " : ""}{r.Team}
              </span>
              <span className="mono" style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                {(r.Probability * 100).toFixed(1)}%
              </span>
            </div>
            <div style={{ height: "8px", background: "var(--surface-raised)", borderRadius: "4px", overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${(r.Probability / max) * 100}%`,
                  background: i === 0 ? "var(--accent-confirmed)" : "var(--text-muted)",
                  borderRadius: "4px",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
