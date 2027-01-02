import { useState, useEffect } from "react";

// Violência doméstica (só na área do profissional): só busca e conta os casos. Quem desenha o mapa é a EpidemiologyMap.
export default function MapViolencia({
  filtrarPorPeriodo,
  areaDaUbs,
  children,
}) {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem("access_token") ||
      localStorage.getItem("token") ||
      sessionStorage.getItem("access_token");
    // Dados restritos a profissionais: a API exige o login
    fetch(`${import.meta.env.VITE_API_URL}/api/violenciadomestica/`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => {
        if (res.status === 401) {
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = "/";
        }
        if (!res.ok) throw new Error("Erro na requisição da API de Violência");
        return res.json();
      })
      .then(setPacientes)
      .catch((err) => console.error("Erro ao buscar mapa:", err))
      .finally(() => setLoading(false));
  }, []);

  const casosPorArea = {};
  filtrarPorPeriodo(pacientes).forEach((p) => {
    const area = areaDaUbs(p);
    if (!area) return;
    // Registros agregados: nu_notific traz a quantidade de casos da linha
    casosPorArea[area] =
      (casosPorArea[area] || 0) + (Number(p.nu_notific) || 1);
  });

  return children({ loading, casosPorArea });
}
