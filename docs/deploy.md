# Deploy e stack

## Netlify
Site: https://bairroguessr.netlify.app

`netlify.toml` define o comando (`npm run build`), a pasta (`dist`) e o Node 22. Esses valores valem sobre os do painel. Ele também envia o cabeçalho `frame-ancestors 'none'`, que impede outros sites de embutir o jogo e não funciona em `<meta>`.

Cada branch pode ter endereço próprio (`<branch>--bairroguessr.netlify.app`). O principal só muda com um deploy da branch de produção. Em 27/12/2026, `dpl` tinha a versão nova, enquanto `main` e o endereço principal serviam uma antiga.

Para saber o que está no ar, comparar o nome do arquivo `assets/index-*.js` na página com o do deploy esperado.

## Stack

| Item | Versão |
|---|---|
| Node | 22 (`.nvmrc`, `netlify.toml`; mínimo 22.12 em `package.json`) |
| Vite | 8 |
| Turf.js | 7 |
| Leaflet | 1.9 |
| Awesomplete | 1.1 |

Tudo vem do npm, sem CDN. A Content Security Policy do `index.html` só aceita scripts e estilos do próprio site: um recurso externo novo exige alterá-la.
