import React from "react";
import { X, ReceiptText } from "lucide-react";

export default function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 text-slate-900">
          <div className="flex items-center gap-3">
            <ReceiptText className="size-5 text-brand-600" />
            <h2 className="text-lg font-bold">Termos de Uso</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 overflow-y-auto flex-1 text-[15px] leading-relaxed text-slate-700 space-y-4 custom-scrollbar">
          <p>
            Bem-vindo ao <span className="font-bold">SIGEP</span>. Ao aceitar e
            utilizar a nossa plataforma, concorda com os seguintes termos e
            condições:
          </p>

          <h3 className="font-bold text-slate-900 text-base pt-2">
            1. Aceitação dos Termos
          </h3>
          <p>
            O uso deste sistema está condicionado à aceitação e ao cumprimento
            destes Termos de Uso. Se não concorda com qualquer parte destes
            termos, não deve utilizar a plataforma.
          </p>

          <h3 className="font-bold text-slate-900 text-base pt-2">
            2. Uso Responsável
          </h3>
          <p>
            O acesso à área do profissional é estritamente pessoal e
            intransferível. O utilizador compromete-se a manter a
            confidencialidade das suas credenciais de acesso e a não partilhar
            dados sensíveis de pacientes ou do sistema com terceiros não
            autorizados.
          </p>

          <h3 className="font-bold text-slate-900 text-base pt-2">
            3. Propriedade Intelectual
          </h3>
          <p>
            Todo o conteúdo, design, código-fonte e logotipos presentes nesta
            plataforma são de propriedade exclusiva e protegidos pelas leis de
            direitos de autor.
          </p>

          <h3 className="font-bold text-slate-900 text-base pt-2">
            4. Limitação de Responsabilidade
          </h3>
          <p>
            As informações fornecidas pelo sistema têm caráter de apoio à
            decisão. A responsabilidade por diagnósticos e ações em saúde
            permanece inteiramente com os profissionais qualificados.
          </p>

          <h3 className="font-bold text-slate-900 text-base pt-2">
            5. Alterações aos Termos
          </h3>
          <p>
            Reservamo-nos o direito de modificar estes termos a qualquer
            momento. Alterações significativas serão comunicadas através da
            própria plataforma.
          </p>
        </div>

        {/* Rodapé */}
        <div className="px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-brand-800 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors cursor-pointer"
          >
            Compreendi e Aceito
          </button>
        </div>
      </div>
    </div>
  );
}
