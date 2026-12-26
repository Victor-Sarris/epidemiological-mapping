import React from "react";
import {
  X,
  Code,
  Cpu,
  Bot,
  Printer,
  GraduationCap,
  MapPin,
  ExternalLink,
} from "lucide-react";

export default function AboutDeveloper({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-dev-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 text-slate-900">
          <h2
            id="about-dev-title"
            className="text-lg font-bold"
          >
            Sobre o Desenvolvedor
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="cursor-pointer -mr-2 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="p-6 space-y-7">
          {/* Card de Perfil */}
          <div>
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-6">
              {/* Avatar */}
              <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 sm:size-28">
                <img
                  src="https://portifoliopro-victorsarris.netlify.app/img/eu.png"
                  alt="Foto de Victor Sarrís"
                  className="h-full w-full object-cover text-slate-400"
                />
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  Victor Sarrís Silva Santos
                </h3>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-600 sm:justify-start">
                  <span className="flex items-center gap-1.5">
                    <GraduationCap
                      size={14}
                      className="shrink-0 text-brand-600"
                    />
                    <span className="text-left">
                      Tec. em Análise e Desenv. de Sistemas
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="shrink-0 text-brand-600" />
                    IFPI Campus Floriano
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    Desenvolvedor de software apaixonado por tecnologia,
                    inovação e resolução de problemas. Com sólida base acadêmica
                    e prática, focado na criação de sistemas que impactam
                    positivamente a sociedade e a área da saúde.
                  </p>
                  <a
                    href="https://portifoliopro-victorsarris.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-800 sm:text-base"
                  >
                    Visitar portfólio
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Stack & Interesses */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 border-t border-slate-200 pt-6 text-lg font-bold text-slate-900">
              <Bot className="size-5 text-brand-600" />
              Stack & Interesses
            </h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700 md:mb-4 md:text-base">
                  <Code size={16} className="text-brand-600" />
                  Desenvolvimento de Software
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "Django Rest Framework",
                    "Ionic",
                    "ReactJS",
                    "TypeScript",
                    "NodeJs",
                    "SBC",
                    "Linux",
                    "Visão Computacional",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-brand-50 px-2.5 py-1 text-[13px] font-medium text-brand-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700 md:mb-4 md:text-base">
                  <Cpu size={16} className="text-brand-600" />
                  Tecnologias Emergentes
                </h4>
                <div className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-sm text-slate-700">
                    <Bot size={14} className="shrink-0 text-brand-600" />
                    Integração e Serviços de Inteligência Artificial
                  </span>
                  <span className="flex items-center gap-2 text-sm text-slate-700">
                    <Cpu size={14} className="shrink-0 text-brand-600" />
                    Internet das Coisas (IoT)
                  </span>
                  <span className="flex items-center gap-2 text-sm text-slate-700">
                    <Printer size={14} className="shrink-0 text-brand-600" />
                    Modelagem CAD e Impressão 3D
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
