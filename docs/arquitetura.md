# Arquitetura

## Módulos

| Arquivo | Papel |
|---|---|
| `main.js` | Importa as fontes e o CSS (Leaflet antes de `style.css`) e chama `initGame()` |
| `src/game.js` | Rodadas (do dia e do modo infinito), palpites, dica, pular, cor e faixa de proximidade |
| `src/data.js` | Carrega os GeoJSON e sorteia o bairro (`getBairroDoDia` e `getBairroAleatorio`) |
| `src/storage.js` | Salva e carrega a partida do dia no `localStorage` |
| `src/map.js` | Mapa Leaflet, camadas, botão de regiões e limites de zoom |
| `src/instalar.js` | Instalação na tela inicial: convite após o acerto do dia, confirmação do navegador ou passo a passo |
| `src/dom.js` | Elementos da página, textos, autocomplete, ajuda e celebração |
| `src/utils.js` | Remoção de acentos, direção, popup e resumo para compartilhar |

## Dados
- `bairros.json` e `regioes.json`, na raiz: mapas originais. Não vão para o site; servem de fonte para `npm run mapas`.
- `src/dados/bairros.json`: 164 bairros, com `properties.nome` e `properties.centro`.
- `src/dados/regioes.json`: 9 regiões. O nome está em `properties.subprefeitura`; as cores ficam em `CORES_REGIOES`, em `src/map.js`.
- Os mapas de `src/dados/` entram no pacote JavaScript, que fica com cerca de 1 MB (264 KB comprimido).

### Mapas leves
`scripts/gerar-mapas.mjs` simplifica os contornos com o mapshaper: tolerância de 3 m e 5 casas decimais, menos de meio pixel no zoom máximo. Baixa o mapshaper pelo `npx`, então precisa de internet, mas o build do site não depende dele.

`properties.centro` é o centroide do mapa **original**. Não recalcular a partir do mapa leve: o centroide do Turf é a média dos vértices, então menos vértices mudariam as distâncias e direções do jogo.

## Fluxo
1. `getBairroDoDia()` conta os dias desde 1970, pela data local do aparelho, e usa o resto da divisão por 164 como posição em uma ordem embaralhada com semente fixa.
2. O mapa abre enquadrado na silhueta escura do bairro, sem mapa de fundo. A cada palpite errado, `enquadrar()` ajusta o mapa para mostrar a silhueta e o palpite.
3. O palpite é comparado sem acentos nem maiúsculas. Nome inválido não conta tentativa.
4. A distância é entre os `centro` dos dois bairros (Turf). A direção vai do palpite para o bairro correto.
5. `state.bairrosDigitados` fica **ordenado por distância**, não pela ordem dos palpites.
6. No acerto, a silhueta é removida, o bairro fica verde e a celebração aparece por 4 segundos.

7. A partida do dia é salva como `{ dia, palpites, pulou, dica }`, com os nomes na ordem de envio. `abrirBairroDoDia()` registra de novo esses palpites, sem a celebração, ao abrir a página e ao voltar do modo infinito.

## Instalação como app
`public/manifest.webmanifest` e `public/icones/` são copiados sem alteração para o site. Não há service worker: o app precisa de internet para abrir.

Só Chrome, Edge e parecidos enviam o evento `beforeinstallprompt`, que permite instalar pelo botão. Nos demais, `detectarNavegador()` escolhe o passo a passo pelo user agent. Ao testar, a instalação exige HTTPS ou localhost.

## Virada do dia
`conferirDia()` roda quando a página volta a ficar visível. Se a data mudou, `carregarDia()` abre o bairro novo sem recarregar a página, então funciona sem internet. Por outro lado, uma versão nova do site só chega quando a página é carregada de novo.

## Rodadas
`state` guarda só a rodada na tela: bairro, palpites, silhueta e camadas do mapa. `trocarRodada()` limpa o mapa e cria outra, sem recarregar a página. `partidaDoDia` é a cópia do jogo diário e só muda quando `state.infinito` é falso. Depois de mudar `state`, chamar `atualizarTela()`.

## Cuidado com o sorteio
Mudar `SEMENTE`, a ordem ou a quantidade de bairros muda o bairro de todos os dias, inclusive o de hoje para quem está no meio da partida.
