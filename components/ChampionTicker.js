export default function ChampionTicker({ topTeam, lastUpdated }) {
  if (!topTeam) return null;

  return (
    <div
      style={{
        background: "linear-gradient(90deg, #151922 0%, #1B2029 100%)",
        borderBottom: "1px solid var(--border)",
        borderTop: "3px solid var(--accent-live)",
        padding: "18px 0",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "14px" }}>
          <span className="eyebrow">Champion</span>
          <span className="display" style={{ fontSize: "34px", color: "var(--accent-confirmed)", lineHeight: 1 }}>
            {topTeam.Team.toUpperCase()}
          </span>
          <span className="mono" style={{ fontSize: "20px", color: "var(--text-muted)" }}>
            {(topTeam.Probability * 100).toFixed(1)}%
          </span>
        </div>
        <span className="mono eyebrow" style={{ color: "var(--text-muted)" }}>
          Updated {lastUpdated || "—"}
        </span>
      </div>
    </div>
  );
}
