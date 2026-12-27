import bairros from "./dados/bairros.json";
import regioes from "./dados/regioes.json";

export const bairrosData = { ...bairros };
export const regioesData = { ...regioes };

export const nomesBairros = bairrosData.features
  .map((feature) => feature.properties.nome)
  .sort((a, b) => a.localeCompare(b, "pt-BR"));

const MS_POR_DIA = 24 * 60 * 60 * 1000;

// Ordem fixa: mudar a semente ou a ordem dos bairros muda o bairro de todos os dias.
const SEMENTE = 2026;
const ordemDosBairros = embaralhar(bairrosData.features.length, SEMENTE);

function embaralhar(tamanho, semente) {
  const indices = Array.from({ length: tamanho }, (_, indice) => indice);
  let estado = semente;

  function aleatorio() {
    estado = (estado + 0x6d2b79f5) | 0;
    let valor = Math.imul(estado ^ (estado >>> 15), 1 | estado);
    valor = (valor + Math.imul(valor ^ (valor >>> 7), 61 | valor)) ^ valor;
    return ((valor ^ (valor >>> 14)) >>> 0) / 4294967296;
  }

  for (let i = tamanho - 1; i > 0; i -= 1) {
    const j = Math.floor(aleatorio() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  return indices;
}

// Date.UTC evita que o horário de verão altere a contagem de dias.
function getNumeroDoDia(date) {
  return (
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_POR_DIA
  );
}

export function getChaveDoDia(date = new Date()) {
  return new Date(getNumeroDoDia(date) * MS_POR_DIA).toISOString().slice(0, 10);
}

export function getBairroAleatorio() {
  const { features } = bairrosData;
  return features[Math.floor(Math.random() * features.length)];
}

export function getBairroDoDia(date = new Date()) {
  const posicao = getNumeroDoDia(date) % ordemDosBairros.length;
  return bairrosData.features[ordemDosBairros[posicao]];
}
