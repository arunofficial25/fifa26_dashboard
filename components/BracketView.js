function ScoreLine({ detail }) {
  if (!detail || detail.homeGoals === null || detail.homeGoals === undefined) return null;
  const penText = detail.penalties ? ` (${detail.penalties})` : "";
  return (
    <div className="mono" style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "6px" }}>
      {detail.home} {detail.homeGoals} – {detail.awayGoals} {detail.away}
      {penText}
    </div>
  );
}

function MatchCard({ title, teams, matchDetail }) {
  if (!teams || teams.length === 0) return null;
  const winner = teams[0];
  const isLocked = winner.Probability >= 0.999;

  return (
    <div
      className="card"
      style={{
        padding: "16px",
        minWidth: "220px",
        borderColor: isLocked ? "var(--accent-confirmed)" : "var(--border)",
        borderWidth: isLocked ? "1.5px" : "1px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <span className="eyebrow">{title}</span>
        {isLocked && (
          <span className="mono" style={{ fontSize: "10px", color: "var(--accent-confirmed)", border: "1px solid var(--accent-confirmed)", borderRadius: "4px", padding: "2px 6px" }}>
            CONFIRMED
          </span>
        )}
      </div>

      {isLocked ? (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
            <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--accent-confirmed)" }}>{winner.Team}</span>
            <span className="mono" style={{ fontSize: "12px", color: "var(--accent-confirmed)" }}>ADVANCES</span>
          </div>
          {matchDetail && (
            <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
              <span style={{ fontSize: "15px", color: "#FF5C5C", textDecoration: "line-through", textDecorationColor: "#FF5C5C88" }}>
                {matchDetail.home === winner.Team ? matchDetail.away : matchDetail.home}
              </span>
              <span className="mono" style={{ fontSize: "12px", color: "#FF5C5C" }}>ELIMINATED</span>
            </div>
          )}
          <ScoreLine detail={matchDetail} />
        </>
      ) : (
        teams.map((t) => (
          <div key={t.Team} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
            <span style={{ fontSize: "15px" }}>{t.Team}</span>
            <span className="mono" style={{ fontSize: "13px", color: "var(--accent-live)" }}>{(t.Probability * 100).toFixed(0)}%</span>
          </div>
        ))
      )}
    </div>
  );
}

function ThirdPlaceCard({ matchDetail }) {
  if (!matchDetail) return null;
  const isDecided = matchDetail.homeGoals !== null && matchDetail.homeGoals !== undefined;

  let winner = null, loser = null;
  if (isDecided) {
    winner = matchDetail.homeGoals > matchDetail.awayGoals ? matchDetail.home : matchDetail.away;
    loser = winner === matchDetail.home ? matchDetail.away : matchDetail.home;
  }

  return (
    <div
      className="card"
      style={{
        padding: "16px",
        minWidth: "220px",
        borderColor: isDecided ? "var(--accent-confirmed)" : "var(--border)",
        borderWidth: isDecided ? "1.5px" : "1px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <span className="eyebrow">Third-Place Playoff</span>
        {isDecided && (
          <span className="mono" style={{ fontSize: "10px", color: "var(--accent-confirmed)", border: "1px solid var(--accent-confirmed)", borderRadius: "4px", padding: "2px 6px" }}>
            CONFIRMED
          </span>
        )}
      </div>
      {isDecided ? (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
            <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--accent-confirmed)" }}>{winner}</span>
            <span className="mono" style={{ fontSize: "12px", color: "var(--accent-confirmed)" }}>3RD PLACE</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
            <span style={{ fontSize: "15px", color: "#FF5C5C", textDecoration: "line-through", textDecorationColor: "#FF5C5C88" }}>{loser}</span>
            <span className="mono" style={{ fontSize: "12px", color: "#FF5C5C" }}>4TH PLACE</span>
          </div>
          <ScoreLine detail={matchDetail} />
        </>
      ) : (
        <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>
          {matchDetail.home} vs {matchDetail.away}
          <div className="mono" style={{ fontSize: "12px", marginTop: "6px" }}>Awaiting result</div>
        </div>
      )}
    </div>
  );
}

export default function BracketView({ qf, sf, final, matchDetails }) {
  const stageColumn = (label, matches) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className="eyebrow" style={{ textAlign: "center", marginBottom: "4px" }}>{label}</div>
      {matches}
    </div>
  );

  const details = matchDetails || {};

  return (
    <div className="card" style={{ padding: "24px", overflowX: "auto" }}>
      <div className="eyebrow" style={{ marginBottom: "20px" }}>Tournament Bracket</div>
      <div style={{ display: "flex", gap: "28px", justifyContent: "space-between", minWidth: "700px" }}>
        {stageColumn(
          "Quarterfinals",
          <>
            <MatchCard title="QF1" teams={qf.QF1} matchDetail={details["QF1_Morocco_France"]} />
            <MatchCard title="QF2" teams={qf.QF2} matchDetail={details["QF2_Belgium_Spain"]} />
            <MatchCard title="QF3" teams={qf.QF3} matchDetail={details["QF3_Norway_England"]} />
            <MatchCard title="QF4" teams={qf.QF4} matchDetail={details["QF4_Argentina_Switzerland"]} />
          </>
        )}
        {stageColumn(
          "Semifinals",
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", justifyContent: "center", height: "100%" }}>
            <MatchCard title="SF1" teams={sf.SF1} matchDetail={details["SF1_France_Spain"]} />
            <MatchCard title="SF2" teams={sf.SF2} matchDetail={details["SF2_England_Argentina"]} />
          </div>
        )}
        {stageColumn(
          "Final",
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", justifyContent: "center", height: "100%" }}>
            <MatchCard title="Championship" teams={final} matchDetail={details["Final_Argentina_Spain"]} />
            <ThirdPlaceCard matchDetail={details["ThirdPlace_France_England"]} />
          </div>
        )}
      </div>
    </div>
  );
}
