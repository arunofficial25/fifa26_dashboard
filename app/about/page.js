import Footer from "../../components/Footer";

export default function About() {
  return (
    <main>
      <div className="container" style={{ padding: "40px 20px 60px" }}>
        <h1 className="page-title">🇪🇸 Champions: Spain</h1>
        <p className="page-subtitle">
          Spain beat Argentina 1–0 after extra time in the final at MetLife Stadium — Spain's second
          World Cup title, first since 2010. The model tracked Spain through the entire knockout stage
          and correctly called every one of their matches from Round of 16 to the Final.
        </p>

        <div className="prose">
          <h2 className="section-heading">Project Overview</h2>
          <p>
            WC2026 Predictor is a machine learning system that predicts FIFA World Cup 2026 match
            outcomes and simulates the entire tournament bracket to a champion probability — trained
            on 47,000+ international matches spanning 1996–2024, then updated live as the real 2026
            tournament unfolded.
          </p>

          <h2 className="section-heading">What it does</h2>
          <ul>
            <li>Predicts Win / Draw / Loss probabilities for any international matchup</li>
            <li>Simulates the full knockout bracket — quarterfinals through the final — carrying uncertainty through every round instead of collapsing to one path</li>
            <li>Self-updated as real 2026 results came in, via a live API with a config-file fallback</li>
            <li>Answered "who wins the World Cup?" before it happened — and got it right</li>
          </ul>

          <h2 className="section-heading">Why this isn't just "another ML project"</h2>
          <p>
            Football is one of the most upset-prone sports to model — low-scoring games have high
            variance, and even professional analytics shops (Opta, 538) top out around 55–65% match
            accuracy. This project treats that honestly rather than chasing a vanity number:
          </p>
          <ul>
            <li><strong>Calibration over accuracy.</strong> Evaluated with log loss, not just accuracy — a well-calibrated 55% beats an overconfident 70% that's secretly overfit.</li>
            <li><strong>Two models, compared transparently.</strong> Random Forest vs. draw-weighted XGBoost, with a documented precision/recall tradeoff rather than cherry-picking the best-looking number.</li>
            <li><strong>Zero data leakage.</strong> Every feature — form, head-to-head, rank — is computed strictly from matches before the one being predicted.</li>
            <li><strong>Uncertainty carried through the bracket</strong>, not collapsed at each round — a team's title odds reflect every possible path, not just the most likely one.</li>
            <li><strong>Live-tracked, not just backtested.</strong> The final 83% accuracy is real 2026 knockout results, start to finish, not a holdout set picked after the fact.</li>
          </ul>

          <h2 className="section-heading">Architecture</h2>
          <pre className="mono card" style={{ padding: "20px", fontSize: "13px", lineHeight: 1.6, overflowX: "auto" }}>
{`Raw historical data (results, FIFA rankings)
        │
        ▼
   MySQL database  ──►  Feature engineering (rank diff, form, H2H)
        │                        │
        │                        ▼
        │                Random Forest / XGBoost
        │                        │
        ▼                        ▼
tournament_state.json  ──►  Bracket simulator ──► Champion probabilities
        ▲
        │
football-data.org API (live results, config-file fallback)`}
          </pre>

          <h2 className="section-heading">Tech Stack</h2>
          <p className="mono" style={{ fontSize: "14px" }}>
            Python · MySQL · scikit-learn · XGBoost · pandas · SQLAlchemy · football-data.org API · Next.js
          </p>

          <h2 className="section-heading">Links</h2>
          <ul>
            <li><a href="https://github.com/arunofficial25/fifa26_prediction" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-live)", textDecoration: "underline" }}>Full ML pipeline on GitHub</a></li>
            <li><a href="https://github.com/arunofficial25/fifa26_dashboard" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-live)", textDecoration: "underline" }}>This dashboard's source code</a></li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}
