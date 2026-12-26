import React from "react";
import { X, Calendar, Activity, MapPin, Building, Info } from "lucide-react";

export default function PatientModal({ paciente, isOpen, onClose }) {
  if (!isOpen || !paciente) return null;

  let bairro = "Não informado";
  if (paciente.endereco) {
    const partes = paciente.endereco.split(",");
    bairro =
      partes.length > 1
        ? partes[partes.length - 1].trim()
        : "Endereço incompleto";
    bairro = bairro.charAt(0).toUpperCase() + bairro.slice(1).toLowerCase();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
      {/* Container do Modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">
            Detalhes do Caso #{paciente.numero_notificacao || "S/N"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Corpo do Modal com dados do models.py */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[13px] text-slate-500">
                <Calendar className="size-3.5" /> Notificação
              </span>
              <p className="text-[15px] font-semibold text-slate-900">
                {paciente.data_notificacao || "N/I"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[13px] text-slate-500">
                <Activity className="size-3.5" /> 1º Sintoma
              </span>
              <p className="text-[15px] font-semibold text-slate-900">
                {paciente.data_pri_sintoma || "N/I"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[13px] text-slate-500">
                <Info className="size-3.5" /> Sexo
              </span>
              <p className="text-[15px] font-semibold text-slate-900">
                {paciente.cs_sexo || "N/I"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[13px] text-slate-500">
                <Activity className="size-3.5" /> Agravo
              </span>
              <p className="text-[15px] font-semibold text-slate-900">
                {paciente.id_agravo || "N/I"}
              </p>
            </div>
          </div>

          <hr className="border-slate-100" />

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[13px] text-slate-500">
                <Building className="size-3.5" /> Unidade de Saúde (UBS)
              </span>
              <p className="text-[15px] font-semibold text-slate-900">
                {paciente.id_unidade || "Não informada"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[13px] text-slate-500">
                <MapPin className="size-3.5" /> Bairro / Localização
              </span>
              <p className="text-[15px] font-semibold text-slate-900">{bairro}</p>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 h-10 bg-brand-800 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
