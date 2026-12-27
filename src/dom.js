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

const PASSOS_INSTALACAO = {
  ios: {
    texto: "No iPhone e no iPad, a instalação é pelo menu do navegador:",
    passos: [
      "Toque em Compartilhar, o quadrado com uma seta para cima. Se ele não aparecer, toque antes nos três pontinhos.",
      "Escolha “Adicionar à Tela de Início”.",
      "Toque em “Adicionar”.",
    ],
  },
  app: {
    texto: "Aqui dentro do aplicativo não dá para instalar. Abra o jogo no navegador:",
    passos: [
      "Toque nos três pontinhos no canto da tela.",
      "Escolha abrir no navegador.",
      "Lá, toque no botão de ajuda e em “Adicionar à tela inicial”. Os palpites de hoje não vão junto.",
    ],
  },
  outro: {
    texto: "Neste navegador, a instalação é pelo menu:",
    passos: [
      "Abra o menu do navegador.",
      "Escolha “Instalar” ou “Adicionar à tela inicial”.",
      "Se não encontrar essa opção, abra o jogo no Chrome ou no Edge.",
    ],
  },
};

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
    jogo: document.getElementById("jogo"),
    dica: document.getElementById("dica"),
    input: document.getElementById("bairro-input"),
    button: document.getElementById("enviar-btn"),
    tentativasCount: document.getElementById("tentativas-count"),
    melhorPalpite: document.getElementById("melhor-palpite"),
    dicaProximidade: document.getElementById("dica-proximidade"),
    compartilharBtn: document.getElementById("compartilhar-btn"),
    compartilharTexto: document.getElementById("compartilhar-texto"),
    resultado: document.getElementById("resultado"),
    celebration: document.getElementById("celebration"),
    celebracaoTexto: document.getElementById("celebracao-texto"),
    confete: document.getElementById("confete"),
    faixaInfinito: document.getElementById("faixa-infinito"),
    descobertos: document.getElementById("descobertos"),
    voltarBtn: document.getElementById("voltar-btn"),
    dicaLetras: document.getElementById("dica-letras"),
    dicaBtn: document.getElementById("dica-btn"),
    pularBtn: document.getElementById("pular-btn"),
    jogarBtn: document.getElementById("jogar-btn"),
    instalarBtns: document.querySelectorAll(".instalar-btn"),
    ajudaInstalar: document.getElementById("ajuda-instalar"),
    convite: document.getElementById("convite"),
    fecharConviteBtn: document.getElementById("fechar-convite-btn"),
    instalar: document.getElementById("instalar"),
    instalarTexto: document.getElementById("instalar-texto"),
    instalarPassos: document.getElementById("instalar-passos"),
    fecharInstalarBtn: document.getElementById("fechar-instalar-btn"),
    confirmarPular: document.getElementById("confirmar-pular"),
    confirmarPularBtn: document.getElementById("confirmar-pular-btn"),
    cancelarPularBtn: document.getElementById("cancelar-pular-btn"),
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

