import React from "react";
import MapaSvg from "../assets/svg/mapa.svg?react";

export default function MapLoader() {
  return (
    <div
      className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-8 overflow-hidden bg-brand-950 px-4 text-center"
      role="status"
    >
      <MapaSvg
        className="loader-mapa h-[42vh] max-h-[380px] w-auto max-w-[280px]"
        aria-label="Carregando Mapa"
      />

      <div className="flex flex-col items-center">
        <h1 className="text-xl font-bold text-white md:text-2xl">
          Mapa Epidemiológico
        </h1>
        <p className="mt-1 text-sm text-brand-200">Sincronizando dados...</p>
        <div className="mt-5 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <span className="loader-barra block h-full w-1/3 rounded-full bg-brand-300" />
        </div>
      </div>

      <style>{`
        @keyframes loader-barra {
          from { transform: translateX(-110%); }
          to   { transform: translateX(320%); }
        }
        @keyframes loader-faixa {
          0%, 100% { opacity: 0.45; }
          40%      { opacity: 1; }
        }
        .loader-barra { animation: loader-barra 1.6s ease-in-out infinite; }
        .loader-mapa polygon { stroke: #052438 !important; stroke-width: 0.006 !important; }
        .loader-mapa .faixa1,
        .loader-mapa .faixa2,
        .loader-mapa .faixa3,
        .loader-mapa .faixa4 { animation: loader-faixa 2.4s ease-in-out infinite; }
        .loader-mapa .faixa1 polygon { fill: #a5cfe4 !important; }
        .loader-mapa .faixa2 { animation-delay: 0.2s; }
        .loader-mapa .faixa2 polygon { fill: #6fb0cf !important; }
        .loader-mapa .faixa3 { animation-delay: 0.4s; }
        .loader-mapa .faixa3 polygon { fill: #4596bb !important; }
        .loader-mapa .faixa4 { animation-delay: 0.6s; }
        .loader-mapa .faixa4 polygon { fill: #1f769f !important; }
        .loader-mapa #marcador path:first-child { fill: #ff8a5c !important; }
        .loader-mapa #marcador path:last-child { fill: #ffffff !important; }
      `}</style>
    </div>
  );
}
