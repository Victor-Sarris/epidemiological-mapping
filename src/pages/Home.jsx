import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Map as MapIcon,
  ShieldAlert,
  ArrowRight,
  UserCircle2,
  LockKeyhole,
  Eye,
  EyeOff,
  Loader2,
  Activity,
  TrendingUp,
  MapPin,
} from "lucide-react";

import LogoHome from "../assets/LogoHome.png";
import MapaSvg from "../assets/svg/mapa.svg?react";
import { useAuth } from "../contexts/AuthContext.jsx";
import PoliLegal from "@/components/Modal/PoliLegal.jsx";
import TermsModal from "@/components/Modal/TermsModal.jsx";
import AboutDeveloper from "../components/Modal/AboutDeveloper";

const FEATURES = [
  {
    icon: MapIcon,
    title: "Mapa de Calor",
    description:
      "Densidade de casos segmentada por quadrantes urbanos e rurais.",
  },
  {
    icon: ShieldAlert,
    title: "Controle de Surtos",
    description: "Mapeamento de risco com atualização mensal contínua.",
  },
  {
    icon: TrendingUp,
    title: "Séries Históricas",
    description: "Comparativo temporal de incidência por agravo e região.",
  },
];

const INPUT_CLASS =
  "h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-3 text-[15px] text-slate-900 outline-none transition-colors placeholder:text-slate-500 hover:border-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 disabled:cursor-not-allowed disabled:opacity-60";

const LINK_CLASS =
  "cursor-pointer rounded-sm underline-offset-2 transition-colors hover:text-brand-800 hover:underline";

function FeatureRow({ icon: Icon, title, description }) {
  return (
    <li className="flex items-start gap-4 py-4">
      <Icon
        className="mt-0.5 size-5 shrink-0 text-brand-300"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold text-white">{title}</h3>
        <p className="mt-0.5 text-sm leading-relaxed text-brand-100">
          {description}
        </p>
      </div>
    </li>
  );
}

