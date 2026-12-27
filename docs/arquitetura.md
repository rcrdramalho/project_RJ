# Arquitetura

## Módulos

| Arquivo | Papel |
|---|---|
| `main.js` | Importa as fontes e o CSS (Leaflet antes de `style.css`) e chama `initGame()` |
| `src/game.js` | Estado da partida, palpites, cor e faixa de proximidade |
| `src/data.js` | Carrega os GeoJSON e sorteia o bairro (`getBairroDoDia`) |
| `src/storage.js` | Salva e carrega os palpites do dia no `localStorage` |
| `src/map.js` | Mapa Leaflet, camadas, botão de regiões e limites de zoom |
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

7. Cada palpite válido é salvo como `{ dia, palpites }`, com os nomes na ordem de envio. Ao abrir a página, `restaurarPartida()` registra de novo os palpites do mesmo dia, sem a celebração.

## Cuidado com o sorteio
Mudar `SEMENTE`, a ordem ou a quantidade de bairros muda o bairro de todos os dias, inclusive o de hoje para quem está no meio da partida.
