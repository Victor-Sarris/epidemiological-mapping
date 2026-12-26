import React, { useState, useRef, useEffect } from "react";
import {
  Bug,
  Activity,
  ShieldAlert,
  ChevronDown,
  MapPlus,
  HeartPulse,
  Hand,
  Droplets,
  HeartHandshake,
  Check,
  Bandage,
  Ribbon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EndemiasFilter({
  selected,
  onChange,
  className,
  isPrivateView = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const todasOpcoes = [
    {
      id: "gerais",
      name: "Território de UBS",
      shortName: "Território",
      icon: MapPlus,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
      hoverBg: "hover:bg-yellow-50",
      rota: "/profissional/mapa-epidemiologico",
    },
    {
      id: "dengue",
      name: "Dengue",
      shortName: "Dengue",
      icon: Bug,
      color: "text-rose-600",
      bg: "bg-rose-100",
      hoverBg: "hover:bg-rose-50",
      rota: "/profissional/mapa-epidemiologico/endemias/dengue",
    },
    {
      id: "sifilis",
      name: "Sífilis",
      shortName: "Sífilis",
      icon: Activity,
      color: "text-purple-600",
      bg: "bg-purple-100",
      hoverBg: "hover:bg-purple-50",
      rota: "/profissional/mapa-epidemiologico/endemias/sifi",
    },
    {
      id: "tuberculose",
      name: "Tuberculose",
      shortName: "Tuberculose",
      icon: ShieldAlert,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
      hoverBg: "hover:bg-emerald-50",
      rota: "/profissional/mapa-epidemiologico/endemias/tuberculose",
    },
    {
      id: "chagas",
      name: "Chagas",
      shortName: "Chagas",
      icon: HeartPulse,
      color: "text-orange-600",
      bg: "bg-orange-100",
      hoverBg: "hover:bg-orange-50",
      rota: "/profissional/mapa-epidemiologico/endemias/chagas",
    },
    {
      id: "hanseniase",
      name: "Hanseníase",
      shortName: "Hanseníase",
      icon: Hand,
      color: "text-fuchsia-600",
      bg: "bg-fuchsia-100",
      hoverBg: "hover:bg-fuchsia-50",
      rota: "/profissional/mapa-epidemiologico/endemias/hanseniase",
    },
    {
      id: "hepatite",
      name: "Hepatite",
      shortName: "Hepatite",
      icon: Droplets,
      color: "text-blue-600",
      bg: "bg-blue-100",
      hoverBg: "hover:bg-blue-50",
      rota: "/profissional/mapa-epidemiologico/endemias/hepatite",
    },
    {
      id: "violenciadom",
      name: "Violência Doméstica",
      shortName: "Violência",
      icon: HeartHandshake,
      color: "text-rose-700",
      bg: "bg-rose-100",
      hoverBg: "hover:bg-rose-50",
      rota: "/profissional/mapa-epidemiologico/endemias/violenciadom",
    },
    {
      id: "leish",
      name: "Leishmaniose",
      shortName: "Leish",
      icon: Bandage,
      color: "text-teal-600",
      bg: "bg-teal-100",
      hoverBg: "hover:bg-teal-50",
      rota: "/profissional/mapa-epidemiologico/endemias/leishmaniose",
    },
    {
      id: "aidsadulta",
      name: "Aids Adulta",
      shortName: "Aids",
      icon: Ribbon,
      color: "text-red-600",
      bg: "bg-red-100",
      hoverBg: "hover:bg-red-50",
      rota: "/profissional/mapa-epidemiologico/endemias/aids",
    },
  ];

  // ✅ CORREÇÃO: filtro usa o ID real (violenciadom)
  const endemias = isPrivateView
    ? todasOpcoes
    : todasOpcoes.filter((opt) => opt.id !== "violenciadom");

  const selectedItem =
    endemias.find((item) => item.id === selected) || endemias[0];

  // Fecha ao clicar fora + ESC
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelection = (item) => {
    if (onChange) {
      try {
        onChange(item.id);
      } catch (e) {
        console.error("Erro ao atualizar o estado:", e);
      }
    }
    setIsOpen(false);
    if (item.rota) {
      navigate(item.rota);
    }
  };

  const SelectedIcon = selectedItem.icon;

  return (
    <div
      ref={dropdownRef}
      className={`absolute top-4 left-4 z-30 ${className || ""}`}
    >
      {/* Botão Principal */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Selecionar agravo"
        className={`group flex items-center gap-2.5 h-11 bg-white pl-1.5 pr-3 rounded-xl shadow-lg border transition-colors duration-200 cursor-pointer ${
          isOpen
            ? "border-brand-500 ring-2 ring-brand-500/20"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <div
          className={`p-2 rounded-lg ${selectedItem.bg} ${selectedItem.color}`}
        >
          <SelectedIcon className="size-4" />
        </div>

        <div className="flex flex-col items-start min-w-0">
          <span className="text-sm font-semibold text-slate-900 whitespace-nowrap truncate max-w-[100px] sm:max-w-none">
            {selectedItem.name}
          </span>
        </div>

        <ChevronDown
          className={`size-4 text-slate-500 shrink-0 transition-transform duration-300 ml-1 ${
            isOpen ? "rotate-180 text-brand-500" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 origin-top-left w-72 sm:w-80">
          {/* Header */}
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Selecione o Agravo
              </h4>
              <p className="text-xs text-slate-500">
                {endemias.length} disponíveis
              </p>
            </div>
          </div>

          {/* Lista em grid 2 colunas */}
          <div className="p-2 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-1">
              {endemias.map((item) => {
                const Icon = item.icon;
                const isActive = selected === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelection(item)}
                    className={`relative flex items-center gap-2.5 p-2 rounded-xl transition-colors duration-200 cursor-pointer group ${
                      isActive
                        ? "bg-brand-50 ring-1 ring-brand-300"
                        : item.hoverBg
                    }`}
                  >
                    {/* Check no item ativo */}
                    {isActive && (
                      <Check
                        className="absolute right-2 top-1/2 -translate-y-1/2 size-4 text-brand-600"
                        strokeWidth={2.5}
                      />
                    )}

                    <div
                      className={`p-2 rounded-lg shrink-0 ${item.bg} ${item.color}`}
                    >
                      <Icon className="size-4" />
                    </div>

                    <span
                      className={`text-[13px] font-medium text-left leading-tight ${
                        isActive ? "text-brand-800 pr-5" : "text-slate-700"
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
