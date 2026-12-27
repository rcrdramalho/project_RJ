// Gera os mapas leves de src/dados/ a partir dos originais na raiz.
// Uso: npm run mapas (só quando bairros.json ou regioes.json mudarem)
import { execSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { centroid } from "@turf/turf";

const MAPSHAPER = "mapshaper@0.8.36";
// 3 m é menos de meio pixel no zoom máximo do jogo (14).
const TOLERANCIA_METROS = 3;
const PRECISAO_GRAUS = 0.00001;

const pasta = mkdtempSync(join(tmpdir(), "bairroguessr-"));

function gerar(nomeArquivo, montarPropriedades) {
  const original = JSON.parse(readFileSync(nomeArquivo, "utf8"));
  const saida = join(pasta, nomeArquivo);

  // O mapshaper simplifica as divisas em comum uma vez só, sem abrir frestas.
  execSync(
    `npx --yes ${MAPSHAPER} ${nomeArquivo} -simplify dp interval=${TOLERANCIA_METROS} keep-shapes -o "${saida}" format=geojson precision=${PRECISAO_GRAUS}`,
    { stdio: ["ignore", "ignore", "inherit"] }
  );

  const { features } = JSON.parse(readFileSync(saida, "utf8"));

  if (features.length !== original.features.length) {
    throw new Error(`${nomeArquivo}: a quantidade de áreas mudou`);
  }

  const leve = {
    type: "FeatureCollection",
    features: features.map((feature, indice) => ({
      type: "Feature",
      properties: montarPropriedades(original.features[indice]),
      geometry: feature.geometry,
    })),
  };

  writeFileSync(join("src/dados", nomeArquivo), JSON.stringify(leve) + "\n");
}

try {
  // O centro vem do mapa original: calculado no mapa leve, mudaria as distâncias.
  gerar("bairros.json", (feature) => ({
    nome: feature.properties.nome,
    centro: centroid(feature).geometry.coordinates,
  }));
  gerar("regioes.json", (feature) => ({
    subprefeitura: feature.properties.subprefeitura,
  }));
} finally {
  rmSync(pasta, { recursive: true, force: true });
}
