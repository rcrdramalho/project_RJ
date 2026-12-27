# BairroGuessr

Jogo diário de adivinhar o bairro do Rio de Janeiro. Site estático (Vite + JavaScript puro), sem backend.

## Regras
- Mudança no comportamento do jogo começa em `docs/regras-de-negocio.md`: ajustar a regra, ter a aprovação do usuário e só então mexer no código.
- Trabalhar na `main` e testar localmente. A `dpl` é a branch de deploy: só recebe merge da `main` quando a versão estiver estável e o usuário pedir. Não alterar código direto na `dpl`.
- Não fazer commit, merge nem push sem o usuário pedir.
- Interface, documentação e mensagens em português; o CHANGELOG é em inglês.
- Não abrir inteiros os mapas da raiz (cerca de 7 MB) nem os de `src/dados/` (cerca de 0,9 MB). Consultar com um script Node.
- Não editar `src/dados/` à mão: alterar o original na raiz e rodar `npm run mapas`.

## Comandos
- `npm run dev`: desenvolvimento em http://localhost:5173
- `npm run build`: gera `dist/`
- `npm run preview`: serve o build
- `npm run mapas`: regenera `src/dados/` a partir dos mapas originais

Requer Node 22.12 ou mais novo. Ainda não há testes automatizados: conferir mudanças no navegador.

## Documentação
Ler o arquivo do assunto antes de mexer nele e atualizá-lo na mesma mudança.
- [docs/regras-de-negocio.md](docs/regras-de-negocio.md): como o jogo se comporta, com regras numeradas (RN-01...)
- [docs/design.md](docs/design.md): conceito visual, cores, fontes, artes e animações
- [docs/arquitetura.md](docs/arquitetura.md): módulos, dados e fluxo do palpite
- [docs/problemas.md](docs/problemas.md): bugs conhecidos, com causa e local
- [docs/roadmap.md](docs/roadmap.md): melhorias propostas e decisões em aberto
- [docs/deploy.md](docs/deploy.md): Netlify e versões da stack
