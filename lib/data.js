const GITHUB_USER = process.env.NEXT_PUBLIC_GITHUB_USER || "arunofficial25";
const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO || "fifa26_prediction";
const BRANCH = process.env.NEXT_PUBLIC_GITHUB_BRANCH || "main";

const RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_REPO}/${BRANCH}`;
const FETCH_OPTS = { next: { revalidate: 60 } };

function parseCSV(text) {
  const lines = text.trim().split("\n");
  const headers = lines[0].split(",");
  return lines.slice(1).map((line) => {
    const values = line.split(",");
    const row = {};
    headers.forEach((h, i) => {
      row[h.trim()] = values[i] ? values[i].trim() : "";
    });
    return row;
  });
}

export async function getTournamentState() {
  try {
    const res = await fetch(`${RAW_BASE}/data/tournament_state.json`, FETCH_OPTS);
    if (!res.ok) throw new Error(`Failed to fetch tournament_state.json: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("getTournamentState error:", err);
    return null;
  }
}

export async function getBracketSimulation() {
  try {
    const res = await fetch(`${RAW_BASE}/outputs/bracket_simulation.csv`, FETCH_OPTS);
    if (!res.ok) throw new Error(`Failed to fetch bracket_simulation.csv: ${res.status}`);
    const text = await res.text();
    const rows = parseCSV(text);
    return rows.map((r) => ({
      Stage: r.Stage,
      Team: r.Team,
      Probability: parseFloat(r.Probability),
    }));
  } catch (err) {
    console.error("getBracketSimulation error:", err);
    return [];
  }
}

export function getChampionRankings(bracketRows) {
  return bracketRows
    .filter((r) => r.Stage === "Final")
    .sort((a, b) => b.Probability - a.Probability);
}

export function getStageRows(bracketRows, stage) {
  return bracketRows
    .filter((r) => r.Stage === stage)
    .sort((a, b) => b.Probability - a.Probability);
}

export async function getPredictionHistory() {
  try {
    const res = await fetch(`${RAW_BASE}/data/prediction_history.json`, FETCH_OPTS);
    if (!res.ok) throw new Error(`Failed to fetch prediction_history.json: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("getPredictionHistory error:", err);
    return [];
  }
}

export async function getMatchDetails() {
  try {
    const res = await fetch(`${RAW_BASE}/data/match_details.json`, FETCH_OPTS);
    if (!res.ok) throw new Error(`Failed to fetch match_details.json: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("getMatchDetails error:", err);
    return {};
  }
}

// --- Static analysis data for the Model and EDA pages ---
// These are the real, final results from the project (backtested + live-tracked),
// not live-fetched, since they represent fixed historical analysis rather than
// data that changes as the tournament progresses.

export const MODEL_COMPARISON = [
  { model: "Random Forest", accuracy: 55, logLoss: 0.92, drawF1: 0.29 },
  { model: "XGBoost (draw-weighted)", accuracy: 51, logLoss: 0.95, drawF1: 0.36 },
  { model: "Random baseline", accuracy: 33, logLoss: 1.10, drawF1: 0 },
];

export const FEATURE_IMPORTANCE = [
  { feature: "RankDiff", importance: 33.4 },
  { feature: "PointsDiff", importance: 23.6 },
  { feature: "H2H_HomeWinPct", importance: 17.5 },
  { feature: "HomeForm_GA", importance: 4.8 },
  { feature: "AwayForm_GA", importance: 4.5 },
  { feature: "AwayForm_Pts", importance: 3.5 },
  { feature: "HomeForm_Pts", importance: 3.3 },
  { feature: "AwayForm_GF", importance: 3.3 },
  { feature: "IsNeutralVenue", importance: 3.2 },
  { feature: "HomeForm_GF", importance: 2.9 },
];

export const OUTCOME_DISTRIBUTION = [
  { outcome: "Home Win", pct: 45 },
  { outcome: "Draw", pct: 25 },
  { outcome: "Away Win", pct: 30 },
];

export const LIVE_TRACK_RECORD_SUMMARY = {
  total: 12,
  correct: 10,
  incorrect: 2,
  accuracy: 83,
};
