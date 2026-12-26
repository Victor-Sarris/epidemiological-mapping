import React from "react";
import { Building2 } from "lucide-react";

export default function DistribuicaoUbs({
  distribuicaoUbs = [],
  endemiaNome = "dengue",
}) {
  const ubsOrdenadas = [...distribuicaoUbs].sort((a, b) => b.value - a.value);

  const total = ubsOrdenadas.reduce((acc, item) => acc + item.value, 0);

  const maxGlobal = ubsOrdenadas.length > 0 ? ubsOrdenadas[0].value : 1;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col w-full overflow-hidden">
      <div className="mb-5 flex items-start gap-3">
        <div className="pt-1 text-slate-400">
          <Building2 className="size-4" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Distribuição por UBS
          </h3>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Unidades com mais casos de {endemiaNome}
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {ubsOrdenadas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="size-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-3">
              <Building2
                className="size-6 text-slate-300"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <p className="text-sm font-semibold text-slate-600">
              Sem dados suficientes
            </p>
          </div>
        ) : (
          ubsOrdenadas.map((item, idx) => {
            const isTop = idx === 0;

            // 👇 3. Calculamos a porcentagem DENTRO do map
            const porcentagem =
              total > 0 ? Math.round((item.value / total) * 100) : 0;

            // 👇 4. Fallback seguro para o max (usa o do item ou o global)
            const maxValor = item.max || maxGlobal || 1;

            return (
              <div
                key={idx}
                className="py-1"
              >
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="font-medium text-slate-700 flex items-center gap-2 min-w-0">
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
                  <span className="font-bold text-slate-900 ml-2 tabular-nums">
                    {item.value}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    role="progressbar"
                    aria-valuenow={item.value}
                    aria-valuemin={0}
                    aria-valuemax={maxValor}
                    aria-label={`${item.name}: ${item.value} casos (${porcentagem}% do total)`}
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      isTop ? "bg-brand-700" : "bg-brand-400"
                    }`}
                    style={{
                      width: `${Math.max((item.value / maxValor) * 100, 4)}%`,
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
