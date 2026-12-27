import { distance as calcularDistancia } from "@turf/turf";
import {
  bairrosData,
  regioesData,
  nomesBairros,
  getBairroDoDia,
  getBairroAleatorio,
  getChaveDoDia,
} from "./data";
import { convidarParaInstalar, initInstalacao } from "./instalar";
import { carregarPartida, salvarPartida } from "./storage";
import {
  normalizeString,
  obterDirecao,
  createPopupBairro,
  montarResumoCompartilhavel,
  montarResumoInfinito,
} from "./utils";
import {
  getElements,
  initAutocomplete,
  bindDialog,
  updateTentativas,
  updateMelhorPalpite,
  updateDicaProximidade,
  updateDicaInicial,
  updateAjudas,
  updateModo,
  mostrarMapa,
  setShareFeedback,
  liberarPalpites,
  bloquearPalpites,
  mostrarErro,
  limparErro,
  renderResultados,
  showCelebration,
  hideCelebration,
} from "./dom";
import {
  createGameMap,
  addSilhueta,
  addFeatureLayer,
  addRegioesControl,
  configureMapBounds,
  enquadrar,
} from "./map";

const DISTANCIA_MAXIMA_COR = 25;
const PALPITES_PARA_DICA = 4;
const PALPITES_PARA_PULAR = 6;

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

function criarRodada(bairro, infinito) {
  return {
    bairro,
    infinito,
    acertou: false,
    pulou: false,
    dicaAberta: false,
    bairrosDigitados: [],
    palpitesEmOrdem: [],
    ultimoPalpite: null,
    tentativas: 0,
    camadas: [],
    silhueta: null,
  };
}

