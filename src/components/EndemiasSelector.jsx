import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, Check } from "lucide-react";

export default function EndemiaSelector({ options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fecha o dropdown se clicar fora dele
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full sm:w-64" ref={dropdownRef}>
      {/* Botão Principal do Dropdown */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between h-11 px-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/25 cursor-pointer"
      >
        <span className="text-sm font-semibold text-slate-900 truncate">
          {value?.nome || "Selecione uma Endemia"}
        </span>
        {isOpen ? (
          <ChevronUp className="size-4 text-slate-400" />
        ) : (
          <ChevronDown className="size-4 text-slate-400" />
        )}
      </button>

      {/* Lista Suspensa (Dropdown Menu) */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200 max-h-80 overflow-y-auto">
          <ul className="py-1">
            {options.map((option) => {
              const isActive = value?.id === option.id;

              return (
                <li key={option.id}>
                  <button
                    onClick={() => handleSelect(option)}
                    className={`
                      w-full flex items-center justify-between px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer
                      ${
                        isActive
                          ? "bg-brand-50 text-brand-800 font-semibold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }
                    `}
                  >
                    <span className="truncate">{option.nome}</span>
                    {isActive && (
                      <Check className="size-4 text-brand-800 shrink-0 ml-2" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
