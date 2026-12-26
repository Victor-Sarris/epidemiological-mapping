import React, { useState, useEffect, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import SidebarPrivate from "@/components/private/SidebarPrivate.jsx";
import {
  ShieldCheck,
  CheckCircle2,
  Activity,
  Baby,
  Syringe,
  Smile,
  User,
  Menu,
  Info,
  Sparkles,
  TrendingUp,
  Zap,
  Target,
  AlertTriangle,
  Award,
} from "lucide-react";

/* ============================== HELPERS ============================== */

const normalizar = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^vacina\s+/i, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const contemTermo = (nomeNormalizado, termo) => {
  const palavrasTermo = normalizar(termo).split(/\s+/).filter(Boolean);
  if (palavrasTermo.length === 0) return false;
  const palavrasNome = new Set(nomeNormalizado.split(/\s+/).filter(Boolean));
  return palavrasTermo.every((p) => palavrasNome.has(p));
};

const EXCLUSAO_GLOBAL = [
  "adulto",
  "antitetano",
  "imunoglobulina",
  "raiva",
  "influenza",
  "covid",
];

const FAIXAS_ETARIAS = {
  "Ao Nascer": {
    include: ["bcg", "hepatite b"],
  },

  "Menores de 1 ano de idade": {
    include: [
      "febre amarela",
      "poliomielite",
      "pneumococica",
      "meningococica",
      "penta",
      "rotavirus",
    ],
    exclude: ["reforco"],
  },

  "1 ano de idade": {
    include: [
      "hepatite a",
      "dtp 1 reforco",
      "triplice viral 1 dose",
      "triplice viral 2 dose",
      "pneumococica 1 reforco",
      "poliomielite 1 reforco",
      "meningococica 1 reforco",
      "varicela",
    ],
    exclude: ["varicela 2 dose"],
  },

  "4 anos de idade": {
    include: [
      "dtp 2 reforco",
      "varicela 2 dose",
      "poliomielite 2 reforco",
      "febre amarela reforco",
    ],
  },
};

const TABS_ICONS = {
  "Ao Nascer": Baby,
  "Menores de 1 ano de idade": Syringe,
  "1 ano de idade": Smile,
  "4 anos de idade": User,
};

const isAdminUser = () => {
  try {
    const token =
      localStorage.getItem("access_token") ||
      localStorage.getItem("token") ||
      sessionStorage.getItem("access_token");
    if (!token) return false;

    const payload = JSON.parse(atob(token.split(".")[1]));

    return (
      payload.role === "ADMIN" ||
      payload.role === "admin" ||
      payload.is_superuser === true
    );
  } catch {
    return false;
  }
};

function matchFaixa(imunobiologico, regra) {
  const nome = normalizar(imunobiologico);

  if (EXCLUSAO_GLOBAL.some((ex) => contemTermo(nome, ex))) {
    return false;
  }

  if (regra.exclude?.some((ex) => contemTermo(nome, ex))) {
    return false;
  }

  return regra.include.some((inc) => contemTermo(nome, inc));
}

/* ============================== PROGRESS BAR ============================== */

function ProgressBarMS({ percentual, meta }) {
  const isMetaAtingida = percentual >= meta;
  let corBarra = "bg-[#1d4ed8]";

  if (!isMetaAtingida) {
    if (percentual <= 20) {
      corBarra = "bg-[#7f1d1d]";
    } else if (percentual <= 40) {
      corBarra = "bg-[#e11d48]";
    } else if (percentual <= 60) {
      corBarra = "bg-[#f59e0b]";
    } else if (percentual <= 80) {
      corBarra = "bg-[#eab308]";
    } else {
      corBarra = "bg-[#10b981]";
    }
  }

  return (
    <div className="w-full bg-slate-100 rounded-full h-2 mt-2 overflow-hidden">
      <div
        className={`${corBarra} h-full rounded-full transition-all duration-200`}
        style={{ width: `${Math.min(percentual, 100)}%` }}
      />
    </div>
  );
}

/* ============================== VACINA CARD ============================== */

function VacinaCard({ dados }) {
  const isMetaAtingida = dados.cobertura_percentual >= dados.meta_otima;
  const nomeExibicao = dados.imunobiologico
    .replace(/^vacina /i, "")
    .replace("adsorvida difteria, tétano e pertussis", "Penta (DTP/HepB/Hib)");

  const percentual = Number(dados.cobertura_percentual || 0);
  const meta = Number(dados.meta_otima || 95);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between min-h-40">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-slate-900 text-[15px] leading-snug capitalize">
            {nomeExibicao}
          </h3>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Meta ótima {dados.meta_otima}%
          </p>
        </div>

        {isMetaAtingida && (
          <span className="shrink-0 inline-flex items-center gap-1 rounded-md bg-[#1d4ed8]/10 px-2 py-1 text-xs font-semibold text-[#1d4ed8]">
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            Meta atingida
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="figure-number text-3xl text-slate-900">
          {percentual.toFixed(2).replace(".", ",")}%
        </p>
        <ProgressBarMS percentual={percentual} meta={meta} />
      </div>
    </div>
  );
}

/* ============================== KPI CARD ============================== */

function KpiCard({ icon: Icon, label, value, iconColor }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-slate-600">{label}</p>
        <Icon className={`size-[18px] shrink-0 ${iconColor}`} aria-hidden="true" />
      </div>
      <p className="figure-number text-3xl text-slate-900 mt-2">{value}</p>
    </div>
  );
}

/* ============================== MAIN ============================== */

export default function DashboardCoberturaVacinal({ isPrivateView = true }) {
  const [dadosVacinais, setDadosVacinais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const anoVigente = 2026;
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(isAdminUser());
  }, []);

  useEffect(() => {
    const fetchDados = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL;
        const token =
          localStorage.getItem("access_token") ||
          localStorage.getItem("token") ||
          sessionStorage.getItem("access_token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const response = await fetch(`${baseUrl}/api/coberturavacinal/`, {
          headers,
        });
        if (!response.ok) {
          throw new Error(`Erro ${response.status} ao buscar dados`);
        }
        const data = await response.json();
        console.log("[CoberturaVacinal] registros:", data.length);
        console.log("[CoberturaVacinal] anos:", [
          ...new Set(data.map((d) => d.ano)),
        ]);
        console.log(
          "[CoberturaVacinal] vacinas do ano:",
          data
            .filter((d) => Number(d.ano) === anoVigente)
            .map((d) => d.imunobiologico),
        );

        setDadosVacinais(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("[CoberturaVacinal] erro:", error);
        setErro(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDados();
  }, []);

  const dadosAno = useMemo(
    () => dadosVacinais.filter((d) => Number(d.ano) === anoVigente),
    [dadosVacinais],
  );

  const vacinasNaoAlocadas = useMemo(() => {
    const alocadas = new Set();
    Object.values(FAIXAS_ETARIAS).forEach((regra) => {
      dadosAno.forEach((d) => {
        if (matchFaixa(d.imunobiologico, regra)) {
          alocadas.add(d.imunobiologico);
        }
      });
    });
    return dadosAno
      .filter((d) => !alocadas.has(d.imunobiologico))
      .map((d) => d.imunobiologico);
  }, [dadosAno]);

  /* KPIs agregados */
  const stats = useMemo(() => {
    let atingidas = 0;
    let emProgresso = 0;
    let criticas = 0;
    dadosAno.forEach((d) => {
      const p = Number(d.cobertura_percentual || 0);
      const m = Number(d.meta_otima || 95);
      if (p >= m) atingidas++;
      else if (p <= 40) criticas++;
      else emProgresso++;
    });
    return {
      total: dadosAno.length,
      atingidas,
      emProgresso,
      criticas,
    };
  }, [dadosAno]);

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-800">
      <Helmet>
        <title>Cobertura Vacinal</title>
      </Helmet>
      <SidebarPrivate
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="relative flex-1 flex flex-col h-full w-full overflow-y-auto overflow-x-hidden ml-0 md:ml-[var(--sidebar-width,16rem)] transition-all duration-300">

        {/* ==================== HEADER ==================== */}
        <header className="px-4 md:px-8 h-16 shrink-0 flex items-center justify-between sticky top-0 z-30 bg-white border-b border-slate-200">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Abrir menu"
              className="md:hidden -ml-1 p-2 text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              <Menu className="size-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-brand-600">
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <h2 className="text-base md:text-lg font-bold leading-tight text-slate-900">
                  Cobertura Vacinal
                </h2>
                <p className="text-xs text-slate-500">
                  Período de 2026
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* ==================== CONTENT ==================== */}
        <div className="relative p-4 md:p-8 w-full max-w-350 mx-auto space-y-6 pb-36 md:pb-28">
          {loading ? (
            <div className="flex flex-col justify-center items-center h-64 gap-4">
              <Activity className="size-7 text-brand-600 animate-spin" />
              <p className="text-sm text-slate-500">
                Carregando dados vacinais...
              </p>
            </div>
          ) : (
            <>
              {erro && (
                <div className="relative overflow-hidden bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
                  <AlertTriangle className="size-5 shrink-0 mt-0.5" />
                  <p className="text-sm">
                    <strong>Falha ao carregar:</strong> {erro}
                  </p>
                </div>
              )}

              {/* Nota informativa */}
              <div className="bg-brand-50 border border-brand-100 text-brand-900 rounded-2xl p-4 flex items-start gap-3">
                <Info className="mt-0.5 size-[18px] shrink-0 text-brand-600" />
                <p className="text-sm leading-relaxed">
                  <strong className="font-bold">Nota sobre os dados:</strong> As
                  informações são importadas diretamente do site oficial
                  (SINAN/DataSUS). Por isso, pode haver um pequeno atraso entre
                  a notificação e a atualização nesta plataforma.
                </p>
              </div>

              {dadosAno.length === 0 && !erro && (
                <div className="relative overflow-hidden bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl p-4 text-sm shadow-sm">
                  <strong>Nenhum registro para {anoVigente}.</strong> Anos
                  disponíveis:{" "}
                  {[...new Set(dadosVacinais.map((d) => d.ano))]
                    .sort()
                    .join(", ") || "nenhum"}
                </div>
              )}

              {/* ==================== KPIs ==================== */}
              {dadosAno.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  <KpiCard
                    icon={Target}
                    label="Total"
                    value={stats.total}
                    iconColor="text-brand-800"
                  />
                  <KpiCard
                    icon={Award}
                    label="Meta Atingida"
                    value={stats.atingidas}
                    iconColor="text-emerald-600"
                  />
                  <KpiCard
                    icon={TrendingUp}
                    label="Em Progresso"
                    value={stats.emProgresso}
                    iconColor="text-amber-600"
                  />
                  <KpiCard
                    icon={AlertTriangle}
                    label="Críticas"
                    value={stats.criticas}
                    iconColor="text-rose-600"
                  />
                </div>
              )}

              {/* ==================== MENU DE ATALHOS ==================== */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                {Object.keys(FAIXAS_ETARIAS).map((faixa) => {
                  const Icon = TABS_ICONS[faixa];
                  return (
                    <button
                      key={faixa}
                      onClick={() =>
                        document
                          .getElementById(faixa)
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="h-12 bg-white border border-slate-200 hover:border-brand-400 hover:bg-brand-50 rounded-xl px-4 flex items-center justify-center md:justify-start gap-2.5 transition-colors cursor-pointer"
                    >
                      <Icon
                        className="size-[18px] shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium leading-tight text-slate-700 text-left">
                        {faixa}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* ==================== SEÇÕES ==================== */}
              {Object.entries(FAIXAS_ETARIAS).map(([faixa, regra]) => {
                const vacinasEncontradas = dadosAno.filter((d) =>
                  matchFaixa(d.imunobiologico, regra),
                );
                const Icon = TABS_ICONS[faixa];

                return (
                  <section key={faixa} id={faixa} className="pt-4 scroll-mt-24">
                    {/* Section header */}
                    <div className="flex items-center gap-2.5 mb-4">
                      <Icon
                        className="size-5 text-brand-600"
                        aria-hidden="true"
                      />
                      <h2 className="text-lg font-bold text-slate-900">
                        {faixa}
                      </h2>
                      <span className="text-sm text-slate-500 tabular-nums">
                        {vacinasEncontradas.length}
                      </span>
                    </div>

                    {vacinasEncontradas.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {vacinasEncontradas.map((vacina) => (
                          <VacinaCard key={vacina.id} dados={vacina} />
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2.5 py-10 bg-white rounded-2xl border border-dashed border-slate-300 text-slate-500">
                        <Icon className="size-5" aria-hidden="true" />
                        <span className="text-sm">
                          Aguardando dados para esta faixa etária...
                        </span>
                      </div>
                    )}
                  </section>
                );
              })}

              {/* Dev hint */}
              {vacinasNaoAlocadas.length > 0 && (
                <div className="relative overflow-hidden bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-500">
                  <strong className="text-slate-700">
                    {vacinasNaoAlocadas.length} imunobiológico(s) não alocado(s)
                    em nenhuma faixa:
                  </strong>{" "}
                  <span className="font-mono text-[11px]">
                    {vacinasNaoAlocadas.join(" · ")}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* ==================== LEGENDA FLUTUANTE ==================== */}
        {!loading && (
          <div className="fixed bottom-4 left-1/2 md:left-[calc(50%+var(--sidebar-width,16rem)/2)] -translate-x-1/2 bg-white border border-slate-200 rounded-2xl px-4 sm:px-6 py-2.5 shadow-lg flex flex-wrap gap-x-4 gap-y-1.5 sm:gap-x-6 items-center justify-center text-xs text-slate-700 z-30 w-[92%] md:w-max">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-2 rounded-full bg-[#7f1d1d]" />{" "}
              0-20%
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-2 rounded-full bg-[#e11d48]" />{" "}
              21-40%
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-2 rounded-full bg-[#f59e0b]" />{" "}
              41-60%
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-2 rounded-full bg-[#eab308]" />{" "}
              61-80%
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-2 rounded-full bg-[#10b981]" />{" "}
              Avanço significativo ({">"}80%)
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-2 rounded-full bg-[#1d4ed8]" />{" "}
              Meta ótima
            </div>
          </div>
        )}
      </main>

      {/* ==================== KEYFRAMES ==================== */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes gradient-x {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
            @keyframes glow-pulse {
              0%, 100% { opacity: 0.4; transform: scale(0.9); }
              50% { opacity: 0.9; transform: scale(1.1); }
            }
            @keyframes float-slow {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(16px, -20px) scale(1.05); }
            }
            @keyframes badge-pop {
              0% { transform: scale(0) rotate(-45deg); opacity: 0; }
              60% { transform: scale(1.15) rotate(5deg); opacity: 1; }
              100% { transform: scale(1) rotate(0deg); opacity: 1; }
            }
            @keyframes kpi-in {
              0% { opacity: 0; transform: translateY(12px) scale(0.96); }
              100% { opacity: 1; transform: translateY(0) scale(1); }
            }

            . { animation: gradient-x 8s ease infinite; }
            . { animation: glow-pulse 3.5s ease-in-out infinite; }
            . { animation: float-slow 10s ease-in-out infinite; }
            . { animation: badge-pop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
            . { animation: kpi-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
          `,
        }}
      />
    </div>
  );
}
