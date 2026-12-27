import Awesomplete from "awesomplete";

// O ícone de seta aponta para o norte; o ângulo gira no sentido horário.
const DIRECOES = {
  norte: { nome: "norte", angulo: 0 },
  "norte-leste": { nome: "nordeste", angulo: 45 },
  leste: { nome: "leste", angulo: 90 },
  "sul-leste": { nome: "sudeste", angulo: 135 },
  sul: { nome: "sul", angulo: 180 },
  "sul-oeste": { nome: "sudoeste", angulo: 225 },
  oeste: { nome: "oeste", angulo: 270 },
  "norte-oeste": { nome: "noroeste", angulo: 315 },
  "muito perto": { nome: "muito perto" },
};

const CORES_CONFETE = ["#ffc400", "#ffffff", "#f0381c", "#00a651", "#0a9fe3"];

function criarElemento(tag, classe = "", texto = "") {
  const elemento = document.createElement(tag);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

function criarIcone(nome) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  const uso = document.createElementNS(NS, "use");
  svg.setAttribute("class", "icone");
  svg.setAttribute("aria-hidden", "true");
  uso.setAttribute("href", `#i-${nome}`);
  svg.appendChild(uso);
  return svg;
}

function formatarDistancia(distancia) {
  return `${distancia.toFixed(2).replace(".", ",")} km`;
}

export function getElements() {
  return {
    input: document.getElementById("bairro-input"),
    button: document.getElementById("enviar-btn"),
    tentativasCount: document.getElementById("tentativas-count"),
    melhorPalpite: document.getElementById("melhor-palpite"),
    dicaProximidade: document.getElementById("dica-proximidade"),
    compartilharBtn: document.getElementById("compartilhar-btn"),
    compartilharTexto: document.getElementById("compartilhar-texto"),
    resultado: document.getElementById("resultado"),
    celebration: document.getElementById("celebration"),
    confete: document.getElementById("confete"),
    bairroAcertado: document.getElementById("bairro-acertado"),
    ajudaBtn: document.getElementById("ajuda-btn"),
    fecharBtn: document.getElementById("fechar-btn"),
    ajuda: document.getElementById("ajuda"),
  };
}

export function initAutocomplete(input, nomesBairros, normalizeString) {
  return new Awesomplete(input, {
    list: nomesBairros,
    filter: function (text, typedInput) {
      return (
        normalizeString(text)
          .toLowerCase()
          .indexOf(normalizeString(typedInput.toLowerCase())) !== -1
      );
    },
  });
}

export function bindHelpModal({ ajudaBtn, fecharBtn, ajuda }) {
  ajudaBtn.addEventListener("click", function () {
    ajuda.showModal();
  });

  fecharBtn.addEventListener("click", function () {
    ajuda.close();
  });

  ajuda.addEventListener("click", function (event) {
    if (event.target === ajuda) {
      ajuda.close();
    }
  });
}

export function updateTentativas(tentativasCount, tentativas) {
  tentativasCount.textContent = tentativas;
}

export function updateMelhorPalpite(melhorPalpite, bairrosDigitados) {
  if (bairrosDigitados.length === 0) {
    melhorPalpite.textContent = "nenhum ainda";
    return;
  }

  const melhor = bairrosDigitados[0];
  melhorPalpite.replaceChildren(
    melhor.nome,
    criarElemento("small", "", formatarDistancia(melhor.distancia))
  );
}

export function updateDicaProximidade(dicaProximidade, ultimoPalpite) {
  dicaProximidade.textContent = ultimoPalpite
    ? ultimoPalpite.faixaProximidade
    : "aguardando";
}

export function setShareFeedback(compartilharTexto, texto) {
  compartilharTexto.textContent = texto;
}

export function liberarPalpites({ button }) {
  button.disabled = false;
}

export function bloquearPalpites({ input, button }) {
  input.disabled = true;
  button.disabled = true;
}

export function mostrarErro({ resultado, input }, texto) {
  const campo = input.closest(".palpite");

  resultado.replaceChildren(criarElemento("p", "aviso", texto));
  campo.classList.add("erro");
  campo.addEventListener("animationend", () => campo.classList.remove("erro"), {
    once: true,
  });
}

export function limparErro(input) {
  input.closest(".palpite").classList.remove("erro");
}

export function renderResultados(resultado, state) {
  if (state.acertou) {
    const vitoria = criarElemento("div", "vitoria");
    const placa = criarElemento("p", "placa", state.bairrocerto);
    placa.prepend(criarElemento("small", "", "Bairro correto!"));
    vitoria.append(
      placa,
      criarElemento(
        "p",
        "",
        "Todo dia o bairro muda. Volte amanhã para o próximo bairro!"
      )
    );
    resultado.replaceChildren(vitoria);
    return;
  }

  if (state.bairrosDigitados.length === 0) {
    resultado.replaceChildren(
      criarElemento("p", "vazio", "Seus palpites aparecem aqui, do mais perto ao mais longe.")
    );
    return;
  }

  const lista = criarElemento("ul", "palpites");
  state.bairrosDigitados.forEach(function (palpite) {
    lista.appendChild(criarItemPalpite(palpite, palpite === state.ultimoPalpite));
  });
  resultado.replaceChildren(lista);
}

function criarItemPalpite(palpite, novo) {
  const { nome: nomeDirecao, angulo } = DIRECOES[palpite.direcao];
  const item = criarElemento("li", novo ? "novo" : "");
  const rumo = criarElemento("div", "rumo");
  const textos = criarElemento("div");

  item.style.setProperty("--cor", palpite.cor);
  item.style.setProperty("--angulo", `${angulo ?? 0}deg`);
  textos.append(
    criarElemento("span", "distancia", formatarDistancia(palpite.distancia)),
    criarElemento("span", "direcao", nomeDirecao)
  );
  rumo.append(textos, criarIcone(angulo === undefined ? "alvo" : "seta"));
  item.append(
    criarElemento("span", "cor"),
    criarElemento("span", "nome", palpite.nome),
    rumo
  );
  return item;
}

export function showCelebration({ celebration, confete, bairroAcertado }, nomeBairro) {
  bairroAcertado.textContent = nomeBairro;
  confete.replaceChildren(...Array.from({ length: 60 }, criarConfete));
  celebration.classList.add("celebration-active");

  setTimeout(function () {
    celebration.classList.remove("celebration-active");
    confete.replaceChildren();
  }, 4000);
}

function criarConfete(_, indice) {
  const papel = document.createElement("i");
  const sortear = (minimo, maximo) => minimo + Math.random() * (maximo - minimo);

  papel.style.setProperty("--x", `${sortear(0, 100)}%`);
  papel.style.setProperty("--v", `${sortear(-80, 80)}px`);
  papel.style.setProperty("--r", `${sortear(-900, 900)}deg`);
  papel.style.setProperty("--t", `${sortear(1.8, 3)}s`);
  papel.style.setProperty("--d", `${sortear(0, 0.9)}s`);
  papel.style.setProperty("--c", CORES_CONFETE[indice % CORES_CONFETE.length]);
  return papel;
}
