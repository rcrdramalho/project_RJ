# Arquitetura

## Módulos

| Arquivo | Papel |
|---|---|
| `main.js` | Importa o CSS (Leaflet antes de `style.css`) e chama `initGame()` |
| `src/game.js` | Estado da partida, palpites, cor e faixa de proximidade |
| `src/data.js` | Carrega os GeoJSON e sorteia o bairro (`getBairroDoDia`) |
| `src/storage.js` | Salva e carrega os palpites do dia no `localStorage` |
| `src/map.js` | Mapa Leaflet, camadas, botão de regiões e limites de zoom |
| `src/dom.js` | Elementos da página, textos, autocomplete, ajuda e celebração |
| `src/utils.js` | Remoção de acentos, direção, popup e resumo para compartilhar |

## Dados
- `bairros.json`: 164 bairros. O nome está em `properties.nome`.
- `regioes.json`: 9 regiões. O nome está em `properties.subprefeitura`; as cores ficam em `CORES_REGIOES`, em `src/map.js`.
- Os dois entram no pacote JavaScript, que por isso passa de 6 MB (cerca de 2,3 MB comprimido).

## Fluxo
1. `getBairroDoDia()` conta os dias desde 1970, pela data local do aparelho, e usa o resto da divisão por 164 como posição em uma ordem embaralhada com semente fixa.
2. O mapa mostra a silhueta preta do bairro, sem mapa de fundo.
3. O palpite é comparado sem acentos nem maiúsculas. Nome inválido não conta tentativa.
4. A distância é entre centroides (Turf). A direção vai do palpite para o bairro correto.
5. `state.bairrosDigitados` fica **ordenado por distância**, não pela ordem dos palpites.
6. No acerto, o bairro fica verde e a celebração aparece por 4 segundos.

7. Cada palpite válido é salvo como `{ dia, palpites }`, com os nomes na ordem de envio. Ao abrir a página, `restaurarPartida()` registra de novo os palpites do mesmo dia, sem a celebração.

## Cuidado com o sorteio
Mudar `SEMENTE`, a ordem ou a quantidade de bairros em `bairros.json` muda o bairro de todos os dias, inclusive o de hoje para quem está no meio da partida.
