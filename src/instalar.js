import { mostrarPassosInstalacao } from "./dom";

const APPS_COM_NAVEGADOR_PROPRIO =
  /Instagram|FBAN|FBAV|FB_IAB|Twitter|TikTok|musical_ly|BytedanceWebview|Snapchat|Pinterest|LinkedInApp|Line\/|; wv\)/i;

function abertoComoApp() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true
  );
}

// "app": navegador de dentro de outro aplicativo, onde não dá para instalar.
function detectarNavegador() {
  const agente = navigator.userAgent;
  // O iPad se apresenta como Mac; a tela de toque denuncia.
  const ios =
    /iPhone|iPad|iPod/.test(agente) ||
    (/Macintosh/.test(agente) && navigator.maxTouchPoints > 1);

  if (
    APPS_COM_NAVEGADOR_PROPRIO.test(agente) ||
    (ios && !/Safari\//.test(agente))
  ) {
    return "app";
  }

  return ios ? "ios" : "outro";
}

// Não abre por cima de outra janela nem para quem já instalou.
export function convidarParaInstalar({ jogo, convite }) {
  if (
    jogo.classList.contains("instalavel") &&
    !document.querySelector("dialog[open]")
  ) {
    convite.showModal();
  }
}

export function initInstalacao(elements) {
  const { jogo, ajuda, convite: modalConvite, instalarBtns } = elements;
  let convite = null;

  if (abertoComoApp()) {
    return;
  }

  jogo.classList.add("instalavel");
  elements.ajudaInstalar.hidden = false;

  // Só Chrome, Edge e parecidos enviam este evento; é ele que permite instalar pelo botão.
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    convite = event;
  });

  window.addEventListener("appinstalled", function () {
    convite = null;
    jogo.classList.remove("instalavel");
    elements.ajudaInstalar.hidden = true;
  });

  async function instalar() {
    const conviteAtual = convite;
    // O navegador só aceita usar cada convite uma vez.
    convite = null;
    ajuda.close();
    modalConvite.close();

    try {
      if (conviteAtual) {
        await conviteAtual.prompt();
        return;
      }
    } catch {
      // Convite recusado pelo navegador: segue para o passo a passo.
    }

    mostrarPassosInstalacao(elements, detectarNavegador());
  }

  instalarBtns.forEach((botao) => botao.addEventListener("click", instalar));
}
