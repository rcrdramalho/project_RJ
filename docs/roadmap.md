# Roadmap

Proposta de 27/12/2026, ainda não aprovada item a item. A ordem importa: estatísticas dependem do sorteio e da partida salva.

Antes de implementar um item, atualizar [regras-de-negocio.md](regras-de-negocio.md).

## 1. Base confiável
- [x] Corrigir os itens de [problemas.md](problemas.md)
- [x] Sorteio por lista embaralhada, passando pelos 164 bairros antes de repetir
- [ ] Virada do dia no horário do Rio (`America/Sao_Paulo`)
- [x] Salvar a partida no navegador
- [ ] Testes de sorteio, distância e direção

## 2. Motivo para voltar
- [x] Dica após 4 palpites e pular após mais de 5 (RN-38 a RN-40)
- [x] Modo infinito após terminar o bairro do dia (RN-29 a RN-37)
- [ ] Sequência de dias, taxa de acerto e distribuição de tentativas
- [ ] Compartilhamento com emojis, sem revelar a resposta
- [ ] Contagem regressiva para o próximo bairro
- [x] Instalar como app na tela inicial (RN-41 a RN-44)

## 3. Carregamento e conteúdo
- [x] Mapas leves (JavaScript de 2,3 MB para 264 KB comprimidos)
- [ ] Curiosidade de cada bairro ao terminar

## Decisões tomadas
- Palpites sem limite, no jogo diário e no infinito (27/12/2026).

## Decisões em aberto
- Manter a silhueta no modo normal e criar um modo difícil sem ela?

## Fora do escopo por enquanto
Contas, ranking e backend.
