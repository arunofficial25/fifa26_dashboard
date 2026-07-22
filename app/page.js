import {
  getTournamentState,
  getBracketSimulation,
  getChampionRankings,
  getStageRows,
  getPredictionHistory,
  getMatchDetails,
} from "../lib/data";
import ChampionTicker from "../components/ChampionTicker";
import ProbabilityBars from "../components/ProbabilityBars";
import BracketView from "../components/BracketView";
import PredictionHistory from "../components/PredictionHistory";
import Footer from "../components/Footer";

export const revalidate = 60;

export default async function Home() {
  const [state, bracketRows, history, matchDetails] = await Promise.all([
    getTournamentState(),
    getBracketSimulation(),
    getPredictionHistory(),
    getMatchDetails(),
  ]);

  const champions = getChampionRankings(bracketRows);
  const qf = {
    QF1: getStageRows(bracketRows, "QF1"),
    QF2: getStageRows(bracketRows, "QF2"),
    QF3: getStageRows(bracketRows, "QF3"),
    QF4: getStageRows(bracketRows, "QF4"),
  };
  const sf = {
    SF1: getStageRows(bracketRows, "SF1"),
    SF2: getStageRows(bracketRows, "SF2"),
  };

  const hasData = bracketRows && bracketRows.length > 0;

  return (
    <main>
      <ChampionTicker topTeam={champions[0]} lastUpdated={state?.last_updated} />

      <div className="container" style={{ padding: "32px 20px 60px" }}>
        <h1 className="page-title">WC2026 Predictor</h1>
        <p className="page-subtitle">
          Random Forest model trained on 47,000+ international matches (1996–2024).{" "}
          <a href="/about" style={{ color: "var(--accent-live)", textDecoration: "underline" }}>
            How it works
          </a>{" "}
          ·{" "}
          <a href="https://github.com/arunofficial25/fifa26_prediction" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-live)", textDecoration: "underline" }}>
            View on GitHub
          </a>
        </p>

        {!hasData && (
          <div className="card" style={{ padding: "20px", color: "var(--text-muted)", marginBottom: "24px" }}>
            Couldn't load live data from GitHub yet — check that <span className="mono">outputs/bracket_simulation.csv</span> and{" "}
            <span className="mono">data/tournament_state.json</span> have been pushed to the repo.
          </div>
        )}

        {hasData && (
          <>
            <div style={{ marginBottom: "24px" }}>
              <BracketView qf={qf} sf={sf} final={champions} matchDetails={matchDetails} />
            </div>
            <div className="dashboard-grid">
              <ProbabilityBars rankings={champions} />
              <PredictionHistory history={history} />
            </div>
          </>
        )}
      </div>

      <Footer />
    </main>
  );
}
