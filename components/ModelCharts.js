"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = {
  live: "#FFC94A",
  confirmed: "#35D07F",
  muted: "#4A5568",
};

function ChartCard({ title, children, height = 280 }) {
  return (
    <div className="card" style={{ padding: "24px", marginBottom: "24px" }}>
      <div className="eyebrow" style={{ marginBottom: "16px" }}>{title}</div>
      <div style={{ width: "100%", height }}>{children}</div>
    </div>
  );
}

const tooltipStyle = {
  contentStyle: { background: "#1B2029", border: "1px solid #232838", borderRadius: "8px", fontFamily: "IBM Plex Mono, monospace", fontSize: "12px" },
  labelStyle: { color: "#F2F4F8" },
  itemStyle: { color: "#F2F4F8" },
};

export default function ModelCharts({ modelComparison, featureImportance }) {
  return (
    <>
      <ChartCard title="Accuracy by Model (%)">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={modelComparison} layout="vertical" margin={{ left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#232838" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: "#8A93A6", fontSize: 12 }} />
            <YAxis type="category" dataKey="model" width={160} tick={{ fill: "#8A93A6", fontSize: 12 }} />
            <Tooltip {...tooltipStyle} />
            <Bar dataKey="accuracy" radius={[0, 4, 4, 0]}>
              {modelComparison.map((entry, i) => (
                <Cell key={entry.model} fill={entry.model === "Random Forest" ? COLORS.confirmed : entry.model.includes("XGBoost") ? COLORS.live : COLORS.muted} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Feature Importance (Random Forest)" height={340}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={featureImportance} layout="vertical" margin={{ left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#232838" horizontal={false} />
            <XAxis type="number" domain={[0, 40]} tick={{ fill: "#8A93A6", fontSize: 12 }} unit="%" />
            <YAxis type="category" dataKey="feature" width={130} tick={{ fill: "#8A93A6", fontSize: 11 }} />
            <Tooltip {...tooltipStyle} formatter={(v) => `${v}%`} />
            <Bar dataKey="importance" fill={COLORS.live} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </>
  );
}
