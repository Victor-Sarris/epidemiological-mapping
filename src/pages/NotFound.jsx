import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home as HomeIcon } from "lucide-react";
import { Helmet } from "react-helmet-async";
import NotFoundImg from "../assets/404.png";

export default function NotFound() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <Helmet>
        <title>Erro 404</title>
      </Helmet>

      <div className="w-full max-w-lg">
        <img
          src={NotFoundImg}
          alt="Erro 404"
          className="mx-auto w-full max-w-sm"
        />

        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-600">
          A rota que você tentou acessar não existe, foi movida ou você não tem
          permissão para visualizá-la. Volte para a Página anterior ou inicial e
          tente novamente.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <ArrowLeft className="size-[18px]" aria-hidden="true" />
            Voltar
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <HomeIcon className="size-[18px]" aria-hidden="true" />
            Página Inicial
          </button>
        </div>

        <p className="mt-10 text-[13px] text-slate-500">
          SIGEP · Floriano, PI
        </p>
      </div>
    </div>
  );
}