export function initGame() {
  const map = createGameMap();
  const elements = getElements();

  // Cópia em memória: o resultado do dia volta mesmo com o armazenamento bloqueado.
  let partidaDoDia;
  let diaDaPartida;
  let bairroDoDia;
  let descobertos = 0;
  let state;

  const autocomplete = initAutocomplete(
    elements.input,
    nomesBairros,
    normalizeString
  );
  bindDialog(elements.ajuda, elements.ajudaBtn, elements.fecharBtn);
  bindDialog(elements.confirmarPular, null, elements.cancelarPularBtn);
  bindDialog(elements.instalar, null, elements.fecharInstalarBtn);
  bindDialog(elements.convite, null, elements.fecharConviteBtn);
  initInstalacao(elements);
  addRegioesControl(map, regioesData);
  configureMapBounds(map, bairrosData);

  function terminou() {
    return state.acertou || state.pulou;
  }

  function atualizarAjudas() {
    updateAjudas(elements, {
      nome: state.bairro.properties.nome,
      dicaAberta: state.dicaAberta && !terminou(),
      podeVerDica:
        !terminou() &&
        !state.dicaAberta &&
        state.tentativas >= PALPITES_PARA_DICA,
      podePular:
        !terminou() &&
        (state.infinito || state.tentativas >= PALPITES_PARA_PULAR),
    });
  }

  function atualizarTela() {
    updateModo(elements, { infinito: state.infinito, descobertos });
    updateTentativas(elements.tentativasCount, state.tentativas);
    updateMelhorPalpite(elements.melhorPalpite, state.bairrosDigitados);
    updateDicaProximidade(elements.dicaProximidade, state.ultimoPalpite);
    updateDicaInicial(elements, state);
    atualizarAjudas();
    renderResultados(elements, state);

    if (terminou()) {
      bloquearPalpites(elements);
    } else {
      liberarPalpites(elements);
    }
  }

  function trocarRodada(bairro, infinito) {
    if (state) {
      state.silhueta.remove();
      state.camadas.forEach((camada) => camada.remove());
      map.closePopup();
    }

    hideCelebration(elements);
    autocomplete.close();
    limparErro(elements.input);
    elements.input.value = "";
    state = criarRodada(bairro, infinito);
    state.silhueta = addSilhueta(map, bairro);
  }

  function carregarDia() {
    const hoje = new Date();
    diaDaPartida = getChaveDoDia(hoje);
    bairroDoDia = getBairroDoDia(hoje);
    partidaDoDia = carregarPartida(diaDaPartida);
    abrirBairroDoDia();
  }

  // O app instalado pode voltar do segundo plano em outro dia, sem recarregar a página.
  function conferirDia() {
    if (
      document.visibilityState === "visible" &&
      getChaveDoDia() !== diaDaPartida
    ) {
      // Uma confirmação aberta ontem não pode pular o bairro de hoje.
      elements.confirmarPular.close();
      elements.convite.close();
      carregarDia();
    }
  }

  function abrirBairroDoDia() {
    trocarRodada(bairroDoDia, false);

    for (const nome of partidaDoDia.palpites) {
      const feature = encontrarBairro(String(nome));

      if (feature && !state.acertou) {
        registrarPalpite(feature, { animar: false });
      }
    }

    state.dicaAberta = partidaDoDia.dica;

    if (partidaDoDia.pulou && !state.acertou) {
      revelarBairro({ animar: false });
    }

    atualizarTela();
  }

  function abrirRodadaInfinita() {
    trocarRodada(getBairroAleatorio(), true);
    atualizarTela();
    mostrarMapa(elements);
  }

  function salvarPartidaDoDia() {
    if (state.infinito) {
      return;
    }

    partidaDoDia = {
      palpites: [...state.palpitesEmOrdem],
      pulou: state.pulou,
      dica: state.dicaAberta,
    };
    salvarPartida(diaDaPartida, partidaDoDia);
  }

  function compartilharProgresso() {
    const resumo = state.infinito
      ? montarResumoInfinito(descobertos)
      : montarResumoCompartilhavel(state);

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

  function pintarBairro(feature, estilo) {
    const camada = addFeatureLayer(map, feature, {
      style: () => ({ color: "#101820", fillOpacity: 1, ...estilo }),
      popupFactory: createPopupBairro,
    });

    state.camadas.push(camada);
    return camada;
  }

  function destacarResposta(fillColor, animar) {
    const camada = pintarBairro(state.bairro, {
      fillColor,
      weight: 3,
      className: "bairro-correto",
    });

    state.silhueta.remove();
    enquadrar(map, camada.getBounds(), animar);
  }

  function registrarPalpite(feature, { animar }) {
    const centroideCorreto = state.bairro.properties.centro;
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

    if (feature === state.bairro) {
      state.acertou = true;
      destacarResposta("#00a651", animar);
      return;
    }

    const camada = pintarBairro(feature, {
      fillColor: palpite.cor,
      weight: 1.5,
      className: "bairro-palpite",
    });
    enquadrar(
      map,
      state.silhueta.getBounds().extend(camada.getBounds()),
      animar
    );
  }

  function revelarBairro({ animar }) {
    state.pulou = true;
    destacarResposta("#0a3fb8", animar);
  }

  function processarTentativa() {
    const textoDigitado = elements.input.value.trim();

    if (!textoDigitado || terminou()) {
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

    if (state.acertou && state.infinito) {
      descobertos += 1;
    }

    salvarPartidaDoDia();
    atualizarTela();
    elements.input.value = "";
    mostrarMapa(elements);

    if (state.acertou) {
      const rodada = state;

      setTimeout(function () {
        if (state === rodada) {
          showCelebration(elements, rodada, function () {
            if (!rodada.infinito) {
              convidarParaInstalar(elements);
            }
          });
        }
      }, 500);
    }
  }

  function pular() {
    if (terminou()) {
      return;
    }

    autocomplete.close();
    limparErro(elements.input);
    elements.input.value = "";
    revelarBairro({ animar: true });
    salvarPartidaDoDia();
    atualizarTela();
    mostrarMapa(elements);
  }

  elements.button.addEventListener("click", processarTentativa);
  elements.input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      processarTentativa();
    }
  });
  elements.compartilharBtn.addEventListener("click", compartilharProgresso);
  elements.dicaBtn.addEventListener("click", function () {
    state.dicaAberta = true;
    salvarPartidaDoDia();
    atualizarAjudas();
  });
  elements.pularBtn.addEventListener("click", function () {
    if (state.infinito) {
      pular();
    } else {
      elements.confirmarPular.showModal();
    }
  });
  elements.confirmarPularBtn.addEventListener("click", function () {
    elements.confirmarPular.close();
    pular();
  });
  elements.jogarBtn.addEventListener("click", function () {
    if (!state.infinito) {
      descobertos = 0;
    }

    abrirRodadaInfinita();
  });
  elements.voltarBtn.addEventListener("click", abrirBairroDoDia);
  document.addEventListener("visibilitychange", conferirDia);
  window.addEventListener("pageshow", conferirDia);

  carregarDia();
}