function SplashLoader({ isFadingOut }) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-950 transition-opacity duration-700 ease-out ${
        isFadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={isFadingOut}
    >
      <img
        src={LogoHome}
        alt="EPI-DATA"
        className="w-32 select-none sm:w-36"
      />

      <p className="mt-8 text-sm font-medium text-brand-200">
        Carregando dados
      </p>

      <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <span className="block h-full w-1/3 rounded-full bg-brand-300 animate-splash-bar" />
      </div>

      <p className="absolute bottom-8 text-xs text-brand-300">
        Secretaria de Saúde · Floriano, PI
      </p>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isAboutDevOpen, setIsAboutDevOpen] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [erroLogin, setErroLogin] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsFadingOut(true), 1600);
    const removeTimer = setTimeout(() => setIsLoading(false), 2400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const canSubmit = username.trim().length > 0 && password.length > 0;

  async function handleLogin(event) {
    event.preventDefault();
    if (isLoggingIn || !canSubmit) return;

    setErroLogin("");
    setIsLoggingIn(true);

    try {
      const success = await login(username.trim(), password);

      if (success) {
        navigate("/profissional/dashboard", { replace: true });
        return;
      }

      setErroLogin("Credenciais inválidas. Tente novamente.");
    } catch {
      setErroLogin(
        "Não foi possível entrar agora. Tente novamente em instantes.",
      );
    } finally {
      setIsLoggingIn(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>
          SIGEP - Sistema Inteligente · Georreferencial Epidemiológico
        </title>
        <meta
          name="description"
          content="O EPI-DATA é um sistema de mapeamento epidemiológico setorial e dashboard de saúde pública desenvolvido para a Secretaria de Saúde de Floriano, Piauí. O principal objetivo é acompanhar a evolução de casos, monitorar focos de endemias e mapear as zonas de abrangência das Unidades Básicas de Saúde, fornecendo suporte à decisão para o controle de surtos e vetores em tempo real."
        />
      </Helmet>

      {isLoading && <SplashLoader isFadingOut={isFadingOut} />}

      <div className="flex min-h-screen w-full flex-col bg-white lg:flex-row">
        {/* ============ APRESENTAÇÃO (ESQUERDA) ============ */}
        <main className="relative flex flex-1 flex-col justify-center overflow-hidden bg-brand-950 px-6 py-10 sm:px-10 lg:px-14 lg:py-12 xl:px-20">
          <MapaSvg
            className="home-mapa pointer-events-none absolute -right-24 top-1/2 hidden h-[112%] w-auto -translate-y-1/2 lg:block xl:-right-10"
            aria-hidden="true"
          />

          <div className="relative w-full max-w-xl">
            <div className="flex items-center gap-5 sm:gap-7">
              <img
                src={LogoHome}
                alt="EPI-DATA"
                className="w-24 shrink-0 select-none sm:w-32 xl:w-36"
              />
              <div>
                <h1 className="text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl xl:text-7xl">
                  SIGEP
                </h1>
                <p className="mt-3 max-w-xs text-[15px] font-medium leading-snug text-brand-100 sm:text-base">
                  Sistema Inteligente · Georreferencial Epidemiológico
                </p>
              </div>
            </div>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-brand-100 sm:mt-10 sm:text-lg">
              Acompanhe a evolução de casos, dados gerais e as zonas de
              abrangência das UBSs em tempo real para tomada rápida de decisões.
            </p>

            <ul className="mt-6 hidden max-w-md divide-y divide-white/10 sm:mt-8 sm:block">
              {FEATURES.map((feature) => (
                <FeatureRow key={feature.title} {...feature} />
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-brand-100 sm:mt-8">
              <span className="flex items-center gap-2">
                <MapPin className="size-4 text-brand-300" aria-hidden="true" />
                Floriano · Piauí
              </span>
              <span className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                Dados atualizados em tempo real
              </span>
              <span className="flex items-center gap-2">
                <Activity
                  className="size-4 text-brand-300"
                  aria-hidden="true"
                />
                Cobertura total do município
              </span>
            </div>
          </div>
        </main>

        {/* ============ ACESSO (DIREITA) ============ */}
        <aside className="flex w-full flex-col justify-center px-6 py-10 sm:px-10 lg:w-[460px] lg:shrink-0 lg:px-12 lg:py-12">
          <div className="mx-auto w-full max-w-md">
            <section>
              <h2 className="text-xl font-bold text-slate-900">
                Acesso Público
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Visão geral dos dados epidemiológicos da cidade.
              </p>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="group mt-4 flex h-13 w-full cursor-pointer items-center justify-between rounded-xl bg-brand-800 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-700"
              >
                <span className="flex items-center gap-2.5">
                  <MapIcon className="size-[18px]" aria-hidden="true" />
                  Acessar Painel do Mapa
                </span>
                <ArrowRight
                  className="size-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </section>

            <div className="my-8 flex items-center gap-4 text-sm text-slate-500">
              <span className="h-px flex-1 bg-slate-200" />
              ou
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <section>
              <h2 className="text-xl font-bold text-slate-900">
                Área do Profissional
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Acesso restrito para agentes e gestores de saúde da UBS
                previamente cadastrados.
              </p>

              <form
                className="mt-5 space-y-4"
                onSubmit={handleLogin}
                noValidate
              >
                <div>
                  <label
                    htmlFor="username"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Login
                  </label>
                  <div className="relative">
                    <UserCircle2
                      className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Seu login"
                      value={username}
                      disabled={isLoggingIn}
                      onChange={(e) => setUsername(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Senha
                  </label>
                  <div className="relative">
                    <LockKeyhole
                      className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Sua senha"
                      value={password}
                      disabled={isLoggingIn}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`${INPUT_CLASS} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Ocultar senha" : "Mostrar senha"
                      }
                      aria-pressed={showPassword}
                      className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-800"
                    >
                      {showPassword ? (
                        <EyeOff className="size-[18px]" aria-hidden="true" />
                      ) : (
                        <Eye className="size-[18px]" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {erroLogin && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
                  >
                    <ShieldAlert
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {erroLogin}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoggingIn || !canSubmit}
                  className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-brand-800 text-[15px] font-semibold text-brand-800 transition-colors hover:bg-brand-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-500"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Autenticando...</span>
                    </>
                  ) : (
                    <span>Fazer Login</span>
                  )}
                </button>
              </form>
            </section>

            {/* ---------- Footer ---------- */}
            <footer className="mt-10 border-t border-slate-200 pt-5 text-[13px] leading-relaxed text-slate-500">
              <p>
                <span className="font-semibold text-slate-700">
                  Secretaria de Saúde.
                </span>{" "}
                Floriano, PI &copy; {new Date().getFullYear()}
              </p>

              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={() => setIsPrivacyModalOpen(true)}
                  className={LINK_CLASS}
                >
                  Política de Privacidade
                </button>
                <button
                  type="button"
                  onClick={() => setIsTermsModalOpen(true)}
                  className={LINK_CLASS}
                >
                  Termos de Uso
                </button>
              </div>

              <p className="mt-2">
                Desenvolvido por{" "}
                <button
                  type="button"
                  onClick={() => setIsAboutDevOpen(true)}
                  className={`${LINK_CLASS} font-semibold text-slate-700`}
                >
                  Victor Sarrís
                </button>{" "}
                em parceria com a{" "}
                <a
                  href="https://www.floriano.pi.gov.br/secretaria-saude"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK_CLASS} font-semibold text-slate-700`}
                >
                  Secretaria de Saúde
                </a>
              </p>
            </footer>
          </div>
        </aside>

        <PoliLegal
          isOpen={isPrivacyModalOpen}
          onClose={() => setIsPrivacyModalOpen(false)}
        />
        <TermsModal
          isOpen={isTermsModalOpen}
          onClose={() => setIsTermsModalOpen(false)}
        />
        <AboutDeveloper
          isOpen={isAboutDevOpen}
          onClose={() => setIsAboutDevOpen(false)}
        />
      </div>

      <style>{`
        @keyframes splash-bar {
          from { transform: translateX(-110%); }
          to   { transform: translateX(320%); }
        }
        .animate-splash-bar { animation: splash-bar 1.6s ease-in-out infinite; }

        .home-mapa {
          -webkit-mask-image: linear-gradient(to right, rgb(0 0 0 / 0.25) 25%, #000 65%);
          mask-image: linear-gradient(to right, rgb(0 0 0 / 0.25) 25%, #000 65%);
        }
        .home-mapa polygon { stroke: #052438 !important; stroke-width: 0.006 !important; }
        .home-mapa .faixa1 polygon { fill: #0a3a55 !important; }
        .home-mapa .faixa2 polygon { fill: #0b4666 !important; }
        .home-mapa .faixa3 polygon { fill: #0d5277 !important; }
        .home-mapa .faixa4 polygon { fill: #11608a !important; }
      `}</style>
    </>
  );
}

export default Home;
