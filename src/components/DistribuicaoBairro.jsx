// DistribuicaoBairro.jsx
import React from "react";
import { MapPin } from "lucide-react";

export default function DistribuicaoBairro({ distribuicaoBairros = [] }) {
  const bairrosOrdenados = [...distribuicaoBairros].sort(
    (a, b) => b.value - a.value,
  );
  const total = bairrosOrdenados.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col w-full overflow-hidden">
      <div className="mb-5 flex items-start gap-3">
        <div className="pt-1 text-slate-400">
          <MapPin className="size-4" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Distribuição por Bairro
          </h3>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Bairros com mais casos na sua área
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {bairrosOrdenados.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="size-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-3">
              <MapPin className="size-6 text-slate-300" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-semibold text-slate-600">
              Sem dados suficientes
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Registre casos para visualizar a distribuição.
            </p>
          </div>
        ) : (
          bairrosOrdenados.map((item, idx) => {
            const porcentagem =
              total > 0 ? Math.round((item.value / total) * 100) : 0;
            const isTop = idx === 0;
            return (
              <div
                key={idx}
                className="py-1"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-slate-700 flex items-center gap-2 min-w-0 text-sm">
                    <span className="truncate">{item.name}</span>
                    {isTop && (
                      <span
                        className="text-[11px] font-semibold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded-md shrink-0"
                        aria-label="Maior Incidência"
                      >
                        TOP
                      </span>
                    )}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-slate-500 tabular-nums">
                      {porcentagem}%
                    </span>
                    <span className="font-bold text-slate-900 text-sm tabular-nums">
                      {item.value}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    role="progressbar"
                    aria-valuenow={item.value}
                    aria-valuemin={0}
                    aria-valuemax={item.max}
                    aria-label={`${item.name}: ${item.value} casos (${porcentagem}% do total)`}
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      isTop ? "bg-brand-700" : "bg-brand-400"
                    }`}
                    style={{
                      width: `${Math.max((item.value / item.max) * 100, 4)}%`,
                    }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
