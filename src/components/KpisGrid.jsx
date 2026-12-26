// KpisGrid.jsx
import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Line, LineChart, ResponsiveContainer } from "recharts";

const COLOR_MAP = {
  blue: {
    text: "text-blue-600",
    bg: "bg-blue-50",
    spark: "#1f769f",
  },
  emerald: {
    text: "text-emerald-600",
    bg: "bg-emerald-50",
    spark: "#10b981",
  },
  amber: {
    text: "text-amber-600",
    bg: "bg-amber-50",
    spark: "#f59e0b",
  },
  rose: {
    text: "text-rose-600",
    bg: "bg-rose-50",
    spark: "#e11d48",
  },
  green: {
    text: "text-green-600",
    bg: "bg-green-50",
    spark: "#22c55e",
  },
};

export default function KpisGrid({ kpis }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
      {kpis.map((kpi, idx) => {
        const colors = COLOR_MAP[kpi.color] || COLOR_MAP.blue;
        const trend = kpi.trend || "neutral";
        const trendValue = kpi.trendValue || "0%";
        const temSparkline =
          Array.isArray(kpi.sparkline) && kpi.sparkline.length > 1;

        return (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col"
          >
            <div className="flex justify-between items-start gap-3">
              <p className="text-sm font-medium text-slate-600 leading-snug">
                {kpi.title}
              </p>
              <div
                className={`size-8 flex items-center justify-center rounded-lg ${colors.bg} ${colors.text} shrink-0`}
              >
                <kpi.icon className="size-4" strokeWidth={2.2} />
              </div>
            </div>
            <h3
              className={`figure-number text-slate-900 mt-2 break-words ${
                String(kpi.value).length > 10 ? "text-xl" : "text-3xl"
              }`}
            >
              {kpi.value}
            </h3>

            {temSparkline && (
              <div className="h-8 -mx-2 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={kpi.sparkline}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke={colors.spark}
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="flex items-center justify-between mt-auto pt-2 gap-2">
              <p className="text-[13px] text-slate-500 truncate">
                {kpi.subtext}
              </p>

              {trend !== "neutral" && (
                <div
                  className={`flex items-center gap-0.5 text-xs font-semibold tabular-nums px-1.5 py-0.5 rounded-md shrink-0 ${
                    trend === "up"
                      ? "bg-rose-50 text-rose-600"
                      : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {trend === "up" ? (
                    <ArrowUpRight className="size-3" strokeWidth={2.5} />
                  ) : (
                    <ArrowDownRight className="size-3" strokeWidth={2.5} />
                  )}
                  {trendValue}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
