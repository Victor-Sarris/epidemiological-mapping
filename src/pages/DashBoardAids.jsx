import React, { useMemo } from "react";
import {
  Users,
  Activity,
  MapPin,
  AlertTriangle,
  ShieldAlert,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#e11d48", "#f43f5e", "#fb7185", "#fda4af"];

const CORES_DISTRIBUICAO = [
  "bg-rose-500",
  "bg-pink-500",
  "bg-red-500",
  "bg-fuchsia-500",
  "bg-orange-500",
];

export default function DashBoardAids({ pacientes = [] }) {
  const totalCasos = pacientes.reduce(
    (sum, p) => sum + Number(p.nu_notific || 0),
    0,
  );
  const unidadesAtivas = pacientes.length;

  const unidadeMaisAfetada = useMemo(() => {
    if (!pacientes.length) return { nome: "Nenhuma", casos: 0 };
    const maior = [...pacientes].sort(
      (a, b) => Number(b.nu_notific || 0) - Number(a.nu_notific || 0),
    )[0];
    return {
      nome: maior.nm_ubs || "Desconhecida",
      casos: maior.nu_notific,
    };
  }, [pacientes]);

  const mediaPorUnidade =
    unidadesAtivas > 0 ? (totalCasos / unidadesAtivas).toFixed(1) : 0;

  // Dados para o gráfico de linha (Evolução Anual/Mensal)
  const dadosEvolucao = useMemo(() => {
    const contagem = {};
    pacientes.forEach((p) => {
      const ano = p.ano_notific || p.dt_notific?.split("-")[0] || "N/I";
      contagem[ano] = (contagem[ano] || 0) + Number(p.nu_notific || 0);
    });
    return Object.entries(contagem)
      .map(([ano, casos]) => ({ ano, casos }))
      .sort((a, b) => Number(a.ano) - Number(b.ano));
  }, [pacientes]);

  const distribuicaoUbs = useMemo(() => {
    const top5 = [...pacientes]
      .sort((a, b) => Number(b.nu_notific || 0) - Number(a.nu_notific || 0))
      .slice(0, 5);

    const maxCasosUbs = top5.length > 0 ? Number(top5[0].nu_notific || 0) : 1;

    return top5.map((unidade, index) => ({
      name: unidade.nm_ubs || "Não informada",
      value: Number(unidade.nu_notific || 0),
      max: maxCasosUbs,
      color: CORES_DISTRIBUICAO[index % CORES_DISTRIBUICAO.length],
    }));
  }, [pacientes]);

  const dadosCategorias = useMemo(() => {
    let ubs = 0;
    let especializadas = 0;
    pacientes.forEach((p) => {
      const nome = (p.nm_ubs || "").toUpperCase();
      const casos = Number(p.nu_notific || 0);
      if (
        nome.includes("UBS") ||
        nome.includes("POSTO") ||
        nome.includes("ESF")
      ) {
        ubs += casos;
      } else {
        especializadas += casos;
      }
    });
    return [
      { name: "Atenção Básica (UBS)", value: ubs },
      { name: "Atenção Especializada/Hospitalar", value: especializadas },
    ].filter((d) => d.value > 0);
  }, [pacientes]);

  const listaUnidades = [...pacientes].sort(
    (a, b) => Number(b.nu_notific || 0) - Number(a.nu_notific || 0),
  );

  return (
    <div className="space-y-4 md:space-y-5 animate-in fade-in duration-500">
      {/* Linha 1: KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <KpiCard
          title="Total de Casos"
          value={totalCasos}
          icon={Users}
          color="bg-rose-500"
          bgLight="bg-rose-50"
          subtitle="Notificações consolidadas"
        />
        <KpiCard
          title="Unidades com Casos"
          value={unidadesAtivas}
          icon={MapPin}
          color="bg-pink-500"
          bgLight="bg-pink-50"
          subtitle="Cobertura territorial"
        />
        <KpiCard
          title="Maior Foco (Unidade)"
          value={unidadeMaisAfetada.casos}
          icon={AlertTriangle}
          color="bg-red-500"
          bgLight="bg-red-50"
          subtitle={unidadeMaisAfetada.nome?.substring(0, 20)}
        />
        <KpiCard
          title="Média por Unidade"
          value={mediaPorUnidade}
          icon={Activity}
          color="bg-fuchsia-500"
          bgLight="bg-fuchsia-50"
          subtitle="Casos / UBS"
        />
      </div>

      {/* Linha 2: Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
        {/* Gráfico de Evolução Anual */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col">
          <div className="mb-2">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Activity className="size-5 text-rose-600" /> Evolução Anual de
              Notificações
            </h3>
            <p className="text-[13px] text-slate-500 mt-0.5">
              Histórico de casos de AIDS (Adulto)
            </p>
          </div>
          <div className="flex-1 min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={dadosEvolucao}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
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
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid #d9e2e8",
                    boxShadow: "0 6px 18px -6px rgb(5 36 56 / 0.18)",
                    fontSize: 13,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="casos"
                  stroke="#e11d48"
                  strokeWidth={2}
                  dot={{
                    r: 4,
                    fill: "#e11d48",
                    strokeWidth: 2,
                    stroke: "#fff",
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Nível de Atenção */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ShieldAlert className="size-5 text-rose-600" /> Nível de Atenção
          </h3>
          <div className="flex-1 min-h-[200px] sm:min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dadosCategorias}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={2}
                  stroke="none"
                  dataKey="value"
                >
                  {dadosCategorias.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} casos`, "Total"]}
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid #d9e2e8",
                    boxShadow: "0 6px 18px -6px rgb(5 36 56 / 0.18)",
                    fontSize: 13,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2 justify-center mt-2">
            {dadosCategorias.map((entry, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-[13px] text-slate-600"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  ></span>
                  <span className="truncate">{entry.name}</span>
                </div>
                <span className="font-bold text-slate-800">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Linha 3: Tabela */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 w-full overflow-hidden">
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Detalhamento por Unidade de Saúde
        </h3>
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-sm text-slate-600 min-w-[600px]">
            <thead className="text-xs text-slate-500 bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold rounded-tl-lg whitespace-nowrap">
                  Unidade de Saúde (NM UBS)
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Código CNES
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Nível de Atenção
                </th>
                <th className="px-4 py-3 font-semibold rounded-tr-lg whitespace-nowrap text-right">
                  Total de Casos
                </th>
              </tr>
            </thead>
            <tbody>
              {listaUnidades.map((unidade, idx) => {
                const isEspecializada = !(
                  unidade.nm_ubs?.includes("UBS") ||
                  unidade.nm_ubs?.includes("POSTO")
                );
                return (
                  <tr
                    key={idx}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-slate-800 flex items-center gap-2 whitespace-nowrap">
                      <div
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${isEspecializada ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}
                      >
                        {isEspecializada ? "H" : "U"}
                      </div>
                      {unidade.nm_ubs || "Não informada"}
                    </td>
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                      {unidade.id_unidade || "-"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-md text-xs font-medium inline-block ${isEspecializada ? "bg-amber-50 text-amber-600 border border-amber-200" : "bg-rose-50 text-rose-600 border border-rose-200"}`}
                      >
                        {isEspecializada
                          ? "Especializada/Hospital"
                          : "Atenção Básica"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <span className="font-bold text-slate-900 tabular-nums">
                        {unidade.nu_notific || 0}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {listaUnidades.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    Nenhum registro encontrado.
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
