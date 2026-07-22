"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#35D07F", "#FFC94A", "#4A5568"];

const tooltipStyle = {
  contentStyle: { background: "#1B2029", border: "1px solid #232838", borderRadius: "8px", fontFamily: "IBM Plex Mono, monospace", fontSize: "12px" },
  labelStyle: { color: "#F2F4F8" },
  itemStyle: { color: "#F2F4F8" },
};

export default function EDACharts({ outcomeDistribution }) {
  return (
    <div className="card" style={{ padding: "24px", marginBottom: "24px" }}>
      <div className="eyebrow" style={{ marginBottom: "16px" }}>
        Match Outcome Distribution (47,324 historical matches, 1996–2024)
      </div>
      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={outcomeDistribution}
              dataKey="pct"
              nameKey="outcome"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={(entry) => `${entry.outcome}: ${entry.pct}%`}
              labelLine={{ stroke: "#8A93A6" }}
            >
              {outcomeDistribution.map((entry, i) => (
                <Cell key={entry.outcome} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip {...tooltipStyle} formatter={(v) => `${v}%`} />
            <Legend wrapperStyle={{ fontSize: "12px", color: "#8A93A6" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
