import { distance as calcularDistancia } from "@turf/turf";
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
  liberarPalpites,
  bloquearPalpites,
  mostrarErro,
  limparErro,
  renderResultados,
  showCelebration,
} from "./dom";
import {
  createGameMap,
  addFeatureLayer,
  addRegioesControl,
  configureMapBounds,
  enquadrar,
} from "./map";

const DISTANCIA_MAXIMA_COR = 25;

function calcularCor(distance) {
  const proximidade = 1 - Math.min(distance / DISTANCIA_MAXIMA_COR, 1);
  return `hsl(${proximidade * 120}, 92%, ${proximidade > 0.5 ? 58 - proximidade * 22 : 47}%)`;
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
  const { map, hiddenLayer } = createGameMap(bairroPrinc);
  const elements = getElements();

  const state = {
    acertou: false,
    bairrocerto: "",
    bairrosDigitados: [],
    palpitesEmOrdem: [],
    ultimoPalpite: null,
    tentativas: 0,
  };

  const autocomplete = initAutocomplete(
    elements.input,
    nomesBairros,
    normalizeString
  );
  bindHelpModal(elements);
  addRegioesControl(map, regioesData);
  configureMapBounds(map, bairrosData);
  updateTentativas(elements.tentativasCount, state.tentativas);
  updateMelhorPalpite(elements.melhorPalpite, state.bairrosDigitados);
  updateDicaProximidade(elements.dicaProximidade, state.ultimoPalpite);
  renderResultados(elements.resultado, state);
  liberarPalpites(elements);

  function compartilharProgresso() {
    const resumo = montarResumoCompartilhavel(state);

    navigator.clipboard
      .writeText(resumo)
      .then(function () {
        setShareFeedback(elements.compartilharTexto, "Progresso copiado!");
        setTimeout(function () {
          setShareFeedback(elements.compartilharTexto, "Compartilhar progresso");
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

  function registrarPalpite(feature, { animar }) {
    const centroideCorreto = bairroPrinc.properties.centro;
    const centroidePalpite = feature.properties.centro;
    const distance = calcularDistancia(centroideCorreto, centroidePalpite, {
      units: "kilometers",
    });
    const palpite = {
      nome: feature.properties.nome,
      distancia: distance,
      direcao: obterDirecao(centroidePalpite, centroideCorreto),
      faixaProximidade: classificarProximidade(distance),
      cor: calcularCor(distance),
      feature,
    };

    state.tentativas += 1;
    state.ultimoPalpite = palpite;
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
            color: "#101820",
            fillColor: "#00a651",
            fillOpacity: 1,
            weight: 3,
            className: "bairro-correto",
          };
        },
        popupFactory: createPopupBairro,
      });

      hiddenLayer.remove();
      enquadrar(map, layer.getBounds(), animar);
      state.acertou = true;
      state.bairrocerto = palpite.nome;
      bloquearPalpites(elements);
    } else {
      const layer = addFeatureLayer(map, feature, {
        style: function () {
          return {
            color: "#101820",
            fillColor: palpite.cor,
            fillOpacity: 1,
            weight: 1.5,
            className: "bairro-palpite",
          };
        },
        popupFactory: createPopupBairro,
      });

      enquadrar(
        map,
        hiddenLayer.getBounds().extend(layer.getBounds()),
        animar
      );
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
      mostrarErro(
        elements,
        "Bairro inválido. Escolha um bairro listado nas sugestões."
      );
      return;
    }

    limparErro(elements.input);
    registrarPalpite(feature, { animar: true });
    salvarPalpites(diaDaPartida, state.palpitesEmOrdem);
    elements.input.value = "";

    if (state.acertou) {
      setTimeout(function () {
        showCelebration(elements, state.bairrocerto);
      }, 500);
    }
  }

  function restaurarPartida() {
    for (const nome of carregarPalpites(diaDaPartida)) {
      const feature = encontrarBairro(String(nome));

      if (feature && !state.acertou) {
        registrarPalpite(feature, { animar: false });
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
