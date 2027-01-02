import { useState, useEffect } from "react";

// Bairro do paciente -> área no GeoJSON
const AREA_POR_BAIRRO = {
  CENTRO: "AREA UBS FLORIANO",
  SAMBAIBA: "AREA UBS DIRCEU ARCOVERDE",
  "SAMBAIBA VELHA": "AREA UBS DIRCEU ARCOVERDE",
  MANGUINHA: "AREA UBS JOSE PARAGUASSU",
  "ALTO DA CRUZ": "AREA UBS THEODORO FERREIRA SOBRAL",
  "CAMPO VELHO": "AREA DA UBS PEDRO SIMPLICIO",
  "REDE NOVA": "AREA UBS ALFREDO DE CARVALHO",
  TABOCA: "AREA DA UBS LUIZ TAVARES",
  "IRAPUA I": "AREA UBS CAMILO FILHO",
  "IRAPUA II": "AREA UBS CAMILO FILHO",
  "NOSSA SENHORA DA GUIA": "AREA UBS NOSSA SENHORA DA GUIA",
  TIBERAO: "AREA UBS RAIMUNDO FILHO",
  "BOM LUGAR": "AREA UBS PAULO KALUME",
  "BOSQUE SANTA TEREZINHA": "AREA UBS JOAO ELIAS OKA",
  "CAIXA D AGUA": "AREA UBS THEODORO FERREIRA SOBRAL",
  CAJUEIRO: "AREA UBS JOAO ELIAS OKA",
  "ALTO DA GUIA": "AREA UBS NOSSA SENHORA DA GUIA",
  CURADOR: "AREA UBS THEODORO FERREIRA SOBRAL",
  IBIAPABA: "AREA UBS VIANA DE CARVALHO",
  "PAU FERRADO": "AREA UBS PAULO MARTINS",
  "SAO BORJA": "AREA DA UBS PEDRO SIMPLICIO",
  "PLANALTO SAMBAIBA": "AREA UBS DIRCEU ARCOVERDE",
  CATUMBI: "AREA UBS RAIMUNDO FILHO",
  "SAO CRISTOVAO": "AREA UBS FLORIANO",
  TAMBORIL: "AREA UBS ALFREDO DE CARVALHO",
  "CONJUNTO  PARAISO": "AREA DA UBS JASMINA BUCAR",
  CANCELA: "AREA UBS PAULO KALUME",
  CANOAS: "AREA UBS JOSE PARAGUASSU",
  "PLANALTO BELA VISTA": "AREA DA UBS PEDRO SIMPLICIO",
  MELADAO: "AREA DA UBS PEDRO SIMPLICIO",
  VIAZUL: "AREA UBS RAIMUNDO FILHO",
  "PEDRO SIMPLICIO": "AREA DA UBS PEDRO SIMPLICIO",
};

// O bairro é a última parte do endereço; se ela for o CEP, pega a anterior
const extrairBairro = (endereco) => {
  if (!endereco) return "";
  const ehCep = (str) => /^[0-9-]+$/.test(str);
  const partes = endereco.split(",").map((parte) => parte.trim());

  let bairro = partes[partes.length - 1];
  if (ehCep(bairro)) bairro = partes[partes.length - 2] || "";

  return bairro
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};

// Dengue: só busca e conta os casos. Quem desenha o mapa é a EpidemiologyMap.
export default function MapDengue({
  filtrarPorPeriodo,
  areaPeloCnes,
  children,
}) {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/dengue/`)
      .then((res) => {
        if (!res.ok) throw new Error("Erro na requisição da API do Mapa");
        return res.json();
      })
      .then(setPacientes)
      .catch((err) => console.error("Erro ao buscar mapa:", err))
      .finally(() => setLoading(false));
  }, []);

  const casosPorArea = {};
  filtrarPorPeriodo(pacientes).forEach((p) => {
    const agravo = (p.id_agravo || "").toUpperCase();
    if (agravo && !agravo.includes("A90")) return;

    // Tenta primeiro pelo código da UBS, depois pelo bairro
    const area =
      areaPeloCnes(p.id_unidade) || AREA_POR_BAIRRO[extrairBairro(p.endereco)];
    if (area) casosPorArea[area] = (casosPorArea[area] || 0) + 1;
  });

  return children({ loading, casosPorArea });
}
