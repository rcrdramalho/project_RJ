# Deploy e stack

## Netlify
Site: https://bairroguessr.netlify.app

`netlify.toml` define o comando (`npm run build`), a pasta (`dist`) e o Node 22. Esses valores valem sobre os do painel. Ele também envia o cabeçalho `frame-ancestors 'none'`, que impede outros sites de embutir o jogo e não funciona em `<meta>`.

## Fluxo de publicação

| Branch | Papel |
|---|---|
| `main` | Desenvolvimento, testado localmente |
| `dpl` | Produção: o push nela atualiza o site principal |

1. Alterar a `main` e testar com `npm run dev`.
2. Antes de publicar, conferir o build com `npm run build` e `npm run preview`.
3. Com a versão estável e o pedido do usuário, juntar a `main` na `dpl` e enviar:

   ```
   git switch dpl
   git merge main
   git push origin dpl
   git switch main
   ```

4. Conferir o site no ar: o mapa aparece, um palpite responde e a partida volta ao recarregar.

O push na `main` não atualiza o site principal. Cada branch pode ter endereço próprio (`<branch>--bairroguessr.netlify.app`), mas o da `main` pode estar desatualizado e não serve de referência.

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
