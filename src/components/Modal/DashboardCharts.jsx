import React, { useMemo } from "react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import { useIsMobile } from "@/hooks/useIsMobile";

export function CurvaEpidemica({ pacientes }) {
  const isMobile = useIsMobile();

  const data = useMemo(() => {
    if (!pacientes?.length) return [];

    const map = new Map();
    const pad = (n) => String(n).padStart(2, "0");

    let minDate = new Date();
    let maxDate = new Date(0);

    pacientes.forEach((p) => {
      if (!p.data_notificacao) return;
      const d = new Date(`${p.data_notificacao}T12:00:00`);
      if (isNaN(d)) return;

      const year = d.getFullYear();
      const jan1 = new Date(year, 0, 1, 12);
      const firstSunday = new Date(year, 0, 1 + ((7 - jan1.getDay()) % 7), 12);

      const se = Math.max(
        1,
        Math.floor((d - firstSunday) / (86400000 * 7)) + 1,
      );

      const weekStart = new Date(
        firstSunday.getTime() + (se - 1) * 86400000 * 7,
      );

      if (weekStart < minDate) minDate = weekStart;
      if (weekStart > maxDate) maxDate = weekStart;

      const key = `${year}-${pad(se)}`;
      const cur = map.get(key) || { casos: 0 };
      cur.casos += 1;
      map.set(key, cur);
    });

    if (map.size === 0) return [];

    const sortedData = [];
    let current = new Date(minDate.getTime());
    const totalWeeks = Math.round((maxDate - minDate) / (86400000 * 7));

    for (let i = 0; i <= totalWeeks; i++) {
      const d = new Date(minDate.getTime() + i * 86400000 * 7);
      const year = d.getFullYear();

      const jan1 = new Date(year, 0, 1, 12);
      const firstSunday = new Date(year, 0, 1 + ((7 - jan1.getDay()) % 7), 12);

      let se = Math.floor((d - firstSunday) / (86400000 * 7)) + 1;

      if (se < 1) {
        const prevYear = year - 1;
        const prevJan1 = new Date(prevYear, 0, 1, 12);
        const prevFirstSunday = new Date(
          prevYear,
          0,
          1 + ((7 - prevJan1.getDay()) % 7),
          12,
        );
        se = Math.floor((d - prevFirstSunday) / (86400000 * 7)) + 1;
      }

      const key = `${year}-${pad(se)}`;
      const found = map.get(key);

      const dd = pad(d.getDate());
      const mm = pad(d.getMonth() + 1);
      const yy = String(d.getFullYear()).slice(-2);

      sortedData.push({
        year,
        se,
        casos: found ? found.casos : 0,
        xLabel: `${dd}/${mm}/${yy}`,
        xLabelShort: `${dd}/${mm}`,
      });
    }

    return sortedData;
  }, [pacientes]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col h-full overflow-hidden w-full">
      <div className="mb-4 md:mb-6 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900">Curva Epidêmica</h3>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Casos notificados por Semana Epidemiológica
          </p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: isMobile ? 8 : 16,
              left: isMobile ? -28 : -20,
              bottom: 5,
            }}
          >
            <defs>
              <linearGradient id="grad-epi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1f769f" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#1f769f" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} stroke="#e5ecf0" />
            <XAxis
              dataKey={isMobile ? "xLabelShort" : "xLabel"}
              tick={{ fontSize: isMobile ? 11 : 12, fill: "#526673" }}
              tickMargin={8}
              minTickGap={isMobile ? 20 : 24}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: isMobile ? 11 : 12, fill: "#526673" }}
              width={isMobile ? 30 : 40}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{ stroke: "#b8c6cf", strokeWidth: 1 }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg">
                    <p className="text-xs text-slate-500">
                      SE {String(d.se).padStart(2, "0")} / {d.year}
                    </p>
                    <p className="text-sm text-slate-600">
                      <span className="font-bold text-slate-900">{d.casos}</span>{" "}
                      {d.casos === 1 ? "caso" : "casos"}
                    </p>
                  </div>
                );
              }}
            />

            <Area
              type="monotone"
              dataKey="casos"
              name="Casos"
              stroke="#1f769f"
              strokeWidth={2}
              fill="url(#grad-epi)"
              dot={false}
              activeDot={{
                r: 5,
                strokeWidth: 2,
                fill: "#fff",
                stroke: "#1f769f",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function StatusDonut({ pacientes }) {
  // 1. Adicionamos o hook para detectar mobile
  const isMobile = useIsMobile();

  const data = useMemo(() => {
    let confirmado = 0,
      alarme = 0,
      descartado = 0,
      inconclusivo = 0,
      suspeito = 0;

    pacientes.forEach((p) => {
      // Pega o valor e remove espaços, garantindo que seja string
      const classFinal = String(p.classi_fin || "").trim();

      if (classFinal === "10") {
        confirmado++; // Dengue Confirmado / Clássico
      } else if (classFinal === "11") {
        alarme++; // Dengue com Sinais de Alarme
      } else if (classFinal === "5") {
        descartado++; // Descartado
      } else if (classFinal === "8") {
        inconclusivo++; // Inconclusivo / Outro agravo
      } else {
        suspeito++; // [Em branco] (Suspeito / Em investigação)
      }
    });

    return [
      { name: "Confirmado", value: confirmado, color: "#ef4444" }, // Vermelho
      { name: "Sinais de Alarme", value: alarme, color: "#9f1239" }, // Vermelho Escuro
      { name: "Suspeito/Investigação", value: suspeito, color: "#f59e0b" }, // Amarelo/Laranja
      { name: "Inconclusivo", value: inconclusivo, color: "#94a3b8" }, // Cinza
      { name: "Descartado", value: descartado, color: "#10b981" }, // Verde
    ].filter((item) => item.value > 0); // Remove os que estão zerados
  }, [pacientes]);

  const total = data.reduce((soma, item) => soma + item.value, 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col h-full w-full overflow-hidden">
      <div className="mb-3">
        <h3 className="text-base font-bold text-slate-900">Status dos Casos</h3>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Proporção da classificação final
        </p>
      </div>

      <div className="relative h-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={isMobile ? 56 : 60}
              outerRadius={isMobile ? 76 : 82}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              wrapperStyle={{ zIndex: 10 }}
              itemStyle={{ color: "#1a2d3a", fontWeight: 500 }}
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #d9e2e8",
                boxShadow: "0 6px 18px -6px rgb(5 36 56 / 0.18)",
                fontSize: 13,
                padding: "6px 12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="figure-number text-2xl text-slate-900">
            {total.toLocaleString("pt-BR")}
          </span>
          <span className="text-xs text-slate-500">
            {total === 1 ? "caso" : "casos"}
          </span>
        </div>
      </div>

      <ul className="mt-auto pt-4 space-y-1.5">
        {data.map((item) => (
          <li key={item.name} className="flex items-center gap-2 text-[13px]">
            <span
              className="size-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <span className="text-slate-600 truncate flex-1">{item.name}</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {item.value}
            </span>
            <span className="w-10 text-right text-slate-500 tabular-nums">
              {Math.round((item.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ========= PERFIL DEMOGRÁFICO (Gráfico de Barras) =========
export function PerfilDemografico({ pacientes }) {
  const isMobile = useIsMobile();
  const data = useMemo(() => {
    const grupos = {
      "0-9": { faixa: "0-9", M: 0, F: 0 },
      "10-19": { faixa: "10-19", M: 0, F: 0 },
      "20-29": { faixa: "20-29", M: 0, F: 0 },
      "30-39": { faixa: "30-39", M: 0, F: 0 },
      "40-49": { faixa: "40-49", M: 0, F: 0 },
      "50-59": { faixa: "50-59", M: 0, F: 0 },
      "60+": { faixa: "60+", M: 0, F: 0 },
    };

    // Função auxiliar para calcular a idade
    const calcularIdade = (dataNasc) => {
      if (!dataNasc) return null;
      const nascimento = new Date(dataNasc);
      const hoje = new Date();
      let idade = hoje.getFullYear() - nascimento.getFullYear();
      const m = hoje.getMonth() - nascimento.getMonth();
      if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
      }
      return idade;
    };

    pacientes.forEach((p) => {
      // O SINAN geralmente salva sexo como "M", "F" ou "I" (Ignorado).
      // Lemos o cs_sexo do seu model:
      const sexo = p.cs_sexo === "M" ? "M" : p.cs_sexo === "F" ? "F" : null;
      const idade = calcularIdade(p.data_nascimento);

      if (sexo && idade !== null) {
        if (idade <= 9) grupos["0-9"][sexo]++;
        else if (idade <= 19) grupos["10-19"][sexo]++;
        else if (idade <= 29) grupos["20-29"][sexo]++;
        else if (idade <= 39) grupos["30-39"][sexo]++;
        else if (idade <= 49) grupos["40-49"][sexo]++;
        else if (idade <= 59) grupos["50-59"][sexo]++;
        else grupos["60+"][sexo]++;
      }
    });

    return Object.values(grupos);
  }, [pacientes]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col h-full">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">Perfil Demográfico</h3>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Distribuição por faixa etária e sexo
        </p>
      </div>
      <div className="flex-1 min-h-62.5">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 0, left: -20, bottom: 5 }}
          >
            <CartesianGrid vertical={false} stroke="#e5ecf0" />
            <XAxis
              dataKey="faixa"
              interval={0}
              tick={{ fontSize: 11, fill: "#526673" }}
              tickMargin={8}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12, fill: "#526673" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "#eaf0f3" }}
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #d9e2e8",
                boxShadow: "0 6px 18px -6px rgb(5 36 56 / 0.18)",
                fontSize: 13,
              }}
            />
            <Legend
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ fontSize: 13, paddingTop: 10 }}
              formatter={(value) => (
                <span className="text-slate-600">{value}</span>
              )}
            />
            <Bar
              dataKey="M"
              name="Masculino"
              fill="#1b7fc4"
              radius={[4, 4, 0, 0]}
              barSize={isMobile ? 8 : 12}
            />
            <Bar
              dataKey="F"
              name="Feminino"
              fill="#e0703a"
              radius={[4, 4, 0, 0]}
              barSize={isMobile ? 8 : 12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
