import { MODEL_COMPARISON, FEATURE_IMPORTANCE } from "../../lib/data";
import Footer from "../../components/Footer";
import ModelCharts from "../../components/ModelCharts";

export default function ModelPage() {
  return (
    <main>
      <div className="container" style={{ padding: "40px 20px 60px" }}>
        <h1 className="page-title">Model Methodology</h1>
        <p className="page-subtitle">
          Two models trained and compared honestly — Random Forest as the production model, with a
          draw-weighted XGBoost variant to illustrate a real precision/recall tradeoff rather than
          just picking whichever number looked best.
        </p>

        <div className="card" style={{ padding: "24px", marginBottom: "24px" }}>
          <div className="eyebrow" style={{ marginBottom: "16px" }}>Model Comparison</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <th style={{ textAlign: "left", padding: "8px 4px", color: "var(--text-muted)", fontWeight: 500 }}>Model</th>
                <th style={{ textAlign: "right", padding: "8px 4px", color: "var(--text-muted)", fontWeight: 500 }}>Accuracy</th>
                <th style={{ textAlign: "right", padding: "8px 4px", color: "var(--text-muted)", fontWeight: 500 }}>Log Loss</th>
                <th style={{ textAlign: "right", padding: "8px 4px", color: "var(--text-muted)", fontWeight: 500 }}>Draw F1</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_COMPARISON.map((m, i) => (
                <tr key={m.model} style={{ borderBottom: i < MODEL_COMPARISON.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <td style={{ padding: "10px 4px", fontWeight: m.model === "Random Forest" ? 600 : 400, color: m.model === "Random Forest" ? "var(--accent-confirmed)" : "var(--text)" }}>
                    {m.model} {m.model === "Random Forest" && <span className="mono" style={{ fontSize: "11px" }}>(production)</span>}
                  </td>
                  <td className="mono" style={{ textAlign: "right", padding: "10px 4px" }}>{m.accuracy}%</td>
                  <td className="mono" style={{ textAlign: "right", padding: "10px 4px" }}>{m.logLoss.toFixed(2)}</td>
                  <td className="mono" style={{ textAlign: "right", padding: "10px 4px" }}>{m.drawF1.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ModelCharts modelComparison={MODEL_COMPARISON} featureImportance={FEATURE_IMPORTANCE} />

        <div className="prose">
          <h2 className="section-heading">What the features tell us</h2>
          <p>
            Rank differential (33%) and FIFA points differential (24%) dominate, with head-to-head
            history (18%) a distant third — recent form and venue matter far less than long-run team
            quality. Draw prediction is the hardest class across both models, consistent with published
            football analytics research: draws are a "neither team broke through" outcome that
            correlates weakly with pre-match statistics.
          </p>

          <h2 className="section-heading">The precision/recall tradeoff</h2>
          <p>
            Weighting the XGBoost model to catch more draws raised draw recall substantially (F1 from
            0.29 → 0.36), but at the cost of overall accuracy (55% → 51%) and calibration (log loss
            0.92 → 0.95) — the model became "trigger-happy," calling draws on matches that were
            actually decisive wins. Random Forest was kept as the production model for its better
            overall accuracy and calibration; the XGBoost comparison is included here specifically to
            show this tradeoff exists and was measured, not ignored.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
