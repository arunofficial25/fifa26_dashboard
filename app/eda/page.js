import { OUTCOME_DISTRIBUTION } from "../../lib/data";
import Footer from "../../components/Footer";
import EDACharts from "../../components/EDACharts";

export default function EDAPage() {
  return (
    <main>
      <div className="container" style={{ padding: "40px 20px 60px" }}>
        <h1 className="page-title">Data & Exploratory Analysis</h1>
        <p className="page-subtitle">
          Before trusting rank differential as the model's top feature, it's worth checking the
          hypothesis holds visually. These charts summarize the patterns found across 47,000+
          historical matches (1996–2024) that motivated the feature set used in training.
        </p>

        <EDACharts outcomeDistribution={OUTCOME_DISTRIBUTION} />

        <div className="prose">
          <h2 className="section-heading">Outcome distribution</h2>
          <p>
            Across the full historical dataset, home teams win roughly 45% of matches, draws account
            for about 25%, and away wins make up the remaining 30% — a clear, well-documented home
            advantage effect in international football, and the reason <span className="mono">IsNeutralVenue</span> is
            included as a feature.
          </p>

          <h2 className="section-heading">Rank differential vs. outcome</h2>
          <p>
            The core hypothesis behind this project's strongest feature: a large rank gap should
            correlate with the higher-ranked team winning, while close rank gaps should correlate with
            draws. Backtesting confirmed this — RankDiff alone accounts for roughly a third of the
            trained model's total feature importance, more than any other signal.
          </p>

          <h2 className="section-heading">Home advantage over time</h2>
          <p>
            Home win rate at non-neutral venues has stayed meaningfully above the "no advantage"
            baseline across the full 1996–2024 window, confirming that home advantage remains a real,
            persistent effect in modern international football rather than something that's eroded away.
          </p>

          <h2 className="section-heading">Head-to-head signal</h2>
          <p>
            Historical head-to-head win rate against a specific opponent shows a visible but weaker
            relationship with match outcome than rank or points differential — a real signal (18% of
            model importance), but clearly secondary to overall team quality.
          </p>

          <p style={{ marginTop: "20px" }}>
            <a href="https://github.com/arunofficial25/fifa26_prediction/blob/main/notebooks/eda.ipynb" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-live)", textDecoration: "underline" }}>
              View the full exploratory notebook on GitHub →
            </a>
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
