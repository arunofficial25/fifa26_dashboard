import { getPredictionHistory, LIVE_TRACK_RECORD_SUMMARY } from "../../lib/data";
import Footer from "../../components/Footer";

export const revalidate = 60;

export default async function HistoryPage() {
  const history = await getPredictionHistory();
  const { total, correct, incorrect, accuracy } = LIVE_TRACK_RECORD_SUMMARY;

  return (
    <main>
      <div className="container" style={{ padding: "40px 20px 60px" }}>
        <h1 className="page-title">Live Prediction Track Record</h1>
        <p className="page-subtitle">
          Every knockout prediction this model made during the actual 2026 tournament, checked against
          real results — start to finish, not a curated highlight reel.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
          {[
            { label: "Total Predictions", value: total },
            { label: "Correct", value: correct, color: "var(--accent-confirmed)" },
            { label: "Incorrect", value: incorrect, color: "#FF5C5C" },
            { label: "Final Accuracy", value: `${accuracy}%`, color: "var(--accent-live)" },
          ].map((stat) => (
            <div key={stat.label} className="card" style={{ padding: "18px", textAlign: "center" }}>
              <div className="mono" style={{ fontSize: "26px", color: stat.color || "var(--text)" }}>{stat.value}</div>
              <div className="eyebrow" style={{ marginTop: "6px" }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: "24px" }}>
          <div className="eyebrow" style={{ marginBottom: "18px" }}>Full Match-by-Match Record</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
            {history.map((h, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 4px",
                  borderBottom: i < history.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <span style={{ fontSize: "15px" }}>{h.match}</span>
                <span style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    predicted <strong style={{ color: "var(--text)" }}>{h.predicted}</strong>
                  </span>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    actual <strong style={{ color: "var(--text)" }}>{h.actual}</strong>
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: "12px",
                      padding: "3px 8px",
                      borderRadius: "4px",
                      color: h.result === "correct" ? "var(--accent-confirmed)" : "#FF5C5C",
                      border: `1px solid ${h.result === "correct" ? "var(--accent-confirmed)" : "#FF5C5C"}`,
                    }}
                  >
                    {h.result === "correct" ? "CORRECT" : "MISSED"}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="prose" style={{ marginTop: "28px" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
            Both misses were the model's own flagged weak spots: Switzerland/Colombia came down to
            penalties in a near-even matchup, and the third-place playoff — a low-stakes consolation
            game with heavily rotated lineups — is inherently the least predictable fixture in any
            tournament, since team ratings assume full-strength sides.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
