import * as turf from "@turf/turf";
import {
  bairrosData,
  regioesData,
  nomesBairros,
  getBairroDoDia,
  getChaveDoDia,
} from "./data";
import { carregarPalpites, salvarPalpites } from "./storage";
import {
  normalizeString,
  obterDirecao,
  createPopupBairro,
  montarResumoCompartilhavel,
} from "./utils";
import {
  getElements,
  initAutocomplete,
  bindHelpModal,
  updateTentativas,
  updateMelhorPalpite,
  updateDicaProximidade,
  setShareFeedback,
  bloquearPalpites,
  clearResultado,
  appendMensagem,
  renderResultados,
  showCelebration,
} from "./dom";
import {
  createGameMap,
  addFeatureLayer,
  addRegioesControl,
  configureMapBounds,
} from "./map";

const DISTANCIA_MAXIMA_COR = 25;

function calcularCor(distance) {
  const proximidade = 1 - Math.min(distance / DISTANCIA_MAXIMA_COR, 1);
  return `hsl(${proximidade * 120}, 100%, 45%)`;
}

function classificarProximidade(distance) {
  if (distance <= 3) {
    return "muito perto";
  }

  if (distance <= 8) {
    return "perto";
  }

  if (distance <= 18) {
    return "na região";
  }

  return "longe";
}

export function initGame() {
  const hoje = new Date();
  const diaDaPartida = getChaveDoDia(hoje);
  const bairroPrinc = getBairroDoDia(hoje);
  const { map } = createGameMap(bairroPrinc);
  const elements = getElements();

  const state = {
    acertou: false,
    bairrocerto: "",
    bairrosDigitados: [],
    palpitesEmOrdem: [],
    tentativas: 0,
  };

  const autocomplete = initAutocomplete(
    elements.input,
    nomesBairros,
    normalizeString
  );
  bindHelpModal(elements);
  addRegioesControl(map, regioesData);
  configureMapBounds(map);
  updateTentativas(elements.tentativasCount, state.tentativas);
  updateMelhorPalpite(elements.melhorPalpite, state.bairrosDigitados);
  updateDicaProximidade(elements.dicaProximidade, null);

  function compartilharProgresso() {
    const resumo = montarResumoCompartilhavel(state);

    navigator.clipboard
      .writeText(resumo)
      .then(function () {
        setShareFeedback(elements.compartilharBtn, "Progresso copiado!");
        setTimeout(function () {
          setShareFeedback(elements.compartilharBtn, "Compartilhar progresso");
        }, 2000);
      })
      .catch(function () {
        alert(resumo);
      });
  }

  function encontrarBairro(nome) {
    const nomeNormalizado = normalizeString(nome).toLowerCase();

    return bairrosData.features.find(function (feature) {
      return (
        normalizeString(feature.properties.nome).toLowerCase() ===
        nomeNormalizado
      );
    });
  }

  function registrarPalpite(feature) {
    const centroideCorreto = turf.centroid(bairroPrinc).geometry.coordinates;
    const centroidePalpite = turf.centroid(feature).geometry.coordinates;
    const distance = turf.distance(centroideCorreto, centroidePalpite, {
      units: "kilometers",
    });
    const palpite = {
      nome: feature.properties.nome,
      distancia: distance,
      direcao: obterDirecao(centroidePalpite, centroideCorreto),
      faixaProximidade: classificarProximidade(distance),
      feature,
    };

    state.tentativas += 1;
    state.palpitesEmOrdem.push(palpite.nome);
    state.bairrosDigitados.push(palpite);
    state.bairrosDigitados.sort((a, b) => a.distancia - b.distancia);
    updateTentativas(elements.tentativasCount, state.tentativas);
    updateMelhorPalpite(elements.melhorPalpite, state.bairrosDigitados);
    updateDicaProximidade(elements.dicaProximidade, palpite);

    if (feature === bairroPrinc) {
      const layer = addFeatureLayer(map, feature, {
        style: function () {
          return {
            color: "green",
            fillColor: "green",
            fillOpacity: 0.8,
            weight: 3,
            className: "bairro-correto",
          };
        },
        popupFactory: createPopupBairro,
      });

      map.fitBounds(layer.getBounds(), { padding: [50, 50] });
      state.acertou = true;
      state.bairrocerto = palpite.nome;
      bloquearPalpites(elements);
    } else {
      const fillColor = calcularCor(distance);
      addFeatureLayer(map, feature, {
        style: function () {
          return { color: "gray", fillColor, fillOpacity: 100 };
        },
        popupFactory: createPopupBairro,
      });
    }

    renderResultados(elements.resultado, state);
  }

  function processarTentativa() {
    const textoDigitado = elements.input.value.trim();

    if (!textoDigitado || state.acertou) {
      return;
    }

    autocomplete.close();
    const feature = encontrarBairro(textoDigitado);

    if (!feature) {
      clearResultado(elements.resultado);
      appendMensagem(
        elements.resultado,
        "p",
        "Bairro inválido. Escolha um bairro listado nas sugestões."
      );
      return;
    }

    registrarPalpite(feature);
    salvarPalpites(diaDaPartida, state.palpitesEmOrdem);
    elements.input.value = "";

    if (state.acertou) {
      setTimeout(function () {
        showCelebration(
          elements.celebration,
          elements.bairroAcertado,
          state.bairrocerto
        );
      }, 500);
    }
  }

  function restaurarPartida() {
    for (const nome of carregarPalpites(diaDaPartida)) {
      const feature = encontrarBairro(String(nome));

      if (feature && !state.acertou) {
        registrarPalpite(feature);
      }
    }
  }

  elements.button.addEventListener("click", processarTentativa);
  elements.input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      processarTentativa();
    }
  });
  elements.compartilharBtn.addEventListener("click", compartilharProgresso);
  restaurarPartida();
}
