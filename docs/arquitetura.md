# Arquitetura

## Módulos

| Arquivo | Papel |
|---|---|
| `main.js` | Importa o CSS (Leaflet antes de `style.css`) e chama `initGame()` |
| `src/game.js` | Estado da partida, palpites, cor e faixa de proximidade |
| `src/data.js` | Carrega os GeoJSON e sorteia o bairro (`getBairroDoDia`) |
| `src/map.js` | Mapa Leaflet, camadas, botão de regiões e limites de zoom |
| `src/dom.js` | Elementos da página, textos, autocomplete, ajuda e celebração |
| `src/utils.js` | Remoção de acentos, direção, popup e resumo para compartilhar |

## Dados
- `bairros.json`: 164 bairros. O nome está em `properties.nome`.
- `regioes.json`: 9 regiões. O nome está em `properties.subprefeitura`; não há `properties.color`.
- Os dois entram no pacote JavaScript, que por isso passa de 6 MB (cerca de 2,3 MB comprimido).

## Fluxo
1. `getBairroDoDia()` junta dia, mês (a partir de 0) e ano, no horário local do aparelho, e calcula `(seed ^ 2) % 164`.
2. O mapa mostra a silhueta preta do bairro, sem mapa de fundo.
3. O palpite é comparado sem acentos nem maiúsculas. Nome inválido não conta tentativa.
4. A distância é entre centroides (Turf). A direção vai do palpite para o bairro correto.
5. `state.bairrosDigitados` fica **ordenado por distância**, não pela ordem dos palpites.
6. No acerto, o bairro fica verde e a celebração aparece por 4 segundos.

O estado existe só em memória: recarregar apaga a partida.

## Cuidado com o sorteio
`^` trabalha com 32 bits com sinal. Um seed acima de 2.147.483.647 pode virar índice negativo e quebrar o mapa com `can't access property "type"`. Isso aconteceu quando o seed incluía os segundos. Dia, mês e ano, com no máximo 8 dígitos, ficam abaixo do limite.
