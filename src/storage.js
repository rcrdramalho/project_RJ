const CHAVE = "bairroguessr:partida";

export function carregarPalpites(dia) {
  try {
    const partida = JSON.parse(localStorage.getItem(CHAVE));

    if (partida?.dia === dia && Array.isArray(partida.palpites)) {
      return partida.palpites;
    }
  } catch {
    // Armazenamento bloqueado ou conteúdo inválido: começa uma partida nova.
  }

  return [];
}

export function salvarPalpites(dia, palpites) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ dia, palpites }));
  } catch {
    // Armazenamento bloqueado: o jogo continua sem salvar.
  }
}
