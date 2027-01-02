import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "maplibre-gl/dist/maplibre-gl.css";
import "mapbox-gl/dist/mapbox-gl.css";
import Home from "./Home.jsx";
import Dashboard from "./DashBoard.jsx";
import Support from "./Support.jsx";
import { AuthProvider } from "../contexts/AuthContext.jsx";
import EpidemiologicMap from "./EpidemiologyMap.jsx";
import SystemInformation from "./SystemInformation.jsx";
import NotFound from "./NotFound.jsx";
import ProtectedRoute from "@/utils/ProtectedRoute.jsx";
import CoberturaVacinal from "./CoberturaVacinal.jsx";
import AboutDeveloper from "../components/Modal/AboutDeveloper.jsx";
import CommunicationChannel from "./CommunicationChannel.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Rotas Públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/mapa-epidemiologico" element={<EpidemiologicMap />} />
            <Route
              path="/mapa-epidemiologico/endemias/:endemia"
              element={<EpidemiologicMap />}
            />
            <Route
              path="/dashboard"
              element={<Dashboard isPrivateView={false} />}
            />
            <Route path="/suporte" element={<Support />} />
            <Route
              path="/desenvolvedor"
              element={<AboutDeveloper isPrivateView={false} />}
            />
            <Route
              path="/mural"
              element={<CommunicationChannel isPrivateView={false} />}
            />
            <Route path="*" element={<NotFound />} />

            {/* =================== Rotas Privadas Admin ===================*/}
            <Route element={<ProtectedRoute />}>
              <Route
                path="/profissional/dashboard"
                element={<Dashboard isPrivateView={true} />}
              />
              <Route
                path="profissional/mapa-epidemiologico"
                element={<EpidemiologicMap isPrivateView={true} />}
              />
              <Route
                path="profissional/mapa-epidemiologico/endemias/:endemia"
                element={<EpidemiologicMap isPrivateView={true} />}
              />
              <Route
                path="profissional/suporte"
                element={<Support isPrivateView={true} />}
              />
              <Route
                path="profissional/informacoes-sistema"
                element={<SystemInformation isPrivateView={true} />}
              />
              <Route
                path="profissional/cobertura-vacinal"
                element={<CoberturaVacinal />}
                isPrivateView={true}
              />
              <Route
                path="profissional/desenvolvedor"
                element={<AboutDeveloper />}
                isPrivateView={true}
              />
              <Route
                path="profissional/mural"
                element={<CommunicationChannel isPrivateView={true} />}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
