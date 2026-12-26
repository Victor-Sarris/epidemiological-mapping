// CasosRecentes.jsx
import React from "react";
import { ArrowRight, Clock, Inbox } from "lucide-react";

function tempoRelativo(dataStr) {
  if (!dataStr) return "";
  const d = new Date(dataStr);
  if (isNaN(d)) return "";
  const dias = Math.floor((Date.now() - d.getTime()) / 86400000);
  if (dias <= 0) return "hoje";
  if (dias === 1) return "ontem";
  if (dias < 7) return `há ${dias}d`;
  if (dias < 30) return `há ${Math.floor(dias / 7)}sem`;
  if (dias < 365) return `há ${Math.floor(dias / 30)}m`;
  return `há ${Math.floor(dias / 365)}a`;
}

const getBadgeStyle = (corClassificacao) => {
  if (corClassificacao.includes("rose"))
    return {
      badge: "bg-rose-50 text-rose-700 border-rose-200",
      label: "Alarme",
    };
  if (corClassificacao.includes("emerald"))
    return {
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      label: "Descartado",
    };
  if (corClassificacao.includes("slate"))
    return {
      badge: "bg-slate-50 text-slate-600 border-slate-200",
      label: "Inconclusivo",
    };
  return {
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    label: "Suspeito",
  };
};

export default function CasosRecentes({ casos = [], onSelectPaciente }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col w-full overflow-hidden">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Casos Recentes
          </h3>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Últimos registros inseridos
          </p>
        </div>
        <div className="pt-1">
          <Clock className="size-4 text-slate-400" aria-hidden="true" />
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto -mx-2">
        {casos.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-8 text-center">
            <div className="size-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-3">
              <Inbox
                className="size-6 text-slate-300"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <p className="text-sm font-semibold text-slate-600">
              Nenhum caso recente
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Novos registros aparecerão aqui.
            </p>
          </div>
        ) : (
          casos.map((caso, idx) => {
            const style = getBadgeStyle(caso.corClassificacao);
            const tempo = tempoRelativo(
              caso.dadosOriginais?.data_notificacao ||
                caso.dadosOriginais?.dt_notific,
            );
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectPaciente?.(caso.dadosOriginais)}
                aria-label={`Ver detalhes do caso de ${caso.name}. Classificação: ${style.label}. Doença: ${caso.condition}. Unidade: ${caso.ubs}. Registrado ${tempo}.`}
                className="group flex items-center justify-between px-2 py-2.5 rounded-lg hover:bg-slate-100 text-left transition-colors duration-150 cursor-pointer"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span
                    className={`size-2 rounded-full shrink-0 ${caso.corClassificacao}`}
                    aria-hidden="true"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {caso.name}
                      </p>
                      <span
                        className={`text-[11px] font-medium px-1.5 py-px rounded-md border ${style.badge} shrink-0`}
                      >
                        {style.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {caso.condition}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-slate-500 truncate">
                        {caso.ubs}
                      </p>
                      {tempo && (
                        <>
                          <span className="text-[11px] text-slate-300">•</span>
                          <span className="text-xs text-slate-500 shrink-0">
                            {tempo}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="size-4 text-slate-300 group-hover:text-brand-500 transition-colors duration-200 shrink-0 ml-2"
                  aria-hidden="true"
                />
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
