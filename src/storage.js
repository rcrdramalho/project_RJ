const CHAVE = "bairroguessr:partida";

export function carregarPartida(dia) {
  try {
    const partida = JSON.parse(localStorage.getItem(CHAVE));

    if (partida?.dia === dia && Array.isArray(partida.palpites)) {
      return {
        palpites: partida.palpites,
        pulou: partida.pulou === true,
        dica: partida.dica === true,
      };
    }
  } catch {
    // Armazenamento bloqueado ou conteúdo inválido: começa uma partida nova.
  }

  return { palpites: [], pulou: false, dica: false };
}

export function salvarPartida(dia, partida) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ dia, ...partida }));
  } catch {
    // Armazenamento bloqueado: o jogo continua sem salvar.
  }
}
