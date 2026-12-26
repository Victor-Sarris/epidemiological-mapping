// components/charts/chartTheme.js
export const CHART_COLORS = {
  primary: "#1f769f",
  primaryDark: "#054060",
  accent: "#f59e0b",
  danger: "#e11d48",
  success: "#10b981",
  muted: "#94a3b8",
  grid: "#e5ecf0",
};

export const axisProps = {
  axisLine: false,
  tickLine: false,
  tick: { fill: "#526673", fontSize: 12 },
};

export const tooltipProps = {
  cursor: { fill: "rgba(31,118,159,0.06)" },
  contentStyle: {
    borderRadius: 12,
    border: "1px solid #d9e2e8",
    boxShadow: "0 12px 32px -8px rgba(15,23,42,0.15)",
    fontSize: 12,
    padding: "8px 12px",
  },
  labelStyle: { fontWeight: 700, color: "#0f172a", marginBottom: 4 },
  itemStyle: { color: "#475569" },
};
