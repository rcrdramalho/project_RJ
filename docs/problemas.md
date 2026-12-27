# Problemas conhecidos

Verificados em 27/12/2026. Remover daqui ao corrigir e registrar no CHANGELOG.

## Lógica
- **Dica do último palpite errada** (`src/dom.js`, `updateDicaProximidade`): lê o último item de uma lista ordenada por distância e mostra o palpite mais distante.
- **Sorteio repete muito** (`src/data.js`, `getBairroDoDia`): só 41 dos 164 bairros saem por ano em 2026 e 2027, alguns 10 vezes.
- **Cores confusas** (`src/game.js`, `calcularCor`): perto de 0 km fica amarelo, 15 km fica verde, de 15 a 25 km volta a amarelo e depois pula para vermelho.
- **Palpite depois do acerto** (`src/game.js`, `processarTentativa`): não é bloqueado, e o contador continua subindo.
- **Partida não é salva:** recarregar a página zera tudo.

## Interface
- **Topo coberto:** o cabeçalho fixo esconde o título e o contador em janelas baixas.
- **Sugestão aberta após Enter:** a lista cobre os resultados. Provável causa: o campo recebe duas instâncias do Awesomplete, uma automática pela classe `awesomplete` no `index.html` e outra em `initAutocomplete`.
- **Regiões indistinguíveis** (`src/map.js`, `addRegioesControl`): usa `properties.color`, que não existe nos dados.

## Menores
- `frame-ancestors` não funciona em `<meta>` e gera um erro no console; precisa ir em cabeçalho HTTP.
- O README cita um botão "Dica (legado)" que não existe no código.
- `<html lang="en">` em uma página em português.
