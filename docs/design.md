# Design

Atualizado em 27/12/2026. O desenho segue as regras de [regras-de-negocio.md](regras-de-negocio.md); regra nova entra lá antes de ganhar tela.

## Conceito
O Rio visto da rua:
- **Placa de rua azul** (`.placa`): logo, resultado e celebração. Reservar para nomes importantes; não usar em textos comuns.
- **Calçadão de Copacabana** (`src/assets/calcadao.svg`): faixa única que separa o topo do jogo.
- **Paisagem** no topo: Corcovado, Pão de Açúcar, bondinho e mar. É um SVG dentro do `index.html`.

A silhueta é a estrela da tela: o mapa fica limpo, sem textura nem enfeite.

## Cores
Vivas e saturadas, em blocos chapados; evitar tons pastel (pedido do usuário). Variáveis no início do `style.css`.

| Variável | Uso |
|---|---|
| `--placa` | Placas, ação principal e setas |
| `--tinta` | Texto, bordas fortes e silhueta (com contorno branco) |
| `--sol` | Botões secundários, foco e botão ativo |
| `--mapa` | Fundo do mapa |
| `--fundo`, `--papel`, `--linha` | Página, superfícies e divisórias |
| `--alerta` | Só mensagem de erro |
| `--escala` | Legenda de proximidade; deve combinar com `calcularCor` em `src/game.js` |

As regiões usam `CORES_REGIOES`, em `src/map.js`, fora da escala verde-amarelo-vermelho para não confundir com os palpites.

## Fontes
Barlow Condensed (600 e 700) nos títulos, nomes de bairros e placas; Barlow (400 e 600) no resto. Vêm do npm (`@fontsource`) e são servidas pelo próprio site.

## Layout
O uso principal é no celular: desenhar e conferir primeiro em 375 px, depois no desktop, que também precisa ficar completo.
- Acima de 820 px: mapa à esquerda, palpites à direita.
- Até 820 px: uma coluna, na ordem mapa, campo, placar e palpites. O botão "Como jogar" vira "?".
- Conferir também em 320 px de largura.

## Quem chega pela primeira vez
Muita gente vem de um link no Instagram, sem conhecer o jogo e em uma janela baixa (conferir em 390 x 660 px).
- A tela inicial tem só mapa, campo e três dicas de uma linha. Placar e legenda entram após o primeiro palpite (classe `inicio` em `#jogo`).
- Ensinar durante o jogo, com frases curtas; nunca abrir janela por cima.
- Em tela de toque, enviar um palpite fecha o teclado e volta ao mapa.

## Ícone do app
Pino de mapa amarelo sobre o calçadão, em fundo azul de placa: descobrir um lugar, no Rio. O desenho está em `public/icones/icone.svg`; os PNGs saem dele. O `apple-touch-icon.png` e o `icone-mascara-512.png` ocupam o quadrado todo, porque o iPhone arredonda os cantos e o Android pode recortar em círculo. Por isso, o pino precisa caber no círculo central de 80%.

## Fim da partida e modo infinito
- Ao terminar, o resultado e o botão de continuar sobem para logo abaixo do mapa (classe `terminou` em `#jogo`), para caberem na tela do celular.
- Bairro pulado aparece em azul de placa, fora da escala de cores dos palpites.
- A faixa azul no topo do jogo identifica o modo infinito.
- `botao-discreto` (fundo branco) é para ações secundárias, como Dica, Pular e Voltar.

## Ícones
Ficam no bloco `.icones` do `index.html` e são usados com `<use href="#i-nome">`. A seta aponta para o norte e gira conforme `DIRECOES`, em `src/dom.js`.

## Animações
- Ambiente: bondinho, nuvens e ondas, sem parar; a silhueta pulsa três vezes ao abrir.
- Resposta: o palpite entra na lista e no mapa, o campo treme no erro, e a placa cai balançando com confete no acerto.

Quem ativa "reduzir movimento" no sistema vê tudo parado e sem confete. Toda animação nova precisa respeitar isso.

Animar só `transform` e `opacity`. Outras propriedades (`fill-opacity`, tamanho, cor) fazem o navegador repintar a cada quadro: a silhueta com `fill-opacity` ocupava cerca de 20% da linha principal em um celular lento simulado; com `opacity`, cerca de 1%.
