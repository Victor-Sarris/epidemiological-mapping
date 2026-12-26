import React, { useMemo } from "react";
import {
  Users,
  Calendar,
  AlertTriangle,
  Activity,
  FlaskConical,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DashboardIntoxicacao({ pacientes = [] }) {
  const dadosEvolucao = useMemo(() => {
    const agrupado = pacientes.reduce((acc, p) => {
      const anoRaw = p.ano_notific || p["ANO NOTIFIC"] || p.ano || "N/I";
      const casosRaw =
        p.nu_notific || p["NU NOTIFIC"] || p.casos || p.total || 1;

      const ano = String(anoRaw);
      const casos = Number(casosRaw) || 0;

      if (!acc[ano]) {
        acc[ano] = 0;
      }
      acc[ano] += casos;
      return acc;
    }, {});

    return Object.entries(agrupado)
      .map(([ano, casos]) => ({ ano, casos }))
      .sort((a, b) => {
        if (a.ano === "N/I") return -1;
        if (b.ano === "N/I") return 1;
        return Number(a.ano) - Number(b.ano);
      });
  }, [pacientes]);

  const totalCasos = dadosEvolucao.reduce((sum, item) => sum + item.casos, 0);

  const anosValidos = dadosEvolucao.filter((item) => item.ano !== "N/I").length;
  const anosAtivos = anosValidos > 0 ? anosValidos : 1;

  const anoMaisAfetado = useMemo(() => {
    if (!dadosEvolucao.length) return { ano: "Nenhum", casos: 0 };
    return [...dadosEvolucao].sort((a, b) => b.casos - a.casos)[0];
  }, [dadosEvolucao]);

  const mediaPorAno =
    anosValidos > 0 ? (totalCasos / anosValidos).toFixed(1) : 0;

  const listaAnos = [...dadosEvolucao].sort(
    (a, b) => Number(b.ano) - Number(a.ano),
  );

  return (
    <div className="space-y-4 md:space-y-5 animate-in fade-in duration-500">
      {/* Linha 1: KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <KpiCard
          title="Total de Ocorrências"
          value={totalCasos}
          icon={Users}
          color="bg-purple-600"
          bgLight="bg-purple-50"
          subtitle="Notificações consolidadas"
        />
        <KpiCard
          title="Anos Registados"
          value={anosValidos}
          icon={Calendar}
          color="bg-indigo-500"
          bgLight="bg-indigo-50"
          subtitle="Período de cobertura"
        />
        <KpiCard
          title="Ano com Mais Casos"
          value={anoMaisAfetado.casos}
          icon={AlertTriangle}
          color="bg-rose-500"
          bgLight="bg-rose-50"
          subtitle={`Ano de ${anoMaisAfetado.ano}`}
        />
        <KpiCard
          title="Média por Ano"
          value={mediaPorAno}
          icon={Activity}
          color="bg-blue-500"
          bgLight="bg-blue-50"
          subtitle="Casos anuais"
        />
      </div>

      {/* Linha 2: Gráfico de Curva Anual */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 w-full h-80 flex flex-col">
        <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <FlaskConical className="size-5 text-purple-600" /> Evolução Anual de
          Intoxicações
        </h3>
        <div className="flex-1 w-full h-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={dadosEvolucao}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                {/* Criação de um gradiente para o preenchimento da curva */}
                <linearGradient id="colorCasos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#e5ecf0" />
              <XAxis
                dataKey="ano"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#526673", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#526673", fontSize: 12 }}
              />
              <Tooltip
                cursor={{
                  stroke: "#cbd5e1",
                  strokeWidth: 1,
                  strokeDasharray: "3 3",
                }}
                contentStyle={{
                  borderRadius: 10,
                    border: "1px solid #d9e2e8",
                    boxShadow: "0 6px 18px -6px rgb(5 36 56 / 0.18)",
                    fontSize: 13,
                }}
              />
              <Area
                type="monotone"
                dataKey="casos"
                stroke="#8b5cf6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorCasos)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Linha 3: Tabela Consolidada de Anos */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 w-full overflow-hidden">
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Detalhamento por Ano
        </h3>
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-sm text-slate-600 min-w-150">
            <thead className="text-xs text-slate-500 bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold rounded-tl-lg whitespace-nowrap">
                  Ano de Notificação
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Classificação
                </th>
                <th className="px-4 py-3 font-semibold rounded-tr-lg whitespace-nowrap text-right">
                  Total de Casos
                </th>
              </tr>
            </thead>
            <tbody>
              {listaAnos.map((anoItem, idx) => (
                <tr
                  key={idx}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-slate-800 flex items-center gap-2 whitespace-nowrap">
                    <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold bg-purple-100 text-purple-700">
                      A
                    </div>
                    Consolidado {anoItem.ano}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="px-2 py-1 rounded-md text-xs font-medium inline-block bg-slate-50 text-slate-600 border border-slate-200">
                      Registo Municipal Anual
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <span className="font-bold text-slate-900 tabular-nums">
                      {anoItem.casos}
                    </span>
                  </td>
                </tr>
              ))}
              {listaAnos.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    Nenhum registo encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon: Icon, color, bgLight, subtitle }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-600 leading-snug">
          {title}
        </p>
        <div
          className={`shrink-0 size-8 rounded-lg flex items-center justify-center ${bgLight}`}
        >
          <Icon className={`size-4 ${color.replace("bg-", "text-")}`} />
        </div>
      </div>
      <h4 className="figure-number text-3xl text-slate-900 mt-2 break-words">
        {value}
      </h4>
      {subtitle && (
        <p className="text-[13px] text-slate-500 mt-1 truncate">{subtitle}</p>
      )}
    </div>
  );
}
