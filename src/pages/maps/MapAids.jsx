import { useState, useEffect } from "react";

// Aids adulta: só busca e conta os casos. Quem desenha o mapa é a EpidemiologyMap.
export default function MapAids({ filtrarPorPeriodo, areaDaUbs, children }) {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/aidsadulta/`)
      .then((res) => {
        if (!res.ok) throw new Error("Erro na API de AIDS");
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