export function bindDialog(dialog, abrirBtn, fecharBtn) {
  abrirBtn?.addEventListener("click", function () {
    dialog.showModal();
  });

  fecharBtn.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

// Quem nunca jogou aprende a ler distância e seta no primeiro palpite.
export function updateDicaInicial({ jogo, dica }, rodada) {
  const { infinito, tentativas, acertou, ultimoPalpite } = rodada;
  jogo.classList.toggle("inicio", !infinito && tentativas === 0);
  dica.hidden = infinito || tentativas !== 1 || acertou;

  if (dica.hidden) {
    return;
  }

  const { nome: nomeDirecao, angulo } = DIRECOES[ultimoPalpite.direcao];
  const distancia = formatarDistancia(ultimoPalpite.distancia);
  const texto =
    angulo === undefined
      ? `O bairro do dia está colado em ${ultimoPalpite.nome}, a ${distancia}.`
      : `O bairro do dia fica a ${distancia} de ${ultimoPalpite.nome}, na direção ${nomeDirecao}. Tente um para esse lado.`;

  dica.style.setProperty("--angulo", `${angulo ?? 0}deg`);
  dica.replaceChildren(
    criarIcone(angulo === undefined ? "alvo" : "seta"),
    criarElemento("span", "", texto)
  );
}

export function mostrarPassosInstalacao(
  { instalar, instalarTexto, instalarPassos },
  navegador
) {
  const { texto, passos } = PASSOS_INSTALACAO[navegador];
  instalarTexto.textContent = texto;
  instalarPassos.replaceChildren(
    ...passos.map((passo) => criarElemento("li", "", passo))
  );
  instalar.showModal();
}

export function updateModo({ jogo, faixaInfinito, descobertos }, modo) {
  jogo.classList.toggle("infinito", modo.infinito);
  faixaInfinito.hidden = !modo.infinito;
  descobertos.textContent =
    modo.descobertos === 1
      ? "1 bairro descoberto"
      : `${modo.descobertos} bairros descobertos`;
}

export function updateAjudas(
  { dicaLetras, dicaBtn, pularBtn },
  { nome, dicaAberta, podeVerDica, podePular }
) {
  dicaBtn.hidden = !podeVerDica;
  pularBtn.hidden = !podePular;
  dicaLetras.hidden = !dicaAberta;
  dicaLetras.replaceChildren(...(dicaAberta ? criarLetras(nome) : []));
}

// Primeira letra de cada palavra e um traço para cada letra restante.
function criarLetras(nome) {
  const palavras = nome.split(" ").map(function (palavra) {
    const letras = palavra.match(/\p{L}/gu);
    const grupo = criarElemento("span", "palavra");
    let primeira = true;

    grupo.setAttribute("aria-hidden", "true");

    for (const caractere of palavra) {
      if (!/\p{L}/u.test(caractere)) {
        grupo.append(criarElemento("span", "", caractere));
        continue;
      }

      grupo.append(criarElemento("span", "letra", primeira ? caractere : ""));
      primeira = false;
    }

    return { grupo, leitura: `${letras[0]}, ${letras.length} letras` };
  });

  return [
    criarElemento(
      "span",
      "visually-hidden",
      `Iniciais: ${palavras.map(({ leitura }) => leitura).join("; ")}`
    ),
    ...palavras.map(({ grupo }) => grupo),
  ];
}

// No celular, fecha o teclado e volta ao mapa para o palpite aparecer.
export function mostrarMapa({ input, jogo }) {
  if (window.matchMedia("(pointer: coarse)").matches) {
    input.blur();
    jogo.scrollIntoView({ block: "start" });
  }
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

export function liberarPalpites({ input, button }) {
  input.disabled = false;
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

export function renderResultados({ jogo, resultado, jogarBtn }, state) {
  const terminou = state.acertou || state.pulou;
  jogo.classList.toggle("terminou", terminou);
  jogarBtn.hidden = !terminou;
  jogarBtn.textContent = state.infinito ? "Próximo bairro" : "Jogar mais";

  if (terminou) {
    const fim = criarElemento("div", "fim");
    const placa = criarElemento("p", "placa", state.bairro.properties.nome);
    placa.prepend(
      criarElemento("small", "", state.acertou ? "Bairro correto!" : "O bairro era")
    );
    fim.append(placa);

    if (!state.infinito) {
      fim.append(
        criarElemento(
          "p",
          "",
          "Todo dia o bairro muda. Volte amanhã para o próximo bairro!"
        )
      );
    }

    resultado.replaceChildren(fim);
    return;
  }

  if (state.tentativas === 0) {
    resultado.replaceChildren();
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

let fimDaCelebracao;

export function showCelebration(elements, { bairro, infinito }, aoTerminar) {
  const { celebration, celebracaoTexto, confete, bairroAcertado } = elements;

  celebracaoTexto.textContent = infinito
    ? "Parabéns! O bairro é"
    : "Parabéns! O bairro de hoje é";
  bairroAcertado.textContent = bairro.properties.nome;
  confete.replaceChildren(...Array.from({ length: 60 }, criarConfete));
  celebration.classList.add("celebration-active");
  clearTimeout(fimDaCelebracao);
  fimDaCelebracao = setTimeout(function () {
    hideCelebration(elements);
    aoTerminar();
  }, 4000);
}

export function hideCelebration({ celebration, confete }) {
  clearTimeout(fimDaCelebracao);
  celebration.classList.remove("celebration-active");
  confete.replaceChildren();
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
